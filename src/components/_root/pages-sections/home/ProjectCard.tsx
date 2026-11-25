import type { TProjectCard } from "@/types";
import { Badge } from "../../../../components/ui/badge";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../../../components/ui/card";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import ReactPlayer from "react-player";
import { useInView } from "@/hooks/useInView";
import { useState } from "react";

export function ProjectCard({ project }: TProjectCard) {
  const navigate = useNavigate();
  const { t } = useTranslation("common");
  const { ref, visibile } = useInView<HTMLDivElement>(0.5);
  const [isHover, setIsHover] = useState(false);

  return (
    <Card
      className="mx-auto flex h-full w-full flex-col p-3! glass cursor-pointer hover:-translate-y-2 transition-all duration-500"
      onClick={() => navigate(`/projects/${project.slug}`)}
    >
      {project.video ? (
        <div
          ref={ref}
          onMouseEnter={() => setIsHover(true)}
          onMouseLeave={() => setIsHover(false)}
        >
          <ReactPlayer
            src={project.video}
            playing={visibile || isHover}
            loop
            muted
            height="100%"
            width="100%"
            className="aspect-video rounded-xl border"
          />
        </div>
      ) : (
        <img
          src={project.src}
          alt={t(project.title)}
          className="relative z-20 aspect-video w-full object-cover grayscale border rounded-xl dark:brightness-40"
        />
      )}
      <CardHeader className="flex-1">
        <CardTitle className="flex flex-col gap-2 text-2xl font-semibold text-brand-blue text-wrap">
          <p className="font-display text-sm tabular-nums text-muted-foreground">
            {String(project.id).padStart(2, "0")} /{" "}
            {t(`projectCards.slots.${project.slot}`)}
          </p>
          {t(project.title)}
        </CardTitle>

        <CardDescription className="mt-2 font-display text-sm tabular-nums text-muted-foreground">
          {t(project.description)}
        </CardDescription>
      </CardHeader>
      <CardFooter className="mt-auto flex justify-between">
        {" "}
        <div className="flex gap-3 flex-wrap">
          {project.stack.map((item) => (
            <Badge variant="other">{item}</Badge>
          ))}
        </div>
      </CardFooter>
    </Card>
  );
}
