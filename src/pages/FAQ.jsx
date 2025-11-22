/*export default function FAQ(){
  const faqs = [
    {q:'What time are services?', a:'Sundays at 10 AM, Wednesdays at 7 PM.'},
    {q:'Do you have kids programs?', a:'Yes! During main service and midweek.'},
    {q:'How can I get baptized?', a:'Talk to a pastor; we’ll guide you through.'},
  ]
  return (
    <section>
      <h2 className="text-3xl font-bold text-indigo-700">Frequently Asked Questions</h2>
      <ul className="mt-6 space-y-4">
        {faqs.map((f,i)=>(
          <li key={i} className="rounded-xl bg-white p-6 shadow">
            <h3 className="text-lg font-bold">{f.q}</h3>
            <p className="mt-2 text-gray-600">{f.a}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}*/

import { useTranslation } from "react-i18next"

export default function FAQ() {
  const { t } = useTranslation()

  const faqs = [
    {
      q: t("faq_q1"),
      a: t("faq_a1")
    },
    {
      q: t("faq_q2"),
      a: t("faq_a2")
    },
    {
      q: t("faq_q3"),
      a: t("faq_a3")
    }
  ]

  return (
    <section className="min-h-screen px-6 py-10 bg-gray-50">
      <h2 className="text-3xl font-bold text-indigo-700 text-center">
        {t("faq_title")}
      </h2>

      <div className="mt-8 max-w-3xl mx-auto space-y-6">
        {faqs.map((item, idx) => (
          <div
            key={idx}
            className="rounded-xl bg-white p-6 shadow hover:shadow-lg transition"
          >
            <h3 className="font-semibold text-lg text-indigo-600">{item.q}</h3>
            <p className="mt-2 text-gray-700">{item.a}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
