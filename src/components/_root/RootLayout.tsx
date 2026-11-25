import { Outlet } from "react-router-dom";
import SiteHeader from "../layout/Header/SiteHeader";
import SiteFooter from "../layout/Footer/SiteFooter";
import { Backdrop } from "../shared/Backdrop";
import ScrollToTop from "./ScrollToTop";

const RootLayout = () => {
  return (
    <>
      <ScrollToTop />
      <Backdrop />
      <div className="max-w-2xl lg:max-w-4xl xl:max-w-6xl mx-auto max-md:m-5">
        <SiteHeader />
        <Outlet />
        <hr className="max-w-6xl m-auto" />
        <SiteFooter />
      </div>
    </>
  );
};

export default RootLayout;
