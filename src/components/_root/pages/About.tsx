import PageHeader from "@/components/shared/PageHeader";
import ToolKit from "../pages-sections/about/ToolKit";
import Experience from "../pages-sections/about/Experience";
import { about } from "@/lib/content";


const About = () => {
  return (
    <div>
      <PageHeader content={about}/>
      <ToolKit />
      <Experience />
    </div>
  );
};

export default About;
