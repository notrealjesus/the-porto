const L = (o) => (LANG === "en" && o.en ? { ...o, ...o.en } : o);
let first = true;
const fresh = (el) => {
  if (!first)
    el.querySelectorAll(".fade").forEach((x) => x.classList.add("in"));
};

// ===== PROYEK =====
const work = [
  {
    t: "Department Website",
    c: "Web Development",
    y: "2025",
    bg: "#5E3A30",
    d: "Membangun Website resmi program studi Ilmu Politik",
    url: "https://ilmupolitik.uinsgd.ac.id/index.html",
    imgs: [
      { src: "img/web1.jpg", cap: "Beranda" },
      { src: "img/web2.jpg", cap: "Halaman berita" },
    ],
  },
  {
    t: "Podcast Copywriter",
    c: "Content Concept",
    y: "2025",
    bg: "#0A0909",
    d: "Ide dan konsep podcast jurusan sebagai ruang diskusi publik tentang politik dan kampus.",
    url: "https://www.youtube.com/@ilmupolitiksgd",
    imgs: ["img/podc.jpg"],
  },
  {
    t: "Karya Tulis",
    c: "Journal",
    y: "2025",
    bg: "#5E3A30",
    d: "Mengkaji dinamika politik dan kebijakan berdasarkan realitas empiris, mengintegrasikan perspektif keilmuan politik, serta memanfaatkan teknologi untuk memperdalam proses analisis. ",
    url: "https://journal.goresearch.id/index.php/sij/article/view/167",
    label: "Baca jurnal",
    imgs: ["img/jurnal1.jpg", "img/skripsi.jpg"],
  },
];
[
  { d: "Build a website for Political Science Major.", label: "Visit website" },
  {
    d: "A concept for the department podcast: a public space for discussing politics and campus life.",
    label: "Visit Channel",
  },
  {
    d: "Examining political dynamics and policies based on empirical realities, integrating perspectives from political science, and leveraging technology to deepen the analytical process.",
    label: "Read journal",
  },
].forEach((e, i) => {
  if (work[i]) work[i].en = e;
});

const spans = [
  "md:col-span-7",
  "md:col-span-5 md:mt-24",
  "md:col-span-7 md:mt-2",
];
const norm = (a) => (typeof a === "string" ? { src: a } : a);
const mock = (bg) =>
  `<div class="slide"><div class="absolute inset-0 p-8 flex items-center justify-center"><div class="w-3/4 h-4/5 bg-paper rounded-xl shadow-2xl p-5"><div class="h-3 w-1/3 mb-4" style="background:${bg}"></div><div class="h-2 bg-sand mb-2"></div><div class="h-2 w-3/4 bg-sand mb-6"></div><div class="grid grid-cols-3 gap-2"><div class="h-14 bg-sand/60"></div><div class="h-14 bg-terra/70"></div><div class="h-14 bg-sand/60"></div></div></div></div></div>`;
const pad = (n) => String(n).padStart(2, "0");

const renderWork = () => {
  if (!document.getElementById("cards")) return;
  document.getElementById("cards").innerHTML = work
    .map((w0, i) => {
      const w = L(w0);
      const im = (w.imgs || []).map(norm),
        n = im.length;
      const slides = n
        ? im
            .map(
              (m) =>
                `<div class="slide"><span class="absolute inset-0 flex items-center justify-center p-4 text-center text-xs text-paper/50">${m.src}</span><img src="${m.src}" alt="${w.t}${m.cap ? " — " + m.cap : ""}" draggable="false" loading="lazy" onerror="this.remove()" class="absolute inset-0 w-full h-full object-cover">${m.cap ? `<span class="absolute left-4 bottom-4 z-10 text-xs font-medium bg-paper/90 rounded-full px-3 py-1.5">${m.cap}</span>` : ""}</div>`,
            )
            .join("")
        : mock(w.bg);
      return `
<article class="card ${w.span || spans[i % spans.length]} fade">
 <div class="slider relative rounded-3xl overflow-hidden aspect-[4/3]" style="background:${w.bg}" ${n > 1 ? 'data-cursor="Drag ↔"' : ""}>
  <div class="track" tabindex="0" aria-label="Galeri ${w.t}">${slides}</div>
  ${n > 1 ? `<button class="sbtn prev" aria-label="Sebelumnya">←</button><button class="sbtn next" aria-label="Berikutnya">→</button><span class="cnt absolute right-4 bottom-4 z-10 text-xs font-medium bg-ink/70 text-paper backdrop-blur rounded-full px-3 py-1.5">01 / ${pad(n)}</span>` : ""}
 </div>
 <div class="flex justify-between items-baseline mt-5"><h3 class="display text-2xl md:text-4xl">${w.t}</h3><span class="text-sm text-mute shrink-0 ml-4">${w.c} · ${w.y}</span></div>
 <p class="text-mute mt-2 max-w-md">${w.d}</p>
 ${w.url ? `<a href="${w.url}" target="_blank" rel="noopener" class="inline-block mt-3 text-sm font-semibold border-b-2 border-ink hover:text-terra hover:border-terra transition">${w.label || (LANG === "en" ? "Visit website" : "Kunjungi website")} ↗</a>` : ""}
</article>`;
    })
    .join("");
  const wc = document.getElementById("work-count");
  if (wc) wc.textContent = "(" + pad(work.length) + ")";

  // Slider: drag mouse, swipe sentuh, tombol panah, penghitung
  document.querySelectorAll(".slider").forEach((sl) => {
    const tr = sl.querySelector(".track"),
      n = tr.children.length,
      cnt = sl.querySelector(".cnt");
    const idx = () => Math.round(tr.scrollLeft / tr.clientWidth);
    const go = (i) =>
      tr.scrollTo({
        left: Math.max(0, Math.min(n - 1, i)) * tr.clientWidth,
        behavior: "smooth",
      });
    tr.addEventListener(
      "scroll",
      () => {
        if (cnt) cnt.textContent = pad(idx() + 1) + " / " + pad(n);
      },
      { passive: true },
    );
    sl.querySelector(".prev")?.addEventListener("click", () => go(idx() - 1));
    sl.querySelector(".next")?.addEventListener("click", () => go(idx() + 1));
    let down = false,
      sx = 0,
      s0 = 0,
      dx = 0;
    tr.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" || n < 2) return;
      down = true;
      dx = 0;
      sx = e.clientX;
      s0 = tr.scrollLeft;
      tr.classList.add("dragging", "nosnap");
      tr.setPointerCapture(e.pointerId);
    });
    tr.addEventListener("pointermove", (e) => {
      if (!down) return;
      dx = e.clientX - sx;
      tr.scrollLeft = s0 - dx;
    });
    const end = () => {
      if (!down) return;
      down = false;
      tr.classList.remove("dragging");
      let i = Math.round(s0 / tr.clientWidth);
      if (dx < -40) i++;
      else if (dx > 40) i--;
      go(i);
      setTimeout(() => tr.classList.remove("nosnap"), 700);
    };
    tr.addEventListener("pointerup", end);
    tr.addEventListener("pointercancel", end);
  });
  fresh(document.getElementById("cards"));
};

// ===== PENGALAMAN BEKERJA =====
const svcLogo = ["img/wwi.png", "img/spx.png", "img/dprd.jpg"];
// Foto: teks biasa = tanpa keterangan. Objek {src, cap, en} = dengan keterangan (tampil di pop-up).
const svcPhotos = [
  [
    {
      src: "img/wwi1.jpeg",
      cap: "Rapat Kerja Tahunan Bersama BBKSDA Provinsi Jawa Barat",
      en: "Annual Working Meeting with the West Java Province BBKSDA (Natural Resources Conservation Agency)",
    },
    {
      src: "img/wwi2.jpeg",
      cap: "Penyusunan dokumen Rapat Kerja Tahunan",
      en: "Preparation of Annual Work Meeting Documentation",
    },
    {
      src: "img/wwi3.jpeg",
      cap: "Ruang Pelaksanaan Rapat Kerja Tahunan",
      en: "Annual Work Meeting Venue",
    },
  ],
  [
    {
      src: "img/spx1.jpeg",
      cap: "Rekap pengiriman 1–31 Agustus 2026: 4.497 order terkirim, tingkat keberhasilan 92,53%",
      en: "Delivery recap, 1–31 August 2026: 4,497 orders delivered, 92.53% success rate",
    },
  ],
  [
    {
      src: "img/dprd2.jpg",
      cap: "Penyusunan Notulensi rapat badan anggaran DPRD Jawa Barat",
      en: "Preparation of Meeting Minutes for the West Java Provincial DPRD Budget Committee",
    },
    {
      src: "img/dprd3.jpg",
      cap: "Mengikuti Rapat Komisi bersama Komisi III",
      en: "Attending a Meeting of Commission III of the West Java Provincial DPRD",
    },
  ],
  [],
];
const ph = (p) => (typeof p === "string" ? { src: p } : p);
const gallery = (i) =>
  (svcPhotos[i] || []).length
    ? `<div onclick="event.stopPropagation()" class="md:ml-[4.5rem] pb-8 grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-3xl">${svcPhotos[
        i
      ]
        .map((p, k) => {
          const m = ph(p);
          return `<img src="${m.src}" alt="${m.cap || "Dokumentasi " + (k + 1)}" loading="lazy" onclick="openLB(${i},${k})" class="w-full aspect-[4/3] object-cover rounded-xl bg-sand/40 cursor-zoom-in hover:opacity-90 transition">`;
        })
        .join("")}</div>`
    : "";
const svc = [
  [
    "( Project Administrative Support )",
    "Bertanggungjawab melakukan koordinasi rapat tahunan dengan instansi pemerintah, serta mendukung kelancaran kegiatan administratif dalam persiapan rapat. Bertugas melakukan penyusunan notulensi serta pengdokumentasian hasil rapat sebagai referensi tindak lanjut",
  ],
  [
    "SPX Express Last Mile ",
    "Menangani operasional pengiriman harian dengan volume tinggi serta memastikan tidak melebihi SLA dan melakukan POD sesuai dengan ketentuan perusahaan.  Membantu kepala kurir dalam pengaturan distribusi tugas, dan penyelesaian kendala lapangan.  Mengelola komunikasi internal tim untuk memastikan efisiensi operasional dan kelancaran proses lastmile delivery.",
  ],
  [
    "Badan Anggaran DPRD Provinsi Jawa Barat (Student Internship) ",
    "Mendukung kegiatan administrasi dan analisis dasar dalam proses kerja Badan Anggaran DPRD. Mengikuti rapat koordinasi lintas instansi sebagai bagian dari proses perumusan dan pembahasan kebijakan anggaran daerah.  Membantu dokumentasi dan pencatatan hasil rapat untuk keperluan internal",
  ],
];
// Terjemahan EN (urutan sama dengan svc)
[
  [
    "( Project Administrative Support )",
    "Responsible for coordinating annual meetings with government agencies and supporting administrative activities in meeting preparation. Tasked with drafting minutes and documenting meeting results as a reference for follow-up actions.",
  ],
  [
    "SPX Express Last Mile",
    "Handled high-volume daily delivery operations, ensuring SLA was never exceeded and proof of delivery (POD) met company requirements. Assisted the head courier in distributing tasks and resolving field issues. Managed internal team communication to keep operations efficient and last-mile delivery running smoothly.",
  ],
  [
    "Budget Committee, West Java Provincial Parliament (Student Internship)",
    "Supported administrative activities and basic analysis in the work of the Budget Committee. Attended inter-agency coordination meetings as part of drafting and discussing regional budget policy. Helped document and record meeting results for internal needs.",
  ],
].forEach((e, i) => {
  if (svc[i]) svc[i][2] = e;
});

const renderSvc = () => {
  if (!document.getElementById("svc")) return;
  document.getElementById("svc").innerHTML = svc
    .map((s) => (LANG === "en" && s[2] ? s[2] : s))
    .map(
      (s, i) => `
<div class="border-b border-[#E5E5E5] ${i == 0 ? "open" : ""} fade cursor-pointer" onclick="this.classList.toggle('open')">
 <div class="row flex items-center gap-4 md:gap-10 py-7">
  <span class="text-mute text-sm w-2">0${i + 1}</span>
  <h3 class="display flex-1 text-xl md:2xl ml:12 flex items-center gap-3 md:gap-5">${svcLogo[i] ? `<img src="${svcLogo[i]}" alt="" class="h-8 md:h-12 w-auto object-contain shrink-0">` : ""}<span>${s[0]}</span></h3>
  <span class="plus text-3xl text-terra">+</span></div>
 <div class="acc"><div><p class="md:ml-[4.5rem] pb-5 max-w-xl text-mute text-lg">${s[1]}</p>${gallery(i)}</div></div></div>`,
    )
    .join("");
  fresh(document.getElementById("svc"));
};

// ===== EXPERIENCE (opsional, hanya jika #exp ada) =====
const exp = [
  ["2024 — Now", "Web & Content Builder", "Department Project"],
  ["2023 — 2024", "Courier & Volunteer Assistant to Head Courier", "SPX"],
  ["2022 — 2023", "Government Liaison", "PT WWI"],
];
[
  "Web & Content Builder",
  "Courier & Volunteer Assistant to Head Courier",
  "Government Liaison",
  "B.A. Political Science",
].forEach((r, i) => {
  if (exp[i]) exp[i][3] = r;
});
const renderExp = () => {
  if (!document.getElementById("exp")) return;
  document.getElementById("exp").innerHTML = exp
    .map((e) => [
      e[0].replace("Now", LANG === "id" ? "Sekarang" : "Now"),
      LANG === "en" && e[3] ? e[3] : e[1],
      e[2],
    ])
    .map(
      (e) => `
<div class="row fade grid grid-cols-12 gap-4 py-6 border-t border-[#E5E5E5] items-baseline">
 <span class="col-span-12 md:col-span-3 text-mute text-sm">${e[0]}</span>
 <span class="col-span-12 md:col-span-6 text-xl md:text-3xl font-semibold tracking-tight">${e[1]}</span>
 <span class="col-span-12 md:col-span-3 md:text-right text-terra font-medium">${e[2]}</span></div>`,
    )
    .join("");
  fresh(document.getElementById("exp"));
};

// ===== PENGALAMAN ORGANISASI =====
const org = [
  {
    y: "2023-2024",
    role: "Podcast Copywriter",
    name: "Political Laboratorium",
    d: "Berperan dalam pengembangan gagasan dan penyusunan konsep podcast sebagai media komunikasi dan diskusi publik di lingkungan jurusan Ilmu Politik. Terlibat dalam merumuskan ide pembahasan, menentukan arah topik, serta menyusun konsep konten yang relevan dengan isu politik, sosial, dan kehidupan akademik mahasiswa..",
    tags: ["Podcast", "Konsep"],
    en: {
      role: "Podcast Copywriter",
      d: "Contributed to the development of ideas and podcast concepts as a communication platform for public discourse within the Political Science Department. Involved in formulating discussion topics, defining content direction, and developing concepts relevant to political, social, and academic issues..",
    },
  },
  {
    y: "2024 — 2025",
    role: "Website Development",
    name: "Political Laboratorium",
    d: "MBerkontribusi dalam pengembangan website jurusan Ilmu Politik dengan fokus pada sisi Front-End. Terlibat dalam pembangunan struktur antarmuka dan penyajian elemen visual website untuk mendukung aksesibilitas informasi akademik, publikasi kegiatan, serta penyebaran informasi kelembagaan jurusan melalui platform digital.",
    tags: ["Website"],
    logo: "img/logo-org3.png",
    en: {
      role: "Website Development",
      d: "Contributed to the development of the Political Science Department's website, focusing on Front-End development. Involved in building the website's interface structure and visual elements to improve access to academic information, institutional publications, and departmental activities through a digital platform.",
    },
  },
  {
    y: "2023 - 2024",
    role: "Metode Pengembangan Wacana",
    name: "Pergerakan Mahasiswa Islam Indonesia",
    d: "Terlibat dalam penyusunan kurikulum pembelajaran sebagai landasan pengembangan kapasitas intelektual dan diskusi kader di tingkat rayon. Berkontribusi dalam merancang kerangka materi pembelajaran yang menjadi acuan pelaksanaan diskusi serta pengembangan wacana di lingkungan organisasi.",
    tags: ["Kurikulum", "akademik"],
    en: {
      role: "Curiculum Builder",
      d: "Contributed to the development of a learning curriculum designed to strengthen members' intellectual capacity and facilitate structured discussions at the organizational chapter level. Involved in developing learning frameworks and educational materials to support discussion sessions and intellectual development within the organization.",
    },
  },
];
const renderOrg = () => {
  const el = document.getElementById("org");
  if (!el) return;
  el.innerHTML = org
    .map((o0) => {
      const o = L(o0);
      const yr = o.y.replace("Now", LANG === "id" ? "Sekarang" : "Now");
      return `
<article class="fade grid grid-cols-12 gap-x-6 gap-y-3 py-9 border-b border-[#E5E5E5]">
  <span class="col-span-12 md:col-span-3 text-sm text-mute pt-1.5">${yr}</span>
  <div class="col-span-12 md:col-span-6">
    <div class="flex items-center gap-3">
      ${o.logo ? `<img src="${o.logo}" alt="" class="h-8 w-auto object-contain shrink-0">` : ""}
      <h3 class="display text-xl md:text-3xl">${o.role}</h3>
    </div>
    <p class="mt-1 text-terra font-medium">${o.name}</p>
    <p class="mt-3 text-mute max-w-xl leading-relaxed">${o.d}</p>
  </div>
  <div class="col-span-12 md:col-span-3 flex md:justify-end flex-wrap content-start gap-2 pt-1">
    ${(o.tags || []).map((t) => `<span class="px-3 py-1 rounded-full bg-sand/50 text-xs font-medium">${t}</span>`).join("")}
  </div>
</article>`;
    })
    .join("");
  fresh(el);
};

// ===== RENDER AWAL + GANTI BAHASA =====
window.onLang = () => {
  renderWork();
  renderSvc();
  renderExp();
  renderOrg();
};
renderWork();
renderSvc();
renderExp();
renderOrg();
first = false;
document.getElementById("yr").textContent = new Date().getFullYear();

// Reveal on scroll
const io = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    }),
  { threshold: 0.15 },
);
document.querySelectorAll(".fade,h1,h2").forEach((el) => io.observe(el));
setTimeout(
  () => document.querySelectorAll("h1").forEach((h) => h.classList.add("in")),
  50,
);

const fine = matchMedia("(pointer:fine)").matches,
  calm = !matchMedia("(prefers-reduced-motion:reduce)").matches;
if (fine && calm) {
  // Smooth scroll (lerp, Lenis-style)
  let cur = scrollY,
    tar = cur,
    run = false;
  const max = () => document.documentElement.scrollHeight - innerHeight;
  const tick = () => {
    cur += (tar - cur) * 0.09;
    if (Math.abs(tar - cur) < 0.4) {
      cur = tar;
      run = false;
    }
    scrollTo(0, cur);
    if (run) requestAnimationFrame(tick);
  };
  const go = () => {
    if (!run) {
      run = true;
      requestAnimationFrame(tick);
    }
  };
  addEventListener(
    "wheel",
    (e) => {
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      e.preventDefault();
      tar = Math.max(0, Math.min(max(), tar + e.deltaY));
      go();
    },
    { passive: false },
  );
  addEventListener("scroll", () => {
    if (!run) cur = tar = scrollY;
  });
  document.querySelectorAll('a[href^="#"]').forEach((a) =>
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (id.length < 2) return;
      const t = document.querySelector(id);
      if (!t) return;
      e.preventDefault();
      tar = Math.min(max(), t.getBoundingClientRect().top + scrollY - 40);
      go();
    }),
  );
  // Custom cursor badge
  const c = document.getElementById("cur");
  let x = 0,
    y = 0,
    cx = 0,
    cy = 0,
    on = false;
  addEventListener("mousemove", (e) => {
    x = e.clientX;
    y = e.clientY;
  });
  document.addEventListener("mouseover", (e) => {
    const t = e.target.closest("[data-cursor]");
    on = !!t;
    if (t) c.textContent = t.dataset.cursor || "View Case Study ↗";
    c.style.transform = `translate(-50%,-50%) scale(${on ? 1 : 0})`;
  });
  (function loop() {
    cx += (x - cx) * 0.15;
    cy += (y - cy) * 0.15;
    c.style.left = cx + "px";
    c.style.top = cy + "px";
    requestAnimationFrame(loop);
  })();
  // Magnetic buttons
  document.querySelectorAll(".magnetic").forEach((b) => {
    b.addEventListener("mousemove", (e) => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
    });
    b.addEventListener("mouseleave", () => (b.style.transform = ""));
  });
}

// ===== LIGHTBOX FOTO (dengan keterangan) =====
const lb = document.createElement("div");
lb.id = "lb";
lb.innerHTML = `<button class="lb-x" aria-label="Tutup">✕</button>
<button class="lb-nav lb-prev" aria-label="Sebelumnya">←</button>
<button class="lb-nav lb-next" aria-label="Berikutnya">→</button>
<div class="lb-stage"><figure><img alt="" draggable="false"><figcaption class="lb-cap"></figcaption></figure></div>
<span class="lb-cnt"></span>`;
document.body.appendChild(lb);
const lbImg = lb.querySelector(".lb-stage img"),
  lbCap = lb.querySelector(".lb-cap"),
  lbCnt = lb.querySelector(".lb-cnt");
let lbList = [],
  lbI = 0,
  lbX = 0,
  lbSwiped = false;
const lbShow = (i) => {
  lbI = (i + lbList.length) % lbList.length;
  lbImg.classList.remove("on");
  lbCap.classList.remove("on");
  lbCnt.textContent = pad(lbI + 1) + " / " + pad(lbList.length);
  setTimeout(() => {
    const it = lbList[lbI];
    lbCap.textContent = LANG === "en" && it.en ? it.en : it.cap || "";
    lbImg.alt = it.cap || "";
    lbImg.onload = () => {
      lbImg.classList.add("on");
      lbCap.classList.add("on");
    };
    lbImg.src = it.src;
  }, 120);
};
const lbClose = () => {
  lb.classList.remove("open");
  document.body.style.overflow = "";
};
window.openLB = (g, k) => {
  lbList = (svcPhotos[g] || []).map(ph);
  if (!lbList.length) return;
  lb.classList.toggle("single", lbList.length < 2);
  lb.classList.add("open");
  document.body.style.overflow = "hidden";
  lbShow(k);
};
lb.querySelector(".lb-x").onclick = lbClose;
lb.querySelector(".lb-prev").onclick = () => lbShow(lbI - 1);
lb.querySelector(".lb-next").onclick = () => lbShow(lbI + 1);
lb.addEventListener("click", (e) => {
  if (lbSwiped) return;
  if (e.target === lb || e.target.classList.contains("lb-stage")) lbClose();
});
lb.addEventListener("pointerdown", (e) => (lbX = e.clientX));
lb.addEventListener("pointerup", (e) => {
  const d = e.clientX - lbX;
  if (Math.abs(d) > 50 && !e.target.closest("button")) {
    lbSwiped = true;
    setTimeout(() => (lbSwiped = false), 80);
    lbShow(lbI + (d < 0 ? 1 : -1));
  }
});
lb.addEventListener("wheel", (e) => e.stopPropagation(), { passive: true });
document.addEventListener("keydown", (e) => {
  if (!lb.classList.contains("open")) return;
  if (e.key === "Escape") lbClose();
  if (e.key === "ArrowLeft") lbShow(lbI - 1);
  if (e.key === "ArrowRight") lbShow(lbI + 1);
});

// ===== FORM KONTAK =====
const cf = document.getElementById("contact-form");
if (cf) {
  const st = document.getElementById("cf-status"),
    btn = document.getElementById("cf-btn");
  const msg = {
    id: {
      sending: "Mengirim…",
      ok: "Terima kasih! Pesanmu sudah terkirim.",
      fail: "Gagal mengirim. Coba lagi atau kirim lewat email di bawah.",
    },
    en: {
      sending: "Sending…",
      ok: "Thank you! Your message has been sent.",
      fail: "Couldn’t send. Please try again or use the email link below.",
    },
  };
  const show = (k, good) => {
    st.textContent = msg[LANG][k];
    st.className = "text-sm " + (good ? "text-sand" : "text-red-300");
  };
  cf.addEventListener("submit", async (e) => {
    e.preventDefault();
    btn.disabled = true;
    show("sending", true);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(Object.fromEntries(new FormData(cf))),
      });
      const data = await res.json();
      if (data.success) {
        cf.reset();
        show("ok", true);
      } else show("fail", false);
    } catch {
      show("fail", false);
    }
    btn.disabled = false;
  });
}
