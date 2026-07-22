export interface PagePlaceholder {
  introduction: string;
  prompts: [string, string, string];
}

export const pageContent: Record<string, PagePlaceholder> = {
  "me/who-am-i": {
    introduction:
      "A personal introduction told through the details, contradictions, and experiences that feel most true.",
    prompts: [
      "A short biography",
      "Current curiosities",
      "A few defining details",
    ],
  },
  "me/what-am-i": {
    introduction:
      "A working description of the roles, disciplines, and ways of thinking that shape the practice.",
    prompts: ["Roles I inhabit", "Tools I return to", "How I like to work"],
  },
  "me/why-i-exist": {
    introduction:
      "Notes on purpose, motivation, and the questions that make creating things feel worthwhile.",
    prompts: [
      "What drives the work",
      "Questions worth keeping",
      "Values in practice",
    ],
  },
  "me/where-i-want-to-go": {
    introduction:
      "A loose map of future directions—specific enough to guide, open enough to change.",
    prompts: [
      "The next horizon",
      "Skills to deepen",
      "People and places to meet",
    ],
  },
  "project/selected-works": {
    introduction:
      "A focused selection of completed work, chosen for what each project taught or made possible.",
    prompts: [
      "Featured project",
      "A recent collaboration",
      "An enduring favorite",
    ],
  },
  "project/in-progress": {
    introduction:
      "An open studio for projects still taking shape, including questions, constraints, and loose ends.",
    prompts: ["On the desk now", "A problem in motion", "What happens next"],
  },
  "project/experiments": {
    introduction:
      "Small tests made to learn quickly, follow an instinct, or discover what deserves a larger form.",
    prompts: ["Latest experiment", "Useful failure", "Technique under study"],
  },
  "project/archive": {
    introduction:
      "Earlier work preserved as a record of changing interests, methods, and ambitions.",
    prompts: ["Early work", "Retired direction", "Lessons carried forward"],
  },
  "art/digital": {
    introduction:
      "Digital images and moving studies exploring atmosphere, structure, color, and imagined material.",
    prompts: ["Recent series", "Single image study", "Tools and process"],
  },
  "art/studies": {
    introduction:
      "Observational and technical studies made to sharpen attention rather than arrive at a final answer.",
    prompts: ["Figure study", "Light and color", "Form and composition"],
  },
  "art/objects": {
    introduction:
      "Physical works, prototypes, and found arrangements concerned with touch, weight, and presence.",
    prompts: ["Recent object", "Material test", "Installation view"],
  },
  "art/process": {
    introduction:
      "Sketches, references, dead ends, and decisions that reveal how finished work comes into being.",
    prompts: ["From sketch to form", "Reference shelf", "A decision explained"],
  },
  "games/games-i-made": {
    introduction:
      "Playable projects and prototypes built around systems, feeling, and the pleasure of discovery.",
    prompts: ["Featured game", "Playable prototype", "Design notes"],
  },
  "games/games-i-play": {
    introduction:
      "A personal shelf of games worth returning to, with notes on what makes each one resonate.",
    prompts: ["Playing now", "All-time favorite", "A hidden gem"],
  },
  "games/worlds": {
    introduction:
      "Places—played, imagined, or built—considered through their rules, texture, and sense of life.",
    prompts: ["World of the month", "Environmental story", "A place to build"],
  },
  "games/notes": {
    introduction:
      "Short observations about play, interaction, systems, and moments that linger after the screen goes dark.",
    prompts: ["Design observation", "Mechanic breakdown", "Notebook fragment"],
  },
  "photos/people": {
    introduction:
      "Portraits and candid encounters centered on gesture, character, and the space between people.",
    prompts: ["Portrait series", "A quiet encounter", "Notes on approach"],
  },
  "photos/places": {
    introduction:
      "Landscapes and interiors photographed for their atmosphere, rhythm, and traces of human presence.",
    prompts: ["Recent journey", "A familiar place", "Architecture and light"],
  },
  "photos/objects": {
    introduction:
      "Everyday things observed as evidence: of use, taste, memory, and accidental composition.",
    prompts: ["Found arrangement", "Object portrait", "Small collection"],
  },
  "photos/passing-moments": {
    introduction:
      "Brief scenes gathered before they disappear—weather, reflections, movement, and ordinary surprise.",
    prompts: ["Recent moments", "A sequence in transit", "Light that changed"],
  },
  "playground/interfaces": {
    introduction:
      "Interface sketches that test unusual navigation, tactile feedback, and new relationships with information.",
    prompts: [
      "Interaction study",
      "Navigation experiment",
      "Interface fragment",
    ],
  },
  "playground/motion": {
    introduction:
      "Motion studies exploring timing, continuity, physical suggestion, and moments of transformation.",
    prompts: ["Loop study", "Transition system", "Timing notes"],
  },
  "playground/light": {
    introduction:
      "Experiments with glow, shadow, refraction, and the illusion of light inside a flat display.",
    prompts: ["Light study", "Shader experiment", "Atmosphere test"],
  },
  "playground/odd-little-things": {
    introduction:
      "Tiny ideas with no proper category, kept because curiosity is reason enough to make them.",
    prompts: ["Newest oddity", "One-day build", "Unfinished thought"],
  },
};
