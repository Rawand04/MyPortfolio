import { Route, Routes } from "react-router-dom";
import RootLayout from "./components/_root/RootLayout";
import {
  HomePage,
  Journey,
  Contact,
  About,
  Projects,
  ProjectDetails,
} from "./components/_root/pages";
import { Toaster } from "sonner";

const App = () => {
  return (
    <main>
      <Toaster position="bottom-center" />
      <Routes>
        <Route element={<RootLayout />}>
          <Route index element={<HomePage />} />
          {/* <Route path="/achievements" element={<Journey />} /> */}
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetails />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
      </Routes>
    </main>
  );
};

export default App;
