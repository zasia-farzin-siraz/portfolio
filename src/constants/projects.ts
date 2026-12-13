import { personal } from "./personal";
type Project = {
  title: string;
  description: string;
  category: string;
  tech: string;
  image: string;
  confidential?: boolean;
  github?: string;
  demo?: string;
};
export const projects: Project[] = [
  {
    title: "Enterprise AI Assistant",
    category: "Machine learning",
    confidential: true,
    image: "enterprise-ai",
    tech: "LLM · RAG · MCP · SQL · API integration · NLP",
    description:
      "I’m helping build an AI assistant that lets people ask questions about structured data in everyday language. My work involves retrieval-augmented generation and connecting language models to tools through APIs.",
  },
  {
    title: "Sentiment Analysis Dashboard",
    category: "Machine learning",
    description:
      "Paste a movie review to see whether a logistic regression model reads it as positive or negative. The model uses TF-IDF features and achieved 89% accuracy in project testing.",
    tech: "Python · Streamlit · scikit-learn",
    image: "sentiment-dashboard",
    github: personal.github + "/Sentiment-Analysis-Dashboard",
    demo: "https://sentiment-analysis-dashboard-l4ltqjz5uxfrbrbfxnvv8z.streamlit.app/",
  },
  {
    title: "LifeLine",
    category: "Web",
    description:
      "A neighborhood support platform where people can request help, share resources and volunteer. Map-based matching connects requests with nearby offers.",
    tech: "React · Flask · Google Maps",
    image: "lifeline",
    github: "https://github.com/Pranto-Roy-10/LifeLine",
    demo: "https://lifeline-rlf3.onrender.com/",
  },
  {
    title: "ICU Mortality Risk Prediction",
    category: "Research",
    description:
      "My undergraduate thesis explored how a hybrid neural network could use changes in ICU patient records over time to estimate mortality risk.",
    tech: "TensorFlow · Extended LSTM · CNN",
    image: "icu",
    demo: "#experience",
  },
  {
    title: "Ford Car Price Prediction",
    category: "Machine learning",
    description:
      "Explored used Ford listings, engineered features and compared regression models using R² to estimate resale prices.",
    tech: "Python · pandas · scikit-learn",
    image: "ford-price",
    github: personal.github + "/Ford-Car-Price-Prediction",
  },
  {
    title: "Developer Portfolio",
    category: "Web",
    description:
      "A responsive portfolio with a pixel-art theme, keyboard navigation, project filters and support for reduced motion.",
    tech: "React · TypeScript · Vite",
    image: "portfolio",
    github: personal.github + "/portfolio",
    demo: "https://portfolio-9k44.vercel.app/",
  },
];
