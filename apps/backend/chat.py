import os
import sys

# Add the packages/core to path
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '../../packages/core')))
from retrieval import triple_fusion_search
from agent import generate_hyde_document

async def execute_chat_query(query: str) -> str:
    # 1. Query Decomposition / HyDE
    hyde_doc = generate_hyde_document(None, query)
    
    # 2. Vector Search (Mock)
    vector_results = [{"id": 1, "text": "This is a relevant chunk from Vector search."}]
    
    # 3. Keyword Search (Mock)
    bm25_results = [{"id": 1, "text": "This is a relevant chunk from BM25."}]
    
    # 4. Graph Search (Mock)
    graph_results = [{"id": 2, "text": "This is a connected entity from GraphRAG."}]
    
    # 5. Triple Fusion Search
    final_ranked_ids = triple_fusion_search(query, vector_results, bm25_results, graph_results)
    
    # 6. LLM Generation (Real Call via OpenRouter)
    from llm import OpenRouterClient
    client = OpenRouterClient()
    
    context = "\n".join([f"- Doc {doc['id']}" for doc in final_ranked_ids])
    prompt = f"Using the following context from our knowledge base:\n{context}\n\nAnswer the query: {query}"
    
    return await client.generate(
        prompt=prompt,
        system_prompt="You are a brilliant RAG assistant. Synthesize an answer based ONLY on the provided context."
    )
