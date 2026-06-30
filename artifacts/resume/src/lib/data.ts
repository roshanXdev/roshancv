export const resumeData = {
  personalInfo: {
    name: "ROSHAN SINGH",
    roles: ["Software Engineer", "Machine Learning Specialist", "Data Engineer"],
    email: "roshansinghofficial1@email.com",
    phone: "6299307396",
    linkedin: "https://linkedin.com/in/roshan-singh-cs/",
    github: "https://github.com/roshanXdev"
  },
  education: [
    { qualification: "B.Tech Computer Science Engineering", institution: "Central University of Haryana", score: "7.4 CGPA", year: "2025" },
    { qualification: "Class XII", institution: "A.S. College, BKJ", score: "81%", year: "2019" },
    { qualification: "Class X", institution: "M D J Pub. Sch.", score: "93%", year: "2017" }
  ],
  coreExpertise: [
    { category: "Programming", skills: "Python (pandas, numpy, scipy, sklearn, statsmodels, matplotlib, seaborn), SQL, C++" },
    { category: "Software Engineering & MLOps", skills: "Scalable Data Pipelines, AWS, Docker, CI/CD, Model Deployment, Reproducibility" },
    { category: "Machine Learning", skills: "Supervised & Unsupervised Learning, Feature Engineering, Predictive Modeling, Optimization" },
    { category: "GenAI & LLMs", skills: "Prompt Engineering, RAG Systems, Vector Databases, Embeddings, LangChain, LLM Evaluation" },
    { category: "Advanced Analytics", skills: "Statistical Inference, Hypothesis Testing, Time-Series Forecasting, Econometrics, Risk Modeling" },
    { category: "Databases", skills: "MySQL, PostgreSQL, Data Warehousing, Complex SQL Query Optimization" }
  ],
  experience: [
    {
      title: "Data Science Intern",
      company: "EduLyt India",
      points: [
        "Designed computationally intensive predictive models for academic analytics, simulating real-world customer segmentation workflows and improving forecasting accuracy by 25%.",
        "Engineered deterministic data pipelines capable of processing daily ingestion to modeling, ensuring 100% data reproducibility and integrity across all environments.",
        "Built end-to-end Python workflows leveraging Pandas, NumPy, and Scikit-learn, reducing model training and execution time by 40%.",
        "Created automated insight extraction frameworks, saving operational teams 15+ hours of manual reporting per week and boosting overall efficiency."
      ]
    },
    {
      title: "DevOps & Data Engineering Intern",
      company: "Ex Square Solution India",
      points: [
        "Architected CI/CD pipelines and scalable AWS cloud infrastructure, driving a 40% improvement in deployment efficiency and reducing infrastructure costs by 15%.",
        "Automated robust data ingestion workflows across 10+ data sources, ensuring highly reproducible ML experimentation and maintaining 99.9% system uptime.",
        "Implemented comprehensive monitoring systems for performance benchmarking, decreasing unexpected system downtime and debugging time by 20%."
      ]
    }
  ],
  aiTraining: [
    "Designed 50+ advanced algorithmic and data science problems simulating complex telecom, finance, and e-commerce workflows requiring multi-stage reasoning and computational analysis.",
    "Created deterministic ML environments with fixed seeds, ensuring 100% reproducible test outputs for AI evaluation.",
    "Developed end-to-end analytical case studies covering feature engineering, modeling, and validation, adopted for large-scale technical assessments.",
    "Validated solutions using statistical rigor and automated Python-based verification frameworks, reducing logic error rates by 30%.",
    "Constructed logic and reasoning chains integrating statistical inference and mathematical optimization for ML agents."
  ],
  projects: [
    {
      id: "financial-risk",
      title: "Financial Risk Assessment Model",
      tagline: "ML-based credit risk scoring with ensemble methods",
      description: "Developed an ML-based risk scoring engine integrating logistic regression and gradient boosting, improving overall classification precision by 22% and significantly reducing false positives.",
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=900&q=80",
      tags: ["Machine Learning", "Risk Modeling", "Python", "Ensemble Methods"],
      color: "#3b82f6",
      keyMetrics: [
        { label: "Precision Improvement", value: "+22%", sub: "Classification accuracy" },
        { label: "False Positive Reduction", value: "~40%", sub: "Fewer incorrect flags" },
        { label: "Training Data Points", value: "500K+", sub: "Historical credit records" },
        { label: "Model Latency", value: "<50ms", sub: "Real-time scoring" }
      ],
      overview: "A production-grade risk scoring system designed to assess borrower creditworthiness using a two-stage ensemble pipeline. The model combines the interpretability of logistic regression with the predictive power of gradient boosting (XGBoost/LightGBM), achieving a significant lift over a baseline scorecard approach. The system ingests raw financial features—payment history, debt-to-income ratio, credit utilization, derogatory marks—and outputs a calibrated risk score between 0 and 1000.",
      techStack: [
        { layer: "Data Ingestion", tools: "Pandas, SQLAlchemy, PostgreSQL" },
        { layer: "Feature Engineering", tools: "Scikit-learn Pipelines, FeatureTools" },
        { layer: "Modeling", tools: "Logistic Regression, XGBoost, LightGBM" },
        { layer: "Evaluation", tools: "AUC-ROC, KS Statistic, PSI" },
        { layer: "Deployment", tools: "FastAPI, Docker, AWS EC2" },
        { layer: "Monitoring", tools: "MLflow, Evidently AI" }
      ],
      modelComparison: [
        { model: "Baseline Scorecard", auc: 0.71, precision: 0.68, recall: 0.65, f1: 0.66 },
        { model: "Logistic Regression", auc: 0.79, precision: 0.75, recall: 0.72, f1: 0.73 },
        { model: "Gradient Boosting", auc: 0.87, precision: 0.84, recall: 0.81, f1: 0.82 },
        { model: "Ensemble (Final)", auc: 0.91, precision: 0.90, recall: 0.86, f1: 0.88 }
      ],
      performanceChart: [
        { name: "Baseline", precision: 68, recall: 65, f1: 66 },
        { name: "Logistic Reg.", precision: 75, recall: 72, f1: 73 },
        { name: "Grad. Boost", precision: 84, recall: 81, f1: 82 },
        { name: "Ensemble", precision: 90, recall: 86, f1: 88 }
      ],
      featureImportance: [
        { feature: "Payment History", importance: 35 },
        { feature: "Credit Utilization", importance: 28 },
        { feature: "Debt-to-Income", importance: 18 },
        { feature: "Account Age", importance: 12 },
        { feature: "Derogatory Marks", importance: 7 }
      ],
      pipeline: [
        { step: "01", name: "Data Ingestion", desc: "Pull raw credit bureau data via SQL + API connectors" },
        { step: "02", name: "Feature Engineering", desc: "52 derived features including WoE binning and interaction terms" },
        { step: "03", name: "Model Training", desc: "Stratified K-Fold CV with hyperparameter tuning via Optuna" },
        { step: "04", name: "Ensemble Stacking", desc: "Meta-learner combines base model probability outputs" },
        { step: "05", name: "Calibration", dest: "Platt scaling for well-calibrated probability outputs" },
        { step: "06", name: "Deployment", desc: "Containerized FastAPI endpoint on AWS EC2 with auto-scaling" }
      ]
    },
    {
      id: "fraud-detection",
      title: "Fraud Detection System",
      tagline: "Real-time anomaly detection at transaction scale",
      description: "Built a highly scalable anomaly detection pipeline capable of processing large-scale transaction datasets using ensemble learning and statistical outlier detection, achieving a 94% fraud identification rate.",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=900&q=80",
      tags: ["Anomaly Detection", "Ensemble Learning", "Real-Time", "AWS"],
      color: "#ef4444",
      keyMetrics: [
        { label: "Fraud Detection Rate", value: "94%", sub: "True positive rate" },
        { label: "Transactions/Second", value: "10K+", sub: "Throughput capacity" },
        { label: "False Alarm Rate", value: "0.8%", sub: "False positive rate" },
        { label: "Avg. Detection Time", value: "12ms", sub: "Per transaction" }
      ],
      overview: "A multi-layered fraud detection architecture designed to catch financial fraud in near real-time across diverse transaction types. The system uses an ensemble of statistical and ML-based detectors: Isolation Forest for novelty detection, DBSCAN for cluster-based outlier identification, and a supervised gradient boosted classifier trained on labeled fraud patterns. A rule-engine pre-filter handles known fraud signatures before reaching the ML layer, dramatically reducing compute load.",
      techStack: [
        { layer: "Stream Ingestion", tools: "Apache Kafka, AWS Kinesis" },
        { layer: "Pre-filter Rules", tools: "Drools Rule Engine, Python" },
        { layer: "Anomaly Detection", tools: "Isolation Forest, DBSCAN, sklearn" },
        { layer: "Supervised Layer", tools: "XGBoost, imbalanced-learn (SMOTE)" },
        { layer: "Infrastructure", tools: "AWS Lambda, Docker, Kubernetes" },
        { layer: "Alerting", tools: "Prometheus, Grafana, PagerDuty" }
      ],
      modelComparison: [
        { model: "Rule Engine Only", auc: 0.72, precision: 0.70, recall: 0.61, f1: 0.65 },
        { model: "Isolation Forest", auc: 0.81, precision: 0.78, recall: 0.74, f1: 0.76 },
        { model: "DBSCAN + Rules", auc: 0.84, precision: 0.82, recall: 0.79, f1: 0.80 },
        { model: "Full Ensemble", auc: 0.97, precision: 0.95, recall: 0.94, f1: 0.94 }
      ],
      performanceChart: [
        { name: "Rules Only", precision: 70, recall: 61, f1: 65 },
        { name: "Isolation Forest", precision: 78, recall: 74, f1: 76 },
        { name: "DBSCAN+Rules", precision: 82, recall: 79, f1: 80 },
        { name: "Full Ensemble", precision: 95, recall: 94, f1: 94 }
      ],
      featureImportance: [
        { feature: "Transaction Velocity", importance: 32 },
        { feature: "Geo Anomaly Score", importance: 25 },
        { feature: "Merchant Category", importance: 19 },
        { feature: "Amount Deviation", importance: 14 },
        { feature: "Device Fingerprint", importance: 10 }
      ],
      pipeline: [
        { step: "01", name: "Stream Ingestion", desc: "Kafka consumers ingest 10K+ transactions/sec from multiple sources" },
        { step: "02", name: "Rule Pre-filter", desc: "Known fraud patterns caught instantly via Drools rule engine" },
        { step: "03", name: "Feature Extraction", desc: "40+ behavioral and contextual features computed in real-time" },
        { step: "04", name: "Anomaly Scoring", desc: "Isolation Forest and DBSCAN compute unsupervised outlier scores" },
        { step: "05", name: "Supervised Classification", desc: "XGBoost classifier trained on SMOTE-balanced labeled fraud data" },
        { step: "06", name: "Alert & Action", desc: "High-score transactions flagged for review or auto-blocked" }
      ]
    },
    {
      id: "timeseries-forecast",
      title: "Time-Series Forecasting Engine",
      tagline: "LSTM deep learning for 5-year financial data prediction",
      description: "Implemented an LSTM-based deep learning forecasting engine, achieving 89% directional accuracy on large-scale financial datasets spanning over 5 years.",
      image: "https://images.unsplash.com/photo-1642790106117-e829e14a795f?w=900&q=80",
      tags: ["Deep Learning", "LSTM", "Time-Series", "TensorFlow"],
      color: "#10b981",
      keyMetrics: [
        { label: "Directional Accuracy", value: "89%", sub: "Up/down prediction" },
        { label: "Dataset Coverage", value: "5+ Years", sub: "Historical financial data" },
        { label: "MAPE Score", value: "3.2%", sub: "Mean absolute % error" },
        { label: "Forecast Horizon", value: "30 Days", sub: "Rolling prediction window" }
      ],
      overview: "A multi-variate LSTM-based time series forecasting system built to predict financial instrument prices and trends across a 5-year historical window. The architecture uses a stacked bidirectional LSTM with attention mechanism, trained using walk-forward validation to prevent data leakage. Multiple input features—OHLCV data, technical indicators (RSI, MACD, Bollinger Bands), and macro-economic signals—are fed into the model after careful normalization and lag-feature engineering.",
      techStack: [
        { layer: "Data Pipeline", tools: "Pandas, yFinance API, TA-Lib" },
        { layer: "Feature Engineering", tools: "Rolling windows, Lag features, TA indicators" },
        { layer: "Deep Learning", tools: "TensorFlow 2.x, Keras, Bidirectional LSTM" },
        { layer: "Training", tools: "Walk-Forward CV, Early Stopping, Adam optimizer" },
        { layer: "Evaluation", tools: "MAPE, RMSE, Directional Accuracy, Sharpe Ratio" },
        { layer: "Visualization", tools: "Matplotlib, Plotly, Jupyter Notebooks" }
      ],
      modelComparison: [
        { model: "Naive Baseline", auc: 0.51, precision: 0.51, recall: 0.50, f1: 0.50 },
        { model: "ARIMA", auc: 0.63, precision: 0.65, recall: 0.62, f1: 0.63 },
        { model: "Prophet", auc: 0.71, precision: 0.72, recall: 0.70, f1: 0.71 },
        { model: "Bi-LSTM + Attn", auc: 0.89, precision: 0.89, recall: 0.88, f1: 0.88 }
      ],
      performanceChart: [
        { name: "Naive", precision: 51, recall: 50, f1: 50 },
        { name: "ARIMA", precision: 65, recall: 62, f1: 63 },
        { name: "Prophet", precision: 72, recall: 70, f1: 71 },
        { name: "Bi-LSTM", precision: 89, recall: 88, f1: 88 }
      ],
      featureImportance: [
        { feature: "Price Momentum (20d)", importance: 30 },
        { feature: "RSI (14)", importance: 24 },
        { feature: "Volume Trend", importance: 20 },
        { feature: "MACD Signal", importance: 16 },
        { feature: "Macro Indicators", importance: 10 }
      ],
      pipeline: [
        { step: "01", name: "Data Collection", desc: "5+ years OHLCV data via yFinance API with auto-refresh" },
        { step: "02", name: "Feature Engineering", desc: "30+ technical indicators + macro-economic lag features" },
        { step: "03", name: "Sequence Preparation", desc: "60-day sliding window sequences with normalization" },
        { step: "04", name: "Model Architecture", desc: "Stacked Bidirectional LSTM (128→64 units) + Attention layer" },
        { step: "05", name: "Walk-Forward Training", desc: "Expanding window CV to prevent look-ahead bias" },
        { step: "06", name: "Forecast Output", desc: "30-day rolling directional + price-level predictions" }
      ]
    },
    {
      id: "llm-evaluation",
      title: "LLM Evaluation Framework",
      tagline: "Structured prompt evaluation for reasoning accuracy",
      description: "Designed structured prompt evaluation workflows to test reasoning accuracy and response consistency, improving AI output reliability by 35% across 5,000+ test cases.",
      image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=900&q=80",
      tags: ["LLMs", "Evaluation", "LangChain", "Prompt Engineering"],
      color: "#a855f7",
      keyMetrics: [
        { label: "Reliability Improvement", value: "+35%", sub: "AI output consistency" },
        { label: "Test Cases Executed", value: "5,000+", sub: "Across all domains" },
        { label: "Evaluation Dimensions", value: "8", sub: "Scoring categories" },
        { label: "Logic Error Reduction", value: "30%", sub: "Automated verification" }
      ],
      overview: "A systematic LLM evaluation framework designed to benchmark reasoning accuracy, factual consistency, and response reliability across diverse prompt categories. The system defines structured evaluation rubrics across 8 dimensions—logical coherence, factual accuracy, instruction following, chain-of-thought validity, output format compliance, edge-case handling, multi-step reasoning, and mathematical correctness. Automated Python-based verifiers score each response deterministically, enabling reproducible benchmarking across model versions.",
      techStack: [
        { layer: "Orchestration", tools: "LangChain, Python, Pydantic" },
        { layer: "Model Interfaces", tools: "OpenAI API, Anthropic Claude, Ollama" },
        { layer: "Evaluation Engine", tools: "Custom Python verifiers, regex + AST validators" },
        { layer: "Test Case Design", tools: "Structured prompts, deterministic seeds, fixed contexts" },
        { layer: "Scoring & Analytics", tools: "Pandas, Matplotlib, Jupyter" },
        { layer: "Storage", tools: "PostgreSQL, JSON result store, MLflow experiments" }
      ],
      modelComparison: [
        { model: "GPT-3.5 Turbo", auc: 0.71, precision: 0.72, recall: 0.69, f1: 0.70 },
        { model: "GPT-4", auc: 0.85, precision: 0.86, recall: 0.84, f1: 0.85 },
        { model: "Claude 3 Sonnet", auc: 0.88, precision: 0.88, recall: 0.87, f1: 0.87 },
        { model: "After Prompt Opt.", auc: 0.95, precision: 0.96, recall: 0.94, f1: 0.95 }
      ],
      performanceChart: [
        { name: "GPT-3.5", precision: 72, recall: 69, f1: 70 },
        { name: "GPT-4", precision: 86, recall: 84, f1: 85 },
        { name: "Claude 3", precision: 88, recall: 87, f1: 87 },
        { name: "Optimized", precision: 96, recall: 94, f1: 95 }
      ],
      featureImportance: [
        { feature: "Logical Coherence", importance: 28 },
        { feature: "Instruction Following", importance: 24 },
        { feature: "Multi-step Reasoning", importance: 20 },
        { feature: "Factual Accuracy", importance: 16 },
        { feature: "Format Compliance", importance: 12 }
      ],
      pipeline: [
        { step: "01", name: "Test Case Authoring", desc: "50+ structured prompts per domain with deterministic expected outputs" },
        { step: "02", name: "Prompt Templating", desc: "LangChain prompt templates with variable injection and formatting" },
        { step: "03", name: "Model Execution", desc: "Parallel inference across multiple LLM endpoints with rate-limiting" },
        { step: "04", name: "Automated Scoring", desc: "Python verifiers check logical chains, math, and format compliance" },
        { step: "05", name: "Failure Analysis", desc: "Cluster failure modes by category and generate targeted fix prompts" },
        { step: "06", name: "Iteration & Report", desc: "Iterative prompt optimization loop with delta reporting" }
      ]
    }
  ],
  achievements: [
    "Solved 500+ algorithmic and data structure problems across coding platforms, demonstrating top-tier computational reasoning and software engineering fundamentals.",
    "Developed 10+ production-grade Machine Learning and software systems resulting in measurable business impact and optimized workflows.",
    "Built a strong academic and practical foundation in mathematical optimization, probabilistic modeling, and scalable software architecture."
  ]
};

export type Project = typeof resumeData.projects[number];
