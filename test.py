import requests

base_url = " http://127.0.0.1:5000/"

text = "Machine learning is a subset of artificial intelligence that focuses on building systems that can learn from and make decisions based on data. It involves the use of algorithms and statistical models to enable computers to improve their performance on a specific task over time without being explicitly programmed. Machine learning is widely used in various applications, including image and speech recognition, natural language processing, recommendation systems, and autonomous vehicles. By analyzing large datasets, machine learning algorithms can identify patterns and make predictions, leading to more efficient and effective solutions in various fields."
query = "What is machine learning?"

response = requests.get(base_url+"helloWorld/"+text+"/"+query).json()
for i in response:
    print(i['sentence'])