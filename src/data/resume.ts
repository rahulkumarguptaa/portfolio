export const resumeData = {
  basics: {
    name: "Rahul Kumar Gupta",
    title: "Software Engineer",
    email: "rahulslg20@gmail.com",
    phone: "+91-7029606230",
    location: "Gurugram, Haryana, India",
    summary: "Software Engineer with 2+ years of experience building and optimizing large-scale banking data pipelines using PySpark, Scala, Apache Spark, and Databricks. Experienced in migrating legacy Spark workloads, developing reusable data-processing frameworks, and owning production data pipelines. Skilled in Quantexa, Azure Data Factory, Spark SQL, and Delta Lake, with a focus on performance optimization, data quality, and scalable distributed systems. Familiar with Agile methodologies and Scrum practices, collaborating with cross-functional teams to deliver reliable software solutions.",
    profiles:[
      { network: "LinkedIn", url: "https://www.linkedin.com/in/rahulkumarguptaa/", label: "LinkedIn" },
      { network: "Github", url: "https://github.com/rahulkumarguptaa", label: "Github" },
      { network: "LeetCode", url: "https://leetcode.com/u/rahulkumarguptaa/", label: "1702" },
      { network: "Codeforces", url: "https://codeforces.com/profile/rahulkumargupta", label: "1090 (Newbie)" }
    ]
  },
  experience:[
    {
      company: "Tata Consultancy Services",
      location: "Gurugram, Haryana, India",
      role: "Software Engineer - Data",
      startDate: "July 2024",
      endDate: "Present",
      bullets:[
        "Migrated a high-volume banking pipeline handling 5M+ daily transactions from legacy Scala to PySpark, optimizing joins, partitioning, and deduplication strategies to achieve a 25% reduction in execution time.",
        "Developed reusable backend frameworks and data-validation libraries using PySpark and Spark SQL, incorporating automated data-quality checks; adopted across 10+ engineering teams, reducing development effort by 20% and standardizing data-processing workflows.",
        "Solely owned the Quantexa parser upgrade from v3.1.1 to v4.4.0, resolving schema and parser changes while maintaining compatibility with existing Scala-based data-processing workflows.",
        "Engineered and owned end-to-end distributed data pipelines using Scala and Apache Spark, processing 10M+ records to support fraud detection, risk analytics, and entity resolution workflows on Quantexa in production.",
        "Designed and implemented Azure Data Factory (ADF) workflows to orchestrate Azure Databricks Notebook and JAR activities, automating the execution of PySpark and Scala-based distributed data-processing workloads"
      ]
    }
  ],
  projects:[
    {
      title: "Distributed Rate Limiter",
      type: "Backend Service",
      date: "May 2026",
      stack:["Java", "Spring Boot", "Redis", "Lua", "Docker"],
      bullets:[
        "Built a distributed rate limiter using Redis and Lua scripts for atomic request handling (∼ 1K requests/sec).",
        "Implemented the token bucket algorithm for per-user, per-endpoint throttling in real-time APIs.",
        "Designed Redis-based state management to handle concurrent requests efficiently with 10 ms latency per request.",
        "Dockerized the service with environment-based configuration, following cloud-native development practices for consistent deployment."
      ],
      url: "https://github.com/rahulkumarguptaa/rate-limiter"
    },
    {
      title: "Production — Style Patient Management Platform",
      type: "Microservices Architecture",
      date: "Feb 2026",
      stack:["Java", "Spring Boot", "gRPC", "Kafka", "Docker", "AWS", "LocalStack"],
      bullets:[
        "Designed and implemented a microservices-based backend system with Spring Boot and REST APIs.",
        "Built inter-service communication using gRPC and implemented event-driven architecture using Kafka.",
        "Developed JWT-based authentication and authorization via API Gateway for secure access control.",
        "Containerized services and deployed infrastructure using AWS (ECS, RDS, MSK), LocalStack and CloudFormation (Infrastructure as Code)."
      ],
      url: "https://github.com/rahulkumarguptaa/Patient-Management-System-Microservices-Architecture"
    },
    {
      title: "MeetAI — AI-Powered Video Conferencing Platform",
      type: "Fullstack App",
      date: "Sep 2025",
      stack:["NextJS", "React", "TailwindCSS", "OpenAI API", "Stream SDK", "Inngest", "Polar"],
      bullets:[
        "Developed an AI-powered video conferencing platform integrating OpenAI APIs for automated meeting summarization and semantic search.",
        "Implemented asynchronous background workflows using Inngest for scalable event processing.",
        "Designed real-time communication using Stream SDK with optimized frontend performance."
      ],
      url: "https://github.com/rahulkumarguptaa/meet-ai"
    }
  ],
  skills: {
    "Languages":["Python", "Scala", "Java", "TypeScript", "SQL", "C++"],
    "Backend":["Spring Boot", "REST APIs", "Microservices", "Node.js", "Kafka", "gRPC"],
    "Frontend":["Angular", "React", "Next.js"],
    "Databases":["PostgreSQL", "MongoDB", "MySQL", "Redis"],
    "Data Tools": ["PySpark", "Elasticsearch"],
    "DevOps & Tools":["Azure (Databricks, Data Factory, DevOps)", "CI/CD", "Git", "Agile"]
  },
  achievements:[
    "Ranked 174 out of 444k+ participants in TCS CodeVita Season 11."
  ],
  certifications:[
    "Microsoft: AZ-900, AZ-204",
    "Quantexa: Data Engineer",
    "Databricks: Data Engineer Associate",
    "Anthropic: Claude Certified Developer - Foundations",
    "Google Cloud: Certified Partner Specialist - Gemini Enterprise Agent Development"
  ],
  education:[
    {
      degree: "Bachelor of Engineering - Computer Science Engineering",
      institution: "UIE, Chandigarh University, Mohali, Punjab, India",
      startDate: "Aug 2020",
      endDate: "June 2024",
      score: "8.37/10"
    }
  ]
};