// stories.ts — the day's news for Friday 27 November 2026.
// Every item below was reported on 27 November 2026 and cross-checked
// against at least two independent news sources (NYT, BBC, Reuters/NDTV,
// The Standard, Economic Times, Mint, Qatar Tribune).
// Headlines are kept short so they fit their boxes; summaries are terse.

export interface Story {
  headline: string;
  summary: string;
}

export const LEAD: Story = {
  headline: "DRONE STRIKE KILLS TWO IN KUWAIT",
  summary:
    "Two Italian workers were killed when an Iranian drone struck Kuwait, officials said, in an attack Tehran denies ordering. " +
    "The strike, reported in the early hours of Friday, marks a sharp escalation in Gulf tensions. " +
    "Italy demanded answers as diplomats scrambled to contain the fallout.",
};

export const SUPPORTING: Story[] = [
  {
    headline: "STORM RUINS THANKSGIVING",
    summary:
      "A powerful storm lashed the US East Coast on Thanksgiving, cutting power to hundreds of thousands. " +
      "New York postponed the 100th Macy's parade for the first time as winds topped 70 mph.",
  },
  {
    headline: "TRUMP TO PUTIN: PULL BACK",
    summary:
      "President Trump said he told Vladimir Putin last week to pull back Russian military aggression across Europe. " +
      "He said the move could open the way to a quick settlement of the war in Ukraine.",
  },
  {
    headline: "TANKER CAPSIZES OFF IBIZA",
    summary:
      "A tanker carrying up to 7,000 tonnes of diesel capsized near Ibiza, killing one crew member. " +
      "Spanish rescuers raced to contain the spill as the vessel went down in heavy seas.",
  },
  {
    headline: "KIM VOWS MORE NUKES",
    summary:
      "North Korea's Kim Jong Un vowed to expand the country's nuclear arsenal, brushing aside President Trump's diplomatic overture. " +
      "Pyongyang said its weapons programme would only grow.",
  },
  {
    headline: "PAKISTANI FLIES ON SHENZHOU-24",
    summary:
      "A Pakistani air force pilot became the first foreign national to fly on a Chinese space mission. " +
      "Shenzhou-24 carried three astronauts to the Tiangong space station.",
  },
];

export const BRIEFS: string[] = [
  "US proposes 25% tariff on Indian goods; 17% if a trade deal is struck",
  "EU leaders wrestle over 1.6 trillion euro budget and Ukraine funding",
  "Hamas weighs response after Israeli strike kills 10 people in Gaza",
  "UK net migration falls to its lowest level since 1997",
  "Fuel tanker crash near Cairo kills at least 31 people",
  "Fire at Bangkok oil refinery injures several; all units shut down",
  "Ramaphosa wins court bid to overturn impeachment report",
  "Gukesh and Sindarov draw Game 3 of the World Chess Championship",
  "Musk: every US child to get two SpaceX shares, worth about $18bn",
  "Depardieu to stand trial over alleged rape of actress in 2018",
];
