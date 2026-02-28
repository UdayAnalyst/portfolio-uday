// queries/getWorkPermit.ts
// Static work permit data for Uday Pandey
// TODO: Update expiryDate with your actual OPT/STEM OPT expiry date

import { WorkPermit } from '../types';

export async function getWorkPermit(): Promise<WorkPermit> {
  return {
    visaStatus: "F-1 / OPT / STEM OPT",
    expiryDate: new Date("2027-05-01"),
    summary: "Authorized to work in the United States under F-1 OPT/STEM OPT. Open to full-time opportunities with or without sponsorship.",
    additionalInfo: "Eligible for STEM OPT extension (up to 3 years post-graduation). Open to employer sponsorship (H-1B) for full-time roles."
  };
}
