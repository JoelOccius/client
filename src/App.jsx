// client/src/App.jsx
// @ts-nocheck
import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import HeaderScroll from "./components/HeaderScroll.jsx";

import Admin from "./pages/Admin.jsx";        // ← Admin.jsx dwe egziste
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Services from "./pages/Services.jsx";
import Events from "./pages/Events.jsx";
import Gallery from "./pages/Gallery.jsx";
import Blog from "./pages/Blog.jsx";
import BlogDetail from "./pages/BlogDetail.jsx";
import Donate from "./pages/Donate.jsx";
import Sermons from "./pages/Sermons.jsx";
import Ministries from "./pages/Ministries.jsx";
import Leadership from "./pages/Leadership.jsx";
import Testimonials from "./pages/Testimonials.jsx";
import FAQ from "./pages/FAQ.jsx";
import Resources from "./pages/Resources.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import DashboardLayout from "./layouts/DashboardLayout.jsx";

import Brothers from "./pages/Brothers.jsx";
import Sisters from "./pages/Sisters.jsx";
import Youth from "./pages/Youth.jsx";
import Children from "./pages/Children.jsx";

export default function App() {
  const location = useLocation();

  // Si ou PA vle montre scroll la sou /admin, kenbe kondisyon sa a:
  const showHeaderScroll = !location.pathname.startsWith("/admin");

  return (
    <div className="flex min-h-screen flex-col text-gray-800">
      <Header />
      <HeaderScroll />

      {/* Ticker k ap defile a dwe DEYÒ <Routes> */}
      {/* {showHeaderScroll && <HeaderScroll />} */}

      <main className="container mx-auto flex-1 px-6 py-8">
        <Routes>
          
          {/* Public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/services" element={<Services />} />
          <Route path="/events" element={<Events />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogDetail />} />
          <Route path="/donate" element={<Donate />} />
          <Route path="/sermons" element={<Sermons />} />
          <Route path="/ministries" element={<Ministries />} />
          <Route path="/leadership" element={<Leadership />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/resources" element={<Resources />} />

          {/* Admin */}
          <Route path="/admin" element={<Admin />} />

          {/* Dashboard (nested) */}
          <Route path="/app" element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="leadership" element={<Leadership />} />
            <Route path="ministries" element={<Ministries />} />
            <Route path="resources" element={<Resources />} />
            <Route path="testimonials" element={<Testimonials />} />
            <Route path="brothers" element={<Brothers />} />
            <Route path="sisters" element={<Sisters />} />
            <Route path="youth" element={<Youth />} />
            <Route path="children" element={<Children />} />
          </Route>
        </Routes>
      </main>

      <Footer />
    </div>
  );
}
