import json
import re

async def extract_entities_and_relationships(text: str):
    """
    Calls OpenRouter LLM to extract Knowledge Graph nodes and edges.
    Requires the model to output valid JSON.
    """
    from llm import OpenRouterClient
    client = OpenRouterClient()
    
    prompt = f"""
    Given the following text, extract entities and their relationships in strict JSON format:
    {{ "entities": [{{"id": "entity1", "type": "Person"}}, ...], "relationships": [{{"source": "entity1", "target": "entity2", "type": "WORKS_FOR"}}, ...] }}
    
    Text: {text}
    """
    
    response = await client.generate(
        prompt=prompt,
        system_prompt="You are a knowledge extraction system. Output ONLY valid JSON, with no markdown formatting or extra text.",
        response_format={"type": "json_object"}
    )
    
    try:
        import json
        return json.loads(response)
    except Exception as e:
        print(f"Failed to parse GraphRAG JSON: {e}")
        return {"entities": [], "relationships": []}

def store_in_networkx(graph_data):
    """
    Stores extracted data into an in-memory NetworkX graph.
    Useful for the Personal/Local-first variant.
    """
    import networkx as nx
    G = nx.DiGraph()
    for ent in graph_data.get("entities", []):
        G.add_node(ent["id"], type=ent["type"])
    for rel in graph_data.get("relationships", []):
        G.add_edge(rel["source"], rel["target"], type=rel["type"])
    return G
