export const portfolioData = {
  personalInfo: {
    name: "Muhammad Shafi",
    eyebrow: "DATA ANALYST • DATA SCIENTIST",
    title: "Turning Data Into Clear, Actionable Insights.",
    subtitle: "I’m Muhammad Shafi, a data-focused professional passionate about transforming complex datasets into meaningful insights, visual stories, and data-driven decisions.",
    email: "shafi20@gmail.com",
    github: "https://github.com/mshafi-data", // Placeholder
    linkedin: "https://linkedin.com/in/mshafi-data", // Placeholder
    resumeUrl: "#", // Mock placeholder
  },
  
  about: {
    statement: "Curious about data. Focused on finding what it means.",
    description: "I am a dedicated Data Analyst and Data Scientist with a passion for turning messy, complex data into structured, actionable intelligence. I specialize in identifying patterns, training predictive models, and building interactive dashboards that help businesses make strategic decisions. With a solid foundation in statistics and hands-on expertise in Python, SQL, and Power BI, I love bridging the gap between raw data and high-impact business outcomes.",
    cards: [
      {
        title: "Data Analysis",
        description: "Scrutinizing large numbers and tables to identify core trends, anomalies, and performance drivers.",
        accentColor: "green", // maps to accentGreenBg
      },
      {
        title: "Data Visualization",
        description: "Creating interactive dashboards and reports that make data speak to technical and non-technical stakeholders.",
        accentColor: "purple", // maps to accentPurpleBg
      },
      {
        title: "Business Intelligence",
        description: "Aligning analytics with organizational goals to boost efficiency, track KPIs, and improve bottom-line ROI.",
        accentColor: "blue", // maps to accentBlueBg
      }
    ]
  },
  
  skills: [
    {
      category: "Data Analysis",
      skills: ["Python", "Pandas", "NumPy", "SQL", "Excel"]
    },
    {
      category: "Visualization",
      skills: ["Power BI", "Matplotlib", "Seaborn", "Data Visualization"]
    },
    {
      category: "Machine Learning",
      skills: ["Scikit-learn", "Regression", "Classification", "Model Evaluation"]
    },
    {
      category: "Other",
      skills: ["Statistics", "Data Cleaning", "Exploratory Data Analysis", "Business Intelligence"]
    }
  ],
  
  projects: [
    {
      id: "customer-churn",
      title: "Customer Churn Analysis",
      category: "Data Analysis",
      technologies: ["Python", "Pandas", "NumPy", "SQL", "Power BI"],
      description: "Analyzed customer behavior and subscription patterns to identify the major factors contributing to customer churn.",
      keyInsight: "Customers with shorter subscription periods and lower engagement showed significantly higher churn risk.",
      github: "https://github.com/mshafi-data/customer-churn",
      demo: "https://mshafi-data.github.io/customer-churn",
      visualType: "kpi-grid",
      details: {
        problem: "A subscription service was experiencing a high annual churn rate of 18%, causing revenue contraction and increasing customer acquisition costs.",
        approach: "Extracted and prepared transaction datasets using SQL database queries. Built cohort analysis tables and engineered customer engagement indicators in Python. Trained a classification model to calculate risk probabilities, and visualized risk groups in a Power BI dashboard.",
        results: "Revealed that customers with less than 3 months tenure and no login in 14 days have a 78% churn probability. Recommended targeted onboarding email sequences that reduced pilot group churn by 12%."
      }
    },
    {
      id: "sales-dashboard",
      title: "Sales Performance Dashboard",
      category: "Power BI",
      technologies: ["Power BI", "SQL", "Excel"],
      description: "Built an interactive dashboard to monitor sales performance, regional trends, product performance, and monthly revenue.",
      keyInsight: "Identified high-performing product categories and seasonal changes in revenue.",
      github: "https://github.com/mshafi-data/sales-performance",
      demo: "#",
      visualType: "bar-chart",
      details: {
        problem: "Executive management lacked a central dashboard to monitor real-time sales KPI thresholds and regional trends, leading to delayed inventory refills.",
        approach: "Designed a star-schema database model, grouping historical transaction tables. Created automated ETL pipelines inside Power Query. Formulated custom DAX measures for Year-to-Date (YTD) sales, Month-on-Month (MoM) variance, and rolling quarterly margins.",
        results: "Deployed a multi-page interactive dashboard with drill-down views. Removed the need for manual reports, saving the operations team 15+ hours weekly, and highlighted a 4.5% margin leak in shipping."
      }
    },
    {
      id: "ecommerce-analysis",
      title: "E-Commerce Transaction Study",
      category: "SQL + Python",
      technologies: ["SQL", "Python", "Pandas", "Matplotlib"],
      description: "Explored e-commerce transaction data to understand customer purchasing behavior, revenue trends, and product performance.",
      keyInsight: "Customer purchasing frequency peaks during specific holiday intervals, presenting optimal marketing windows.",
      github: "https://github.com/mshafi-data/ecommerce-analysis",
      demo: "#",
      visualType: "line-chart",
      details: {
        problem: "Marketing campaigns suffered from low conversion rates due to untargeted scheduling and generic recommendations.",
        approach: "Analyzed over 500,000 transaction rows using SQL window functions. Conducted cohort retention analysis and User Recency, Frequency, Monetary (RFM) segmentation in Python to categorize customer spend behaviors.",
        results: "Identified high-value cohorts contributing to 70% of total revenue. Outlined specific day-of-week purchase surges, enabling marketing to time campaigns, boosting conversions by 18%."
      }
    },
    {
      id: "house-price",
      title: "House Price Prediction Model",
      category: "Machine Learning",
      technologies: ["Python", "Pandas", "NumPy", "Scikit-learn"],
      description: "Developed a regression model to estimate house prices using property characteristics and historical data.",
      keyInsight: "Square footage and neighborhood ratings are the strongest predictors of housing valuation.",
      github: "https://github.com/mshafi-data/house-price-prediction",
      demo: "#",
      visualType: "scatter-plot",
      details: {
        problem: "Local real estate agents spent significant hours manually pricing properties, resulting in inconsistent valuations and slow listings.",
        approach: "Cleaned residential listing data, corrected skewed numeric features using log transformations, and encoded geographical categories. Trained Linear Regression, Ridge, and Random Forest models, optimizing hyperparameters using Grid Search cross-validation.",
        results: "The optimized Random Forest model achieved an R-squared of 0.89 and a Mean Absolute Error of $12,400. Deployed as a script that generates real-time estimations from inputs."
      }
    },
    {
      id: "netflix-analysis",
      title: "Netflix Content Catalog EDA",
      category: "Exploratory Data Analysis",
      technologies: ["Python", "Pandas", "Matplotlib", "Seaborn"],
      description: "Explored Netflix's content catalog to identify trends across genres, countries, release years, and content types.",
      keyInsight: "Documentaries and international TV shows have seen the sharpest increase in catalog share over the last decade.",
      github: "https://github.com/mshafi-data/netflix-content-analysis",
      demo: "#",
      visualType: "donut-chart",
      details: {
        problem: "Independent media producers wanted to understand Netflix's acquisition direction to guide pitch proposals.",
        approach: "Performed thorough data cleansing, parsing multi-valued string variables (cast, directors, listing categories). Conducted timeline trend analysis, country contribution counts, and rating distributions using Matplotlib and Seaborn.",
        results: "Mapped out Netflix's pivot from films to episodic series and international markets since 2016, providing content makers with visual validation for target pitches."
      }
    }
  ],
  
  experience: [
    {
      role: "Data Analyst Intern",
      company: "ABC Analytics",
      duration: "2025 – 2026",
      location: "Remote / Lahore",
      description: "Worked with structured datasets to clean, analyze, visualize, and communicate insights using Python, SQL, and Power BI.",
      bullets: [
        "Identified, parsed, and merged raw transaction tables, reducing data anomalies by 15%.",
        "Designed and maintained 8+ dynamic Power BI reports used by sales and operations departments.",
        "Automated weekly status updates using Python script configurations, saving the analyst team 4 hours of manual reports weekly."
      ]
    },
    {
      role: "Graduate Research Assistant",
      company: "University Data Lab",
      duration: "2024 – 2025",
      location: "Lahore, Pakistan",
      description: "Assisted professors in data collation, statistical preprocessing, and predictive model evaluation for publication.",
      bullets: [
        "Scraped, structured, and managed survey datasets containing over 10,000 entries.",
        "Performed ANOVA, correlation analysis, and regression tests using statsmodels and SciPy in Python.",
        "Created professional academic visualizations of distributions and trend plots using Seaborn."
      ]
    }
  ],
  
  education: [
    {
      degree: "Bachelor of Science in Computer Science",
      specialization: "Data Science Specialization",
      institution: "University Name (e.g. University of Lahore)",
      duration: "2022 – 2026",
      details: "Completed core course units in Applied Statistics, Database Management Systems, Data Warehousing, Machine Learning, and Exploratory Data Analysis. Achieved a GPA of 3.8/4.0."
    }
  ],
  
  certifications: [
    {
      name: "Google Data Analytics Professional Certificate",
      issuer: "Google / Coursera",
      year: "2025",
      link: "#"
    },
    {
      name: "Microsoft Power BI Data Analyst (PL-300)",
      issuer: "Microsoft",
      year: "2025",
      link: "#"
    },
    {
      name: "Python for Data Science",
      issuer: "IBM / Coursera",
      year: "2024",
      link: "#"
    },
    {
      name: "SQL for Data Analysis",
      issuer: "Udacity",
      year: "2024",
      link: "#"
    },
    {
      name: "Machine Learning Specialization",
      issuer: "Stanford / Coursera",
      year: "2024",
      link: "#"
    }
  ]
};
