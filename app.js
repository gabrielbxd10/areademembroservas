/* =====================================================================
   ÁREA DE MIEMBROS · HIERBAS SAGRADAS
   --------------------------------------------------------------------
   Para cambiar/ajustar un material, edita la lista CONTENIDO abajo.
   - titulo:   nombre mostrado en la card
   - tag:      etiqueta pequeña en la parte superior de la card
   - img:      imagen de portada (URL)
   - link:     enlace que se abre al hacer clic (Google Drive)
   - destaque: true  -> aparece grande arriba (úsalo solo en 1)
   ===================================================================== */

const CONTENIDO = [
  { titulo: "Plantas que Sanan el Alma", tag: "Ebook principal", destaque: true,
    img: "https://i.imgur.com/5CF8T44.jpg",
    link: "https://drive.google.com/file/d/1p70kvPxp_PEa5m1ingHvPlTmVAM_b2Sp/view?usp=sharing",
    desc: "El material principal: plantas y rituales para sanar, equilibrar y renovar tu energía." },

  { titulo: "Baños Sagrados", tag: "Ebook",
    img: "https://i.imgur.com/SHnI3Wk.jpg",
    link: "https://drive.google.com/file/d/1n_Jkq4MBmaV4cLS3IJu2qzJCkl3xTovb/view?usp=sharing" },

  { titulo: "Oráculo de las Hierbas", tag: "Oráculo",
    img: "https://i.imgur.com/SGHhmwh.jpg",
    link: "https://drive.google.com/file/d/17puxA1m3XtxTFgK-JAgZVYyQMsVuXHvn/view?usp=sharing" },

  { titulo: "Calendario Lunar", tag: "Guía",
    img: "https://i.imgur.com/sAAlkKD.jpg",
    link: "https://drive.google.com/file/d/1l2A5ytT4o10E1yO_VVaY4l-bgZpD-Plm/view?usp=sharing" },

  { titulo: "Hierbas Sagradas", tag: "Esencial",
    img: "https://i.imgur.com/T20g3v3.jpg",
    link: "https://drive.google.com/file/d/1Q4dBd4l13obij5L2fWBn7vIMnqJquJ3v/view?usp=sharing" },

  { titulo: "Guía de las Hierbas", tag: "Guía",
    img: "https://i.imgur.com/jssUdYH.jpg",
    link: "https://drive.google.com/file/d/1ACxW5jk3bSqVsXDH9SCWMZJQ63CQi-zG/view?usp=sharing" },

  { titulo: "Rituales de Prosperidad", tag: "Rituales",
    img: "https://i.imgur.com/VEOB0BO.jpg",
    link: "https://drive.google.com/file/d/1eHb9C9pGiQm1PM_E6cSY52Qf6lymYIqc/view?usp=sharing" },

  { titulo: "Protección y Energía del Hogar", tag: "Con hierbas",
    img: "https://i.imgur.com/HGeSM6s.jpg",
    link: "https://drive.google.com/file/d/1g2tzn3-OxcVp4DQXtF3w17cbFsQgKIyD/view?usp=sharing" },

  { titulo: "Tés que Sanan el Alma", tag: "Tés",
    img: "https://i.imgur.com/fhr0dHJ.jpg",
    link: "https://drive.google.com/file/d/1efaXCjM1ABIg-QlwVv2T8CqsTRT2MMZt/view?usp=sharing" },

  { titulo: "Amor Propio", tag: "Cuidado",
    img: "https://i.imgur.com/WfID0q5.jpg",
    link: "https://drive.google.com/file/d/1evBoHg4cjdhgRIijSdBFrdtjOPOw3wZM/view?usp=sharing" },

  { titulo: "50 Rituales: Baños y Tés", tag: "Colección",
    img: "https://i.imgur.com/YceUk24.jpg",
    link: "https://drive.google.com/file/d/1FGfDamZ3VOgTYaa-q6gER1wPLImyrPFY/view?usp=sharing" },
];

const grid = document.getElementById("grid");
const featuredWrap = document.querySelector(".featured");

function abrir(link) {
  window.open(link, "_blank", "noopener");
}

function makeCard(item) {
  const el = document.createElement("button");
  el.type = "button";
  el.className = "card";
  el.setAttribute("aria-label", `Abrir ${item.titulo}`);
  el.innerHTML = `
    <div class="cover">
      <img class="cover__img" src="${item.img}" alt="${item.titulo}" loading="lazy" />
    </div>
    <div class="card__foot">
      <span class="card__foot-title">${item.titulo}</span>
      <span class="pill">Abrir
        <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </span>
    </div>`;
  el.addEventListener("click", () => abrir(item.link));
  return el;
}

function makeFeatured(item) {
  const el = document.createElement("button");
  el.type = "button";
  el.className = "featured-card";
  el.setAttribute("aria-label", `Abrir ${item.titulo}`);
  el.innerHTML = `
    <div class="cover"><img class="cover__img" src="${item.img}" alt="${item.titulo}" /></div>
    <div class="featured-card__body">
      <span class="chip">${item.tag}</span>
      <h3>${item.titulo}</h3>
      <p>${item.desc || "Toca para abrir este material."}</p>
      <span class="open-link">ABRIR MATERIAL →</span>
    </div>`;
  el.addEventListener("click", () => abrir(item.link));
  return el;
}

/* render */
CONTENIDO.forEach((item) => {
  if (item.destaque) {
    featuredWrap.appendChild(makeFeatured(item));
  } else {
    grid.appendChild(makeCard(item));
  }
});

/* ===== navegación por pestañas (holders fijos) ===== */
const tabs = document.querySelectorAll(".tab");
const views = {
  inicio: document.getElementById("view-inicio"),
  bonus: document.getElementById("view-bonus"),
};

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.view;
    tabs.forEach((t) => t.classList.toggle("is-active", t === tab));
    Object.entries(views).forEach(([name, view]) => {
      view.classList.toggle("is-active", name === target);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
