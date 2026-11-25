export const navLinks = [
  { to: "/projects", label: "projects" },
  { to: "/about", label: "about" },
];

export const profile = {
  name: "Rawand Abuhasneh",
  initials: "RA",
  socials: [
    { label: "GitHub", href: "https://github.com/rawand04" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/rawand-abuhasneh-8406231aa?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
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
    title: "about.toolkit.frontend.title",
    items: [
      "about.toolkit.frontend.html",
      "about.toolkit.frontend.css",
      "about.toolkit.frontend.javascript",
      "about.toolkit.frontend.typescript",
      "about.toolkit.frontend.react",
      "about.toolkit.frontend.next",
    ],
  },
  {
    title: "about.toolkit.ui.title",
    items: [
      "about.toolkit.ui.tailwind",
      "about.toolkit.ui.responsive",
      "about.toolkit.ui.figma",
    ],
  },
  {
    title: "about.toolkit.tools.title",
    items: [
      "about.toolkit.tools.git",
      "about.toolkit.tools.github",
      "about.toolkit.tools.rest",
      "about.toolkit.tools.tanstack",
    ],
  },
  {
    title: "about.toolkit.additional.title",
    items: [
      "about.toolkit.additional.cs",
      "about.toolkit.additional.unity",
      "about.toolkit.additional.bitrix",
      "about.toolkit.additional.rpa",
    ],
  },
] as const;

export const sectionTitles = {
  toolkit: {
    title: "about.toolkit.sectionTitle",
    subTitle: "about.toolkit.sectionSubtitle",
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

export const experienceContent = {
  sectionTitle: "about.experience.title",
  sectionSubtitle: "about.experience.subtitle",
  button: "about.experience.button",
  entries: [
    {
      period: "about.experience.entries.0.period",
      role: "about.experience.entries.0.role",
      team: "about.experience.entries.0.team",
      description: "about.experience.entries.0.description",
    },
    {
      period: "about.experience.entries.1.period",
      role: "about.experience.entries.1.role",
      team: "about.experience.entries.1.team",
      description: "about.experience.entries.1.description",
    },
    {
      period: "about.experience.entries.2.period",
      role: "about.experience.entries.2.role",
      team: "about.experience.entries.2.team",
      description: "about.experience.entries.2.description",
    },
  ],
};

export const homeContent = {
  hero: {
    name: "hero.name",
    description: "hero.description",
    selectedWork: "hero.selectedWork",
    story: "hero.story",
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
};
