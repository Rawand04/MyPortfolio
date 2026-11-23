import { useTranslation } from "react-i18next";
import SectionTitle from "../../../shared/SectionTitle";
import ServiceCard from "./ServiceCard";
import { homeContent } from "@/lib/content";
import Reveal from "@/components/shared/Reveal";

const WhatIDo = () => {
  const { t } = useTranslation("home");
  const content = homeContent.whatIDo;

  return (
    <Reveal className="flex flex-col gap-14 my-10">
      <SectionTitle title={t(content.title)} subTitle={t(content.subtitle)} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {content.services.map((service) => (
          <ServiceCard key={service.title} title={t(service.title)} description={t(service.description)} icon={service.icon} />
        ))}
      </div>
    </Reveal>
  );
};

export default WhatIDo;
