import { LayoutDashboard, Palette, Gauge } from "lucide-react";

export const navLinks = [
  { to: "/projects", label: "projects" },
  { to: "/achievements", label: "achievements" },
  { to: "/about", label: "about" },
];

export const profile = {
  name: "Rawand Abuhasneh",
  initials: "RA",
  role: "Frontend Developer",
  location: "Amman, Jordan",
  email: "abuhasnehrawand@gmail.com",
  availability: "Open to select collaborations",
  socials: [
    { label: "GitHub", href: "https://github.com/rawand04" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/rawand-abuhasneh-8406231aa?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
    },
    {
      label: "Games",
      href: "https://drive.google.com/drive/folders/1mewtHxpwZO6hs5ItpFR8F4aiLJ_AcIMW?usp=sharing",
    },
  ],
};

export const about = {
  title: "about.title",
  styledTitle: "about.styledTitle",
  description: "about.description",
};

export const toolkit = [
  {
    title: "about.toolkit.languages.title",
    items: [
      "about.toolkit.languages.cs",
      "about.toolkit.languages.javascript",
      "about.toolkit.languages.typescript",
    ],
  },
  {
    title: "about.toolkit.frameworks.title",
    items: [
      "about.toolkit.frameworks.react",
      "about.toolkit.frameworks.next",
      "about.toolkit.frameworks.tanstack",
      "about.toolkit.frameworks.unity",
    ],
  },
  {
    title: "about.toolkit.styling.title",
    items: [
      "about.toolkit.styling.tailwind",
      "about.toolkit.styling.architecture",
      "about.toolkit.styling.designSystems",
      "about.toolkit.styling.motion",
    ],
  },
  {
    title: "about.toolkit.quality.title",
    items: [
      "about.toolkit.quality.accessibility",
      "about.toolkit.quality.performance",
      "about.toolkit.quality.testing",
      "about.toolkit.quality.git",
    ],
  },
] as const;

export const sectionTitles = {
  toolkit: {
    title: "about.toolkit.sectionTitle",
    subTitle: "about.toolkit.sectionSubtitle",
  },
  sideQuests: {
    title: "about.sideQuests.title",
    subTitle: "about.sideQuests.subtitle",
  },
  recentWork: {
    title: "projects.title",
    subTitle: "projects.recentWork",
    button: "projects.allProjects",
  },
};

export const projectsPage = {
  title: "projects.page.title",
  styledTitle: "projects.page.styledTitle",
  description: "projects.page.description",
};

export const journeyPage = {
  title: "journey.page.title",
  styledTitle: "journey.page.styledTitle",
  description: "journey.page.description",
};

export const contactPage = {
  title: "contact.title",
  styledTitle: "contact.styledTitle",
  description: "contact.description",
  locationLabel: "contact.locationLabel",
  location: "contact.location",
  responseLabel: "contact.responseLabel",
  responseTime: "contact.responseTime",
};

export const contactFormContent = {
  title: "contact.form.title",
  roles: [
    { value: "Full-time role", label: "contact.form.roles.Full-time role" },
    { value: "Freelance", label: "contact.form.roles.Freelance" },
    { value: "Contract", label: "contact.form.roles.Contract" },
    { value: "Consultation", label: "contact.form.roles.Consultation" },
    { value: "Other", label: "contact.form.roles.Other" },
  ],
  namePlaceholder: "contact.form.namePlaceholder",
  emailPlaceholder: "contact.form.emailPlaceholder",
  messagePlaceholder: "contact.form.messagePlaceholder",
  submit: "contact.form.submit",
};

export const emailContent = {
  label: "contact.emailLabel",
  copied: "contact.emailCopied",
};

export const experienceContent = {
  sectionTitle: "about.experience.title",
  sectionSubtitle: "about.experience.subtitle",
  button: "about.experience.button",
  entries: Array.from({ length: 3 }, () => ({
    period: "about.experience.period",
    role: "about.experience.role",
    team: "about.experience.team",
    description: "about.experience.description",
  })),
};

export const sideQuestCards = Array.from({ length: 4 }, () => ({
  title: "about.sideQuests.items.uiUx.title",
  description: "about.sideQuests.items.uiUx.description",
}));

export const sideQuestProjectsButton = "about.sideQuests.projectsButton";

export const journeyContent = {
  timeline: Array.from({ length: 5 }, () => ({
    chapter: "journey.timeline.chapter",
    year: "2016",
    place: "journey.timeline.place",
    title: "journey.timeline.title",
    story: "journey.timeline.story",
    impact: "journey.timeline.impact",
    tags: [
      "journey.timeline.tags.gameJams",
      "JavaScript",
      "journey.timeline.tags.pixelArt",
    ],
    takeaway: "journey.timeline.takeaway",
  })),
  achievements: {
    sectionTitle: "journey.achievements.title",
    title: "journey.achievements.heading",
    styledTitle: "journey.achievements.styledTitle",
    unlocked: "journey.achievements.unlocked",
    description: "journey.achievements.description",
    button: "journey.achievements.button",
  },
  achievementCards: [
    {
      rank: "journey.achievementCards.0.rank",
      title: "journey.achievementCards.0.title",
      subtitle: "journey.achievementCards.0.subtitle",
      description: "journey.achievementCards.0.description",
    },
    {
      rank: "journey.achievementCards.1.rank",
      title: "journey.achievementCards.1.title",
      subtitle: "journey.achievementCards.1.subtitle",
      description: "journey.achievementCards.1.description",
    },
    {
      rank: "journey.achievementCards.1.rank",
      title: "journey.achievementCards.1.title",
      subtitle: "journey.achievementCards.1.subtitle",
      description: "journey.achievementCards.1.description",
    },
    {
      rank: "journey.achievementCards.1.rank",
      title: "journey.achievementCards.1.title",
      subtitle: "journey.achievementCards.1.subtitle",
      description: "journey.achievementCards.1.description",
    },
  ],
};

export const homeContent = {
  whatIDo: {
    title: "whatIDo.title",
    subtitle: "whatIDo.subtitle",
    services: [
      {
        title: "whatIDo.services.productInterfaces.title",
        description: "whatIDo.services.productInterfaces.description",
        icon: LayoutDashboard,
      },
      {
        title: "whatIDo.services.designSystems.title",
        description: "whatIDo.services.designSystems.description",
        icon: Palette,
      },
      {
        title: "whatIDo.services.performance.title",
        description: "whatIDo.services.performance.description",
        icon: Gauge,
      },
    ],
  },
  hero: {
    title: "hero.title",
    styledTitle: "hero.styledTitle",
    description: "hero.description",
    selectedWork: "hero.selectedWork",
    story: "hero.story",
    stats: Array.from({ length: 3 }, () => "hero.stat"),
  },
  cta: {
    title: "cta.title",
    styledTitle: "cta.styledTitle",
    description: "cta.description",
    button: "cta.button",
  },
};

export const projectDetailUI = {
  back: "projectDetail.back",
  highlights: "projectDetail.highlights",
  highlightTitle: "projectDetail.highlightTitle",
  role: "projectDetail.role",
  stack: "projectDetail.stack",
  year: "projectDetail.year",
  liveSite: "projectDetail.liveSite",
};

export const playerCardContent = {
  role: "player.role",
  level: "player.level",
  skills: [
    "React & TypeScript",
    "React & TypeScript",
    "React & TypeScript",
    "React & TypeScript",
  ],
};
