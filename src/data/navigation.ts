export interface NavigationItem {
  id: string;
  title: string;
}

export interface NavigationSection {
  id: string;
  title: string;
  items: NavigationItem[];
}

export const navigationSections: NavigationSection[] = [
  {
    id: "me",
    title: "Me",
    items: [
      { id: "who-am-i", title: "Who am I." },
      { id: "what-am-i", title: "What am I." },
      { id: "why-i-exist", title: "Why I exist." },
      { id: "where-i-want-to-go", title: "Where I want to go." },
    ],
  },
  {
    id: "project",
    title: "Project",
    items: [
      { id: "selected-works", title: "Selected works." },
      { id: "in-progress", title: "In progress." },
      { id: "experiments", title: "Experiments." },
      { id: "archive", title: "Archive." },
    ],
  },
  {
    id: "art",
    title: "Art",
    items: [
      { id: "digital", title: "Digital." },
      { id: "studies", title: "Studies." },
      { id: "objects", title: "Objects." },
      { id: "process", title: "Process." },
    ],
  },
  {
    id: "games",
    title: "Games",
    items: [
      { id: "games-i-made", title: "Games I made." },
      { id: "games-i-play", title: "Games I play." },
      { id: "worlds", title: "Worlds." },
      { id: "notes", title: "Notes." },
    ],
  },
  {
    id: "photos",
    title: "Photos",
    items: [
      { id: "people", title: "People." },
      { id: "places", title: "Places." },
      { id: "objects", title: "Objects." },
      { id: "passing-moments", title: "Passing moments." },
    ],
  },
  {
    id: "playground",
    title: "Playground",
    items: [
      { id: "interfaces", title: "Interfaces." },
      { id: "motion", title: "Motion." },
      { id: "light", title: "Light." },
      { id: "odd-little-things", title: "Odd little things." },
    ],
  },
];

export const getSectionHref = (section: NavigationSection) => `#/${section.id}`;

export const getItemHref = (section: NavigationSection, item: NavigationItem) =>
  `#/${section.id}/${item.id}`;
