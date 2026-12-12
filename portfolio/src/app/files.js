export const projects = [
  [
    "bhAIya",
    "I built a local recommendation engine for shopkeepers. Customers can search a store’s inventory with a photo or a description. Mistral 7B and LLaVA Vision match the query to products in stock.",
    "Python · React · PyTorch · FastAPI · Redis",
    "https://github.com/Exterminator11/newBhaiya",
  ],
  [
    "Artemis",
    "A two-stage detection system for zero-day attacks. I combined XGBoost, Local Outlier Factor and Isolation Forest to detect unusual network activity, reaching 80% accuracy in real-world testing.",
    "Python · Electron · Machine learning",
    "https://github.com/Exterminator11/Artemis",
  ],
  [
    "Universal Lies",
    "We studied how hallucinations appear inside three families of language models. Our probes detected hallucinations with up to 0.85 AUC.",
    "Mechanistic interpretability · TruthfulQA",
    "https://github.com/Exterminator11/hallucinations_arc",
  ],
  [
    "Analyz",
    "A VS Code assistant that explains algorithm complexity, draws flowcharts and translates code across 74 languages.",
    "Mistral · LangChain · TypeScript",
    "https://github.com/srujan-landeri/Analyz-VSCode-Extension-Demo",
  ],
  [
    "N.O.V.A.S",
    "A browser extension that flags deceptive design patterns using OCR, a classifier and a crowdsourced database.",
    "Python · Chromium · FastAPI",
    "https://github.com/srujan-landeri/N.O.V.A.S",
  ],
  [
    "InHouse LLM",
    "An offline tool for summarizing documents and asking questions about them using a knowledge graph and quantized local models.",
    "Python · Streamlit · Transformers",
    "https://github.com/Exterminator11/InhouseLLM",
  ],
  [
    "Kaggle notebooks",
    "My experiments with image classification, text generation and recommendation models.",
    "Python · Deep learning",
    "https://www.kaggle.com/exterminator11",
  ],
];

export const jobs = [
  [
    "Acentra Health",
    "Associate AI/ML Engineer · Aug 2026 – present",
    "AI Engineer Intern · May – Aug 2026",
    "I built an MCP server connecting Playwright with GitHub Copilot agents. The QA team improved test creation efficiency by 50%.",
    "I used AWS Textract and Strands agents to help clinicians fill out treatment authorization forms. I also built a framework for evaluating agents and retrieval pipelines in real time with Amazon Bedrock AgentCore.",
  ],
  [
    "SolvusAI",
    "AI/ML Engineer · Oct 2024 – Apr 2025",
    "",
    "I built a retrieval framework that cut processing time by 40% and a cache using Annoy that reduced LLM query costs by 20%.",
    "I also built Redis search with response times under 100 ms and cut deployment time in half using Docker, GitHub Actions and AWS.",
  ],
  [
    "Xfusion Technologies",
    "Product Engineer Intern · Apr – Jul 2024",
    "",
    "I built a reusable time-series forecasting module with PyCaret and Statsmodels, and added permutation importance to the evaluation workflow.",
  ],
  [
    "Open source",
    "Hacktoberfest 2023 · Top 10% of contributors",
    "",
    "I built an OpenAPI parser for DocsGPT and four production crawlers for AllThePlaces.",
  ],
];

export const papers = [
  [
    "Emergent Misalignment in Vision-Language Models",
    "2026 · Research report",
    "Rachit Das and Aalekh Bukhariya",
    "After we fine-tuned Qwen2.5-VL on risky financial advice, misalignment on safety-sensitive VLGuard requests rose from 3.5% to 28.0% for the 3B model and from 3.0% to 19.6% for 7B.",
    "https://drive.google.com/file/d/1x36FgGEPKUXHPvhrIlzVpZ630abBt4Ss/view?usp=drivesdk",
  ],
  [
    "Universal Lies",
    "2026 · Independent study",
    "Rachit Das and Aalekh Bukhariya",
    "We analyzed hidden states, attention patterns and neuron ablations in Qwen, Llama and Mistral on TruthfulQA. Linear probes detected hallucinations with up to 0.85 AUC.",
    "https://drive.google.com/file/d/15as3OdDgL8enGjfb7sfxE2mcPmcyxxk2/view?usp=sharing",
  ],
  [
    "A Novel Approach for Zero-Day Attack Detection and Prevention",
    "2023 · SCOPE Journal · pp. 1640–1649",
    "Jyoshna Bejjam, Rachit Das, Ankur Banerjee, Srujan Landeri, Mohammad Arshad Ali and Nikhil Guru Venkatesh",
    "",
    "https://scope-journal.com/published_paper/508/A+Novel+Approach+for+Zero-Day+Attack+Detection+and+Prevention",
  ],
];

export const links = {
  Email: "mailto:rachit1031@gmail.com",
  GitHub: "https://github.com/Exterminator11",
  LinkedIn: "https://www.linkedin.com/in/rachit-das-0a7714232/",
  Blog: "https://medium.com/@rachit1031",
  Resume: "/Rachit-Das.pdf",
};

export const about = {
  name: "Rachit Das",
  description:
    "I’m an Associate AI/ML Engineer at Acentra Health. I build tools for clinicians and QA teams, and study why language models hallucinate or give unsafe advice.",
  education: [
    {
      school: "George Washington University",
      degree:
        "M.S. Computer Science, Machine Intelligence and Cognition · Expected May 2027 · GPA 3.78/4.0",
    },
    {
      school: "Keshav Memorial Institute of Technology",
      degree:
        "B.Tech. Computer Science, AI and Machine Learning · June 2025 · GPA 3.6/4.0",
    },
  ],
  skills: [
    "Python",
    "Java",
    "C++",
    "TypeScript",
    "PyTorch",
    "TensorFlow",
    "Hugging Face",
    "scikit-learn",
    "FastAPI",
    "AWS",
    "Docker",
    "Redis",
    "MongoDB",
  ],
  achievements:
    "I’ve won three national hackathons and contributed to DocsGPT and AllThePlaces.",
};
