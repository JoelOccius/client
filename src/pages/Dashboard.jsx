/*export default function Dashboard() {
  const cards = [
    { k: 'Members', v: 120 },
    { k: 'New Visitors', v: 8 },
    { k: 'Weekly Giving', v: '$2,430' },
    { k: 'Upcoming Events', v: 4 }
  ]
  return (
    <section>
      <h2 className="text-3xl font-bold text-indigo-700">Admin Dashboard</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-4">
        {cards.map(c => (
          <div key={c.k} className="rounded-xl bg-white p-6 shadow">
            <div className="text-sm text-gray-500">{c.k}</div>
            <div className="mt-2 text-2xl font-bold">{c.v}</div>
            <img
              className="mx-auto mt-6 w-full max-w-3xl rounded-2xl shadow"
              src="/assets/Imagem .jpg"
              alt="About"
            />
            <p>"Come to me, all you who labor and are heavily burdened, and I will give you rest".</p>
          </div>
        ))}
      </div>
    </section>
  )
}*/

import { useTranslation } from "react-i18next"

export default function Dashboard() {
  const { t } = useTranslation()

  const cards = [
    { k: t("members"), v: 120 },
    { k: t("new_visitors"), v: 8 },
    { k: t("weekly_giving"), v: "$2,430" },
    { k: t("upcoming_events"), v: 4 },
  ]

  return (
    <section className="p-6">
      <h2 className="text-3xl font-bold text-indigo-700 mb-6">
        {t("admin_dashboard")}
      </h2>

      <div className="grid gap-6 md:grid-cols-4">
        {cards.map((c, idx) => (
          <div
            key={idx}
            className="rounded-xl bg-white p-6 shadow hover:shadow-lg transition"
          >
            <div className="text-sm text-gray-500">{c.k}</div>
            <div className="mt-2 text-2xl font-bold">{c.v}</div>

            <img
              className="mx-auto mt-6 w-full max-w-xs rounded-2xl shadow"
              src="/assets/Imagem .jpg"
              alt={c.k}
            />

            <p className="mt-4 text-gray-700 italic text-sm text-center">
              {t("dashboard_quote")}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
