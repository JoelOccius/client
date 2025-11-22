/*export default function Brothers() {
  return (
    <section>
      <h2 className="text-2xl font-bold text-indigo-700">Youth Group</h2>
      <p className="mt-4 text-gray-700">
        <img
        className="mx-auto mt-6 w-full max-w-3xl rounded-2xl shadow"
        src="/assets/jen2.jpg"
        alt="About"
      />
        The church's youth group is engaged in service, visitation, and community support.
      </p>
    </section>
  )
}*/

import { useTranslation } from "react-i18next"

export default function Youth() {
  const { t } = useTranslation()

  const youths = [
    { name: "Daniel Perez", role: t("youth_role1"), img: "/assets/youth1.jpg" },
    { name: "Emily Johnson", role: t("youth_role2"), img: "/assets/youth2.jpg" },
    { name: "Carlos Silva", role: t("youth_role3"), img: "/assets/youth3.jpg" }
  ]

  return (
    <section className="px-6 py-10 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold text-indigo-700 text-center mb-8">
        {t("youth_title")}
      </h2>

      <div className="grid gap-6 md:grid-cols-3">
        {youths.map((y, idx) => (
          <div
            key={idx}
            className="rounded-xl bg-white p-6 text-center shadow hover:shadow-lg transition"
          >
            <img
              className="mx-auto h-32 w-32 rounded-full object-cover mb-4"
              src={y.img}
              alt={y.name}
            />
            <h3 className="text-lg font-bold text-gray-800">{y.name}</h3>
            <p className="text-sm text-gray-600">{y.role}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

