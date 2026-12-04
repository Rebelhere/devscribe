import os
import warnings
warnings.filterwarnings("ignore", category=UserWarning)
warnings.filterwarnings("ignore", category=DeprecationWarning)

# Set API Keys
PINECONE_KEY = os.environ.get("PINECONE_API_KEY")
if not PINECONE_KEY:
    raise RuntimeError("Set PINECONE_API_KEY in your environment (see backend/.env.example).")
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
    """Helper to join retrieved documents into a single context string."""
    return "\n\n".join(doc.page_content for doc in docs)

def main():
    print("🔍 Initializing DevScribe RAG Query Engine (Nemotron-3-Ultra)...")

    # 1. Connect to Pinecone Vector Store using local embeddings
    embeddings = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")
    vector_store = PineconeVectorStore(index_name=INDEX_NAME, embedding=embeddings)
    retriever = vector_store.as_retriever(search_kwargs={"k": 4})

    # 2. Configure OpenRouter LLM with Nemotron-3-Ultra free model
    llm = ChatOpenAI(
        model="nvidia/nemotron-3-ultra-550b-a55b:free",
        openai_api_key=OPENROUTER_KEY,
        openai_api_base="https://openrouter.ai/api/v1"
    )

    # 3. Define Prompt Template
    prompt = ChatPromptTemplate.from_template(
        "You are DevScribe, an expert developer assistant specialized in modern framework syntaxes.\n"
        "Use the following pieces of retrieved context to answer the user's technical question. "
        "If you don't know the answer, say that you don't know. Keep code examples concise and accurate.\n\n"
        "Context:\n{context}\n\n"
        "Question: {question}"
    )

    # 4. Create RAG Pipeline using LCEL (LangChain Expression Language)
    rag_chain = (
        {"context": retriever | format_docs, "question": RunnablePassthrough()}
        | prompt
        | llm
        | StrOutputParser()
    )

    print("🤖 DevScribe is ready! Ask your technical question (or type 'exit' to quit):\n")

    # Interactive Query Loop
    while True:
        user_query = input("\n💻 Question: ")
        if user_query.strip().lower() in ["exit", "quit"]:
            print("👋 Goodbye!")
            break

        print("\n🔎 Searching vector index and generating answer...\n")
        try:
            # 5. Fetch source metadata separately for context display
            source_docs = retriever.invoke(user_query)
            answer = rag_chain.invoke(user_query)
            
            print("--- Answer ---")
            print(answer)
            print("\n--- Sources Used ---")
            for doc in source_docs:
                print(f"• {doc.metadata.get('source', 'Unknown file')}")
        except Exception as e:
            print(f"❌ Error during query execution: {e}")

if __name__ == "__main__":
    main()