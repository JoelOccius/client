/*export default function Brothers() {
  return (
    <section>
      <h2 className="text-2xl font-bold text-indigo-700">Children's Group </h2>
      <p className="mt-4 text-gray-700">
        <img
        className="mx-auto mt-6 w-full max-w-3xl rounded-2xl shadow"
        src="/assets/timoun.jpg"
        alt="About"
      />
         Children, obey your parents in the Lord, for this is right
      </p>
    </section>
  )
}*/

import { useTranslation } from "react-i18next"

export default function Children() {
  const { t } = useTranslation()

  const children = [
    { name: "Sophia Martinez", role: t("children_role1"), img: "/assets/child1.jpg" },
    { name: "Liam Brown", role: t("children_role2"), img: "/assets/child2.jpg" },
    { name: "Olivia Garcia", role: t("children_role3"), img: "/assets/child3.jpg" }
  ]

  return (
    <section className="px-6 py-10 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold text-indigo-700 text-center mb-8">
        {t("children_title")}
      </h2>

      <div className="grid gap-6 md:grid-cols-3">
        {children.map((c, idx) => (
          <div
            key={idx}
            className="rounded-xl bg-white p-6 text-center shadow hover:shadow-lg transition"
          >
            <img
              className="mx-auto h-32 w-32 rounded-full object-cover mb-4"
              src={c.img}
              alt={c.name}
            />
            <h3 className="text-lg font-bold text-gray-800">{c.name}</h3>
            <p className="text-sm text-gray-600">{c.role}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

