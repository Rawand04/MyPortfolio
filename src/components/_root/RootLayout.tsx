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
      <SiteHeader />
      <div className="max-w-6xl mx-auto max-md:m-5">
        <Outlet />
      </div>
      <hr className="max-w-6xl m-auto" />
      <SiteFooter />
    </>
  );
};

export default RootLayout;
