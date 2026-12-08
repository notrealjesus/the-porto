/* Bahasa: tambah/ubah teks statis di sini. Kunci cocok dengan atribut data-i18n di index.html */
const I18N = {
  id: {
    "nav.work": "Proyek",
    "nav.about": "Tentang",
    "nav.services": "Layanan",
    "nav.experience": "Pengalaman",
    "nav.cta": "Hubungi saya",
    "nav.avail": "Tersedia untuk bekerja",
    "hero.role": "Ilmu Politik & Web Builder",
    "nav.btn1" : "Tentang Saya",
    "nav.btn2" : "Proyek Saya",
    "hero.desc":
      "Lulusan ilmu politik yang mempunyai fokus pada hal administrasi, logistik operasional, dan pengembangan teknologi.",
    "hero.cta": "Ayo berkolaborasi ↗",
    "work.title": "Project Saya",
    "about.1": "Disiplin,",
    "about.2": "",
    "about.3": "Strategis & Visioner.",
    "about.p1":
      "Saya merupakan lulusan S1 Ilmu Politik dengan pengalaman lebih dari 2 tahun dalam bidang administrasi serta lebih dari 4 tahun di bidang operasional dan logistik. Pengalaman tersebut membentuk kemampuan saya dalam mengelola dokumentasi, mengoordinasikan kebutuhan administratif, menjaga ketepatan proses kerja, serta memastikan pelaksanaan operasional berjalan sesuai prosedur.",
    "about.p2":
      "Di luar pengalaman profesional, saya memiliki ketertarikan pada pengembangan teknologi digital, khususnya web development dan produksi konten. Ketertarikan tersebut saya kembangkan melalui pembuatan website, pengelolaan informasi, dan eksplorasi teknologi sebagai sarana untuk membangun sistem penyampaian informasi yang lebih terstruktur dan efektif. Saya mengedepankan ketelitian, kedisiplinan, dan kemampuan beradaptasi dalam menyelesaikan pekerjaan, dengan perhatian terhadap detail mulai dari akurasi dokumentasi hingga keteraturan alur kerja.",
    "tag.1": "Web",
    "tag.2": "Konten",
    "tag.3": "Podcast",
    "tag.4": "Administrasi",
    "svc.title": "Pengalaman Bekerja ",
    "exp.title": "Pengalaman",
    "foot.1": "Good ideas deserve",
    "foot.2": "thoughtful execution",
    "foot.3": "Make It Clear, Make It Work.",
    "foot.rights": "Hak cipta dilindungi.",
    "org.title": "Pengalaman Organisasi",
    "form.name": "Nama",
    "form.email": "Email",
    "form.msg": "Pesan",
    "form.send": "Kirim pesan",
    "form.or": "Atau kirim lewat email:",
  },
  en: {
    "nav.work": "Project",
    "nav.about": "About",
    "nav.services": "Services",
    "nav.experience": "Experience",
    "nav.cta": "Get in touch",
    "nav.avail": "Available for work",
    "hero.role": "Political Science & Web Builder",
    "nav.btn1" : "About Me",
    "nav.btn2" : "My Project",
    "hero.desc":
      "Political Science graduate building websites, content, and workflows that are clear, tidy, and dependable.",
    "hero.cta": "Let’s collaborate ↗",
    "work.title": "My Project",
    "about.1": "Dicipline,",
    "about.2": "",
    "about.3": "Strategist & Visioner.",
    "about.p1":
      "A Political Science background taught me to see systems: who is involved, what is at stake, and how a message must reach the right person.",
    "about.p2":
      "I bring that approach to the web and digital content: structure first, clear language, then calm visuals. I care about details, from proofreading reports to making sure documents reach the right hands.",
    "tag.1": "Web",
    "tag.2": "Content",
    "tag.3": "Podcast",
    "tag.4": "Coordination",
    "svc.title": "Work Experience",
    "exp.title": "Experience",
    "foot.1": "Got a vision you",
    "foot.2": "want to bring to life?",
    "foot.3": "Let’s collaborate.",
    "foot.rights": "All rights reserved.",
    "org.title": "Organizational Experience",
    "form.name": "Name",
    "form.email": "Email",
    "form.msg": "Message",
    "form.send": "Send message",
    "form.or": "Or email me directly:",
  },
};

let LANG = "id";
try {
  LANG = localStorage.getItem("lang") || "id";
} catch (e) {}
function setLang(l) {
  LANG = l;
  try {
    localStorage.setItem("lang", l);
  } catch (e) {}
  document.documentElement.lang = l;
  document.querySelectorAll("[data-i18n]").forEach((e) => {
    const v = I18N[l][e.dataset.i18n];
    if (v != null) e.textContent = v;
  });
  document.getElementById("lang-cur").textContent = l.toUpperCase();
  document
    .querySelectorAll(".lang-opt")
    .forEach((o) => o.setAttribute("aria-selected", o.dataset.lang === l));
  if (window.onLang) window.onLang(l);
}
(() => {
  const box = document.getElementById("lang"),
    btn = document.getElementById("lang-btn");
  const set = (o) => {
    box.classList.toggle("lang-open", o);
    btn.setAttribute("aria-expanded", o);
  };
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    set(!box.classList.contains("lang-open"));
  });
  document.querySelectorAll(".lang-opt").forEach((o) =>
    o.addEventListener("click", () => {
      setLang(o.dataset.lang);
      set(false);
    }),
  );
  document.addEventListener("click", () => set(false));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") set(false);
  });
  setLang(LANG);
})();
