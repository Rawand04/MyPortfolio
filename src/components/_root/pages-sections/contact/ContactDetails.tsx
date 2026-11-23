import { contactPage } from "@/lib/content";
import { Clock, LocationEdit } from "lucide-react";
import { useTranslation } from "react-i18next";

const ContactDetails = () => {
  const { t } = useTranslation("common");

  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="glass flex items-center gap-3 rounded-2xl p-4">
        <LocationEdit className="size-5 text-primary" />
        <div>
          <p className="text-xs text-muted-foreground">
            {t(contactPage.locationLabel)}
          </p>
          <p className="font-medium">{t(contactPage.location)}</p>
        </div>
      </div>
      <div className="glass flex items-center gap-3 rounded-2xl p-4">
        <Clock className="size-5 text-primary" />
        <div>
          <p className="text-xs text-muted-foreground">
            {t(contactPage.responseLabel)}
          </p>
          <p className="font-medium">{t(contactPage.responseTime)}</p>
        </div>
      </div>
    </div>
  );
};

export default ContactDetails;
