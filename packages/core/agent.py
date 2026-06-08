import json

class MemoryManager:
    """
    Manages Long-Term User Context.
    Uses Postgres in production.
    """
    def __init__(self, db_session=None):
        self.db = db_session
        self.memory_store = [] # Mock in-memory for now

    def add_memory(self, user_id: int, text: str):
        self.memory_store.append({"user_id": user_id, "fact": text})

    def get_context(self, user_id: int) -> str:
        facts = [m["fact"] for m in self.memory_store if m["user_id"] == user_id]
        return "\n".join(facts)

async def generate_hyde_document(query: str) -> str:
    """
    Hypothetical Document Embeddings (HyDE).
    Generates a fake document answering the query, which is then embedded to find real documents.
    """
    from llm import OpenRouterClient
    client = OpenRouterClient()
    prompt = f"Write a short, factual passage that answers the following query: {query}"
    
    # Real LLM Call via OpenRouter
    return await client.generate(
        prompt=prompt,
        system_prompt="You are a factual knowledge assistant. Provide a direct, concise hypothetical passage answering the query.",
    )
