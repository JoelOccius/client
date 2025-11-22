/*export default function Contact() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-indigo-700">Contact Us</h2>
      <p className="mt-4">Have questions? We'd love to hear from you.</p>
      <form className="mx-auto mt-6 max-w-xl space-y-4 rounded-xl bg-white p-6 shadow">
        <input className="w-full rounded-lg border border-gray-300 p-3" placeholder="Your name" />
        <input className="w-full rounded-lg border border-gray-300 p-3" placeholder="Email address" />
        <textarea className="w-full rounded-lg border border-gray-300 p-3" placeholder="Message" rows="5"></textarea>
        <button className="w-full rounded-lg bg-indigo-600 px-4 py-3 font-semibold text-white hover:bg-indigo-700">Send</button>
      </form>
    </section>
  )
}*/

import { useTranslation } from "react-i18next"

export default function Contact() {
  const { t } = useTranslation()

  return (
    <section className="min-h-screen flex flex-col items-center justify-center p-8 bg-white">
      <h2 className="text-3xl font-bold text-indigo-700 mb-4">{t("contact_title")}</h2>
      <p className="text-lg text-gray-700 leading-relaxed max-w-3xl text-center mb-6">
        {t("contact_text")}
      </p>

      <form className="w-full max-w-lg bg-gray-100 p-6 rounded-xl shadow space-y-4">
        <input
          type="text"
          placeholder={t("contact_name")}
          className="w-full p-3 rounded-lg border border-gray-300"
        />
        <input
          type="email"
          placeholder={t("contact_email")}
          className="w-full p-3 rounded-lg border border-gray-300"
        />
        <textarea
          placeholder={t("contact_message")}
          className="w-full p-3 rounded-lg border border-gray-300"
          rows="4"
        ></textarea>
        <button className="w-full bg-indigo-600 text-white px-6 py-3 rounded-lg shadow hover:bg-indigo-700 transition">
          {t("contact_button")}
        </button>
      </form>
    </section>
  )
}
