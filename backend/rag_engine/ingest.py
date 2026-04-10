import os
from langchain_community.document_loaders import TextLoader, DirectoryLoader
from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain_community.vectorstores import Chroma

def build_vector_db():
    print("1. Loading documents from data folder...")
    current_dir = os.path.dirname(os.path.abspath(__file__))
    data_dir = os.path.join(current_dir, 'data')
    
    # Load all text files in the data directory
    loader = DirectoryLoader(data_dir, glob="**/*.txt", loader_cls=TextLoader)
    documents = loader.load()
    
    print(f"Loaded {len(documents)} document(s).")

    print("2. Chunking text into smaller pieces...")
    text_splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=50)
    texts = text_splitter.split_documents(documents)
    print(f"Split into {len(texts)} chunks.")

    print("3. Initializing local embedding model...")
    # This downloads a tiny, fast AI model to convert text to math
    embeddings = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")

    print("4. Saving to local Chroma database...")
    # Go up one level to the backend folder to save the DB
    persist_directory = os.path.join(os.path.dirname(current_dir), 'chroma_db')
    
    db = Chroma.from_documents(
        documents=texts, 
        embedding=embeddings, 
        persist_directory=persist_directory
    )
    
    print(f"SUCCESS! Database built and saved to: {persist_directory}")

if __name__ == "__main__":
    build_vector_db()