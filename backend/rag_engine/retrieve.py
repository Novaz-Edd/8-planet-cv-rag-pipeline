import os
import warnings
from langchain_community.vectorstores import Chroma
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain_community.llms import Ollama
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.runnables import RunnablePassthrough
from langchain_core.output_parsers import StrOutputParser

# Suppress annoying warnings
warnings.filterwarnings("ignore")

def ask_local_ai(user_question):
    print("1. Connecting to the Memory Bank (ChromaDB)...")
    current_dir = os.path.dirname(os.path.abspath(__file__))
    persist_directory = os.path.join(os.path.dirname(current_dir), 'chroma_db')
    
    # Reconnect to the database
    embeddings = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")
    db = Chroma(persist_directory=persist_directory, embedding_function=embeddings)
    retriever = db.as_retriever(search_kwargs={"k": 2})

    print("2. Waking up the Local Librarian (Llama 3)...")
    llm = Ollama(model="llama3")

    print("3. Generating response...")
    
    # A helper function to glue our text chunks together
    def format_docs(docs):
        return "\n\n".join(doc.page_content for doc in docs)
    
    # The Prompt Template
    template = """
    You are an expert AI assistant for a Solar System educational dashboard.
    Use the following pieces of retrieved context to answer the user's question.
    If the context doesn't contain the answer, just say 'I don't have that information in my database.' Do not hallucinate.
    Keep your answer concise, accurate, and fascinating.

    Context: {context}
    
    Question: {question}
    
    Answer:
    """
    prompt = ChatPromptTemplate.from_template(template)

    # The Modern LCEL Pipeline (NO langchain.chains required!)
    rag_chain = (
        {"context": retriever | format_docs, "question": RunnablePassthrough()}
        | prompt
        | llm
        | StrOutputParser()
    )

    # Ask the question!
    return rag_chain.invoke(user_question)

if __name__ == "__main__":
    print("--- STARTING RAG TEST ---")
    test_question = "What is Neptune like?"
    print(f"Question: {test_question}\n")
    
    answer = ask_local_ai(test_question)
    
    print("\n" + "="*40)
    print("🤖 FINAL AI ANSWER:")
    print(answer)
    print("="*40)