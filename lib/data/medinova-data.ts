import { media } from "@/lib/media"
import type { ResearchProject } from "@/lib/data/research-data"

export const medinovaProject: ResearchProject = {
        id: "medinova",
        slug: "medinova-ai",
        title: "MediNova AI – Llama 2 Medical Information Assistant",
        description: "A document-grounded question-answering prototype using Llama 2 7B, LangChain, FAISS, Sentence Transformers and Chainlit.",
        image: media.medinova,
        tags: ["Python", "RAG", "LangChain", "FAISS", "Llama 2", "Chainlit", "Hugging Face"],
        repository: "https://github.com/xanmoy/medinova",
        content: [
    {
        "type": "heading",
        "content": "Project overview"
    },
    {
        "type": "paragraph",
        "content": "MediNova AI (Llama2 MediNova AI) is a Python-based medical-information question-answering prototype that retrieves passages from a local document collection and uses a language model to generate contextual responses. The repository provides a document ingestion script, a retrieval and generation pipeline, a Chainlit chat interface and a persisted FAISS index. It is released under the MIT license."
    },
    {
        "type": "heading",
        "content": "Problem and objective"
    },
    {
        "type": "paragraph",
        "content": "The project explores how a language model can answer questions using a defined knowledge base instead of relying exclusively on its pretrained knowledge. Its custom prompt instructs the model to use the retrieved context and admit when it does not know an answer. This instruction is not a guarantee of factual accuracy."
    },
    {
        "type": "heading",
        "content": "System architecture"
    },
    {
        "type": "image",
        "content": media.medinova,
        "alt": "Two-stage MediNova retrieval-augmented generation architecture",
        "caption": "Architecture diagram based on ingest.py and model.py in the original repository."
    },
    {
        "type": "heading",
        "content": "Document ingestion and indexing"
    },
    {
        "type": "list",
        "content": "The offline ingestion workflow is implemented in ingest.py.",
        "items": [
            "DirectoryLoader reads PDF files from data/ using PyPDFLoader. The repository includes a volume of the Gale Encyclopedia of Medicine.",
            "RecursiveCharacterTextSplitter divides documents into chunks of 500 characters with 50 characters of overlap.",
            "HuggingFaceEmbeddings uses sentence-transformers/all-MiniLM-L6-v2 on the CPU.",
            "FAISS.from_documents builds the vector index, which is persisted to vectorstore/db_faiss. The repository contains index.faiss and index.pkl."
        ]
    },
    {
        "type": "heading",
        "content": "Retrieval and response generation"
    },
    {
        "type": "list",
        "content": "The online question-answering workflow is implemented in model.py.",
        "items": [
            "The same embedding model is used when loading the existing FAISS index.",
            "The retriever is configured to return the two most relevant document chunks (k=2).",
            "LangChain RetrievalQA uses the stuff chain type to pass the retrieved context into a custom prompt.",
            "CTransformers loads TheBloke/Llama-2-7B-Chat-GGML with model_type=llama, max_new_tokens=512 and temperature=0.5.",
            "The chain returns both the generated answer and source documents."
        ]
    },
    {
        "type": "heading",
        "content": "Conversational interface"
    },
    {
        "type": "paragraph",
        "content": "Chainlit initializes the retrieval chain at chat start and stores it in the user session. Incoming messages are processed asynchronously through the LangChain chain. The handler appends the returned source documents to the response, or reports that no sources were found. A streaming callback is configured in the implementation."
    },
    {
        "type": "heading",
        "content": "Technology stack"
    },
    {
        "type": "list",
        "content": "Technologies used in the repository:",
        "items": [
            "Python, LangChain and langchain-community integrations",
            "Llama 2 7B Chat (GGML) and CTransformers",
            "Hugging Face Sentence Transformers (all-MiniLM-L6-v2)",
            "FAISS CPU vector search and persisted local index",
            "PyPDFLoader / pypdf for document ingestion",
            "Chainlit for the conversational interface",
            "PyTorch, accelerate, bitsandbytes and huggingface_hub listed in requirements.txt"
        ]
    },
    {
        "type": "heading",
        "content": "Repository structure"
    },
    {
        "type": "code",
        "language": "text",
        "content": "medinova/\n├── data/                    PDF knowledge base\n├── vectorstore/db_faiss/    Persisted FAISS index\n├── ingest.py               Document ingestion and indexing\n├── model.py                RetrievalQA and Chainlit interface\n├── requirements.txt        Python dependencies\n├── chainlit.md             Chat welcome content\n├── Links.md                Model and library resources\n├── README.md               Setup documentation\n└── LICENSE                 MIT license"
    },
    {
        "type": "heading",
        "content": "Running the prototype"
    },
    {
        "type": "paragraph",
        "content": "The repository is designed around a local Python environment and a downloaded language model. The following commands reflect the source layout; compatibility with current library versions has not been tested."
    },
    {
        "type": "code",
        "content": "git clone https://github.com/xanmoy/medinova.git\ncd medinova\npython -m venv .venv\n# Activate the virtual environment for your OS\npip install -r requirements.txt\n# Rebuild the vector index when needed\npython ingest.py\n# Launch the Chainlit interface\nchainlit run model.py",
        "language": "bash"
    },
    {
        "type": "heading",
        "content": "Scope and limitations"
    },
    {
        "type": "paragraph",
        "content": "MediNova is an experimental information-retrieval prototype, not a clinical decision support system or a substitute for qualified medical advice. The repository does not contain clinical validation, benchmark results or automated evaluation tests. The bundled medical reference may contain outdated information. Source retrieval and a cautious prompt do not eliminate hallucinations. Dependencies are unpinned, and the historical GGML model and LangChain interfaces may require compatibility updates before running in a modern environment."
    },
    {
        "type": "heading",
        "content": "Source and license"
    },
    {
        "type": "paragraph",
        "content": "This case study is based on the original MediNova repository, particularly README.md, ingest.py, model.py, requirements.txt and Links.md. The repository is licensed under MIT. The software license does not establish redistribution rights for the bundled third-party medical reference."
    }
]
    }
