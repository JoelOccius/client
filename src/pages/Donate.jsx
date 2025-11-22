/*export default function Donate(){
  return (
    <section>
      <h2 className="text-3xl font-bold text-indigo-700">Give & Support</h2>
      <p className="mt-4 text-gray-700">Your generosity fuels the mission—thank you!</p>
      <div className="mt-6 rounded-xl bg-white p-6 shadow">
        <label className="block text-sm font-semibold">Amount (USD)</label>
        <input className="mt-2 w-full rounded-lg border border-gray-300 p-3" placeholder="e.g. 50.00" />
        <button className="mt-4 w-full rounded-lg bg-indigo-600 px-4 py-3 font-semibold text-white hover:bg-indigo-700">Donate</button>
      </div>
    </section>
  )
}*/

import { useTranslation } from "react-i18next"

export default function Donate() {
  const { t } = useTranslation()

  return (
    <section className="min-h-screen flex flex-col items-center justify-center p-8 bg-gray-50">
      <h2 className="text-3xl font-bold text-indigo-700 mb-4">{t("donate_title")}</h2>
      <p className="text-lg text-gray-700 leading-relaxed max-w-3xl text-center">
        {t("donate_text")}
      </p>
      <button className="mt-6 bg-yellow-400 text-black px-6 py-3 rounded-lg shadow hover:bg-yellow-500 transition">
        {t("donate_button")}
      </button>
    </section>
  )
}
