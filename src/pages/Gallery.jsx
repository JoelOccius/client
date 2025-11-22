/*export default function Gallery() {
  const imgs = ['worship','bible','prayer','choir','community','fellowship']
  return (
    <section>
      <h2 className="text-3xl font-bold text-indigo-700">Gallery</h2>
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3">
        {imgs.map((q,idx)=>(
          <img key={idx} className="h-48 w-full rounded-xl object-cover shadow" src={`/assets/Bible.avif ${q}`} alt={q}/>
        ))}
      </div>
    </section>
  )
}*/

/*export default function Gallery() {
  const imgs = [
    { name: "Worship", src: "/assets/Adorasyon3.jpg" },
    { name: "Bible", src: "/assets/Bible.avif" },
    { name: "Prayer", src: "/assets/Priye.jpg" },
    { name: "Choir", src: "/assets/Legliz.jpg" },
    { name: "Community", src: "/assets/Imagem .jpg" },
    { name: "Fellowship", src: "/assets/fellowship.jpg" },
  ];

  return (
    <section>
      <h2 className="text-3xl font-bold text-indigo-700">Gallery</h2>
      <div className="mt-6 grid grid-cols-2 gap-6 md:grid-cols-3">
        {imgs.map((item, idx) => (
          <div
            key={idx}
            className="flex flex-col items-center rounded-xl bg-white p-2 shadow"
          >
            <img
              className="h-48 w-full rounded-lg object-cover"
              src={item.src}
              alt={item.name}
            />
            <p className="mt-2 text-center text-lg font-semibold text-gray-700">
              {item.name}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}*/

/*export default function Gallery() {
  const imgs = [
    { name: "Worship", src: "/assets/Adorasyon3.jpg" },
    { name: "Bible", src: "/assets/Bible.avif" },
    { name: "Prayer", src: "/assets/Priye.jpg" },
    { name: "Choir", src: "/assets/Legliz.jpg" },
    { name: "Community", src: "/assets/Imagem igleja.jpg" },
    { name: "Fellowship", src: "/assets/fellowship.jpg" },
  ];

  return (
    <section className="px-6 py-10">
      <h2 className="text-4xl font-bold text-indigo-700 text-center">
        Gallery
      </h2>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {imgs.map((item, idx) => (
          <div
            key={idx}
            className="group relative overflow-hidden rounded-2xl shadow-lg"
          >
            {/* Imaj la *
            <img
              className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-110"
              src={item.src}
              alt={item.name}
            />

            {/* Overlay nwa ak teks la *
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-500 flex items-center justify-center">
              <p className="text-white text-2xl font-semibold">
                {item.name}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}*/

/*export default function Gallery() {
   const imgs = [
    { name: "Worship", src: "/assets/Adorasyon3.jpg" },
    { name: "Bible", src: "/assets/Bible.avif" },
    { name: "Prayer", src: "/assets/Priye.jpg" },
    { name: "Choir", src: "/assets/Legliz.jpg" },
    { name: "Community", src: "/assets/Imagem igleja.jpg" },
    { name: "Fellowship", src: "/assets/fellowship.jpg" },
  ];

  return (
    <section className="px-6 py-10">
      <h2 className="text-4xl font-bold text-indigo-700 text-center">
        Gallery
      </h2>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {imgs.map((item, idx) => (
          <div
            key={idx}
            className="overflow-hidden rounded-2xl shadow-lg bg-white"
          >
            {/* Imaj ak overlay *
            <div className="relative group">
              <img
                className="h-64 w-full object-cover"
                src={item.src}
                alt={item.name}
              />
              {/* Overlay *
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                <p className="text-white text-lg font-semibold">{item.name}</p>
              </div>
            </div>

            {/* Non anba imaj la *
            <div className="p-4 text-center">
              <p className="text-lg font-semibold text-gray-700">
                {item.name}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}*/

import { useTranslation } from "react-i18next"

export default function Gallery() {
  const { t } = useTranslation()

  const imgs = [
    { name: t("gallery_worship"), src: "/assets/Adorasyon3.jpg" },
    { name: t("gallery_bible"), src: "/assets/Bible.avif" },
    { name: t("gallery_prayer"), src: "/assets/Priye.jpg" },
    { name: t("gallery_choir"), src: "/assets/Legliz.jpg" },
    { name: t("gallery_community"), src: "/assets/Imagem igleja.jpg" },
    { name: t("gallery_fellowship"), src: "/assets/fellowship.jpg" }
  ]

  return (
    <section className="px-6 py-10">
      <h2 className="text-4xl font-bold text-indigo-700 text-center">
        {t("gallery_title")}
      </h2>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {imgs.map((item, idx) => (
          <div
            key={idx}
            className="overflow-hidden rounded-2xl shadow-lg bg-white"
          >
            {/* Imaj ak overlay */}
            <div className="relative group">
              <img
                className="h-64 w-full object-cover"
                src={item.src}
                alt={item.name}
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                <p className="text-white text-lg font-semibold">{item.name}</p>
              </div>
            </div>

            {/* Non anba imaj la */}
            <div className="p-4 text-center">
              <p className="text-lg font-semibold text-gray-700">{item.name}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}


