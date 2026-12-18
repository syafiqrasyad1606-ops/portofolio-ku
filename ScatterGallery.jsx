import { useRef, useMemo } from "react";
import { motion, useScroll, useTransform, useMotionValue, useReducedMotion } from "motion/react";
// (kalau pakai paket lama: import { motion, useScroll, useTransform } from "framer-motion")

/* =====================================================================
   ScatterGallery: polaroid scatter + scroll-linked parallax zoom (fly-through)
   Pakai: <ScatterGallery photos={PHOTOS} />
   ===================================================================== */

/* ---------- KOORDINAT SCATTER (edit di sini) ----------
   x, y   : posisi tengah kartu di layar desktop, dalam % (0,0 = kiri atas, 50,50 = tengah)
   mx, my : posisi di HP. Kosongkan = kartu disembunyikan di HP
   r      : kemiringan awal (derajat)
   d      : kedalaman. Makin besar = makin dekat kamera (zoom lebih besar, terbang lebih jauh)
   s      : ukuran relatif kartu (1 = normal)
   ar     : lebar / tinggi foto, supaya bingkai pas untuk portrait maupun landscape */
export const PHOTOS = [
  { src: "/image/memory/campus-squad.jpg",  cap: "15.3A.05",  ar: 2.165, x: 17, y: 20, r: -6, d: 1.0, s: 1.0, mx: 28, my: 12 },
  { src: "/image/memory/ubsi-vibes.jpg",    cap: "Library",    ar: 1.919, x: 81, y: 17, r: 5,  d: 1.3, s: 1.0, mx: 72, my: 22 },
  { src: "/image/memory/good-old-days.jpg", cap: "Yearbook Photo", ar: 1.072, x: 50, y: 10, r: -3, d: 0.7, s: 0.9 },
  { src: "/image/memory/class-photo.jpg",   cap: "UI/UX Team",   ar: 1.053, x: 7,  y: 52, r: 4,  d: 1.4, s: 1.0, mx: 24, my: 36 },
  { src: "/image/memory/campus-trip.jpg",   cap: "Batik Day",   ar: 1.244, x: 93, y: 55, r: -5, d: 0.9, s: 1.0, mx: 76, my: 40 },
  { src: "/image/memory/selfie-time.jpg",   cap: "Peeps",   ar: 1.333, x: 28, y: 82, r: 5,  d: 1.2, s: 1.0, mx: 26, my: 66 },
  { src: "/image/memory/sma-class.jpg",     cap: "Teacher's Day",     ar: 1.815, x: 72, y: 84, r: -4, d: 1.0, s: 1.0, mx: 74, my: 62 },
  { src: "/image/memory/hanging-out.jpg",   cap: "Full Team",   ar: 1.333, x: 31, y: 36, r: -5, d: 0.8, s: 0.8 },
  { src: "/image/memory/campus-day.jpg",    cap: "Campus Day",    ar: 1.025, x: 69, y: 37, r: 4,  d: 0.8, s: 0.8, mx: 70, my: 90 },
  { src: "image/memory/campus-day-crew.jpg", cap: "K3", ar: 0.88,  x: 78, y: 56, r: 4,  d: 1.0, s: 0.8,  mx: 50, my: 84, pos: "center 30%" },
  { src: "image/memory/semot.jpg",           cap: "Semot",           ar: 1.786, x: 24, y: 27, r: -4, d: 1.2, s: 0.85 },
  { src: "image/memory/pkm.jpg",             cap: "PKM",             ar: 1.404, x: 56, y: 69, r: -3, d: 0.9, s: 0.9,  mx: 50, my: 24 },
];

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/* Satu kartu. Semua nilai diturunkan dari scrollYProgress (0 -> 1) lewat useTransform. */
function Card({ photo, index, progress, mobile }) {
  const { x, y } = mobile ? { x: photo.mx ?? photo.x, y: photo.my ?? photo.y } : photo;
  const d = photo.d ?? 1;

  // arah ke tepi layar (kartu dekat tengah tetap didorong keluar)
  const dx = (x - 50) / 50, dy = (y - 50) / 50;
  const len = Math.hypot(dx, dy) || 1;
  const push = Math.max(len, 0.55) / len;

  const eased = useTransform(progress, (p) => Math.pow(p, 1.35));         // makin cepat di akhir = kesan mendekat
  const tx = useTransform(eased, (e) => `${dx * push * e * d * 55}vw`);   // geser ke tepi (X)
  const ty = useTransform(eased, (e) => `${dy * push * e * d * 55}vh`);   // geser ke tepi (Y)
  const scale = useTransform(eased, (e) => 1 + e * d * (mobile ? 1.6 : 2.1)); // zoom
  const rotate = useTransform(eased, (e) => (photo.r ?? 0) + (dx < 0 ? -1 : 1) * e * d * 9);
  const fadeStart = 0.68 + 0.03 * (index % 4);                            // memudar di akhir progres
  const opacity = useTransform(progress, (p) => 1 - clamp((p - fadeStart) / 0.28));

  const ratio = clamp(photo.ar ?? 0.8, 0.75, 1.9);                        // portrait / landscape tetap rapi
  const widthMul = ratio > 1 ? Math.min(1.5, 1 + (ratio - 1) * 0.5) : 1;

  return (
    <motion.figure
      className="sg-card"
      style={{
        left: `${x}%`, top: `${y}%`, zIndex: Math.round(d * 10),
        "--w": (photo.s ?? 1) * widthMul,
        x: tx, y: ty, scale, rotate, opacity,   // hanya transform + opacity = GPU-friendly
      }}
    >
      <img src={photo.src} alt={photo.cap} loading="lazy" decoding="async" draggable={false}
           style={{ aspectRatio: ratio, objectPosition: photo.pos ?? "center" }} />
      <figcaption>{photo.cap}</figcaption>
    </motion.figure>
  );
}

/* Latar topografi: cincin kontur berombak, digambar sekali (useMemo) */
function Topo() {
  const d = useMemo(() => {
    const centers = [[220, 250, 11, 0.3], [780, 720, 13, 1.7], [640, 170, 6, 2.9]]; // [cx, cy, jumlah cincin, fase]
    let path = "";
    for (const [cx, cy, n, ph] of centers)
      for (let k = 1; k <= n; k++) {
        const base = 36 + k * 34;
        for (let a = 0; a <= 96; a++) {
          const t = (a / 96) * Math.PI * 2;
          const rr = base * (1 + 0.14 * Math.sin(3 * t + ph + k * 0.15) + 0.08 * Math.sin(5 * t + ph * 2) + 0.04 * Math.sin(7 * t + k * 0.3));
          path += `${a ? "L" : "M"}${(cx + rr * Math.cos(t)).toFixed(1)} ${(cy + rr * Math.sin(t) * 0.8).toFixed(1)}`;
        }
        path += "Z";
      }
    return path;
  }, []);
  return (
    <svg viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" style={{ width: "100%", height: "100%", display: "block" }}>
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.3" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export default function ScatterGallery({ photos = PHOTOS, title = "Memory Wall" }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  // progres scroll 0 -> 1 selama container melewati layar (stage-nya sticky)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const still = useMotionValue(0);                                       // prefers-reduced-motion: tidak ada animasi
  const progress = reduce ? still : scrollYProgress;
  const mobile = typeof window !== "undefined" && window.matchMedia("(max-width:640px)").matches;

  const topoScale = useTransform(scrollYProgress, [0, 1], [1, 1.25]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.22], [1, 0]);
  const titleScale = useTransform(scrollYProgress, [0, 1], [1, 1.5]);

  const visible = photos.filter((p) => !mobile || p.mx != null);

  return (
    <section ref={ref} className="sg" style={{ height: reduce ? "100svh" : mobile ? "280vh" : "320vh" }}>
      <div className="sg-stage">
        <motion.div className="sg-topo" style={{ scale: topoScale }}><Topo /></motion.div>
        <motion.h2 className="sg-title" style={{ opacity: reduce ? 1 : titleOpacity, scale: titleScale }}>{title}</motion.h2>
        {visible.map((p, i) => (
          <Card key={p.src} photo={p} index={i} progress={progress} mobile={mobile} />
        ))}
      </div>
      <style>{CSS}</style>
    </section>
  );
}

const CSS = `
.sg{position:relative}
.sg-stage{position:sticky;top:0;height:100svh;overflow:hidden;contain:paint}
.sg-topo{position:absolute;inset:-6%;opacity:.1;color:#17171f;pointer-events:none;will-change:transform}
.sg-title{position:absolute;left:50%;top:50%;translate:-50% -50%;margin:0;white-space:nowrap;pointer-events:none;
  font:800 clamp(2.4rem,8vw,5.2rem)/1 system-ui,sans-serif;color:#17171f;text-shadow:4px 4px 0 #3ecf5a}
.sg-card{position:absolute;translate:-50% -50%;margin:0;padding:8px 8px 6px;background:#fff;border:2.5px solid #17171f;
  box-shadow:5px 5px 0 #17171f;text-align:center;user-select:none;will-change:transform,opacity;backface-visibility:hidden;
  width:calc(clamp(120px,14vw,220px) * var(--w,1));max-width:42vw}
.sg-card img{display:block;width:100%;height:auto;object-fit:cover;border:2px solid #17171f}
.sg-card figcaption{padding-top:5px;font:600 clamp(.7rem,1.4vw,.9rem)/1.2 system-ui,sans-serif;color:#17171f;overflow-wrap:anywhere}
@media (max-width:640px){.sg-card{width:calc(34vw * var(--w,1));max-width:46vw}}
`;