import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useLanguage } from "@/hooks/useLanguage";
import { projectDetailUI as content } from "@/lib/content";
import MyRole from "../pages-sections/project-detaiils/MyRole";
import Highlights from "../pages-sections/project-detaiils/Highlights";
import { Link, useNavigate, useParams } from "react-router-dom";
import { projects } from "@/lib/projects";
import { motion } from "motion/react";

const ProjectDetails = () => {
  const { t } = useTranslation("common");
  const { isArabic } = useLanguage();
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);
  const navigate = useNavigate();

  if (!project) {
    return <div>Project not found</div>;
  }

  return (
    <div className="space-y-8">
      <Button
        onClick={() => navigate("/projects")}
        variant="secondary"
        size="lg"
      >
        {isArabic ? <ArrowRight /> : <ArrowLeft />} {t(content.back)}
      </Button>
      <div className="flex gap-4 items-center">
        <Badge variant="other">{t(project.type)}</Badge>{" "}
        <p className="text-muted-foreground">{t(project.year)}</p>{" "}
      </div>
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="text-5xl md:text-7xl font-display font-semibold"
      >
        {t(project.title)}
      </motion.h1>
      <p className="text-muted-foreground text-lg"> {t(project.description)}</p>
      {project.gitRepo ? (
        <Link to={project.gitRepo} target="blank">
          <Button>
            {t("projectDetail.gitRepo")}
            {isArabic ? <ArrowUpLeft /> : <ArrowUpRight />}
          </Button>
        </Link>
      ) : (
        <Link to={project.liveSite} target="blank">
          <Button>
            {t("projectDetail.liveSite")}
            {isArabic ? <ArrowUpLeft /> : <ArrowUpRight />}
          </Button>
        </Link>
      )}

      <img
        src={project.src}
        alt={t(project.imageAlt)}
        className="rounded-xl mt-10"
      />

      <div className="grid grid-cols-6 gap-6 my-20 max-sm:grid-cols-1">
        <Highlights highlights={project.highlights} />
        <MyRole project={project} />
      </div>
    </div>
  );
};

export default ProjectDetails;
