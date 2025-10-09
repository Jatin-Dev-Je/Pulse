import type { QuizQuestion } from "@/types/quiz";

export const aiNetworkQuiz: QuizQuestion[] = [
  {
    id: "1",
    prompt: "What is the primary function of a neural network in AI?",
    answer: "To mimic human brain functions for pattern recognition",
    choices: [
      "To mimic human brain functions for pattern recognition",
      "To store and retrieve data efficiently",
      "To perform complex mathematical calculations",
      "To manage and optimize database queries"
    ],
    explanation: "While AI systems might interact with databases, this is not the primary function of a neural network itself. Databases are typically managed by dedicated DBMS."
  },
  {
    id: "2",
    prompt: "Which of the following is NOT a type of machine learning?",
    answer: "Algorithmic Learning",
    choices: [
      "Supervised Learning", 
      "Unsupervised Learning", 
      "Reinforcement Learning", 
      "Algorithmic Learning"
    ],
    explanation: "While machine learning involves algorithms, \"Algorithmic Learning\" is not a standard category. The main types are Supervised, Unsupervised, and Reinforcement Learning."
  },
  {
    id: "3",
    prompt: "What is the purpose of activation functions in neural networks?",
    answer: "To introduce non-linearity into the network",
    choices: [
      "To initialize weights", 
      "To introduce non-linearity into the network", 
      "To store training data", 
      "To reduce computational complexity"
    ]
  },
  {
    id: "4",
    prompt: "What does the backpropagation algorithm do in neural networks?",
    answer: "Calculates gradients to adjust weights and minimize error",
    choices: [
      "Creates new neural connections", 
      "Removes unnecessary neurons", 
      "Calculates gradients to adjust weights and minimize error", 
      "Converts analog signals to digital"
    ]
  },
  {
    id: "5",
    prompt: "What is the purpose of the loss function in machine learning?",
    answer: "To measure how well the model's predictions match the actual data",
    choices: [
      "To determine when to stop training", 
      "To measure how well the model's predictions match the actual data", 
      "To allocate computational resources", 
      "To generate random inputs for testing"
    ]
  }
];