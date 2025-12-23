from sentence_transformers import SentenceTransformer,util
# from sklearn.decomposition import PCA
import re

model = SentenceTransformer('sentence-transformers/all-MiniLM-L6-v2')

def mainFunc(mainText, query):
    sentences_from_paragraph = re.split(r'[.!?]\s*', mainText)
    sentences_from_paragraph = [s.strip() for s in sentences_from_paragraph if s.strip()]

    query_embedding = model.encode(query)
    paragraph_sentence_embeddings = model.encode(sentences_from_paragraph)

    cosine_scores = util.cos_sim(query_embedding, paragraph_sentence_embeddings)[0]

    sentence_scores = []
    for i, score in enumerate(cosine_scores):
        sentence_scores.append({'sentence': sentences_from_paragraph[i], 'score': score.item()})

    sentence_scores.sort(key=lambda x: x['score'], reverse=True)

    # print("The output is:\n")
    # for i in range(3):
    #     print(f"\t\t{i+1}. {sentence_scores[i]['sentence']}")
    return sentence_scores[:3]