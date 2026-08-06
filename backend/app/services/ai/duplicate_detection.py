# Using Sentence-Transformers to detect duplicates
from sentence_transformers import SentenceTransformer, util
import os

# Load model locally or mock it if not available to save memory during dev
# model = SentenceTransformer('all-MiniLM-L6-v2')

def is_duplicate(new_text: str, existing_texts: list[str], threshold: float = 0.85) -> bool:
    """
    Checks if new_text is semantically similar to any existing_texts.
    MOCKED for now to avoid downloading 80MB model during fast dev iteration.
    Returns True if duplicate, False otherwise.
    """
    # Real implementation:
    # new_embedding = model.encode(new_text)
    # existing_embeddings = model.encode(existing_texts)
    # cosine_scores = util.cos_sim(new_embedding, existing_embeddings)
    # return any(score.item() > threshold for score in cosine_scores[0])
    
    # Mock implementation:
    for text in existing_texts:
        if new_text.lower() == text.lower():
            return True
    return False
