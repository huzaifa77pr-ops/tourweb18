import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import AboutPage from "./AboutPage";
import BlogPage from "./BlogPage";
import PackagesPage from "./PackagesPage";


export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/blog" element={<BlogPage />} />
      <Route path="/packages" element={<PackagesPage />} />
    </Routes>
  );
}
