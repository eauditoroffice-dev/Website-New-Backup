import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../Screens/Home/Home";
import Contact from "../Screens/contact/Contact";
import Service from "../Screens/service/Service";
import ProtectedRoutes from "./ProtectedRoutes";
import PrivacyPolicy from "../Screens/privacyPolicy/PrivacyPolicy";
import Acknowledgement from "../Screens/Acknowledgement/Acknowledgement";
import Blog from "../Screens/blog/Blog";
import BlogDetails from "../Screens/blog/BlogDetails";

function Router() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/service/:id" element={<Service />} />
          <Route path="*" element={<ProtectedRoutes />} />
          <Route path="/404" element={<ProtectedRoutes />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/acknowledgement" element={<Acknowledgement />} />
          <Route path="/blogs" element={<Blog />} />{" "}
          <Route path="/blog/:id" element={<BlogDetails />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default Router;
