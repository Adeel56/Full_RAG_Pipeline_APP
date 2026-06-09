import numpy as np
from typing import List
from sklearn.metrics.pairwise import cosine_similarity

def semantic_chunking(sentences: List[str], embeddings: np.ndarray, threshold: float = 0.5) -> List[str]:
    """
    Groups sentences into chunks based on semantic similarity.
    A topic shift is detected when the cosine similarity between adjacent sentences drops below the threshold.
    """
    if not sentences:
        return []
    
    chunks = []
    current_chunk = [sentences[0]]
    
    for i in range(1, len(sentences)):
        sim = cosine_similarity([embeddings[i-1]], [embeddings[i]])[0][0]
        if sim >= threshold:
            current_chunk.append(sentences[i])
        else:
            chunks.append(" ".join(current_chunk))
            current_chunk = [sentences[i]]
            
    if current_chunk:
        chunks.append(" ".join(current_chunk))
        
    return chunks
