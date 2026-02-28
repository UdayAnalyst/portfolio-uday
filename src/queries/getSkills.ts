// queries/getSkills.ts
// Static skills data for Uday Pandey

import { Skill } from '../types';

export async function getSkills(): Promise<Skill[]> {
  return [
    // Programming Languages
    { name: "Python", category: "Programming", description: "Primary language for data analysis, ML modeling, automation, and scripting", icon: "FaPython" },
    { name: "SQL", category: "Programming", description: "Advanced querying, data extraction, joins, and database management", icon: "SiPostgresql" },
    { name: "R", category: "Programming", description: "Statistical computing, data wrangling, and exploratory data analysis", icon: "FaCode" },

    // Data Visualization
    { name: "Tableau", category: "Visualization", description: "Interactive dashboard creation and business intelligence reporting", icon: "FaChartBar" },
    { name: "Power BI", category: "Visualization", description: "Business analytics, KPI tracking, and interactive data visualization", icon: "FaMicrosoft" },
    { name: "Excel", category: "Visualization", description: "Advanced spreadsheet modeling, pivot tables, and financial analysis", icon: "SiMysql" },
    { name: "Data Visualization", category: "Visualization", description: "Translating complex data into clear, actionable visual stories", icon: "FaDatabase" },

    // Cloud
    { name: "AWS", category: "Cloud", description: "S3, EC2, Redshift, and cloud infrastructure for data pipelines", icon: "FaAws" },
    { name: "Azure", category: "Cloud", description: "Microsoft cloud platform for data storage and ML workloads", icon: "FaMicrosoft" },

    // ML / AI
    { name: "Machine Learning", category: "ML / AI", description: "Supervised & unsupervised learning, model training, evaluation, and tuning", icon: "FaNodeJs" },
    { name: "Deep Learning", category: "ML / AI", description: "Neural networks, CNNs, RNNs for complex pattern recognition tasks", icon: "FaReact" },
    { name: "NLP", category: "ML / AI", description: "Natural language processing for text analytics, classification, and sentiment analysis", icon: "SiImessage" }
  ];
}
