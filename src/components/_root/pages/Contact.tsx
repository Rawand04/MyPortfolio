import { ContactForm } from "../pages-sections/contact/ContactForm";
import Reveal from "@/components/shared/Reveal";
import Roody, { type RoodyAnimation } from "@/components/shared/Roody";
import { useEffect, useState } from "react";

const Contact = () => {
  const [roodyAnimation, setRoodyAnimation] = useState<RoodyAnimation>("idle");

  useEffect(() => {
    const timer = window.setTimeout(() => setRoodyAnimation("wave"), 2000);
    return () => window.clearTimeout(timer);
  }, []);

  const handleRoodyAnimationEnd = () => {
    if (roodyAnimation === "wave") setRoodyAnimation("idle");
  };
  return (
    <Reveal className="my-20 flex flex-col">
      <Roody
        animation={roodyAnimation}
        className="contact-mascot mx-auto"
        onAnimationEnd={handleRoodyAnimationEnd}
      />{" "}
      <ContactForm className="flex-1 max-w-xl m-auto" />
    </Reveal>
  );
};

export default Contact;
