/*import { Link, Outlet } from "react-router-dom";

export default function DashboardLayout() {
  const pages = [
    { path: "dashboard", label: "Dashboard" },
    { path: "faq", label: "FAQ" },
    { path: "gallery", label: "Gallery" },
    { path: "leadership", label: "Leadership" },
    { path: "ministries", label: "Ministries" },
    { path: "prayer", label: "Prayer Request" },
    // { path: "profile", label: "Profile" },
    // { path: "register", label: "Register" },
    { path: "resources", label: "Resources" },
    { path: "testimonials", label: "Testimonials" },

    // { path: "dashboard", label: "Dashboard" },
    { path: "brothers", label: "Brother Group" },
    { path: "sisters", label: "Ladies Group" },
    { path: "youth", label: "Youth Group" },
    { path: "children", label: "Group of children" },
    // { path: "faq", label: "FAQ" },
    // { path: "gallery", label: "Gallery" },
  ];

  return (
    <div className="flex min-h-screen">
      {/* Sidebar *
      <aside className="w-60 bg-gray-100 p-4 shadow">
        <h2 className="mb-6 text-xl font-bold text-indigo-700">Menu</h2>
        <nav className="space-y-2">
          {pages.map((p, idx) => (
            <Link
              key={p.path + idx}
              to={p.path}
              className="block rounded-lg px-3 py-2 text-gray-700 hover:bg-indigo-200"
            >
              {p.label}
            </Link>
          ))}
        </nav>
      </aside>

      {/* Main content *
      <main className="flex-1 p-6">
        <Outlet />
        <img
        className="mx-auto mt-6 w-22 max-w-3xl rounded-2xl shadow"
        src="/assets/Legliz.jpg"
        alt="About"
      />
      </main>
    </div>
  );
}*/

import { Link, Outlet } from "react-router-dom"
import { useTranslation } from "react-i18next"

export default function DashboardLayout() {
  const { t } = useTranslation()

  const pages = [
    { path: "dashboard", label: t("dashboard_menu") },
    { path: "faq", label: t("faq_menu") },
    { path: "gallery", label: t("gallery_menu") },
    { path: "leadership", label: t("leadership_menu") },
    { path: "ministries", label: t("ministries_menu") },
    { path: "prayer", label: t("prayer_request") },
    { path: "profile", label: t("profile") },
    { path: "register", label: t("register") },
    { path: "resources", label: t("resources_menu") },
    { path: "testimonials", label: t("testimonials_menu") },
    { path: "brothers", label: t("brothers_menu") },
    { path: "sisters", label: t("sisters_menu") },
    { path: "youth", label: t("youth_menu") },
    { path: "children", label: t("children_menu") }
  ]

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-60 bg-gray-100 p-4 shadow">
        <h2 className="mb-6 text-xl font-bold text-indigo-700">
          {t("List of actives")}
        </h2>
        <nav className="space-y-2">
          {pages.map((p) => (
            <Link
              key={p.path}
              to={p.path}
              className="block rounded-lg px-3 py-2 text-gray-700 hover:bg-indigo-200"
            >
              {p.label}
            </Link>
          ))}
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  )
}

