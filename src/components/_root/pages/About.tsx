import PageHeader from "@/components/shared/PageHeader";
import ToolKit from "../pages-sections/about/ToolKit";
import Experience from "../pages-sections/about/Experience";
import SideQuests from "../pages-sections/about/SideQuests";
import { about } from "@/lib/content";


const About = () => {
  return (
    <div>
      <PageHeader content={about}/>
      <ToolKit />
      <Experience />
      {/* <SideQuests /> */}
    </div>
  );
};

export default About;
