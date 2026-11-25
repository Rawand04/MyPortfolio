import { Badge } from "@/components/ui/badge";
import { projectDetailUI as content } from "@/lib/content";
import { useTranslation } from "react-i18next";

type MyRoleProps = {
  project: {
    role: string;
    stack: readonly string[];
    year: string;
  };
};

const MyRole = ({ project }: MyRoleProps) => {
  const { t } = useTranslation("common");

  return (
    <div className="flex flex-col col-span-2 rounded-4xl border p-7 gap-4 elevate-soft h-fit bg-card">
      <div className="space-y-2">
        <p className="eyebrow">{t(content.role)}</p>
        <p className="font-semibold">{t(project.role)}</p>
      </div>

      <hr />

      <div className="space-y-2">
        <p className="eyebrow">{t(content.stack)}</p>

        <div className="flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <Badge variant="other" key={item} className="font-semibold">
              {item}
            </Badge>
          ))}
        </div>
      </div>

      <hr />

      <div className="space-y-2">
        <p className="eyebrow">{t(content.year)}</p>
        <p className="font-semibold">{t(project.year)}</p>
      </div>
    </div>
  );
};

export default MyRole;
