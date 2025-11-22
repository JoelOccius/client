import { Link, NavLink } from "react-router-dom"
import { useTranslation } from "react-i18next"
import { useState } from "react"

const navItems = [
  { to: "/", label: "home" },
  { to: "/about", label: "about" },
  { to: "/services", label: "services" },
  { to: "/events", label: "events" },
  { to: "/sermons", label: "sermons" },
  { to: "/blog", label: "blog" },
  { to: "/donate", label: "donate" },
  { to: "/contact", label: "contact" },
]

export default function Header() {
  const { t, i18n } = useTranslation()
  const [open, setOpen] = useState(false)

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng)
    setOpen(false)
  }

  return (
    <header className="brand-gradient text-black shadow-lg relative">
      <div className="container mx-auto flex items-center justify-between py-4">
        {/* Logo */}
        <Link to="/" className="text-3xl font-extrabold tracking-tight">
          {t("⛪ Iglesia Pentecostal Mana")}
        </Link>

        {/* Navigation links */}
        <nav className="hidden gap-4 md:flex">
          {navItems.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                `rounded-xl px-3 py-2 text-sm font-semibold hover:bg-white/10 ${
                  isActive ? "bg-white/20" : ""
                }`
              }
            >
              {t(n.label)}
            </NavLink>
          ))}
        </nav>

        {/* Language dropdown */}
        <div className="relative">
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-2 rounded-xl bg-white/20 px-3 py-2 text-sm font-semibold hover:bg-white/30"
          >
            🌐 {i18n.language.toUpperCase()}
          </button>

          {open && (
            <div className="absolute right-0 mt-2 w-40 rounded-xl bg-white shadow-lg">
              <button
                onClick={() => changeLanguage("en")}
                className="flex w-full items-center gap-2 px-3 py-2 hover:bg-gray-100"
              >
                🇺🇸 English
              </button>
              <button
                onClick={() => changeLanguage("es")}
                className="flex w-full items-center gap-2 px-3 py-2 hover:bg-gray-100"
              >
                🇪🇸 Español
              </button>
              <button
                onClick={() => changeLanguage("fr")}
                className="flex w-full items-center gap-2 px-3 py-2 hover:bg-gray-100"
              >
                🇫🇷 Français
              </button>
              <button
                onClick={() => changeLanguage("pt")}
                className="flex w-full items-center gap-2 px-3 py-2 hover:bg-gray-100"
              >
                🇧🇷 Português
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}


/*import { Link, NavLink } from 'react-router-dom'
// import { useTranslation } from "react-i18next"

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/events', label: 'Events' },
  { to: '/sermons', label: 'Sermons' },
  { to: '/blog', label: 'Blog' },
  { to: '/donate', label: 'Donate' },
  { to: '/contact', label: 'Contact' },
]

export default function Header() {
  return (
    <header className="brand-gradient text-black shadow-lg">
      <div className="container mx-auto flex items-center justify-between py-4">
        <Link to="/" className="text-3xl font-extrabold tracking-tight">
          ⛪ Iglesia Pentecostal Mana
        </Link>
        <nav className="hidden gap-4 md:flex">
          {navItems.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({isActive}) =>
                `rounded-xl px-3 py-2 text-sm font-semibold hover:bg-white/10 ${isActive ? 'bg-white/20' : ''}`
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>
        {/* <div className="flex items-center gap-3"> */
          {/* <Link to="/login" className="rounded-xl bg-white/10 px-3 py-2 text-sm font-semibold hover:bg-white/20"> */}
            {/* Log in */}
          {/* </Link> */}
          {/* <Link to="/register" className="rounded-xl bg-white px-3 py-2 text-sm font-semibold text-indigo-700 hover:bg-white/90"> */}
            {/* Join us */}
          {/* </Link> */}
        {/* </div> */}
      // </div>
    // </header>
  // )
// }*/

/*import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-primary text-white shadow-lg">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        <h1 className="text-2xl font-bold">⛪ IGLESIA  PENTECOSTAL MANA</h1>
        <nav className="space-x-4">
          <Link to="/" className="hover:text-secondary">Home</Link>
          <Link to="/about" className="hover:text-secondary">About</Link>
          <Link to="/contact" className="hover:text-secondary">Contact</Link>
        </nav>
      </div>
    </header>
  );
}*/


/*import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-primary text-white shadow-lg">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        <h1 className="text-2xl font-bold">⛪ IGLESIA PENTECOSTAL MANA</h1>
        <nav className="space-x-4">
          <Link to="/" className="hover:text-secondary">Home</Link>
          <Link to="/about" className="hover:text-secondary">About</Link>
          <Link to="/contact" className="hover:text-secondary">Contact</Link>
          <Link to="/services" className="hover:text-secondary">Services</Link>
          <Link to="/events" className="hover:text-secondary">Events</Link>
          <Link to="/gallery" className="hover:text-secondary">Gallery</Link>
          <Link to="/blog" className="hover:text-secondary">Blog</Link>
          <Link to="/donate" className="hover:text-secondary">Donate</Link>
          <Link to="/sermons" className="hover:text-secondary">Sermons</Link>
          <Link to="/ministries" className="hover:text-secondary">Ministries</Link>
          <Link to="/leadership" className="hover:text-secondary">Leadership</Link>
          <Link to="/testimonials" className="hover:text-secondary">Testimonials</Link>
          <Link to="/faq" className="hover:text-secondary">FAQ</Link>
          <Link to="/resources" className="hover:text-secondary">Resources</Link>
          <Link to="/register" className="hover:text-secondary">Register</Link>
          <Link to="/login" className="hover:text-secondary">Login</Link>
          <Link to="/profile" className="hover:text-secondary">Profile</Link>
          <Link to="/dashboard" className="hover:text-secondary">Dashboard</Link>
        </nav>
      </div>
    </header>
  );
}*/



/*import { Link } from "react-router-dom";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-primary text-white shadow-lg">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        <h1 className="text-2xl font-bold">⛪ IGLESIA PENTECOSTAL MANA</h1>

        {/* Desktop Nav *
        <nav className="hidden md:flex space-x-4">
          <Link to="/" className="hover:text-secondary">Home</Link>
          <Link to="/about" className="hover:text-secondary">About</Link>
          <Link to="/contact" className="hover:text-secondary">Contact</Link>
          <Link to="/services" className="hover:text-secondary">Services</Link>

          {/* Dropdown *
          <div className="relative group">
            <button className="hover:text-secondary">More ▼</button>
            <div className="absolute hidden group-hover:block bg-primary mt-1 shadow-lg">
              <Link to="/events" className="block px-4 py-2 hover:text-secondary">Events</Link>
              <Link to="/gallery" className="block px-4 py-2 hover:text-secondary">Gallery</Link>
              <Link to="/blog" className="block px-4 py-2 hover:text-secondary">Blog</Link>
              <Link to="/donate" className="block px-4 py-2 hover:text-secondary">Donate</Link>
              <Link to="/sermons" className="block px-4 py-2 hover:text-secondary">Sermons</Link>
              <Link to="/ministries" className="block px-4 py-2 hover:text-secondary">Ministries</Link>
              <Link to="/leadership" className="block px-4 py-2 hover:text-secondary">Leadership</Link>
              <Link to="/testimonials" className="block px-4 py-2 hover:text-secondary">Testimonials</Link>
              <Link to="/faq" className="block px-4 py-2 hover:text-secondary">FAQ</Link>
              <Link to="/resources" className="block px-4 py-2 hover:text-secondary">Resources</Link>
              <Link to="/register" className="block px-4 py-2 hover:text-secondary">Register</Link>
              <Link to="/login" className="block px-4 py-2 hover:text-secondary">Login</Link>
              <Link to="/profile" className="block px-4 py-2 hover:text-secondary">Profile</Link>
              <Link to="/dashboard" className="block px-4 py-2 hover:text-secondary">Dashboard</Link>
            </div>
          </div>
        </nav>

        {/* Mobile Menu Button *
        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>

        {/* Mobile Menu *
        {menuOpen && (
          <div className="absolute top-full left-0 w-full bg-primary text-white flex flex-col md:hidden">
            <Link to="/" className="px-4 py-2 hover:text-secondary">Home</Link>
            <Link to="/about" className="px-4 py-2 hover:text-secondary">About</Link>
            <Link to="/contact" className="px-4 py-2 hover:text-secondary">Contact</Link>
            <Link to="/services" className="px-4 py-2 hover:text-secondary">Services</Link>
            <Link to="/events" className="px-4 py-2 hover:text-secondary">Events</Link>
            <Link to="/gallery" className="px-4 py-2 hover:text-secondary">Gallery</Link>
            <Link to="/blog" className="px-4 py-2 hover:text-secondary">Blog</Link>
            <Link to="/donate" className="px-4 py-2 hover:text-secondary">Donate</Link>
            <Link to="/sermons" className="px-4 py-2 hover:text-secondary">Sermons</Link>
            <Link to="/ministries" className="px-4 py-2 hover:text-secondary">Ministries</Link>
            <Link to="/leadership" className="px-4 py-2 hover:text-secondary">Leadership</Link>
            <Link to="/testimonials" className="px-4 py-2 hover:text-secondary">Testimonials</Link>
            <Link to="/faq" className="px-4 py-2 hover:text-secondary">FAQ</Link>
            <Link to="/resources" className="px-4 py-2 hover:text-secondary">Resources</Link>
            <Link to="/register" className="px-4 py-2 hover:text-secondary">Register</Link>
            <Link to="/login" className="px-4 py-2 hover:text-secondary">Login</Link>
            <Link to="/profile" className="px-4 py-2 hover:text-secondary">Profile</Link>
            <Link to="/dashboard" className="px-4 py-2 hover:text-secondary">Dashboard</Link>
          </div>
        )}
      </div>
    </header>
  );
}*/



