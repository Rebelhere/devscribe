import os
import warnings

warnings.filterwarnings("ignore", category=UserWarning)
warnings.filterwarnings("ignore", category=DeprecationWarning)

from dotenv import load_dotenv

load_dotenv(override=True)

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

PINECONE_KEY = os.environ.get("PINECONE_API_KEY", "")
OPENROUTER_KEY = os.environ.get("OPENROUTER_API_KEY", "")

os.environ["PINECONE_API_KEY"] = PINECONE_KEY

from langchain_huggingface import HuggingFaceEmbeddings
from langchain_pinecone import PineconeVectorStore
from langchain_openai import ChatOpenAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.runnables import RunnablePassthrough
from langchain_core.output_parsers import StrOutputParser

INDEX_NAME = "devscribe-docs"


def format_docs(docs):
    return "\n\n".join(doc.page_content for doc in docs)


embeddings = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")
vector_store = PineconeVectorStore(index_name=INDEX_NAME, embedding=embeddings)
retriever = vector_store.as_retriever(search_kwargs={"k": 4})

llm = ChatOpenAI(
    model="nvidia/nemotron-3-ultra-550b-a55b:free",
    openai_api_key=OPENROUTER_KEY,
    openai_api_base="https://openrouter.ai/api/v1",
)

prompt = ChatPromptTemplate.from_template(
    "You are DevScribe, an expert developer assistant specialized in modern framework syntaxes.\n"
    "Use the following pieces of retrieved context to answer the user's technical question. "
    "If you don't know the answer, say that you don't know. Keep code examples concise and accurate.\n\n"
    "Context:\n{context}\n\n"
    "Question: {question}"
)

rag_chain = (
    {"context": retriever | format_docs, "question": RunnablePassthrough()}
    | prompt
    | llm
    | StrOutputParser()
)

app = FastAPI(title="DevScribe API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "https://devscribe-one.vercel.app",
        "*"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    message: str


class ChatResponse(BaseModel):
    answer: str
    sources: list[str]


@app.post("/api/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    try:
        source_docs = retriever.invoke(request.message)
        answer = rag_chain.invoke(request.message)
        sources = [
            doc.metadata.get("source", "Unknown file") for doc in source_docs
        ]
        return ChatResponse(answer=answer, sources=sources)
    except Exception as e:
        return ChatResponse(answer=f"Error: {str(e)}", sources=[])


if __name__ == "__main__":
    import uvicorn

    port = int(os.environ.get("PORT", 8000))
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=True)