import type { TProject } from "@/types";

export const projects: TProject[] = [
  {
    id: 1,
    slug: "lingo-hub",

    type: "projectDetails.lingohub.type",
    year: "projectDetails.lingohub.year",
    title: "projectDetails.lingohub.title",
    description: "projectDetails.lingohub.description",

    src: "/src/assets/images/lingohub.png",
    imageAlt: "projectDetails.lingohub.imageAlt",

    video: "https://vimeo.com/1249253277?fl=ip&fe=ec&share=copy",

    liveSite: "https://lingohubjo.co/",

    highlights: [
      "projectDetails.lingohub.highlights.0",
      "projectDetails.lingohub.highlights.1",
    ],

    role: "projectDetails.lingohub.role",

    stack: ["React", "Vite", "Shadcn UI", "Tailwind CSS"],

    slot: "web",
  },
  {
    id: 2,
    slug: "space-archive",

    type: "projectDetails.spaceArchive.type",
    year: "projectDetails.spaceArchive.year",
    title: "projectDetails.spaceArchive.title",
    description: "projectDetails.spaceArchive.description",

    src: "/images/projects/space-archive.png",
    imageAlt: "projectDetails.spaceArchive.imageAlt",
    video: "https://vimeo.com/1249258747?fl=ip&fe=ec&share=copy",

    liveSite: "https://example.com",

    highlights: [
      "projectDetails.spaceArchive.highlights.0",
      "projectDetails.spaceArchive.highlights.1",
    ],

    role: "projectDetails.spaceArchive.role",

    stack: ["Unity", "React", "TypeScript", "Tailwind CSS"],

    slot: "games",
  },

  {
    id: 3,
    slug: "snapgram",

    type: "projectDetails.snapgram.type",
    year: "projectDetails.snapgram.year",
    title: "projectDetails.snapgram.title",
    description: "projectDetails.snapgram.description",

    src: "/images/projects/snapgram.png",
    imageAlt: "projectDetails.snapgram.imageAlt",
    video: "",

    liveSite: "https://example.com",

    highlights: [
      "projectDetails.snapgram.highlights.0",
      "projectDetails.snapgram.highlights.1",
    ],

    role: "projectDetails.snapgram.role",

    stack: ["Next.js", "React Query", "Appwrite"],

    slot: "web",
  },
] as const;
