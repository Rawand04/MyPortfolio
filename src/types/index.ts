export type TProject = {
  id: number;
  slug: string;

  type: string;
  year: string;

  title: string;
  description: string;

  src: string;
  imageAlt: string;
  video: string;

  liveSite: string;
  gitRepo: string;

  highlights: readonly string[];

  role: string;

  stack: readonly string[];

  slot: "project" | "contest";
};

export type TProjectCard = {
  project: TProject;
  index: number;
};

export type TPageHeaderProps = {
  content: {
    title: string;
    styledTitle: string;
    description: string;
  };
  className?: string;
};

export type TPageTitleProps = {
  title?: string;
  styledTitle?: string;
  description?: string;
  titleClassName?: string;
  className?: string;
};

export type TAchievement = {
  content: {
    rank: string;
    title: string;
    subtitle: string;
    description: string;
  };
};
