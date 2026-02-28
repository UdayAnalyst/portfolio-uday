// queries/getTimeline.ts
// Static timeline data for Uday Pandey
// TODO: Add exact date ranges for Amazon and Ferrero roles

import { TimelineItem } from '../types';

export async function getTimeline(): Promise<TimelineItem[]> {
  return [
    {
      timelineType: "education",
      name: "University of Connecticut",
      title: "Master of Science in Data Science",
      techStack: "Python, R, SQL, Machine Learning, Deep Learning, NLP, Tableau",
      summaryPoints: ["Pursuing advanced studies in data science with focus on machine learning, statistical modeling, AI applications, and business analytics."],
      dateRange: "2024 – Present"
    },
    {
      timelineType: "work",
      name: "Ferrero",
      title: "Business Intelligence / Analytics Manager",
      techStack: "Tableau, Power BI, SQL, Python, Excel",
      summaryPoints: ["Led end-to-end analytics initiatives to support national GTM strategy and sales performance.", "Built dashboards, automated reporting pipelines, and delivered data-driven insights directly to senior leadership to optimize trade marketing and revenue growth."],
      dateRange: "2022 – 2024"
    },
    {
      timelineType: "work",
      name: "Amazon",
      title: "Operations / Analytics Manager",
      techStack: "SQL, Python, Excel, AWS, Tableau",
      summaryPoints: ["Managed large cross-functional teams while driving process optimization through data analysis.", "Used performance metrics and operational KPIs to improve efficiency, productivity, and decision-making at scale."],
      dateRange: "2020 – 2022"
    }
  ];
}
