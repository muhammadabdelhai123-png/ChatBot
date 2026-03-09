const knowledgeBase = {
    "hello": "Hello! How can I help you today?",
  "how are you": "I'm fine, thank you! How about you?",
  "what is your name": "I am ChatBot, your virtual assistant.",
  "bye": "Goodbye! Have a nice day!",
  "what is Python": "Python is a popular programming language used for web development, data science, AI, and more.",
  "what is artificial intelligence": "Artificial Intelligence (AI) is the branch of computer science that aims to create machines capable of performing tasks that normally require human intelligence.",
  "what is ai": "Artificial Intelligence is a field that enables computers to mimic human intelligence, including learning, reasoning, and problem-solving.",
  "applications of ai": "AI is used in autonomous vehicles, chatbots, healthcare diagnostics, recommendation systems, and more.",
  "what is machine learning": "Machine Learning (ML) is a subset of AI that focuses on training algorithms to learn patterns from data and make predictions or decisions.",
  "types of machine learning": "The main types of Machine Learning are Supervised Learning, Unsupervised Learning, and Reinforcement Learning.",
  "what is supervised learning": "Supervised learning is a type of ML where the algorithm is trained on labeled data to predict outcomes.",
  "what is unsupervised learning": "Unsupervised learning finds hidden patterns or structures in data without labeled responses, like clustering.",
  "what is reinforcement learning": "Reinforcement Learning trains agents to make sequences of decisions by rewarding good actions and punishing bad actions.",
  "what is deep learning": "Deep Learning (DL) is a subset of ML that uses artificial neural networks with many layers to model complex patterns in data.",
  "applications of deep learning": "DL is widely used in image recognition, speech recognition, self-driving cars, and natural language processing.",
  "what is a neural network": "A neural network is a computational model inspired by the human brain, consisting of layers of interconnected nodes called neurons.",
  "what is nlp": "Natural Language Processing (NLP) is a branch of AI that focuses on the interaction between computers and human language.",
  "applications of nlp": "NLP is used in chatbots, sentiment analysis, machine translation, speech recognition, and text summarization.",
  "what is sentiment analysis": "Sentiment Analysis is an NLP technique used to determine the emotional tone of a text, like positive, negative, or neutral.",
  "what is tokenization": "Tokenization is the process of splitting text into individual units such as words or sentences for NLP tasks.",
  "what is word embedding": "Word embedding is a technique in NLP where words are represented as numerical vectors capturing semantic meaning.",
  "what is supervised nlp": "Supervised NLP uses labeled datasets to train models for tasks like text classification and sentiment analysis.",
  "what is unsupervised nlp": "Unsupervised NLP finds patterns in text data without labels, such as clustering similar documents.",
  "difference between ai and ml": "AI is the broader concept of machines simulating human intelligence, while ML is a subset of AI focused on learning from data.",
  "difference between ml and deep learning": "ML uses traditional algorithms to learn patterns, while Deep Learning uses multi-layer neural networks to model complex patterns.",
  "examples of ml algorithms": "Common ML algorithms include Linear Regression, Decision Trees, Random Forests, K-Nearest Neighbors, and Support Vector Machines.",
  "examples of deep learning models": "Popular Deep Learning models include Convolutional Neural Networks (CNNs), Recurrent Neural Networks (RNNs), and Transformers.",
  "what is reinforcement learning example": "An example of Reinforcement Learning is training a robot to navigate a maze by rewarding reaching the goal and punishing collisions.",
  "how does supervised learning work": "In supervised learning, a model is trained on input-output pairs to learn a mapping from features to labels.",
  "how does unsupervised learning work": "In unsupervised learning, the algorithm finds structure in unlabeled data, such as grouping similar items in clusters.",
  "what is chatbot": "A chatbot is an AI program that simulates human conversation through text or voice interactions.",
  "how does nlp work": "NLP works by converting human language into structured data that algorithms can process, using techniques like tokenization, parsing, and embedding.",
  "what is transfer learning": "Transfer Learning is a technique where a pre-trained model is fine-tuned on a new task to improve performance and reduce training time.",
  "what is supervised learning example": "A supervised learning example is predicting house prices based on features like size, location, and number of rooms.",
  "what is unsupervised learning example": "An unsupervised learning example is grouping customers into segments based on purchasing behavior."
};
function sendMessage(msg=null) {
    let message = msg || userInput.value.trim();
    if(message === "") return;

    addMessage(message, "user-msg");

   
    let response = knowledgeBase[message] || "Sorry, I don't know the answer to that.";

    addMessageWithIcon(response, "bot-msg");

    userInput.value = "";
    chatBox.scrollTop = chatBox.scrollHeight;
}


function addMessage(message, className) {
    const p = document.createElement("p");
    p.textContent = message;
    p.className = className;
    chatBox.appendChild(p);
}


function addMessageWithIcon(message, className) {
    const p = document.createElement("p");
    p.className = className;

    const img = document.createElement("img");
    img.src = "https://cdn-icons-png.flaticon.com/512/4712/4712027.png"; 

    const span = document.createElement("span");
    span.textContent = message;

    p.appendChild(img);
    p.appendChild(span);
    chatBox.appendChild(p);
}


function clearChat() {
    chatBox.innerHTML = "";
}
questionSelect.addEventListener("change", function() {
    if(this.value !== "") {
        sendMessage(this.value);
        this.value = "";
    }
});
userInput.addEventListener("keypress", function(e) {
    if(e.key === "Enter") {
        sendMessage();
    }
});