/*export default function Footer() {
  return (
    <footer className="mt-10 bg-gray-900 py-8 text-gray-300">
      <div className="container mx-auto grid gap-6 md:grid-cols-3">
        <div>
          <h4 className="text-lg font-bold text-white">Pentecostal Mana</h4>
          <p className="mt-2 text-sm">A place of faith, hope, and community.</p>
        </div>
        <div>
          <h4 className="text-lg font-bold text-white">Service Times</h4>
          <ul className="mt-2 text-sm leading-relaxed">
            <li>Sunday Worship – 10:00 AM</li>
            <li>Wednesday Bible Study – 7:00 PM</li>
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-bold text-white">Contact</h4>
          <p className="mt-2 text-sm">123 Faith Ave, Your City</p>
          <p className="text-sm">info@church.com • (555) 555-5555</p>
        </div>
      </div>
      <div className="container mx-auto mt-6 border-t border-white/10 pt-4 text-center text-xs">
        © {new Date().getFullYear()} Pentecostal Mana. All rights reserved.
      </div>
    </footer>
  )
}*/

/*export default function Footer() {
  return (
    <footer className="bg-dark text-light py-6 mt-10">
      <div className="container mx-auto text-center">
        
        <p className="text-sm">
          © {new Date().getFullYear()} Church Starter. All rights reserved.
        </p>
        <br /> <br />
        <p> Praise The LORD, my soul! All that is within me, praise his holy name!</p>
        <br />
        <p>🧑‍🎓Website created by programmer JOEL OCCIUS</p>
      </div>
    </footer>
  );
}*/

/*import { FaFacebook, FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa"

export default function Footer() {
  return (
    <footer className="bg-dark text-light py-6 mt-10">
      <div className="container mx-auto text-center">
        {/* Tèks footer *
        <p className="text-sm">
          © {new Date().getFullYear()} Church Starter. All rights reserved.
        </p>
        <br /> <br />
        <p>Praise The LORD, my soul! All that is within me, praise his holy name!</p>
        <br />
        <p>🧑‍🎓 Website created by programmer JOEL OCCIUS</p>

        {/* Icônes sosyal yo *
        <div className="flex justify-center space-x-6 text-2xl mt-6">
          {/* Facebook *
          
          <a
            href="https://www.facebook.com/votrepaj"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-500"
          >
            <FaFacebook />
          </a>

          {/* Instagram *
          <a
            href="https://www.instagram.com/votrepaj"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-pink-500"
          >
            <FaInstagram />
          </a>

          {/* TikTok *
          <a
            href="https://www.tiktok.com/@votrepaj"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-400"
          >
            <FaTiktok />
          </a>

          {/* WhatsApp *
          <a
            href="https://wa.me/11234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-green-500"
          >
            <FaWhatsapp />
          </a>
        </div>
      </div>
    </footer>
  )
}*/

import { useTranslation } from "react-i18next"
import { FaFacebook, FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa"

export default function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="bg-dark text-light py-6 mt-10">
      <div className="container mx-auto text-center">
        {/* Tèks footer tradui */}
        <p className="text-sm">
          © {new Date().getFullYear()} {t("footer_copyright")}
        </p>
        <br /> <br />
        <p>{t("footer_verse")}</p>
        <br />
        <p>🧑‍🎓 {t("footer_credit")}</p>
        <br />
        <p>📞{t("footer_Contact")}</p>

        {/* Icônes sosyal yo */}
        <div className="flex justify-center space-x-6 text-2xl mt-6">
          <a
            href="https://www.facebook.com/votrepaj"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-500"
          >
            <FaFacebook />
          </a>
          <a
            href="https://www.instagram.com/votrepaj"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-pink-500"
          >
            <FaInstagram />
          </a>
          <a
            href="https://www.tiktok.com/@votrepaj"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-400"
          >
            <FaTiktok />
          </a>
          <a
            href="https://wa.me/11234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-green-500"
          >
            <FaWhatsapp />
          </a>
        </div>
      </div>
    </footer>
  )
}



