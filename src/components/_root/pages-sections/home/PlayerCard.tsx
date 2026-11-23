import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { parallax } from "../../../../lib/utils";
import { Badge } from "@/components/ui/badge";
import { playerCardContent, profile } from "@/lib/content";
import { RadioTowerIcon } from "lucide-react";
import { useTranslation } from "react-i18next";

const PlayerCard = () => {
  const { t } = useTranslation("common");
  return (
    <div className="absolute right-6 animate-float  top-10 w-90 ">
      <div
        style={parallax(-10)}
        className="glass elevate-float rounded-[2rem] p-6"
      >
        <Card>
          <CardHeader className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-md border font-semibold">
                {profile.initials}
              </div>

              <div>
                <h3 className="font-display text-md font-semibold text-foreground">
                  {profile.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {t(playerCardContent.role)}
                </p>
              </div>
            </div>

            <Badge variant="other">{t(playerCardContent.level)}</Badge>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {playerCardContent.skills.map((skill, index) => (
              <div key={`${skill}-${index}`} className="flex justify-between">
                <p>{skill}</p>
                <RadioTowerIcon />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PlayerCard;
