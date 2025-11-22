/*export default function Brothers() {
  return (
    <section>
      <h2 className="text-2xl font-bold text-indigo-700">Brother Group</h2>
      <p className="mt-4 text-gray-700">
        <img
        className="mx-auto mt-6 w-full max-w-3xl rounded-2xl shadow"
        src="/assets/gason.jpg"
        alt="About"
      />
        The church's brotherhood is engaged in service, visitation, and community support.
      </p>
    </section>
  )
}*/

import { useTranslation } from "react-i18next"

export default function Brothers() {
  const { t } = useTranslation()

  const brothers = [
    { name: "RAFAEL Del MOLINA", role: t("brother_role1"), img: "/assets/brother1.jpg" },
    { name: "Michael Smith", role: t("brother_role2"), img: "/assets/brother2.jpg" },
    { name: "David Johnson", role: t("brother_role3"), img: "/assets/brother3.jpg" }
  ]

  return (
    <section className="px-6 py-10 bg-gray-100 min-h-screen">
      <h2 className="text-3xl font-bold text-indigo-700 text-center mb-8">
        {t("brothers_title")}
      </h2>

      <div className="grid gap-6 md:grid-cols-3">
        {brothers.map((b, idx) => (
          <div
            key={idx}
            className="rounded-xl bg-white p-6 text-center shadow hover:shadow-lg transition"
          >
            <img
              className="mx-auto h-32 w-32 rounded-full object-cover mb-4"
              src={b.img}
              alt={b.name}
            />
            <h3 className="text-lg font-bold text-gray-800">{b.name}</h3>
            <p className="text-sm text-gray-600">{b.role}</p>
          </div>
        ))}
      </div>
    </section>
  )
}



