/*export default function Brothers() {
  return (
    <section>
      <h2 className="text-2xl font-bold text-indigo-700">Ladies Group</h2>
      <p className="mt-4 text-gray-700">
        <img
        className="mx-auto mt-6 w-full max-w-3xl rounded-2xl shadow"
        src="/assets/fanm.jpg"
        alt="About"
      />
        The church's women's group is engaged in service, visitation, and community support.
      </p>
    </section>
  )
}*/

import { useTranslation } from "react-i18next"

export default function Sisters() {
  const { t } = useTranslation()

  const sisters = [
    { name: "Anna Brown", role: t("sister_role1"), img: "/assets/sister1.jpg" },
    { name: "Maria Lopez", role: t("sister_role2"), img: "/assets/sister2.jpg" },
    { name: "Sophie Martin", role: t("sister_role3"), img: "/assets/sister3.jpg" }
  ]

  return (
    <section className="px-6 py-10 bg-gray-100 min-h-screen">
      <h2 className="text-3xl font-bold text-indigo-700 text-center mb-8">
        {t("sisters_title")}
      </h2>

      <div className="grid gap-6 md:grid-cols-3">
        {sisters.map((s, idx) => (
          <div
            key={idx}
            className="rounded-xl bg-white p-6 text-center shadow hover:shadow-lg transition"
          >
            <img
              className="mx-auto h-32 w-32 rounded-full object-cover mb-4"
              src={s.img}
              alt={s.name}
            />
            <h3 className="text-lg font-bold text-gray-800">{s.name}</h3>
            <p className="text-sm text-gray-600">{s.role}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

