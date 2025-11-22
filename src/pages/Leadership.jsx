/*export default function Leadership(){
  const leaders = [
    {name:'Nelin, Salai and Valantina', role:'Worship Leader'},
    {name:'Pastor Ramón Martinez and Yolanda Reyes', role:'Lead Pastor'},
    {name:'Dinoshka and Yusmeli', role:'Youth Pastor'},
  ]
  return (
    <section>
      <h2 className="text-3xl font-bold text-indigo-700">Leadership</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {leaders.map(l => (
          <div key={l.name} className="rounded-xl bg-white p-6 text-center shadow hover:shadow-lg">
            <img className="mx-auto h-24 w-24 rounded-full object-cover" src="/assets/Priye.jpg" alt={l.name}/>
            <h3 className="mt-3 text-lg font-bold">{l.name}</h3>
            <p className="text-sm text-gray-600">{l.role}</p>
          </div>
        ))}
      </div>
    </section>
  )
}*/

/*export default function Leadership() {
  const leaders = [
    {
      name: "Nelin, Salai and Valantina",
      role: "Worship Leader",
      image: "/assets/Valentina.jpg"
    },
    {
      name: "Pastor Ramón Martinez and Yolanda Reyes",
      role: "Lead Pastor",
      image: "/assets/Pastores.jpg"
    },
    {
      name: "Dinoshka and Yusmeli",
      role: "Youth Pastor",
      image: "/assets/Dinoshka.jpg"
    }
  ];

  return (
    <section className="px-6 py-10">
      <h2 className="text-3xl font-bold text-indigo-700 text-center">
        Leadership
      </h2>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {leaders.map(l => (
          <div
            key={l.name}
            className="rounded-xl bg-white p-6 text-center shadow hover:shadow-lg transition"
          >
            <img
              className="mx-auto h-28 w-28 rounded-full object-cover border-4 border-indigo-200 shadow-md"
              src={l.image}
              alt={l.name}
            />
            <h3 className="mt-4 text-lg font-bold text-gray-800">{l.name}</h3>
            <p className="text-sm text-gray-600">{l.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}*/

/*import { useTranslation } from "react-i18next"

export default function Leadership() {
  const { t } = useTranslation()

  const leaders = [
    { name: t("leader1_name"), role: t("leader1_role"), img: "/assets/Priye.jpg" },
    { name: t("leader2_name"), role: t("leader2_role"), img: "/assets/Legliz.jpg" },
    { name: t("leader3_name"), role: t("leader3_role"), img: "/assets/Yosmali.jpg" }
  ]

  return (
    <section className="min-h-screen flex flex-col items-center justify-center p-8 bg-gray-100">
      <h2 className="text-3xl font-bold text-indigo-700 mb-6">{t("leadership_title")}</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {leaders.map((l, idx) => (
          <div
            key={idx}
            className="rounded-xl bg-white p-6 text-center shadow hover:shadow-lg"
          >
            <img
              className="mx-auto h-24 w-24 rounded-full object-cover"
              src={l.img}
              alt={l.name}
            />
            <h3 className="mt-3 text-lg font-bold">{l.name}</h3>
            <p className="text-sm text-gray-600">{l.role}</p>
          </div>
        ))}
      </div>
    </section>
  )
}*/

import { useTranslation } from "react-i18next"

export default function Leadership() {
  const { t } = useTranslation()

  const leaders = [
    { name: "Nelin, Salai and Valantina", roleKey: "worship_leader", img: "/assets/Priye.jpg" },
    { name: "Pastor Ramón Martinez and Yolanda Reyes", roleKey: "lead_pastor", img: "/assets/Pastores1.jpg" },
    { name: "Dinoshka and Yusmeli", roleKey: "youth_pastor", img: "/assets/Yosmali.jpg" }
  ]

  return (
    <section className="min-h-screen p-8 bg-gray-100">
      <h2 className="text-3xl font-bold text-indigo-700 text-center mb-8">
        {t("leadership_title")}
      </h2>
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {leaders.map(l => (
          <div key={l.name} className="rounded-xl bg-white p-6 text-center shadow hover:shadow-lg transition">
            <img className="mx-auto h-24 w-24 rounded-full object-cover" src={l.img} alt={l.name}/>
            <h3 className="mt-3 text-lg font-bold">{l.name}</h3>
            <p className="text-sm text-gray-600">{t(l.roleKey)}</p>
          </div>
        ))}
      </div>
    </section>
  )
}


