export interface ProjectItem {
  name: string;
  shortDescription: string;
  description: string;
  date?: string;
  href: string;
}

export interface WorkGroup {
  company: string;
  date: string;
  items: ProjectItem[];
}

export const castorAiWork: WorkGroup = {
  company: "Castor AI",
  date: "2026-06-01",
  items: [
    {
      name: "Website",
      shortDescription: "the main company website of Castor AI",
      description:
        "The main company website of Castor AI, presenting their AI workforce training, software and automation solutions.",
      date: "2026-06-01",
      href: "https://castorai.in/",
    },
    {
      name: "AI Fluency Test",
      shortDescription: "shows how well you work with AI tools",
      description:
        "An LLM-powered platform that creates realistic work scenarios from a resume and evaluates practical AI tool-use strategy on a 0–100 rubric.",
      date: "2026-06-01",
      href: "https://ai-fluency-test.vercel.app/",
    },
    {
      name: "Edu",
      shortDescription: "an AI proficiency platform across five domains",
      description:
        "An AI proficiency assessment platform that measures how effectively users apply AI tools across five practical domains.",
      date: "2026-06-01",
      href: "https://edu.castorai.in/",
    },
  ],
};

export const projects: ProjectItem[] = [
  {
    name: "Centroid Router",
    shortDescription: "cost aware LLM routing gateway",
    description:
      "Centroid Router is a cost aware LLM routing gateway which routes a prompt to a LLM based on its complexity.",
    date: "2026-12-01",
    href: "https://centroid-router-266562650243.us-central1.run.app/",
  },
  {
    name: "mesoGPT",
    shortDescription: "a 97.7M LLM pretrained on 1.95B tokens",
    description:
      "Implemented a 97.7M-parameter decoder-only Transformer in PyTorch and pretrained it from scratch on 1.95B tokens"
      + " using a single NVIDIA L40S GPU for 20.8 hours with a training cost of $38.7, achieving a validation BPB of 1.1509.",
    date: "2026-08-01",
    href: "https://github.com/shanthan5589/mesoGPT",
  },
  {
    name: "microGPT",
    shortDescription: "a 10.8M-parameter character-level Transformer",
    description:
      "Built a 10.8M-parameter character-level Transformer and trained the model on an NVIDIA T4 GPU with a 256-character"
      + " context window, achieving a validation loss of 1.786.",
    date: "2026-07-01",
    href: "https://github.com/shanthan5589/microGPT",
  },
  {
    name: "Event Horizon",
    shortDescription: "a RAG Q&A system for black-hole physics",
    description:
      "A retrieval-augmented Q&A system that makes black-hole physics literature easier to explore through natural-language questions.",
    date: "2026-06-01",
    href: "https://huggingface.co/spaces/shanthan5589/event-horizon",
  },
  {
    name: "Mitosis Detector",
    shortDescription: "mitosis detection in WSI patches",
    description:
      "Built a two-stage pipeline combining YOLOv8 with an EfficientNet-B2 classifier trained on hard negatives to detect"
      + " mitotic figures in histopathology patches extracted from whole-slide images across varying staining protocols.",
    date: "2026-03-01",
    href: "https://github.com/shanthan5589/mitosis-detector",
  },
  {
    name: "Mind Archive",
    shortDescription: "an AI-assisted journaling app for ideas",
    description:
      "An AI-assisted journaling app for capturing thoughts, revisiting entries, and discovering patterns and connections across ideas.",
    date: "2026-05-01",
    href: "https://archive.shanthan.dev",
  },
  {
    name: "Product Price Tracker",
    shortDescription: "an e-commerce tracker with LSTM predictions",
    description:
      "A price-intelligence tool that tracks Indian e-commerce listings, sends price-drop alerts, and predicts future prices with an LSTM model.",
    date: "2026-05-01",
    href: "https://product-price-tracker-sjlo.onrender.com",
  },
  {
    name: "House Price Prediction",
    shortDescription: "an XGBoost Kaggle pipeline in the top 300",
    description:
      "An end-to-end Kaggle regression pipeline using feature-aware preprocessing and XGBoost, reaching the public leaderboard's top 300.",
    date: "2026-01-01",
    href: "https://github.com/shanthan5589/house-price-prediction",
  },
  {
    name: "Portfolio Website",
    shortDescription: "a minimal personal website built with Next.js",
    description:
      "A fast, minimal personal website designed to present my profile, highlight current projects, and make it easy to connect.",
    date: "2026-08-01",
    href: "https://github.com/shanthan5589/shanthan",
  },
];
