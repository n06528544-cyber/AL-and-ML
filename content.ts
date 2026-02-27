export const SECTIONS = [
  {
    id: 'fundamentals',
    title: '1. Chatbot Fundamentals',
    content: `
# SECTION 1: CHATBOT FUNDAMENTALS

## 1.1: WHAT IS A CHATBOT
A chatbot is a software application designed to simulate human conversation through text or voice interactions. Modern chatbots leverage Natural Language Processing (NLP) and Machine Learning (ML) to understand intent and provide relevant responses.

### High-Level Working Flow
\`\`\`text
USER INPUT ────────▶ NLP ENGINE ────────▶ PROCESSING LOGIC ────────▶ RESPONSE
(Text/Voice)      (Intent/Entities)      (API/Database/Logic)      (Text/Voice)
\`\`\`

### Concrete Example
**Input:** "What's the weather today in New York?"
**Processing Breakdown:**
- **Intent Detection:** \`get_weather\`
- **Entity Extraction:** Location: "New York", Time: "today"
- **Action:** Call Weather API for NYC
- **Response:** "It's 72°F and sunny in New York today!"

---

## 1.2: TYPES OF CHATBOTS

### A) Rule-Based Chatbots
Operate on a predefined set of rules (Decision Trees).
- **Pros:** Predictable, easy to build for simple tasks.
- **Cons:** Cannot handle complex or unexpected inputs.

### B) AI-Based Chatbots
Use ML/NLP to understand context and intent.
- **Pros:** Flexible, learns from data.
- **Cons:** Requires training data, more complex.

### C) Hybrid Chatbots
Combine rules for common tasks and AI for complex queries.

### D) Retrieval vs Generative
| Feature | Retrieval-Based | Generative |
| :--- | :--- | :--- |
| **Quality** | Consistent | Variable |
| **Creativity** | Low | High |
| **Training** | Q&A Pairs | Conversations |
| **Risk** | Low | High (Hallucinations) |

---

## 1.3: CHATBOT APPLICATIONS
- **Customer Service:** 24/7 Support, FAQ automation.
- **E-Commerce:** Recommendations, tracking.
- **Healthcare:** Symptom checking, triage.
- **Banking:** Balance inquiry, fraud alerts.
`
  },
  {
    id: 'languages',
    title: '2. Programming Languages',
    content: `
# SECTION 2: PROGRAMMING LANGUAGES

## 2.1: LANGUAGE COMPARISON
| Language | Popularity | Difficulty | Best For |
| :--- | :--- | :--- | :--- |
| **Python** | ⭐⭐⭐⭐⭐ | Easy | NLP, ML, Deep Learning |
| **JavaScript** | ⭐⭐⭐⭐⭐ | Easy | Web bots, Real-time |
| **Java** | ⭐⭐⭐⭐ | Medium | Enterprise bots |
| **C++** | ⭐⭐⭐ | Hard | Performance-critical |

## 2.2: PYTHON DEEP DIVE
Python is the industry standard due to its rich ecosystem:
- **NLTK/spaCy:** For text processing.
- **Scikit-learn:** For classical ML.
- **PyTorch/TensorFlow:** For Deep Learning.

### Key Libraries
\`\`\`python
import nltk                    # Natural Language Toolkit
import spacy                   # Industrial-strength NLP
from textblob import TextBlob  # Simple NLP tasks
import torch                   # PyTorch Deep Learning
from fastapi import FastAPI    # Modern async framework
\`\`\`
`
  },
  {
    id: 'architecture',
    title: '3. Architecture & Components',
    content: `
# SECTION 3: CHATBOT ARCHITECTURE

## 3.1: COMPLETE ARCHITECTURE
A production chatbot consists of several layers:

### Layer 1: User Interface
- Web Widgets, Messaging Apps (WhatsApp, Slack), Voice (Alexa).

### Layer 2: NLP Engine
- Preprocessing, Intent Classification, Entity Recognition.

### Layer 3: Dialogue Manager
- State tracking, context management.

### Layer 4: Response Generator
- Template-based or Neural generation.

### Layer 5: Backend
- APIs, Databases (SQL/Vector), Knowledge Graphs.

\`\`\`text
[ USER ] ◄──► [ UI LAYER ] ◄──► [ NLP ENGINE ] ◄──► [ DIALOGUE MGR ] ◄──► [ BACKEND ]
\`\`\`
`
  },
  {
    id: 'preprocessing',
    title: '4. Text Preprocessing',
    content: `
# SECTION 4: TEXT PREPROCESSING

## 4.1: TOKENIZATION
Breaking text into individual units (tokens).

\`\`\`python
import re

def custom_tokenizer(text):
    # Simple regex tokenizer
    return re.findall(r'\\w+|[^\\w\\s]', text)

text = "Hello! How are you?"
print(custom_tokenizer(text))
# Output: ['Hello', '!', 'How', 'are', 'you', '?']
\`\`\`

## 4.2: STEMMING VS LEMMATIZATION
- **Stemming:** Chops off suffixes (e.g., "running" -> "run").
- **Lemmatization:** Uses a dictionary to find the root (e.g., "better" -> "good").

| Word | Stemming | Lemmatization |
| :--- | :--- | :--- |
| running | run | run |
| better | better | good |
| children | children | child |
`
  },
  {
    id: 'vectorization',
    title: '5. Feature Extraction',
    content: `
# SECTION 5: FEATURE EXTRACTION

## 5.1: BAG OF WORDS (BoW)
Represents text as a vector of word counts.
**Math:** $V = [count(w_1), count(w_2), ..., count(w_n)]$

## 5.2: TF-IDF
Scores words based on importance.
**Math:** $TF-IDF = TF(t,d) \\times IDF(t)$
- **TF:** Term Frequency (how often word appears in doc).
- **IDF:** Inverse Document Frequency (how rare word is in corpus).

## 5.3: WORD2VEC
Learns dense vectors where similar words are close.
- **CBOW:** Predicts target from context.
- **Skip-gram:** Predicts context from target.

\`\`\`python
# Intuition: king - man + woman = queen
\`\`\`

## 5.4: BERT
Contextual embeddings. The same word has different vectors based on surrounding words.
`
  },
  {
    id: 'intent',
    title: '6. Intent Classification',
    content: `
# SECTION 6: INTENT CLASSIFICATION

## 6.1: NAIVE BAYES
Based on Bayes' Theorem.
**Math:** $P(Intent|Words) = \\frac{P(Words|Intent) \\times P(Intent)}{P(Words)}$

\`\`\`python
import numpy as np

class NaiveBayesIntent:
    def __init__(self):
        self.intents = {}
        self.vocab = set()

    def train(self, data):
        # Implementation of training logic
        pass

    def predict(self, text):
        # Implementation of prediction logic
        pass
\`\`\`

## 6.2: NEURAL NETWORKS
Using a simple Feed-Forward network for intent classification.
**Architecture:** Input (BoW) -> Hidden (ReLU) -> Output (Softmax)
`
  },
  {
    id: 'ner',
    title: '7. Named Entity Recognition',
    content: `
# SECTION 7: NAMED ENTITY RECOGNITION (NER)

NER extracts specific data points like names, dates, and locations.

\`\`\`python
import spacy

nlp = spacy.load("en_core_web_sm")
doc = nlp("Apple is looking at buying U.K. startup for $1 billion")

for ent in doc.ents:
    print(f"{ent.text} ({ent.label_})")

# Output:
# Apple (ORG)
# U.K. (GPE)
# $1 billion (MONEY)
\`\`\`
`
  },
  {
    id: 'transformer',
    title: '10. Transformer Architecture',
    content: `
# SECTION 10: TRANSFORMER ARCHITECTURE

The Transformer is the foundation of modern LLMs (GPT, BERT).

### Key Components
1. **Self-Attention:** Allows the model to focus on different parts of the input.
2. **Multi-Head Attention:** Multiple attention mechanisms in parallel.
3. **Positional Encoding:** Adds information about the order of words.

### Math: Scaled Dot-Product Attention
$Attention(Q, K, V) = Softmax(\\frac{QK^T}{\\sqrt{d_k}})V$

\`\`\`python
import torch
import torch.nn as nn

class MultiHeadAttention(nn.Module):
    def __init__(self, d_model, num_heads):
        super().__init__()
        # Implementation...
\`\`\`
`
  },
  {
    id: 'rag',
    title: '17. RAG (Retrieval-Augmented Generation)',
    content: `
# SECTION 17: RAG

RAG combines retrieval from a knowledge base with generation from an LLM.

### Workflow
1. **Retrieve:** Find relevant documents in a Vector DB.
2. **Augment:** Add these documents to the prompt.
3. **Generate:** Let the LLM answer using the provided context.

\`\`\`python
# Pseudocode for RAG
query = "How do I return a product?"
context = vector_db.search(query)
prompt = f"Context: {context}\\nQuestion: {query}"
response = llm.generate(prompt)
\`\`\`
`
  },
  {
    id: 'seq2seq',
    title: '8. Seq2Seq Models',
    content: `
# SECTION 8: SEQUENCE-TO-SEQUENCE (Seq2Seq)

Seq2Seq models are used for tasks where both input and output are sequences (e.g., translation, summarization).

### Architecture
- **Encoder:** Processes the input and compresses it into a "context vector".
- **Decoder:** Uses the context vector to generate the output sequence.

\`\`\`python
import torch.nn as nn

class Encoder(nn.Module):
    def __init__(self, input_dim, emb_dim, hid_dim):
        super().__init__()
        self.embedding = nn.Embedding(input_dim, emb_dim)
        self.rnn = nn.LSTM(emb_dim, hid_dim)
        
    def forward(self, src):
        embedded = self.embedding(src)
        outputs, (hidden, cell) = self.rnn(embedded)
        return hidden, cell
\`\`\`
`
  },
  {
    id: 'attention',
    title: '9. Attention Mechanism',
    content: `
# SECTION 9: ATTENTION MECHANISM

Attention allows the decoder to "look back" at specific parts of the input sequence instead of relying on a single fixed-size context vector.

### Why Attention?
Without attention, the encoder's final state must capture EVERYTHING. For long sentences, this is impossible (the "bottleneck" problem).

### Math: Bahdanau Attention
$e_{ij} = v^T \\tanh(W_1 s_i + W_2 h_j)$
$\\alpha_{ij} = Softmax(e_{ij})$
`
  },
  {
    id: 'dialogue',
    title: '11. Dialogue Management',
    content: `
# SECTION 11: DIALOGUE MANAGEMENT

## 11.1: FINITE STATE MACHINE (FSM)
A simple way to manage conversation flow using predefined states.

**Example: Pizza Ordering**
\`START -> SIZE -> TOPPING -> CONFIRM -> DONE\`

## 11.2: SLOT FILLING
Ensuring all required parameters are collected before taking an action.

| Slot | Value | Status |
| :--- | :--- | :--- |
| **Size** | Large | ✅ |
| **Topping** | Pepperoni | ✅ |
| **Address** | --- | ❌ (Required) |
`
  },
  {
    id: 'similarity',
    title: '12. Similarity Algorithms',
    content: `
# SECTION 12: SIMILARITY & MATCHING

## 12.1: COSINE SIMILARITY
Measures the cosine of the angle between two vectors.
**Formula:** $sim(A,B) = \\frac{A \\cdot B}{||A|| ||B||}$

## 12.2: LEVENSHTEIN DISTANCE
The number of edits (insert, delete, replace) to turn one string into another.
- **Example:** "kitten" -> "sitting" (Distance = 3)
`
  },
  {
    id: 'sentiment',
    title: '13. Sentiment Analysis',
    content: `
# SECTION 13: SENTIMENT ANALYSIS

Understanding the emotional tone of the user.
- **Positive:** "I love this product!"
- **Negative:** "This is the worst service ever."
- **Neutral:** "The store is open until 9 PM."

### Implementation
Can be done via lexicon-based methods (counting positive/negative words) or ML classifiers.
`
  },
  {
    id: 'tools',
    title: '16. Tools & Frameworks',
    content: `
# SECTION 16: TOOLS & FRAMEWORKS

| Category | Tools |
| :--- | :--- |
| **NLP** | spaCy, NLTK, Hugging Face |
| **Frameworks** | Rasa, Botpress, Dialogflow |
| **Deployment** | Docker, AWS, Heroku |
| **Databases** | Pinecone, Weaviate, MongoDB |
`
  },
  {
    id: 'deployment',
    title: '18. Deployment & Scaling',
    content: `
# SECTION 18: DEPLOYMENT

### Production Checklist
1. **Containerization:** Use Docker for consistent environments.
2. **Monitoring:** Track fallback rates and user satisfaction.
3. **CI/CD:** Automate testing and deployment.
4. **Scaling:** Use Load Balancers and horizontal scaling for high traffic.
`
  },
  {
    id: 'summary',
    title: '19. Algorithm Summary',
    content: `
# SECTION 19: ALGORITHM SUMMARY

| Algorithm | Purpose | Complexity |
| :--- | :--- | :--- |
| **Tokenization** | Splitting text | $O(n)$ |
| **TF-IDF** | Word scoring | $O(n \\times V)$ |
| **BERT** | Contextual embeddings | $O(n^2 \\times d)$ |
| **Naive Bayes** | Classification | $O(V \\times C)$ |
| **Transformer** | Parallel processing | $O(n^2 \\times d)$ |
`
  },
  {
    id: 'demo',
    title: '20. Interactive Demo',
    content: `
# SECTION 20: INTERACTIVE DEMO

Below is a simulated implementation of the concepts discussed. This chatbot uses a simple intent classifier and rule-based logic to demonstrate the pipeline.

### Try it out!
(The interactive component is rendered in the UI below)
`
  }
];
