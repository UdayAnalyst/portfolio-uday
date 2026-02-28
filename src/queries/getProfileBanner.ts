// queries/getProfileBanner.ts
// Profile banner data for Uday Pandey
import bannerImg from '../images/uday.jpeg';
import { ProfileBanner } from '../types';

export async function getProfileBanner(): Promise<ProfileBanner> {
  return {
    backgroundImage: { url: bannerImg },
    headline: "Data Science & Business Analytics",
    resumeLink: { url: "https://docs.google.com/document/d/1Tg48OWtduzfsqWjRPtnXq6aXSZT3hx6m/edit?usp=sharing&ouid=106438819715207677562&rtpof=true&sd=true" },
    linkedinLink: "https://www.linkedin.com/in/uday-pandey-18b53b166/",
    profileSummary: "Data Science graduate student at UConn passionate about AI, machine learning, and real-world problem solving. Let's build something impactful."
  };
}
