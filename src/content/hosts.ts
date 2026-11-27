import { ASSETS } from "@/lib/assets";

export interface HostRecord {
  id: string;
  name: string;
  role: string;
  sessionTopic: string;
  displayIndex: string;
  portraitAsset: string;
  portraitAlt: string;
  order: number;
}

export const HOSTS: HostRecord[] = [
  {
    id: "host-01",
    name: "Alex Morgan",
    role: "Host & Founder",
    sessionTopic: "Business & Entrepreneurship",
    displayIndex: ".01",
    portraitAsset: ASSETS.host01,
    portraitAlt: "Monochrome portrait of Alex Morgan, Host & Founder",
    order: 1,
  },
  {
    id: "host-02",
    name: "Oliver Wright",
    role: "Podcast Host",
    sessionTopic: "Technology & Innovation",
    displayIndex: ".02",
    portraitAsset: ASSETS.host02,
    portraitAlt: "Monochrome portrait of Oliver Wright, Podcast Host",
    order: 2,
  },
  {
    id: "host-03",
    name: "Lucian Jackson",
    role: "Creator & Host",
    sessionTopic: "Creativity & Design",
    displayIndex: ".03",
    portraitAsset: ASSETS.host03,
    portraitAlt: "Monochrome portrait of Lucian Jackson, Creator & Host",
    order: 3,
  },
  {
    id: "host-04",
    name: "Ashton Sawyer",
    role: "Lead Host",
    sessionTopic: "Mastering The Art Of Influence.",
    displayIndex: ".04",
    portraitAsset: ASSETS.host04,
    portraitAlt: "Monochrome portrait of Ashton Sawyer, Lead Host",
    order: 4,
  },
  {
    id: "host-05",
    name: "Myah Keith",
    role: "Host & Storyteller",
    sessionTopic: "AI & Future Trends",
    displayIndex: ".04",
    portraitAsset: ASSETS.host05,
    portraitAlt: "Monochrome portrait of Myah Keith, Host & Storyteller",
    order: 5,
  },
  {
    id: "host-06",
    name: "Fatima Simon",
    role: "Founder & Host",
    sessionTopic: "Marketing & Branding",
    displayIndex: ".04",
    portraitAsset: ASSETS.host06,
    portraitAlt: "Monochrome portrait of Fatima Simon, Founder & Host",
    order: 6,
  },
];
