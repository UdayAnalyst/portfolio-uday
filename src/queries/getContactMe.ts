// queries/getContactMe.ts
import { ContactMe } from '../types';

export async function getContactMe(): Promise<ContactMe> {
  return {
    profilePicture: { url: "" },
    name: "Uday Pandey",
    title: "Data Science and Business Analyst",
    summary: "Data Science graduate student at UConn passionate about AI, machine learning, and real-world problem solving. Let's build something impactful together.",
    companyUniversity: "University of Connecticut",
    linkedinLink: "https://www.linkedin.com/in/uday-pandey-18b53b166/",
    email: "uday.pandey@uconn.edu",
    phoneNumber: "+1 8607066872"
  };
}
