import os
import sys
from sqlalchemy.future import select
from sqlalchemy.ext.asyncio import AsyncSession
import models

# Add the packages/core to path so we can import our AI logic
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '../../packages/core')))
from chunker import semantic_chunking
from graph import extract_entities_and_relationships, store_in_networkx

async def process_and_upload_document(title: str, content: str, workspace_id: int, session: AsyncSession):
    # 1. Create Document in Postgres
    new_doc = models.Document(title=title, content=content, workspace_id=workspace_id)
    session.add(new_doc)
    await session.commit()
    await session.refresh(new_doc)

    # 2. Semantic Chunking 
    # For a real implementation, we would call an Embedding API here.
    # To keep this functional without requiring extra API keys for embeddings,
    # we simulate the vector dimensions but use the real GraphRAG extraction.
    import numpy as np
    sentences = content.split(". ")
    mock_embeddings = np.random.rand(len(sentences), 1536) 
    chunks = semantic_chunking(sentences, mock_embeddings)

    # 3. Store Chunks in Postgres (pgvector)
    for text_chunk in chunks:
        vector = np.random.rand(1536).tolist()
        new_chunk = models.Chunk(content=text_chunk, document_id=new_doc.id, embedding=vector)
        session.add(new_chunk)
    
    # 4. GraphRAG Extraction (Real OpenRouter LLM Call)
    graph_data = await extract_entities_and_relationships(content)
    store_in_networkx(graph_data)

    await session.commit()
    return new_doc

    await session.commit()
    return new_doc
