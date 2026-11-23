import PageTitle from "@/components/shared/PageTitle";
import { ContactForm } from "../pages-sections/contact/ContactForm";
import { EmailCard } from "../pages-sections/contact/EmailCard";
import { contactPage } from "@/lib/content";
import { useTranslation } from "react-i18next";
import ContactDetails from "../pages-sections/contact/ContactDetails";
import Socials from "@/components/shared/Socials";
import Reveal from "@/components/shared/Reveal";

const Contact = () => {
  const { t } = useTranslation("common");

  return (
    <Reveal className="my-20 flex gap-20 max-sm:flex-col">
      <div className="flex-1 max-w-xl space-y-8">
        <PageTitle
          title={t(contactPage.title)}
          styledTitle={t(contactPage.styledTitle)}
          description={t(contactPage.description)}
        />
        <EmailCard />
        <ContactDetails />
        <Socials />
      </div>
      <ContactForm className="flex-1" />
    </Reveal>
  );
};

export default Contact;
