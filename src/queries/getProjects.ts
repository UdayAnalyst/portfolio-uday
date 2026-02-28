// queries/getProjects.ts
// Static projects data for Uday Pandey
// TODO: Add a real project screenshot to src/images/ and update the url below

import { Project } from '../types';

export async function getProjects(): Promise<Project[]> {
  return [
    {
      title: "Travelers Insurance Risk Modeling",
      description: "Built a machine learning model to predict insurance claim severity using structured policy and claims data. Applied feature engineering and ensemble methods to improve prediction accuracy and risk segmentation.",
      techUsed: "Python, XGBoost, Scikit-learn, Pandas",
      image: { url: "https://picsum.photos/seed/insurancerisk/400/300" }
    }
  ];
}
