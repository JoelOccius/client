/*export default function Testimonials(){
  const items = [
    {q:'I felt welcomed from day one!', a:'— Maria'},
    {q:'The sermons are biblical and uplifting.', a:'— Daniel'},
    {q:'Our kids love the children’s ministry.', a:'— Aisha'}
  ]
  return (
    <section>
      <h2 className="text-3xl font-bold text-indigo-700">What People Say</h2>
      <div className="mt-6 space-y-4">
        {items.map((t,i)=>(
          <blockquote key={i} className="rounded-xl bg-white p-6 shadow">
            <p className="text-lg">“{t.q}”</p>
            <footer className="mt-2 text-sm text-gray-600">{t.a}</footer>
          </blockquote>
        ))}
      </div>
    </section>
  )
}*/

import { useTranslation } from "react-i18next"

export default function Testimonials() {
  const { t } = useTranslation()

  const items = [
    { q: t("testimonial_1"), a: "— Maria" },
    { q: t("testimonial_2"), a: "— Daniel" },
    { q: t("testimonial_3"), a: "— Aisha" }
  ]

  return (
    <section className="px-6 py-10 bg-gray-50">
      <h2 className="text-3xl font-bold text-indigo-700 text-center">
        {t("testimonials_title")}
      </h2>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {items.map((tItem, i) => (
          <blockquote
            key={i}
            className="rounded-xl bg-white p-6 shadow hover:shadow-lg transition"
          >
            <p className="text-lg italic text-gray-800">“{tItem.q}”</p>
            <footer className="mt-4 text-sm text-gray-600">{tItem.a}</footer>
          </blockquote>
        ))}
      </div>
    </section>
  )
}
