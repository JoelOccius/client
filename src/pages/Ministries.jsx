/*port default function Ministries() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-indigo-700">Ministries</h2>
      <div className="mt-4 text-gray-700 leading-relaxed">Explore ministries for kids, youth, adults, and outreach. Find your place to serve.</div>
      <img 
  className="mx-auto mt-6 w-full max-w-md rounded-2xl shadow" 
  src="/assets/Yosmali.jpg" 
  alt="Ministries" 
/>
    </section>
  )
}*/

import { useTranslation } from "react-i18next"

export default function Ministries() {
  const { t } = useTranslation()

  return (
    <section className="min-h-screen flex flex-col items-center justify-center p-8 bg-gray-100">
      <h2 className="text-3xl font-bold text-indigo-700 mb-4">
        {t("ministries_title")}
      </h2>
      <p className="text-lg text-gray-700 leading-relaxed max-w-3xl text-center">
        {t("ministries_text")}
      </p>
      <img
        className="mx-auto mt-6 w-full max-w-2xl rounded-xl shadow"
        src="/assets/Yosmali.jpg"
        alt={t("ministries")}
      />
    </section>
  )
}
