/* =========================================================
   Tok Pati — sayfa etkileşimleri
   ========================================================= */
(function () {
  "use strict";

  const $ = (s, k = document) => k.querySelector(s);
  const $$ = (s, k = document) => Array.from(k.querySelectorAll(s));
  const tl = (n) => Math.round(n).toLocaleString("tr-TR");
  const rastgele = (a, b) => a + Math.random() * (b - a);

  /* ---------- Hayvan yüzü çizimleri (SVG) ---------- */
  function kediYuzu(ana, acik, desen, goz) {
    goz = goz || "#2B2118";
    const gozler = goz === "#2B2118"
      ? `<ellipse cx="43" cy="64" rx="5.5" ry="7.5" fill="#2B2118"/><ellipse cx="77" cy="64" rx="5.5" ry="7.5" fill="#2B2118"/>`
      : `<ellipse cx="43" cy="64" rx="7" ry="8" fill="${goz}"/><ellipse cx="77" cy="64" rx="7" ry="8" fill="${goz}"/>
         <ellipse cx="43" cy="64" rx="2.2" ry="6.5" fill="#1A1412"/><ellipse cx="77" cy="64" rx="2.2" ry="6.5" fill="#1A1412"/>`;
    return `
      <polygon points="20,56 28,10 58,36" fill="${ana}"/>
      <polygon points="100,56 92,10 62,36" fill="${ana}"/>
      <polygon points="28,44 31,22 46,35" fill="#F4A9A0"/>
      <polygon points="92,44 89,22 74,35" fill="#F4A9A0"/>
      <ellipse cx="60" cy="68" rx="44" ry="39" fill="${ana}"/>
      ${desen ? `<path d="M52 30 q8 10 0 20 M60 29 q8 12 0 24 M68 30 q8 10 0 20" stroke="${desen}" stroke-width="4" fill="none" stroke-linecap="round"/>` : ""}
      <ellipse cx="60" cy="87" rx="21" ry="13" fill="${acik}"/>
      <circle cx="31" cy="80" r="6" fill="#F4A9A0" opacity=".45"/>
      <circle cx="89" cy="80" r="6" fill="#F4A9A0" opacity=".45"/>
      ${gozler}
      <circle cx="45" cy="61" r="2" fill="#fff"/><circle cx="79" cy="61" r="2" fill="#fff"/>
      <path d="M54.5 78 h11 l-5.5 6 z" fill="#E8877A"/>
      <path d="M60 84 q-4 6 -9 3 M60 84 q4 6 9 3" stroke="#2B2118" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M38 82 L13 78 M38 87 L14 91 M82 82 L107 78 M82 87 L106 91" stroke="#2B2118" stroke-opacity=".45" stroke-width="1.6" stroke-linecap="round"/>`;
  }

  function kopekYuzu(ana, acik, kulak, lekeli) {
    return `
      <ellipse cx="24" cy="58" rx="15" ry="29" transform="rotate(18 24 58)" fill="${kulak}"/>
      <ellipse cx="96" cy="58" rx="15" ry="29" transform="rotate(-18 96 58)" fill="${kulak}"/>
      <ellipse cx="60" cy="61" rx="38" ry="40" fill="${ana}"/>
      ${lekeli ? `<ellipse cx="76" cy="54" rx="13" ry="14" fill="${kulak}"/>` : ""}
      <ellipse cx="60" cy="85" rx="23" ry="17" fill="${acik}"/>
      <circle cx="45" cy="56" r="5.5" fill="#2B2118"/><circle cx="75" cy="56" r="5.5" fill="#2B2118"/>
      <circle cx="46.8" cy="54" r="1.8" fill="#fff"/><circle cx="76.8" cy="54" r="1.8" fill="#fff"/>
      <ellipse cx="60" cy="76" rx="9" ry="6.5" fill="#2B2118"/>
      <ellipse cx="57" cy="74" rx="3" ry="1.6" fill="#fff" opacity=".5"/>
      <path d="M55 92 q5 14 10 0 z" fill="#E8877A"/>
      <path d="M60 82 v6 q-6 6 -11 1 M60 88 q6 6 11 1" stroke="#2B2118" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  }

  function yuzCiz(tur, renkler) {
    const r = renkler.split(",");
    return tur === "kedi" ? kediYuzu(r[0], r[1], r[2], r[3]) : kopekYuzu(r[0], r[1], r[2], r[3] === "lekeli");
  }

  $$("[data-yuz]").forEach((el) => { el.innerHTML = yuzCiz(el.dataset.yuz, el.dataset.renk); });

  function tanismaFormuDoldur(ad) {
    const konu = $("#ilKonu"), mesaj = $("#ilMesaj");
    if (!konu) return;
    konu.value = "Sahiplendirme";
    mesaj.value = `Merhaba, ${ad} ile tanışmak ve sahiplenme süreci hakkında bilgi almak istiyorum.`;
    setTimeout(() => $("#ilAd").focus({ preventScroll: true }), 700);
  }

  /* ---------- Sahiplendirme kartları ---------- */
  const dostlar = [
    { ad: "Mira", dosya: "mira", tur: "kedi", yas: "2 yaş", cins: "Dişi", renk: "#7A6A5C,#FFFFFF,#4A3F36", zemin: "#EDE6F5",
      metin: "Uzun tüylü, yumuşacık ve sakin. Pencere önünde kuşları izlemek en sevdiği uğraş." },
    { ad: "Batman", dosya: "batman", tur: "kedi", yas: "2 yaş", cins: "Erkek", renk: "#2F2B2B,#FFFFFF,,#9BC47A", zemin: "#E3EEE9",
      metin: "Siyah-beyaz pelerinli küçük kahraman. Ciddi bakışlarının altında çok sevecen bir kalp saklıyor." },
    { ad: "Pamuk", dosya: "pamuk", tur: "kedi", yas: "2 yaş", cins: "Dişi", renk: "#FBF7F1,#FFFFFF,,#7BB8D6", zemin: "#FFE7D6",
      metin: "Sanayi bölgesinde yavruyken bulundu. Kucak seven, sakin bir ev kedisi olmaya hazır." },
    { ad: "Karamel", dosya: "karamel", tur: "kopek", yas: "3 yaş", cins: "Erkek", renk: "#C68642,#FFF4E6,#7A4A22", zemin: "#FFF1C9",
      metin: "Çocuklarla ve diğer köpeklerle çok iyi anlaşıyor. Uzun yürüyüşlere bayılıyor." },
    { ad: "Zeytin", dosya: "zeytin", tur: "kedi", yas: "1 yaş", cins: "Erkek", renk: "#2F2B2B,#3D3838,,#E8C547", zemin: "#E3EEE9",
      metin: "Biraz utangaç ama sana güvendiği an peşinden ayrılmıyor. Oyun oltasına dayanamıyor." },
    { ad: "Mısır", dosya: "misir", tur: "kopek", yas: "5 aylık", cins: "Dişi", renk: "#F2E1C4,#FFFFFF,#C68642,lekeli", zemin: "#FDE3D3",
      metin: "Kardeşleriyle birlikte bir kolinin içinde bulundu. Enerjisi bol, bahçeli bir ev arıyor." },
    { ad: "Duman", dosya: "duman", tur: "kedi", yas: "4 yaş", cins: "Erkek", renk: "#8A8A96,#E9E9EE,#6E6E7A", zemin: "#EDE6F5",
      metin: "Kış soğuğunda bir otoparkta bulundu. Pencere kenarında güneşlenmeyi çok seviyor." },
    { ad: "Şans", dosya: "sans", tur: "kopek", yas: "6 yaş", cins: "Erkek", renk: "#7A6455,#E6D3BC,#3B3330", zemin: "#E6F0F7",
      metin: "Kaza sonrası tedavisi tamamlandı. Yaşına rağmen enerjisi bitmeyen, çok sevecen bir dost." },
    { ad: "Paşa", dosya: "pasa", tur: "kedi", yas: "2 yaş", cins: "Erkek", renk: "#2F2B2B,#FFFFFF,,#7BC67B", zemin: "#E3EEE9",
      metin: "Smokinli beyefendi. Kapıda karşılamayı ve mama saatini hatırlatmayı çok seviyor." },
    { ad: "Bal", dosya: "bal", tur: "kopek", yas: "2 yaş", cins: "Dişi", renk: "#E2B162,#FFF4E6,#C68642", zemin: "#FFF1C9",
      metin: "Top oyunlarının yıldızı. Sevgi dolu, uysal ve eğitime çok yatkın." },
    { ad: "Bambi", dosya: "simba", tur: "kedi", yas: "3 yaş", cins: "Dişi", renk: "#F2A65A,#FFFFFF,#2F2B2B", zemin: "#FDE3D3",
      metin: "Üç renkli tüyleriyle tam bir güzellik. Sakin evleri ve yumuşak battaniyeleri seviyor." },
    { ad: "Kömür", dosya: "komur", tur: "kopek", yas: "4 yaş", cins: "Erkek", renk: "#3B3330,#8A7A70,#2A2320", zemin: "#EDE6F5",
      metin: "Kocaman ama yumuşacık bir kalp. Bahçeli bir evde bekçilik yapmaya hazır." },
    { ad: "Limon", dosya: "limon", tur: "kedi", yas: "4 aylık", cins: "Erkek", renk: "#F5C26B,#FFF4E6,#E0A040", zemin: "#FFF1C9",
      metin: "Enerjisi hiç bitmeyen bir yavru. Kağıt toplarla saatlerce oynayabiliyor." },
    { ad: "Tarçın", dosya: "tarcin", tur: "kopek", yas: "2 aylık", cins: "Erkek", renk: "#C68642,#FFFFFF,#3B3330,lekeli", zemin: "#E6F0F7",
      metin: "Burnu hiç durmayan minik bir kaşif. Her şeyi koklayarak keşfediyor, oyun arkadaşı arıyor." }
  ];

  const dostIzgara = $("#dostlar");
  if (dostIzgara) {
    dostIzgara.innerHTML = dostlar.map((d, i) => `
      <article class="dost${i >= 6 ? " fazla" : ""}" data-tur="${d.tur}">
        <div class="dost-resim" style="background:${d.zemin}">
          <span class="dost-etiket">${d.tur === "kedi" ? "Kedi" : "Köpek"}</span>
          <svg viewBox="0 0 120 120" role="img" aria-label="${d.ad} çizimi">${yuzCiz(d.tur, d.renk)}</svg>
          <img class="dost-foto" src="img/${d.dosya}.jpg" alt="${d.ad}" loading="lazy" data-dosya="${d.dosya}">
        </div>
        <div class="dost-govde">
          <h3>${d.ad}</h3>
          <div class="dost-ozellik"><span>${d.yas}</span><span>${d.cins}</span><span>Aşılı</span><span>Kısır</span></div>
          <p>${d.metin}</p>
          <a href="#iletisim" class="dugme dugme-cizgi dugme-tam" data-tanis="${d.ad}">
            <svg class="ikon"><use href="#i-kalp"/></svg> Tanışmak İstiyorum
          </a>
        </div>
      </article>`).join("");

    // Fotoğraf varsa göster (.jpg ya da .png), yoksa çizim kalsın
    $$(".dost-foto").forEach((img) => {
      img.addEventListener("load", () => img.closest(".dost-resim").classList.add("fotolu"));
      img.addEventListener("error", function hata() {
        if (img.src.endsWith(".jpg")) { img.src = `img/${img.dataset.dosya}.png`; }
        else { img.removeEventListener("error", hata); img.remove(); }
      });
    });

    // "Daha fazla dost göster" butonu
    const fazlaBtn = $("#dahaFazla");
    if (fazlaBtn) {
      fazlaBtn.addEventListener("click", () => {
        const acik = dostIzgara.classList.toggle("tumu");
        fazlaBtn.innerHTML = acik ? "Daha az göster" : `Daha fazla dost göster (${dostlar.length - 6})`;
        if (!acik) $("#sahiplen").scrollIntoView({ behavior: "smooth" });
        else $$(".dost.fazla").forEach((k) => k.classList.add("gorunur"));
      });
      fazlaBtn.innerHTML = `Daha fazla dost göster (${dostlar.length - 6})`;
    }

    $$(".filtre").forEach((btn) => btn.addEventListener("click", () => {
      $$(".filtre").forEach((b) => b.classList.toggle("secili", b === btn));
      const f = btn.dataset.filtre;
      $$(".dost").forEach((k) => k.classList.toggle("gizli", f !== "hepsi" && k.dataset.tur !== f));
    }));

    dostIzgara.addEventListener("click", (e) => {
      const a = e.target.closest("[data-tanis]");
      if (a) tanismaFormuDoldur(a.dataset.tanis);
    });
  }

  /* ---------- Navbar yüksekliği (bölümlere kaydırırken kullanılır) ---------- */
  const navbar = $(".site-nav");
  function navYuksekligi() {
    if (navbar) document.documentElement.style.setProperty("--nav", navbar.offsetHeight + "px");
  }
  navYuksekligi();
  window.addEventListener("resize", navYuksekligi);
  window.addEventListener("load", () => {
    navYuksekligi();
    if (location.hash) { const h = document.getElementById(location.hash.slice(1)); if (h) h.scrollIntoView(); }
  });

  /* ---------- Menü: aktif bağlantı ve mobilde kapanma ---------- */
  const menu = $("#anaMenu");
  if (menu) {
    $$("a", menu).forEach((a) => a.addEventListener("click", () => {
      if (window.bootstrap && menu.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }));
  }

  const izlenenler = $$("main section[id]").filter((s) => $(`.site-nav a[href="#${s.id}"]`));
  if (izlenenler.length && "IntersectionObserver" in window) {
    const gozcu = new IntersectionObserver((girisler) => {
      girisler.forEach((g) => {
        if (!g.isIntersecting) return;
        $$(".site-nav .nav-link").forEach((l) => l.classList.toggle("aktif", l.getAttribute("href") === `#${g.target.id}`));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    izlenenler.forEach((s) => gozcu.observe(s));
  }

  /* ---------- Görünür olunca çalışan animasyonlar ---------- */
  function gorununce(elemanlar, fn) {
    if (!("IntersectionObserver" in window)) { elemanlar.forEach(fn); return; }
    const g = new IntersectionObserver((list, obs) => {
      list.forEach((e) => { if (e.isIntersecting) { fn(e.target); obs.unobserve(e.target); } });
    }, { threshold: 0.4 });
    elemanlar.forEach((el) => g.observe(el));
  }

  gorununce($$("[data-sayac]"), (el) => {
    const hedef = +el.dataset.sayac, ek = el.dataset.ek || "", sure = 1600, bas = performance.now();
    (function adim(t) {
      const p = Math.min(1, (t - bas) / sure), e = 1 - Math.pow(1 - p, 3);
      el.textContent = tl(hedef * e) + ek;
      if (p < 1) requestAnimationFrame(adim);
    })(bas);
  });

  gorununce($$("[data-oran]"), (el) => { el.style.width = el.dataset.oran + "%"; });

  /* ---------- Açılış animasyonu ---------- */
  const acilis = $("#acilis");
  if (acilis) {
    setTimeout(() => acilis.classList.add("bitti"), 1100);
    setTimeout(() => acilis.remove(), 1700);
  }

  /* ---------- Kaydırınca beliren öğeler ---------- */
  const belirSecici = [
    ".bolum-baslik", ".kampanya", ".dost", ".karsilik-yan .karsilik-kart", ".sss-liste details",
    ".bilgi-satir", ".iletisim .kutu", ".deger", ".deger-foto", ".zaman-adim", ".misyon-izgara .kutu",
    ".hikaye-gorsel", ".hikaye-metin", ".once-sonra", ".hikaye-yazi", ".nokta-liste", ".harita-kutu",
    ".gonullu-izgara > *", ".sayac"
  ].join(",");
  const hareketAz = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if ("IntersectionObserver" in window && !hareketAz) {
    const belirenler = $$(belirSecici).filter((el) => !el.closest(".bagis-izgara") || el.classList.contains("karsilik-kart"));
    belirenler.forEach((el) => {
      const kardesler = Array.from(el.parentElement.children).filter((k) => belirenler.includes(k));
      el.style.setProperty("--gecikme", (kardesler.indexOf(el) % 4) * 0.09 + "s");
      el.classList.add("belir");
    });
    const belirGozcu = new IntersectionObserver((list, obs) => {
      list.forEach((g) => { if (g.isIntersecting) { g.target.classList.add("gorunur"); obs.unobserve(g.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
    belirenler.forEach((el) => belirGozcu.observe(el));
  }

  /* ---------- Bildirim ve yukarı çık ---------- */
  const bildirim = $("#bildirim");
  let bildirimZaman;
  function bildir(metin) {
    if (!bildirim) return;
    $("span", bildirim).textContent = metin;
    bildirim.classList.add("goster");
    clearTimeout(bildirimZaman);
    bildirimZaman = setTimeout(() => bildirim.classList.remove("goster"), 3800);
  }

  const yukari = $("#yukari");
  if (yukari) {
    window.addEventListener("scroll", () => yukari.classList.toggle("goster", window.scrollY > 600), { passive: true });
    yukari.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  /* ---------- Form yardımcıları ---------- */
  const epostaGecerli = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

  function isaretle(girdi, hatali) {
    const alan = girdi.closest(".alan");
    if (alan) alan.classList.toggle("hata", hatali);
    if (girdi.type !== "checkbox") girdi.classList.toggle("hatali", hatali);
    return !hatali;
  }

  function ilkHatayaGit(form) {
    const h = $(".alan.hata", form);
    if (h) { h.scrollIntoView({ behavior: "smooth", block: "center" }); const g = $("input,textarea,select", h); if (g) g.focus({ preventScroll: true }); }
  }

  $$(".girdi").forEach((g) => g.addEventListener("input", () => isaretle(g, false)));

  /* ---------- İletişim formu ---------- */
  const iletisimFormu = $("#iletisimFormu");
  if (iletisimFormu) {
    iletisimFormu.addEventListener("submit", (e) => {
      e.preventDefault();
      const ad = $("#ilAd"), ep = $("#ilEposta"), ms = $("#ilMesaj");
      const tamam = [
        isaretle(ad, ad.value.trim().length < 2),
        isaretle(ep, !epostaGecerli(ep.value)),
        isaretle(ms, ms.value.trim().length < 10)
      ].every(Boolean);
      if (!tamam) return ilkHatayaGit(iletisimFormu);
      bildir(`Teşekkürler ${ad.value.trim().split(" ")[0]}, mesajın bize ulaştı.`);
      iletisimFormu.reset();
    });
  }

  /* ---------- Gönüllü formu (Hakkımızda) ---------- */
  const gonulluFormu = $("#gonulluFormu");
  if (gonulluFormu) {
    gonulluFormu.addEventListener("submit", (e) => {
      e.preventDefault();
      const ad = $("#gAd"), tel = $("#gTel"), ep = $("#gEposta");
      const tamam = [
        isaretle(ad, ad.value.trim().length < 2),
        isaretle(tel, tel.value.replace(/\D/g, "").length < 10),
        isaretle(ep, !epostaGecerli(ep.value))
      ].every(Boolean);
      if (!tamam) return ilkHatayaGit(gonulluFormu);
      bildir("Başvurun alındı! Gönüllü ekibimiz seni arayacak.");
      gonulluFormu.reset();
    });
  }

  /* =========================================================
     BAĞIŞ FORMU + MAMA KABI ANİMASYONU
     ========================================================= */
  const bagisFormu = $("#bagisFormu");
  if (!bagisFormu) return;

  const tutarButonlari = $$(".tutar");
  const ozelTutar = $("#ozelTutar");
  const bagisDugme = $("#bagisDugme");
  const karsilik = $("#karsilik span");
  const anonim = $("#anonim"), aylik = $("#aylik"), onay = $("#onay");
  const adGirdi = $("#bagisAd"), epGirdi = $("#bagisEposta");
  const bagisKutu = $("#bagisKutu");

  let tutar = 100;

  function secilenTur() { return $('input[name="tur"]:checked').value; }

  function etiketleriGuncelle() {
    const t = tutar >= 10 ? tutar : 0;
    $("span", bagisDugme).textContent = t ? `${aylik.checked ? "Her ay " : ""}${tl(t)} ₺ Bağışla` : "Tutar seç";
    const tur = secilenTur();
    if (!t) { karsilik.innerHTML = "Tutar seç"; return; }
    const metinler = {
      "Mama": `${tl(t)} ₺ ≈ <strong>${(t / 60).toLocaleString("tr-TR", { maximumFractionDigits: 1 })} kg</strong> mama`,
      "Aşı ve Tedavi": `<strong>Aşı ve tedavi</strong> giderlerine`,
      "Kısırlaştırma": `<strong>Kısırlaştırma</strong> operasyonlarına`,
      "Barınak": `<strong>Kulübe ve ısıtma</strong> malzemelerine`
    };
    karsilik.innerHTML = metinler[tur];
  }

  tutarButonlari.forEach((b) => b.addEventListener("click", () => {
    tutarButonlari.forEach((x) => x.classList.toggle("secili", x === b));
    tutar = +b.dataset.tutar;
    ozelTutar.value = "";
    isaretle(ozelTutar, false);
    etiketleriGuncelle();
  }));

  ozelTutar.addEventListener("input", () => {
    const v = parseInt(ozelTutar.value, 10);
    tutarButonlari.forEach((x) => x.classList.remove("secili"));
    tutar = isNaN(v) ? 0 : v;
    const eslesen = tutarButonlari.find((x) => +x.dataset.tutar === tutar);
    if (eslesen) eslesen.classList.add("secili");
    etiketleriGuncelle();
  });

  $$('input[name="tur"]').forEach((r) => r.addEventListener("change", etiketleriGuncelle));
  aylik.addEventListener("change", etiketleriGuncelle);
  anonim.addEventListener("change", () => {
    adGirdi.disabled = anonim.checked;
    adGirdi.placeholder = anonim.checked ? "Anonim bağış" : "Adın ve soyadın";
    if (anonim.checked) isaretle(adGirdi, false);
  });
  onay.addEventListener("change", () => isaretle(onay, false));

  // "Bağışın karşılığı" kartları: tıklanınca tutarı ve bağış alanını seçer
  $$("[data-hizli-tutar]").forEach((kart) => kart.addEventListener("click", () => {
    if (dokuluyor) return;
    bagisKutu.classList.remove("bitti");
    const t = +kart.dataset.hizliTutar;
    const buton = tutarButonlari.find((x) => +x.dataset.tutar === t);
    if (buton) buton.click();
    else { ozelTutar.value = t; ozelTutar.dispatchEvent(new Event("input")); }
    const r = $(`input[name="tur"][value="${kart.dataset.hizliTur}"]`);
    if (r) { r.checked = true; etiketleriGuncelle(); sahneSec(r.value); }
  }));

  // Kampanya kartlarındaki "Destek Ol" butonları bağış alanını seçer
  $$("[data-kampanya]").forEach((a) => a.addEventListener("click", () => {
    const r = $(`input[name="tur"][value="${a.dataset.kampanya}"]`);
    if (r && !dokuluyor) { r.checked = true; etiketleriGuncelle(); sahneSec(r.value); }
    bagisKutu.classList.remove("bitti");
  }));

  /* =========================================================
     HEDEF ANİMASYONLARI (Mama / Tedavi / Kısırlaştırma / Barınak)
     ========================================================= */
  const SVG_NS = "http://www.w3.org/2000/svg";
  const kapSahne = $("#kapSahne");
  const kalpler = $("#kalpler"), dusenler = $("#dusenler");
  const kapCubuk = $("#kapCubuk"), kapYuzde = $("#kapYuzde");
  const kapBaslik = $("#kapBaslik"), kapAltyazi = $("#kapAltyazi");
  const MAMA_RENKLERI = ["#E8B33A", "#F2C356", "#D99A2B", "#F5D06F", "#C98A24"];
  const rastgele2 = (a, b) => a + Math.random() * (b - a);
  const bekle = (ms) => new Promise((r) => setTimeout(r, ms));
  const svgEl = (ad, oz) => { const e = document.createElementNS(SVG_NS, ad); for (const k in oz) e.setAttribute(k, oz[k]); return e; };

  let kullaniciToplam = 0;
  let tamamlanan = 0;
  let dokuluyor = false;

  /* ----- 1) MAMA: kap ----- */
  const mamaGovde = $("#mamaGovde"), mamaTaneleri = $("#mamaTaneleri"), taneler = $("#taneler");
  function mamaYuzey(l) {
    const cy = 232 - 36 * l, rx = 80 + 17 * l;
    // Yarıdan sonra ortada mamadan bir tepe yükselir; doluyken kabın üstüne taşar
    return { cy, rx, ry: rx * 0.19, tepe: l > 0.45 ? Math.pow((l - 0.45) / 0.55, 0.8) * 34 : 0 };
  }
  const TEPE_GENISLIK = 0.86;
  // Tepenin x konumundaki yüksekliği (teşekkür kartındaki çizimle aynı mantık)
  const tepeYuksekligi = (u, v, tepe) => {
    const k = 1 - (u / TEPE_GENISLIK) * (u / TEPE_GENISLIK);
    return k <= 0 ? 0 : tepe * Math.sqrt(k);
  };
  // Taneler: yatayda eşit dağılır; dikeyde tepenin üst çizgisiyle yüzeyin ön kenarı arasına yayılır
  const yuzeyTaneleri = [];
  for (let i = 0; i < 140; i++) {
    const u = rastgele2(-0.94, 0.94);
    const b = i < 34 ? rastgele2(0, 0.08) : Math.random();
    const el = svgEl("ellipse", { rx: rastgele2(4.4, 5.8).toFixed(1), ry: rastgele2(3.1, 4).toFixed(1),
      fill: MAMA_RENKLERI[i % MAMA_RENKLERI.length], stroke: "#8B5A2B", "stroke-width": 1.1 });
    yuzeyTaneleri.push({ el, u, b, aci: rastgele2(-70, 70) });
  }
  function mamaCiz(l) {
    const { cy, rx, ry, tepe } = mamaYuzey(l);
    mamaGovde.style.display = mamaTaneleri.style.display = l > 0.02 ? "" : "none";
    const tr = rx * TEPE_GENISLIK;
    mamaGovde.setAttribute("d",
      `M ${160 - rx} ${cy} A ${rx} ${ry} 0 0 0 ${160 + rx} ${cy} A ${rx} ${ry} 0 0 0 ${160 - rx} ${cy} Z` +
      (tepe > 0 ? ` M ${160 + tr} ${cy} C ${160 + tr * 0.55} ${cy - tepe * 1.3} ${160 - tr * 0.55} ${cy - tepe * 1.3} ${160 - tr} ${cy} Z` : ""));
    const konumlar = yuzeyTaneleri.map((t) => {
      const x = 160 + t.u * rx;
      const kenar = Math.sqrt(Math.max(0, 1 - t.u * t.u)) * ry;
      const ust = cy - Math.max(tepeYuksekligi(t.u, 0, tepe), kenar * 0.8) + 2;
      const alt = cy + kenar * 0.8;
      return { t, x, y: ust + t.b * (alt - ust) };
    }).sort((p, q) => p.y - q.y);
    konumlar.forEach(({ t, x, y }) => {
      t.el.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${t.aci})`);
      mamaTaneleri.appendChild(t.el);
    });
  }
  function mamaTanesi() {
    return svgEl("ellipse", { cx: 0, cy: 0, rx: rastgele2(4, 5.2).toFixed(1), ry: rastgele2(2.8, 3.6).toFixed(1),
      fill: MAMA_RENKLERI[Math.floor(Math.random() * 5)], stroke: "#8B5A2B", "stroke-width": 1 });
  }

  /* ----- 2) TEDAVİ: hasta kedi → iğne → sağlıklı kedi ----- */
  // Kedinin rengi her durumda aynı kalır, sadece yüz ifadesi ve aksesuarları değişir
  const KEDI_RENK = { ana: "#F2A65A", acik: "#FFF4E6", desen: "#E08A3A" };
  const RENK = { hasta: KEDI_RENK, igne: KEDI_RENK, iyi: KEDI_RENK, mutlu: KEDI_RENK };
  function tedaviKedisi(duygu) {
    const r = RENK[duygu], ink = "#2B2118";
    const kulak = (x1, x2) => `<polygon points="${x1},54 ${x1 + (x1 < 60 ? 8 : -8)},8 ${x2},34" fill="${r.ana}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="${x1 + (x1 < 60 ? 9 : -9)},42 ${x1 + (x1 < 60 ? 12 : -12)},20 ${x2 + (x1 < 60 ? -12 : 12)},33" fill="#F4A9A0"/>`;
    const kulaklar = duygu === "hasta"
      ? `<g transform="rotate(-40 34 46)">${kulak(18, 58)}</g><g transform="rotate(40 86 46)">${kulak(102, 62)}</g>`
      : kulak(18, 58) + kulak(102, 62);
    let gozler, agiz, ekstra = "", yanak;
    if (duygu === "hasta") {
      gozler = `<path d="M35 64 q8 6 16 0 M69 64 q8 6 16 0" stroke="${ink}" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M38 52 L50 48 M82 52 L70 48" stroke="${ink}" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M86 70 q-5 8 0 11 q5 -3 0 -11z" fill="#8EC5E8" stroke="${ink}" stroke-width="1.2"/>`;
      agiz = `<path d="M52 93 q8 -6 16 0" stroke="${ink}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
      yanak = "#B9D6B0";
      ekstra = `<g transform="rotate(-28 28 88)"><rect x="14" y="83" width="28" height="11" rx="5" fill="#F3D2A2" stroke="${ink}" stroke-width="1.6"/><rect x="23" y="84.5" width="10" height="8" rx="2" fill="#FBE7C9"/><circle cx="18.5" cy="88.5" r=".9" fill="#C9A06B"/><circle cx="37.5" cy="88.5" r=".9" fill="#C9A06B"/></g>
        <g transform="rotate(-18 44 34)"><rect x="28" y="27" width="34" height="12" rx="4" fill="#FFF8EF" stroke="${ink}" stroke-width="2"/><path d="M42 30 v6 M48 30 v6" stroke="#D9BE94" stroke-width="1.5"/></g>`;
    } else if (duygu === "igne") {
      // İğne anı: gözler sıkıca kapalı, ağız küçük "o"
      gozler = `<path d="M36 58 L48 64 L36 70 M84 58 L72 64 L84 70" stroke="${ink}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
      agiz = `<ellipse cx="60" cy="92" rx="4" ry="5" fill="#E8877A" stroke="${ink}" stroke-width="2"/>`;
      yanak = "#F4A9A0";
      ekstra = `<g transform="rotate(-18 44 34)"><rect x="28" y="27" width="34" height="12" rx="4" fill="#FFF8EF" stroke="${ink}" stroke-width="2"/><path d="M42 30 v6 M48 30 v6" stroke="#D9BE94" stroke-width="1.5"/></g>
        <path d="M100 30 l8 -6 M104 40 l10 -2 M98 20 l4 -9" stroke="${ink}" stroke-width="2.5" stroke-linecap="round"/>`;
    } else if (duygu === "iyi") {
      gozler = `<ellipse cx="43" cy="64" rx="5.5" ry="7" fill="${ink}"/><ellipse cx="77" cy="64" rx="5.5" ry="7" fill="${ink}"/>
        <circle cx="45" cy="61" r="2" fill="#fff"/><circle cx="79" cy="61" r="2" fill="#fff"/>`;
      agiz = `<path d="M60 84 q-4 4 -8 2 M60 84 q4 4 8 2" stroke="${ink}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
      yanak = "#F4A9A0";
      ekstra = `<g transform="rotate(-18 44 34)"><rect x="28" y="27" width="34" height="12" rx="4" fill="#FFF8EF" stroke="${ink}" stroke-width="2"/><path d="M42 30 v6 M48 30 v6" stroke="#D9BE94" stroke-width="1.5"/></g>`;
    } else {
      gozler = `<path d="M35 67 q8 -10 16 0 M69 67 q8 -10 16 0" stroke="${ink}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
      agiz = `<path d="M50 85 q10 14 20 0 z" fill="#E8877A" stroke="${ink}" stroke-width="2" stroke-linejoin="round"/>`;
      yanak = "#F4A9A0";
    }
    const bas = `
      ${kulaklar}
      <ellipse cx="60" cy="66" rx="46" ry="40" fill="${r.ana}" stroke="${ink}" stroke-width="3"/>
      <path d="M52 30 q7 9 0 18 M60 28 q7 11 0 22 M68 30 q7 9 0 18" stroke="${r.desen}" stroke-width="4" fill="none" stroke-linecap="round"/>
      <ellipse cx="60" cy="86" rx="20" ry="13" fill="${r.acik}"/>
      <circle cx="30" cy="80" r="6.5" fill="${yanak}" opacity=".6"/><circle cx="90" cy="80" r="6.5" fill="${yanak}" opacity=".6"/>
      ${gozler}
      <path d="M55 77 h10 l-5 5.5 z" fill="#E8877A"/>
      ${agiz}
      <path d="M38 82 L14 78 M38 87 L15 92 M82 82 L106 78 M82 87 L105 92" stroke="${ink}" stroke-opacity=".45" stroke-width="1.6" stroke-linecap="round"/>
      ${ekstra}`;
    const yildiz = duygu === "mutlu" ? `
      <g fill="#F5D06F" stroke="${ink}" stroke-width="1.5" stroke-linejoin="round">
        <path d="M84 96 l4 9 9 4 -9 4 -4 9 -4 -9 -9 -4 9 -4z"/>
        <path d="M236 112 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z"/>
        <path d="M226 64 l2.5 5.5 5.5 2.5 -5.5 2.5 -2.5 5.5 -2.5 -5.5 -5.5 -2.5 5.5 -2.5z"/>
      </g>` : "";
    return `
      <path d="M210 240 C252 238 262 204 244 186" stroke="${ink}" stroke-width="16" fill="none" stroke-linecap="round"/>
      <path d="M210 240 C252 238 262 204 244 186" stroke="${r.ana}" stroke-width="10" fill="none" stroke-linecap="round"/>
      <ellipse cx="160" cy="224" rx="56" ry="42" fill="${r.ana}" stroke="${ink}" stroke-width="3"/>
      <ellipse cx="160" cy="232" rx="28" ry="27" fill="${r.acik}"/>
      <ellipse cx="141" cy="262" rx="14" ry="8" fill="${r.acik}" stroke="${ink}" stroke-width="2.5"/>
      <ellipse cx="179" cy="262" rx="14" ry="8" fill="${r.acik}" stroke="${ink}" stroke-width="2.5"/>
      ${duygu === "iyi" || duygu === "igne" ? `<g transform="rotate(-20 200 206)"><rect x="188" y="201" width="26" height="10" rx="4.5" fill="#F3D2A2" stroke="${ink}" stroke-width="1.6"/><rect x="197" y="202.5" width="8" height="7" rx="2" fill="#FBE7C9"/></g>` : ""}
      <g transform="translate(106 92) scale(.9)">${bas}</g>
      ${yildiz}`;
  }
  const tedaviKedi = $("#tedaviKedi");
  const kediKatmanlari = {};
  ["hasta", "igne", "iyi", "mutlu"].forEach((d) => {
    const g = svgEl("g", { class: "kedi-katman" });
    g.innerHTML = tedaviKedisi(d);
    tedaviKedi.appendChild(g);
    kediKatmanlari[d] = g;
  });
  const igne = $("#igne"), igneSivi = $("#igneSivi"), igneItici = $("#igneItici");
  let kediDuygu = null, igneAni = false;
  const sifaIsigi = $("#sifaIsigi");
  function kediDuyguGoster(duygu) {
    if (duygu === kediDuygu) return;
    const ilk = kediDuygu === null;
    kediDuygu = duygu;
    Object.entries(kediKatmanlari).forEach(([d, g]) => g.classList.toggle("goster", d === duygu));
    if (!ilk && duygu !== "igne") {
      // Ruh hali değişince kedi sevinçle zıplar
      tedaviKedi.animate([{ transform: "translateY(0)" }, { transform: "translateY(-14px)" }, { transform: "translateY(0)" }, { transform: "translateY(-5px)" }, { transform: "translateY(0)" }],
        { duration: 600, easing: "ease-out" });
    }
  }
  function tedaviCiz(l) {
    if (igneAni) return;
    kediDuyguGoster(l >= 0.999 ? "mutlu" : l >= 0.5 ? "iyi" : "hasta");
  }
  function iyilesmeParcasi(x, y, gecikme) {
    const p = svgEl("path", { d: "M-5 0 H5 M0 -5 V5", stroke: "#4D8C78", "stroke-width": 3.5, "stroke-linecap": "round" });
    dusenler.appendChild(p);
    p.animate([
      { transform: `translate(${x}px,${y}px) scale(.4)`, opacity: 0 },
      { transform: `translate(${x}px,${y - 18}px) scale(1.2)`, opacity: 1, offset: .3 },
      { transform: `translate(${x + rastgele2(-12, 12)}px,${y - 70}px) scale(.9)`, opacity: 0 }
    ], { duration: 1200, delay: gecikme, easing: "ease-out", fill: "both" }).onfinish = () => p.remove();
  }
  async function igneYap(sure) {
    const iceri = "translate(221px,196px) rotate(-25deg)", disari = "translate(256px,178px) rotate(-25deg)";
    igne.animate([{ transform: disari, opacity: 0 }, { transform: iceri, opacity: 1 }], { duration: 500, easing: "cubic-bezier(.3,.8,.4,1)", fill: "forwards" });
    await bekle(520);
    igneItici.animate([{ transform: "translateX(0)" }, { transform: "translateX(-40px)" }], { duration: sure, easing: "ease-in-out", fill: "forwards" });
    igneSivi.animate([{ width: "45px" }, { width: "4px" }], { duration: sure, easing: "ease-in-out", fill: "forwards" });
    // Kedi iğne anında gözlerini sıkıca kapatır ve hafifçe titrer
    igneAni = true;
    kediDuyguGoster("igne");
    tedaviKedi.animate([{ transform: "translate(0,0)" }, { transform: "translate(-3px,1px)" }, { transform: "translate(2px,0)" }, { transform: "translate(-1px,0)" }, { transform: "translate(0,0)" }], { duration: 420 });
    // Şifa ışığı nabız gibi atar
    sifaIsigi.animate([{ opacity: 0, transform: "scale(.85)" }, { opacity: .9, transform: "scale(1)" }, { opacity: .35, transform: "scale(1.06)" }, { opacity: .9, transform: "scale(1)" }, { opacity: 0, transform: "scale(1.1)" }],
      { duration: sure + 900, easing: "ease-in-out" });
    await bekle(700);
    igneAni = false;
    tedaviCiz(aktif ? aktif.seviye : 0);
    await bekle(Math.max(0, sure - 550));
    igne.animate([{ transform: iceri, opacity: 1 }, { transform: disari, opacity: 0 }], { duration: 450, easing: "ease-in", fill: "forwards" });
    igneItici.animate([{ transform: "translateX(0)" }], { duration: 10, delay: 460, fill: "forwards" });
    igneSivi.animate([{ width: "45px" }], { duration: 10, delay: 460, fill: "forwards" });
  }

  /* ----- 3) KISIRLAŞTIRMA: klinikte sıra bekleyen 4 dost ----- */
  const kisirSlotlar = $("#kisirSlotlar");
  const KISIR_DOSTLAR = [
    { tur: "kedi", renk: "#8A8A96,#E9E9EE,#6E6E7A", kulak: [90, 26] },
    { tur: "kopek", renk: "#C68642,#FFF4E6,#7A4A22", kulak: [100, 50] },
    { tur: "kedi", renk: "#2F2B2B,#3D3838,,#E8C547", kulak: [90, 26] },
    { tur: "kopek", renk: "#F2E1C4,#FFFFFF,#C68642,lekeli", kulak: [100, 50] }
  ];
  const SLOT_X = [52, 124, 196, 268], SLOT_Y = 190, CEVRE = 2 * Math.PI * 33;
  const slotlar = KISIR_DOSTLAR.map((d, i) => {
    const cx = SLOT_X[i];
    const g = svgEl("g", {});
    g.innerHTML = `
      <circle cx="${cx}" cy="${SLOT_Y}" r="33" fill="#FFF8EF" stroke="#2B2118" stroke-width="2.5"/>
      <circle class="slot-halka" cx="${cx}" cy="${SLOT_Y}" r="33" fill="none" stroke="#F07B3F" stroke-width="5" stroke-linecap="round"
        stroke-dasharray="0 ${CEVRE}" transform="rotate(-90 ${cx} ${SLOT_Y})"/>
      <g class="slot-yuz" transform="translate(${cx - 27} ${SLOT_Y - 29}) scale(.45)">${yuzCiz(d.tur, d.renk)}</g>
      <g class="slot-kupe" transform="translate(${cx - 27 + d.kulak[0] * .45} ${SLOT_Y - 29 + d.kulak[1] * .45})">
        <rect x="-5" y="-5" width="10" height="11" rx="3" fill="#F5D06F" stroke="#2B2118" stroke-width="1.6"/>
        <circle cx="0" cy="-1.5" r="1.5" fill="#2B2118"/>
      </g>
      <g class="slot-tik" transform="translate(${cx + 24} ${SLOT_Y + 24})">
        <circle r="10" fill="#4D8C78" stroke="#2B2118" stroke-width="2"/>
        <path d="M-4.5 0 L-1.2 3.4 L4.8 -3.4" fill="none" stroke="#FFF8EF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
      <text class="slot-yazi" x="${cx}" y="${SLOT_Y + 54}" text-anchor="middle" font-family="Nunito, sans-serif" font-size="11" font-weight="800" fill="#6E6157">Sırada</text>`;
    kisirSlotlar.appendChild(g);
    return { g, yuz: $(".slot-yuz", g), halka: $(".slot-halka", g), kupe: $(".slot-kupe", g), tik: $(".slot-tik", g), yazi: $(".slot-yazi", g), tamam: null, cx, d };
  });
  let kisirAnimasyonlu = false;
  function slotDurum(s, tamam) {
    if (s.tamam === tamam) return;
    const ilk = s.tamam === null;
    s.tamam = tamam;
    s.yuz.setAttribute("filter", tamam ? "" : "url(#soluk)");
    s.yuz.style.opacity = tamam ? 1 : .75;
    s.kupe.style.display = s.tik.style.display = tamam ? "" : "none";
    s.yazi.textContent = tamam ? "Küpelendi" : "Sırada";
    s.yazi.setAttribute("fill", tamam ? "#2F5D50" : "#6E6157");
    if (tamam && kisirAnimasyonlu && !ilk) {
      // Klinik kapısından küpe uçar, dost sevinçle zıplar
      const ucan = s.kupe.cloneNode(true);
      dusenler.appendChild(ucan);
      const [hx, hy] = s.kupe.getAttribute("transform").match(/[-\d.]+/g).map(Number);
      ucan.animate([{ transform: "translate(160px,80px) scale(1.4)" }, { transform: `translate(${hx}px,${hy}px) scale(1)` }],
        { duration: 520, easing: "cubic-bezier(.3,.7,.4,1)", fill: "forwards" }).onfinish = () => ucan.remove();
      s.kupe.style.opacity = 0;
      setTimeout(() => {
        s.kupe.style.opacity = 1;
        s.g.style.transformBox = "fill-box"; s.g.style.transformOrigin = "center";
        s.g.animate([{ transform: "scale(1)" }, { transform: "scale(1.12)" }, { transform: "scale(1)" }], { duration: 380, easing: "ease-out" });
      }, 500);
      $("#klinikKapi").animate([{ fill: "#CFE3DC" }, { fill: "#FFE7A3" }, { fill: "#CFE3DC" }], { duration: 600 });
    }
  }
  function kisirCiz(l) {
    slotlar.forEach((s, i) => {
      const p = Math.max(0, Math.min(1, l * 4 - i));
      s.halka.setAttribute("stroke-dasharray", `${(p * CEVRE).toFixed(1)} ${CEVRE}`);
      s.halka.setAttribute("stroke", p >= 0.999 ? "#4D8C78" : "#F07B3F");
      slotDurum(s, p >= 0.999);
    });
  }

  /* ----- 4) BARINAK: kulübe ----- */
  const tahtalar = $("#tahtalar"), kapi = $("#kapi"), cati = $("#cati"), kulubeKopek = $("#kulubeKopek");
  const TAHTA_SAYISI = 7;
  const tahtaListesi = [];
  for (let i = 0; i < TAHTA_SAYISI; i++) {
    const r = svgEl("rect", { x: 90, y: 262 - 16 * (i + 1), width: 140, height: 16, rx: 3,
      fill: i % 2 ? "#B5763A" : "#C68642", stroke: "#2B2118", "stroke-width": 2.5 });
    r.style.transformBox = "fill-box";
    tahtalar.appendChild(r);
    tahtaListesi.push({ el: r, gorunur: null });
  }
  const catiDurum = { gorunur: null };
  function goster(el, durum, acik, animasyonlu) {
    if (durum.gorunur === acik) return;
    durum.gorunur = acik;
    el.style.display = acik ? "" : "none";
    if (acik && animasyonlu) {
      el.animate([{ transform: "translateY(-46px)", opacity: 0 }, { transform: "translateY(4px)", opacity: 1, offset: .7 }, { transform: "translateY(0)" }],
        { duration: 420, easing: "ease-out" });
    }
  }
  let barinakAnimasyonlu = false;
  const kapiDurum = { gorunur: null }, kopekDurum = { gorunur: null };
  function barinakCiz(l) {
    tahtaListesi.forEach((t, i) => goster(t.el, t, l >= (i + 1) / (TAHTA_SAYISI + 1), barinakAnimasyonlu));
    goster(kapi, kapiDurum, l >= 0.5, false);
    goster(cati, catiDurum, l >= 0.999, barinakAnimasyonlu);
    goster(kulubeKopek, kopekDurum, l >= 0.999, barinakAnimasyonlu);
  }
  const barinakUst = (l) => 262 - 16 * Math.min(TAHTA_SAYISI, Math.floor(l * (TAHTA_SAYISI + 1)));
  function tahtaParcasi() {
    return svgEl("rect", { x: -13, y: -3.5, width: 26, height: 7, rx: 2, fill: "#C68642", stroke: "#2B2118", "stroke-width": 1.5 });
  }

  /* ----- Sahne tanımları ----- */
  const sahneler = {
    "Mama": {
      grup: $("#sahne-mama"), baslik: "Bugünün mama kabı", altyazi: "Bu kap 1.000 ₺ ile doluyor.", kapasite: 1000,
      dolu: "Kap doldu! Yeni kap geliyor…", seviye: 0.3, ciz: mamaCiz, dugme: "Mama kaba dökülüyor…"
    },
    "Aşı ve Tedavi": {
      grup: $("#sahne-tedavi"), baslik: "Tedavi bekleyen dostumuz", altyazi: "1.500 ₺ ile tedavisi tamamlanıyor.", kapasite: 1500,
      dolu: "İyileşti! Sıradaki hastaya geçiyoruz…", seviye: 0.2, ciz: tedaviCiz, dugme: "Tedavi yapılıyor…"
    },
    "Kısırlaştırma": {
      grup: $("#sahne-kisir"), baslik: "Kısırlaştırma sırası", altyazi: "Her 500 ₺ bir dostun kısırlaştırma ve küpesini karşılar.", kapasite: 2000,
      dolu: "4 dost kısırlaştırıldı ve küpelendi!", seviye: 0.3, ciz: kisirCiz, dugme: "Dostlar kliniğe gidiyor…"
    },
    "Barınak": {
      grup: $("#sahne-barinak"), baslik: "Sıcak kulübe", altyazi: "Bu kulübe 2.500 ₺ ile tamamlanıyor.", kapasite: 2500,
      dolu: "Kulübe hazır! Yeni bir dostu ısıtacak.", seviye: 0.5, ciz: barinakCiz, dugme: "Kulübe yapılıyor…"
    }
  };
  Object.keys(sahneler).forEach((k) => { sahneler[k].ad = k; });
  let aktif = null;


  function durumYaz(l) {
    kapCubuk.style.width = (l * 100).toFixed(1) + "%";
    kapYuzde.textContent = "%" + Math.round(l * 100);
  }
  function ciz(s, l) { s.ciz(l); if (s === aktif) durumYaz(l); }

  function sahneSec(ad) {
    const s = sahneler[ad];
    if (!s || s === aktif) return;
    Object.values(sahneler).forEach((x) => x.grup.classList.toggle("gizli", x !== s));
    aktif = s;
    kapBaslik.textContent = s.baslik;
    kapAltyazi.textContent = s.altyazi;
    kapAltyazi.classList.remove("doldu");
    ciz(s, s.seviye);
  }

  function gecis(s, bas, son, sure, gecikme) {
    return new Promise((coz) => {
      setTimeout(() => {
        const t0 = performance.now();
        (function adim(t) {
          const p = Math.min(1, (t - t0) / sure);
          const e = 1 - Math.pow(1 - p, 2.2);
          ciz(s, bas + (son - bas) * e);
          if (p < 1) requestAnimationFrame(adim); else coz();
        })(t0);
      }, gecikme || 0);
    });
  }

  function kalpleriUcur(y) {
    for (let i = 0; i < 4; i++) {
      const x = 110 + i * 32 + rastgele2(-6, 6);
      const k = svgEl("path", { d: "M0 3c-.5-2.5-4.5-3.2-5.2 0-.6 2.6 2.7 4.8 5.2 7 2.5-2.2 5.8-4.4 5.2-7-.7-3.2-4.7-2.5-5.2 0z",
        fill: i % 2 ? "#F07B3F" : "#E8877A" });
      kalpler.appendChild(k);
      k.animate([
        { transform: `translate(${x}px,${y}px) scale(.6)`, opacity: 0 },
        { transform: `translate(${x}px,${y - 25}px) scale(1.7)`, opacity: 1, offset: .3 },
        { transform: `translate(${x + rastgele2(-10, 10)}px,${y - 80}px) scale(1.4)`, opacity: 0 }
      ], { duration: 1300, delay: i * 120, easing: "ease-out", fill: "both" }).onfinish = () => k.remove();
    }
  }

  // Bir öğeyi kaynaktan hedefe düşürür
  function dusur(el, kap, bx, by, hx, hy, sure, gecikme) {
    el.setAttribute("transform", `translate(${bx} ${by})`);
    el.style.opacity = 0;
    kap.appendChild(el);
    const r1 = rastgele2(-80, 80), r2 = rastgele2(-220, 220);
    el.animate([
      { transform: `translate(${bx}px,${by}px) rotate(0deg)`, opacity: 1 },
      { transform: `translate(${bx + (hx - bx) * 0.3}px,${by + (hy - by) * 0.2}px) rotate(${r1}deg)`, opacity: 1, offset: 0.3 },
      { transform: `translate(${hx}px,${hy}px) rotate(${r2}deg)`, opacity: 1, offset: 0.9 },
      { transform: `translate(${hx}px,${hy}px) rotate(${r2}deg)`, opacity: 0 }
    ], { duration: sure, delay: gecikme, easing: "cubic-bezier(.45,0,.9,.6)", fill: "forwards" }).onfinish = () => el.remove();
  }

  async function hedefeBagisla(miktar) {
    const s = aktif;
    const baslangic = s.seviye;
    const toplam = baslangic + miktar / s.kapasite;
    const hedef = Math.min(1, toplam);
    const adet = Math.max(12, Math.min(55, Math.round(10 + (miktar / s.kapasite) * 60)));
    const yayilma = Math.min(1800, 500 + adet * 22);
    const dusus = 720;
    const seviyeAn = (gecikme) => baslangic + (hedef - baslangic) * Math.min(1, (gecikme + dusus) / (yayilma + dusus));

    kapSahne.classList.add("dokuyor");
    if (s.ad === "Barınak") barinakAnimasyonlu = true;
    if (s.ad === "Kısırlaştırma") kisirAnimasyonlu = true;
    if (s.ad === "Aşı ve Tedavi") igneYap(yayilma + dusus - 200);
    await bekle(s.ad === "Mama" ? 600 : s.ad === "Aşı ve Tedavi" ? 650 : 150);

    for (let i = 0; i < adet; i++) {
      const g = (i / adet) * yayilma;
      const l = seviyeAn(g);
      const sure = dusus + rastgele2(-100, 100);
      if (s.ad === "Mama") {
        const y = mamaYuzey(l), u = rastgele2(-0.7, 0.7);
        dusur(mamaTanesi(), taneler, 172 + rastgele2(-4, 4), 122 + rastgele2(-3, 3),
          160 + u * y.rx, y.cy - tepeYuksekligi(u, 0, y.tepe) - rastgele2(0, 4), sure, g);
      } else if (s.ad === "Aşı ve Tedavi") {
        if (i < 14) iyilesmeParcasi(rastgele2(110, 210), rastgele2(130, 200), 700 + g);
      } else if (s.ad === "Kısırlaştırma") {
        // jetonlar yerine klinikten küpe uçuşu kullanılıyor
      } else {
        dusur(tahtaParcasi(), dusenler, rastgele2(100, 220), 10,
          rastgele2(110, 210), barinakUst(l) - 4, sure, g);
      }
    }

    await gecis(s, baslangic, hedef, yayilma + dusus, 120);
    s.seviye = hedef;
    kapSahne.classList.remove("dokuyor");
    await bekle(300);

    if (toplam >= 1) {
      const dolan = Math.floor(toplam);
      tamamlanan += dolan;
      $("#dolanKap").textContent = tl(tamamlanan);
      kalpleriUcur(s.ad === "Mama" ? 175 : s.ad === "Kısırlaştırma" ? 150 : 90);
      kapAltyazi.textContent = s.dolu;
      kapAltyazi.classList.add("doldu");
      await bekle(s.ad === "Mama" ? 1300 : 2000);
      const govde = $(".sahne-govde", s.grup);
      govde.classList.add("cikis");
      await bekle(450);
      const kalan = toplam - dolan;
      barinakAnimasyonlu = false;
      kisirAnimasyonlu = false;
      ciz(s, 0);
      govde.classList.remove("cikis");
      govde.classList.add("giris");
      void govde.getBoundingClientRect();
      govde.classList.remove("giris");
      await bekle(480);
      if (s.ad === "Barınak") barinakAnimasyonlu = true;
      if (s.ad === "Kısırlaştırma") kisirAnimasyonlu = true;
      if (kalan > 0.005) await gecis(s, 0, kalan, 700);
      s.seviye = kalan;
      kapAltyazi.textContent = s.altyazi;
      kapAltyazi.classList.remove("doldu");
    }
    barinakAnimasyonlu = false;
    kisirAnimasyonlu = false;
  }

  Object.values(sahneler).forEach((s) => s.ciz(s.seviye));
  sahneSec("Mama");
  $$('input[name="tur"]').forEach((r) => r.addEventListener("change", () => { if (!dokuluyor) sahneSec(r.value); }));

  function bagisDogrula() {
    const sonuc = [
      isaretle(ozelTutar, tutar < 10),
      isaretle(adGirdi, !anonim.checked && adGirdi.value.trim().length < 2),
      isaretle(epGirdi, !epostaGecerli(epGirdi.value)),
      isaretle(onay, !onay.checked)
    ];
    return sonuc.every(Boolean);
  }

  let sonBagis = null;

  bagisFormu.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (dokuluyor) return;
    if (!bagisDogrula()) return ilkHatayaGit(bagisFormu);

    dokuluyor = true;
    const miktar = tutar, tur = secilenTur();
    const ad = anonim.checked ? "" : adGirdi.value.trim();
    bagisDugme.disabled = true;
    $("span", bagisDugme).textContent = aktif.dugme;
    $$('input[name="tur"]').forEach((r) => { r.disabled = true; });

    // Mobilde form kabın altında kaldığı için önce kaba kaydır
    if (window.innerWidth < 992) {
      $(".kap-kutu").scrollIntoView({ behavior: "smooth", block: "center" });
      await bekle(650);
    }

    await hedefeBagisla(miktar);
    sonBagis = { ad, miktar, tur };
    $$('input[name="tur"]').forEach((r) => { r.disabled = false; });

    kullaniciToplam += miktar;
    $("#toplamBagis").textContent = tl(kullaniciToplam) + " ₺";

    $("#tesekkurBaslik").textContent = ad ? `Teşekkürler, ${ad.split(" ")[0]}!` : "Teşekkürler!";
    $("#tesekkurMetin").textContent = tur === "Mama"
      ? `Bağışınla yaklaşık ${(miktar / 60).toLocaleString("tr-TR", { maximumFractionDigits: 1 })} kg mama sokaktaki dostlarımıza ulaşacak.`
      : `Bağışın ${tur.toLowerCase()} çalışmalarımıza aktarılacak.`;
    $("#tesekkurOzet").innerHTML = `
      <div><span>Tutar</span><strong>${tl(miktar)} ₺</strong></div>
      <div><span>Bağış alanı</span><strong>${tur}</strong></div>
      <div><span>Sıklık</span><strong>${aylik.checked ? "Her ay" : "Tek seferlik"}</strong></div>
      <div><span>Bağışçı</span><strong>${ad ? ad.replace(/</g, "&lt;") : "Anonim"}</strong></div>`;
    bagisKutu.classList.add("bitti");
    if (window.innerWidth < 992) bagisKutu.scrollIntoView({ behavior: "smooth", block: "start" });

    bagisDugme.disabled = false;
    dokuluyor = false;
    etiketleriGuncelle();
  });

  $("#yeniBagis").addEventListener("click", () => {
    bagisKutu.classList.remove("bitti");
    onay.checked = false;
  });


  /* =========================================================
     PENCERELER (ortak)
     ========================================================= */
  let acikPencere = null, oncekiOdak = null;
  function pencereAc(p) {
    oncekiOdak = document.activeElement;
    p.hidden = false;
    document.body.style.overflow = "hidden";
    acikPencere = p;
    const ilk = $("button:not([data-kapat]), [href]", p) || $("[data-kapat]", p);
    if (ilk) ilk.focus();
  }
  function pencereKapat() {
    if (!acikPencere) return;
    acikPencere.hidden = true;
    document.body.style.overflow = "";
    acikPencere = null;
    if (oncekiOdak) oncekiOdak.focus({ preventScroll: true });
  }
  $$(".pencere-arka").forEach((p) => {
    p.addEventListener("click", (e) => { if (e.target === p || e.target.closest("[data-kapat]")) pencereKapat(); });
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") pencereKapat(); });

  /* =========================================================
     HANGİ DOST SANA UYGUN? TESTİ
     ========================================================= */
  const SORULAR = [
    { s: "Nasıl bir evde yaşıyorsun?", c: [
      ["Bahçeli bir evde", { misir: 3, karamel: 2, sans: 1 }],
      ["Apartman dairesinde", { pamuk: 2, duman: 2, zeytin: 2, karamel: 1 }],
      ["Küçük bir stüdyo dairede", { zeytin: 2, duman: 2, pamuk: 1 }]] },
    { s: "Günün genelde nasıl geçiyor?", c: [
      ["Çoğunlukla evdeyim", { sans: 2, pamuk: 2, misir: 1 }],
      ["Yarı yarıya evde, yarı yarıya dışarıda", { karamel: 2, zeytin: 1, duman: 1 }],
      ["Uzun saatler dışarıdayım", { duman: 3, zeytin: 2 }]] },
    { s: "İdeal hafta sonun hangisi?", c: [
      ["Doğada uzun yürüyüşler", { karamel: 3, misir: 2 }],
      ["Kanepede film ve battaniye", { pamuk: 2, duman: 2, sans: 2 }],
      ["Evde oyunlar ve yeni şeyler keşfetmek", { zeytin: 3, misir: 1 }]] },
    { s: "Daha önce bir hayvana baktın mı?", c: [
      ["Evet, deneyimliyim", { sans: 3, misir: 1 }],
      ["Biraz, ailemle birlikte", { karamel: 1, pamuk: 1, zeytin: 1, duman: 1 }],
      ["Hayır, ilk dostum olacak", { pamuk: 2, duman: 2, karamel: 1 }]] },
    { s: "Hangi enerji sana daha yakın?", c: [
      ["Sakin ve sevecen", { pamuk: 2, duman: 2, sans: 2 }],
      ["Meraklı ve oyuncu", { zeytin: 3, misir: 1 }],
      ["Enerjik ve neşeli", { misir: 3, karamel: 2 }]] }
  ];
  const NEDEN = {
    pamuk: "Sakin bir ev ve bol sevgi arıyorsan Pamuk tam sana göre. Kucakta uyumaya bayılıyor.",
    karamel: "Yürüyüş arkadaşı arıyorsan Karamel seni bekliyor. Herkesle anlaşan, enerjik ve sadık bir dost.",
    zeytin: "Meraklı ve oyuncu ruhun Zeytin'le çok iyi anlaşacak. Biraz utangaç ama sana güvenince peşinden ayrılmaz.",
    misir: "Enerjine yetişebilecek dost Mısır! Bahçede koşturmaya ve yeni şeyler öğrenmeye hazır.",
    duman: "Yoğun bir temposu olan biri için Duman ideal. Kendi başına vakit geçirmeyi bilen huzurlu bir kedi.",
    sans: "Deneyimli ve sakin bir yuva Şans'ın en büyük hayali. Sana sonsuz bir sadakatle karşılık verir."
  };
  const testPencere = $("#testPencere"), testIcerik = $("#testIcerik");
  let testPuan = {}, testAdim = 0;

  function testSoruGoster() {
    const soru = SORULAR[testAdim];
    testIcerik.innerHTML = `
      <div class="test-ilerleme">${SORULAR.map((_, i) => `<span class="${i <= testAdim ? "dolu" : ""}"></span>`).join("")}</div>
      <div class="test-soru-no">Soru ${testAdim + 1} / ${SORULAR.length}</div>
      <h3 id="testBaslik">${soru.s}</h3>
      <div class="test-secenekler">
        ${soru.c.map((c, i) => `<button type="button" class="test-secenek" data-i="${i}">${c[0]}</button>`).join("")}
      </div>`;
    $(".test-secenek", testIcerik).focus();
  }

  function testSonucGoster() {
    const enIyi = Object.keys(NEDEN).sort((a, b) => (testPuan[b] || 0) - (testPuan[a] || 0))[0];
    const d = dostlar.find((x) => x.dosya === enIyi);
    testIcerik.innerHTML = `
      <div class="test-sonuc">
        <div class="test-soru-no">Sana en uygun dost</div>
        <div class="test-sonuc-resim"></div>
        <h3 id="testBaslik">${d.ad}</h3>
        <p>${NEDEN[enIyi]}</p>
        <div class="dugmeler">
          <a href="#iletisim" class="dugme dugme-ana" data-sonuc-tanis="${d.ad}"><svg class="ikon"><use href="#i-kalp"/></svg> ${d.ad} ile tanış</a>
          <button type="button" class="dugme dugme-cizgi" data-tekrar>Testi tekrar çöz</button>
        </div>
      </div>`;
    const kutu = $(".test-sonuc-resim", testIcerik), foto = new Image();
    foto.alt = d.ad;
    foto.onload = () => kutu.appendChild(foto);
    foto.onerror = () => { kutu.innerHTML = `<svg viewBox="0 0 120 120">${yuzCiz(d.tur, d.renk)}</svg>`; };
    foto.src = `img/${d.dosya}.jpg`;
  }

  function testBasla() {
    testPuan = {}; testAdim = 0;
    testSoruGoster();
  }

  if (testPencere) {
    $("#testAc").addEventListener("click", () => { testBasla(); pencereAc(testPencere); $(".test-secenek", testIcerik).focus(); });
    testIcerik.addEventListener("click", (e) => {
      const sec = e.target.closest(".test-secenek");
      if (sec) {
        const puan = SORULAR[testAdim].c[+sec.dataset.i][1];
        for (const k in puan) testPuan[k] = (testPuan[k] || 0) + puan[k];
        testAdim++;
        if (testAdim < SORULAR.length) testSoruGoster(); else testSonucGoster();
        return;
      }
      if (e.target.closest("[data-tekrar]")) { testBasla(); return; }
      const tanis = e.target.closest("[data-sonuc-tanis]");
      if (tanis) { pencereKapat(); tanismaFormuDoldur(tanis.dataset.sonucTanis); }
    });
  }

  /* =========================================================
     MAMA NOKTALARI HARİTASI
     ========================================================= */
  const NOKTALAR = [
    { ad: "Kordon Mama Noktası", semt: "Alsancak", konum: [38.4389, 27.1418], saat: "08.00 ve 19.00", durum: "dolu" },
    { ad: "Kültürpark Girişi", semt: "Basmane", konum: [38.4285, 27.1475], saat: "08.30 ve 18.30", durum: "az" },
    { ad: "Bostanlı Sahil", semt: "Karşıyaka", konum: [38.4590, 27.0955], saat: "07.30 ve 19.30", durum: "dolu" },
    { ad: "Karşıyaka Çarşı", semt: "Karşıyaka", konum: [38.4560, 27.1105], saat: "09.00 ve 20.00", durum: "dolu" },
    { ad: "Küçükpark", semt: "Bornova", konum: [38.4662, 27.2185], saat: "08.00 ve 18.00", durum: "az" },
    { ad: "Hasanağa Bahçesi", semt: "Buca", konum: [38.3890, 27.1760], saat: "08.00 ve 19.00", durum: "dolu" },
    { ad: "Göztepe Sahil", semt: "Konak", konum: [38.3985, 27.0855], saat: "07.30 ve 19.00", durum: "dolu" }
  ];
  const noktaListe = $("#noktaListe");
  if (noktaListe) {
    noktaListe.innerHTML = NOKTALAR.map((n, i) => `
      <button type="button" class="nokta" data-nokta="${i}">
        <span class="ikon-kutu${n.durum === "dolu" ? " yesil" : ""}"><svg class="ikon"><use href="#i-kap"/></svg></span>
        <span><strong>${n.ad}</strong><small>${n.semt} · ${n.saat}</small></span>
        <span class="nokta-durum ${n.durum}">${n.durum === "dolu" ? "Dolu" : "Az kaldı"}</span>
      </button>`).join("");

    // Kendi çizdiğimiz İzmir haritası: internete ihtiyaç duymaz
    const SVG_NS2 = "http://www.w3.org/2000/svg";
    const W = 800, H = 520;
    const xy = ([enlem, boylam]) => [(boylam - 27.06) / 0.18 * W, (38.475 - enlem) / 0.095 * H];
    const grup = $("#haritaGrup"), pinler = $("#haritaPinler"), balon = $("#haritaBalon"), tumBtn = $("#haritaTum");
    const haritaKutu = $("#haritaKutu");
    let olcek = 1, kayX = 0, kayY = 0, seciliNokta = -1;

    const pinListesi = NOKTALAR.map((n, i) => {
      const [x, y] = xy(n.konum);
      const g = document.createElementNS(SVG_NS2, "g");
      g.setAttribute("class", "harita-pin");
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "button");
      g.setAttribute("aria-label", n.ad);
      g.innerHTML = `
        <ellipse cx="0" cy="0" rx="9" ry="3.5" fill="#2B2118" opacity=".18"/>
        <g class="pin-govde">
          <path d="M0 0 C-6 -10 -17 -20 -17 -32 A17 17 0 1 1 17 -32 C17 -20 6 -10 0 0 Z"
            fill="${n.durum === "dolu" ? "#F07B3F" : "#FFD58A"}" stroke="#2B2118" stroke-width="2.5" stroke-linejoin="round"/>
          <g transform="translate(-9 -42) scale(.8)" fill="${n.durum === "dolu" ? "#FFF8EF" : "#2B2118"}">
            <circle cx="11" cy="4" r="2.4"/><circle cx="18" cy="8" r="2.4"/><circle cx="4" cy="8" r="2.4"/>
            <path d="M11 9c3.6 0 6.5 3.4 6.5 6.2 0 2.2-2 2.8-3.6 2.3-1.2-.4-1.9-.6-2.9-.6s-1.7.2-2.9.6c-1.6.5-3.6-.1-3.6-2.3C4.5 12.4 7.4 9 11 9z"/>
          </g>
        </g>`;
      pinler.appendChild(g);
      const sec = () => noktaSec(i, true);
      g.addEventListener("click", sec);
      g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); sec(); } });
      return { g, x, y };
    });

    function donusumUygula() {
      grup.style.transform = `translate(${kayX}px, ${kayY}px) scale(${olcek})`;
      // Pinler yakınlaştırınca büyümesin
      pinListesi.forEach((p) => { p.g.style.transform = `translate(${p.x}px, ${p.y}px) scale(${1 / olcek})`; });
    }

    function balonGoster(i) {
      const n = NOKTALAR[i], p = pinListesi[i];
      const kutu = haritaKutu.getBoundingClientRect();
      // viewBox koordinatını kutudaki piksele çevir (preserveAspectRatio: xMidYMid meet)
      const oran = Math.min(kutu.width / W, kutu.height / H);
      const bosX = (kutu.width - W * oran) / 2, bosY = (kutu.height - H * oran) / 2;
      const px = bosX + (p.x * olcek + kayX) * oran, py = bosY + (p.y * olcek + kayY) * oran;
      balon.innerHTML = `<strong>${n.ad}</strong><span>${n.semt} · ${n.saat}</span><br><span>Durum: ${n.durum === "dolu" ? "Dolu" : "Mama azaldı"}</span>`;
      balon.style.left = px + "px";
      balon.style.top = py + "px";
      balon.hidden = false;
    }

    function noktaSec(i, yakinlas) {
      seciliNokta = i;
      $$(".nokta", noktaListe).forEach((b, k) => b.classList.toggle("secili", k === i));
      pinListesi.forEach((p, k) => p.g.classList.toggle("secili", k === i));
      balon.hidden = true;
      if (yakinlas) {
        const p = pinListesi[i];
        olcek = 2;
        kayX = Math.min(0, Math.max(W - W * olcek, W / 2 - p.x * olcek));
        kayY = Math.min(0, Math.max(H - H * olcek, H / 2 - p.y * olcek + 40));
        donusumUygula();
        tumBtn.hidden = false;
      }
      setTimeout(() => { if (seciliNokta === i) balonGoster(i); }, yakinlas ? 820 : 0);
    }

    tumBtn.addEventListener("click", () => {
      olcek = 1; kayX = 0; kayY = 0; seciliNokta = -1;
      balon.hidden = true; tumBtn.hidden = true;
      $$(".nokta", noktaListe).forEach((b) => b.classList.remove("secili"));
      pinListesi.forEach((p) => p.g.classList.remove("secili"));
      donusumUygula();
    });
    window.addEventListener("resize", () => { if (seciliNokta >= 0) balonGoster(seciliNokta); });

    donusumUygula();
    noktaListe.addEventListener("click", (e) => {
      const b = e.target.closest("[data-nokta]");
      if (b) noktaSec(+b.dataset.nokta, true);
    });
  }

  /* =========================================================
     ÖNCE / SONRA KAYDIRICISI
     ========================================================= */
  const onceSonra = $("#onceSonra");
  if (onceSonra) {
    const surgu = $("#osSurgu");
    surgu.addEventListener("input", () => onceSonra.style.setProperty("--pos", surgu.value + "%"));
    const katmanDoldur = (kutu, dosya, duygu) => {
      const img = new Image();
      img.alt = duygu === "hasta" ? "Fındık bulunduğu gün" : "Fındık iyileştikten sonra";
      img.onload = () => { kutu.innerHTML = ""; kutu.appendChild(img); };
      img.onerror = () => {
        if (img.src.endsWith(".jpg")) { img.src = `img/${dosya}.png`; return; }
        kutu.innerHTML = `<svg viewBox="66 70 210 210" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${img.alt}">${tedaviKedisi(duygu)}</svg>`;
      };
      img.src = `img/${dosya}.jpg`;
    };
    katmanDoldur($("#osOnce"), "once", "hasta");
    katmanDoldur($("#osSonra"), "sonra", "mutlu");
  }

  /* =========================================================
     TEŞEKKÜR KARTI (Canvas → PNG)
     ========================================================= */
  const kartPencere = $("#kartPencere"), tuval = $("#tesekkurKarti");
  function yuvarlakDik(c, x, y, w, h, r) {
    c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  function patiCiz(c, x, y, s, renk) {
    c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = renk;
    [[-9, -10, 4], [0, -14, 4.2], [9, -10, 4], [-14, -1, 3.6], [14, -1, 3.6]].forEach(([a, b, r]) => { c.beginPath(); c.arc(a, b, r, 0, 7); c.fill(); });
    c.beginPath(); c.ellipse(0, 7, 9, 7.5, 0, 0, 7); c.fill();
    c.restore();
  }
  function satirlaraBol(c, metin, genislik) {
    const kelimeler = metin.split(" "), satirlar = [];
    let satir = "";
    kelimeler.forEach((k) => {
      const dene = satir ? satir + " " + k : k;
      if (c.measureText(dene).width > genislik && satir) { satirlar.push(satir); satir = k; } else satir = dene;
    });
    if (satir) satirlar.push(satir);
    return satirlar;
  }
  async function kartCiz({ ad, miktar, tur }) {
    try { await Promise.all(["600 80px \"Baloo 2\"", "800 24px Nunito", "400 28px Nunito"].map((f) => document.fonts.load(f))); } catch (e) { /* yedek font */ }
    const c = tuval.getContext("2d"), W = 1200, H = 630, ink = "#2B2118";
    c.clearRect(0, 0, W, H);
    c.fillStyle = "#2F5D50"; c.fillRect(0, 0, W, H);
    [[60, 80], [210, 600], [520, 30], [760, 610], [1130, 90], [1150, 470], [30, 380], [980, 20]].forEach(([x, y], i) => patiCiz(c, x, y, 1.3 + (i % 3) * 0.3, "rgba(255,248,239,.08)"));
    c.fillStyle = "#FFF8EF"; yuvarlakDik(c, 40, 40, W - 80, H - 80, 36); c.fill();

    c.textBaseline = "alphabetic";
    c.fillStyle = "#D9622A"; c.font = "800 22px Nunito, sans-serif";
    try { c.letterSpacing = "3px"; } catch (e) { /* eski tarayıcı */ }
    c.fillText("TOK PATİ · TEŞEKKÜR KARTI", 100, 120);
    try { c.letterSpacing = "0px"; } catch (e) { /* eski tarayıcı */ }

    const baslik = ad ? `Teşekkürler, ${ad.split(" ")[0]}!` : "Teşekkürler!";
    let boy = 76;
    c.font = `600 ${boy}px 'Baloo 2', sans-serif`;
    while (c.measureText(baslik).width > 640 && boy > 44) { boy -= 4; c.font = `600 ${boy}px 'Baloo 2', sans-serif`; }
    c.fillStyle = ink; c.fillText(baslik, 100, 200);

    c.font = "400 28px Nunito, sans-serif"; c.fillStyle = "#6E6157";
    c.fillText("Tok Pati ailesine yaptığın bağış", 100, 255);

    c.font = "600 108px 'Baloo 2', sans-serif"; c.fillStyle = "#F07B3F";
    c.fillText(`${tl(miktar)} ₺`, 96, 370);

    c.font = "800 24px Nunito, sans-serif";
    const etiket = `${tur} bağışı`;
    const ew = c.measureText(etiket).width + 44;
    c.fillStyle = "#E3EEE9"; yuvarlakDik(c, 100, 396, ew, 48, 24); c.fill();
    c.fillStyle = "#2F5D50"; c.fillText(etiket, 122, 428);

    const etkiler = {
      "Mama": `Yaklaşık ${(miktar / 60).toLocaleString("tr-TR", { maximumFractionDigits: 1 })} kg mama ile sokaktaki dostlarımızın karnı doyacak.`,
      "Aşı ve Tedavi": "Hasta dostlarımızın aşı ve tedavisine destek oldun.",
      "Kısırlaştırma": "Sokak hayvanlarının kısırlaştırılmasına destek oldun.",
      "Barınak": "Bir dostumuzu kışın sıcak tutacak kulübeye ortak oldun."
    };
    c.font = "400 26px Nunito, sans-serif"; c.fillStyle = "#6E6157";
    satirlaraBol(c, etkiler[tur] || etkiler.Mama, 600).forEach((s, i) => c.fillText(s, 100, 500 + i * 36));

    // Sağda mama kabı çizimi
    const cx = 905, cy = 330;
    c.lineJoin = "round"; c.strokeStyle = ink;
    // Kabın gövdesi
    c.fillStyle = "#F07B3F"; c.lineWidth = 6;
    c.beginPath(); c.moveTo(cx - 160, cy); c.ellipse(cx, cy, 160, 36, 0, Math.PI, 0, true);
    c.lineTo(cx + 120, cy + 120); c.quadraticCurveTo(cx, cy + 156, cx - 120, cy + 120); c.closePath(); c.fill(); c.stroke();
    // Kabın içi ve mama yüzeyi
    c.fillStyle = "#B94E1F"; c.beginPath(); c.ellipse(cx, cy, 160, 36, 0, 0, 7); c.fill();
    // Kabın arka kenarı mamadan ÖNCE çizilir, böylece mama onu örter
    c.lineWidth = 6; c.strokeStyle = ink; c.beginPath(); c.ellipse(cx, cy, 160, 36, 0, Math.PI, 2 * Math.PI); c.stroke();
    c.fillStyle = "#E8B33A"; c.beginPath(); c.ellipse(cx, cy + 2, 146, 29, 0, 0, 7); c.fill();
    // Ortada belirgin bir mama tepesi
    c.beginPath(); c.moveTo(cx - 128, cy); c.bezierCurveTo(cx - 70, cy - 118, cx + 70, cy - 118, cx + 128, cy); c.closePath(); c.fill();
    const taneRenk = ["#F2C356", "#D99A2B", "#F5D06F", "#C98A24", "#E8B33A"];
    const sahte = (n) => { const s = Math.sin(n) * 43758.5453; return s - Math.floor(s); };
    const tepeY = (dx) => { const k = 1 - (dx / 128) ** 2; return k <= 0 ? 0 : 88 * Math.sqrt(k); };
    const parcalar = [];
    for (let i = 0; i < 170; i++) {
      const dx = (sahte(i * 1.7 + 3) * 2 - 1) * 140;
      const ust = cy - tepeY(dx) + 2, alt = cy + 16 - Math.abs(dx) / 140 * 8;
      // Tepenin kenarını kaplamak için bir kısmı en üstte
      const y = i < 40 ? ust + sahte(i * 9.1) * 6 : ust + sahte(i * 5.3 + 1) * (alt - ust);
      parcalar.push([cx + dx, y, i]);
    }
    parcalar.sort((p, q) => p[1] - q[1]).forEach(([x, y, i]) => {
      c.fillStyle = taneRenk[i % 5]; c.beginPath(); c.ellipse(x, y, 11.5, 8.5, i * 0.7, 0, 7); c.fill();
      c.lineWidth = 2; c.strokeStyle = "#8B5A2B"; c.stroke();
    });
    // Kabın ağız çizgisi en üstte
    // Sadece ön kenar mamanın önünde kalır
    c.lineWidth = 6; c.strokeStyle = ink; c.beginPath(); c.ellipse(cx, cy, 160, 36, 0, 0, Math.PI); c.stroke();
    c.lineWidth = 3; c.strokeStyle = "#FFB07D"; c.beginPath(); c.ellipse(cx, cy, 150, 31, 0, 0.15, Math.PI - 0.15); c.stroke();
    patiCiz(c, cx, cy + 78, 1.9, "#FFF8EF");
    [[cx - 100, cy - 150, 1], [cx + 10, cy - 190, 1.3], [cx + 115, cy - 145, .9]].forEach(([x, y, s]) => {
      c.save(); c.translate(x, y); c.scale(s * 2.6, s * 2.6); c.fillStyle = "#E8877A";
      c.beginPath(); c.moveTo(0, 3); c.bezierCurveTo(-.5, .5, -4.5, -.2, -5.2, 3); c.bezierCurveTo(-5.8, 5.6, -2.5, 7.8, 0, 10);
      c.bezierCurveTo(2.5, 7.8, 5.8, 5.6, 5.2, 3); c.bezierCurveTo(4.5, -.2, .5, .5, 0, 3); c.fill(); c.restore();
    });
    c.font = "800 24px Nunito, sans-serif"; c.fillStyle = "#2F5D50"; c.textAlign = "center";
    c.fillText("Her bağış bir kabı doldurur.", cx, 545);
    c.textAlign = "left";
  }

  if (kartPencere) {
    $("#kartAc").addEventListener("click", async () => {
      if (!sonBagis) return;
      await kartCiz(sonBagis);
      pencereAc(kartPencere);
    });
    $("#kartIndir").addEventListener("click", () => {
      tuval.toBlob((blob) => {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "tok-pati-tesekkur-karti.png";
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 1500);
      }, "image/png");
    });
  }

  etiketleriGuncelle();
})();
