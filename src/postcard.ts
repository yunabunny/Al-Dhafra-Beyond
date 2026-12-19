/**
 * Journey postcard: a 1080×1350 bilingual image drawn on a <canvas> from the visitor's own
 * passport. Nothing is uploaded; the image is created on the device for the visitor to save or share.
 */
type PostcardInput = {
  locale: "en" | "ar";
  encounters: { title: string; with: string }[];
  trailsDone: string[];
  photo?: string; // data: URL, or a CORS-enabled remote image
};

const loadImage = (src: string) =>
  new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    // Remote photos must allow CORS, or the canvas could not be exported; if not, the emblem is used.
    if (!src.startsWith("data:")) img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });

export async function makePostcard({ locale, encounters, trailsDone, photo }: PostcardInput): Promise<string> {
  const isAr = locale === "ar";
  const W = 1080,
    H = 1350;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;
  try {
    await Promise.all([
      document.fonts?.load("600 76px Fraunces"),
      document.fonts?.load("700 60px 'Noto Kufi Arabic'"),
    ]);
    await document.fonts?.ready;
  } catch {
    /* fonts optional */
  }
  const font = (weight: number, size: number) =>
    `${weight} ${size}px ${isAr ? "'Noto Sans Arabic', 'DM Sans'" : "'DM Sans', 'Noto Sans Arabic'"}, sans-serif`;
  const burgundy = "#273260",
    green = "#7F3E28",
    gold = "#D78E29",
    ink = "#292824";

  ctx.fillStyle = "#F4EBDD";
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = gold;
  ctx.lineWidth = 3;
  ctx.strokeRect(36, 36, W - 72, H - 72);
  ctx.lineWidth = 1;
  ctx.strokeRect(48, 48, W - 96, H - 96);

  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = burgundy;
  ctx.font = `700 30px 'DM Sans', sans-serif`;
  ctx.textAlign = "left";
  ctx.fillText("B E Y O N D", 90, 120);
  ctx.textAlign = "right";
  ctx.font = `600 30px 'Noto Sans Arabic', sans-serif`;
  ctx.fillText("بيوند · الظفرة", W - 90, 120);

  // Photo or emblem panel
  const px = 90,
    py = 160,
    pw = W - 180,
    ph = 540;
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(px, py, pw, ph, 28);
  ctx.clip();
  const img = photo ? await loadImage(photo) : null;
  if (img) {
    const scale = Math.max(pw / img.width, ph / img.height);
    const w = img.width * scale,
      h = img.height * scale;
    ctx.drawImage(img, px + (pw - w) / 2, py + (ph - h) / 2, w, h);
  } else {
    ctx.fillStyle = burgundy;
    ctx.fillRect(px, py, pw, ph);
    ctx.strokeStyle = "rgba(232,212,170,.55)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(W / 2, py + ph / 2, 150, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#F4E4C4";
    ctx.textAlign = "center";
    ctx.font = `700 150px 'DM Sans', sans-serif`;
    ctx.fillText("B", W / 2, py + ph / 2 + 52);
    ctx.font = `600 24px 'DM Sans', sans-serif`;
    ctx.fillText("AL DHAFRA · UAE", W / 2, py + ph - 50);
  }
  ctx.restore();

  // Dune horizon along the bottom edge
  ctx.save();
  ctx.beginPath();
  ctx.rect(49, 49, W - 98, H - 98);
  ctx.clip();
  ctx.globalAlpha = 0.22;
  ctx.fillStyle = "#E9A54A";
  ctx.beginPath();
  ctx.moveTo(0, H - 150);
  ctx.bezierCurveTo(260, H - 230, 520, H - 120, 760, H - 175);
  ctx.bezierCurveTo(900, H - 205, 1000, H - 170, W, H - 190);
  ctx.lineTo(W, H);
  ctx.lineTo(0, H);
  ctx.fill();
  ctx.globalAlpha = 0.28;
  ctx.fillStyle = "#A9512F";
  ctx.beginPath();
  ctx.moveTo(0, H - 105);
  ctx.bezierCurveTo(300, H - 160, 600, H - 80, W, H - 130);
  ctx.lineTo(W, H);
  ctx.lineTo(0, H);
  ctx.fill();
  ctx.restore();

  ctx.direction = isAr ? "rtl" : "ltr";
  const x0 = isAr ? W - 90 : 90;
  ctx.textAlign = isAr ? "right" : "left";
  ctx.fillStyle = ink;
  ctx.font = isAr ? `700 60px 'Noto Kufi Arabic', 'Noto Sans Arabic', sans-serif` : `600 76px 'Fraunces', Georgia, serif`;
  ctx.fillText(isAr ? "الأماكن تُظهر." : "Places show.", x0, 800);
  ctx.fillStyle = "#A9512F";
  ctx.fillText(isAr ? "والناس يروون." : "People tell.", x0, 875);

  ctx.fillStyle = green;
  ctx.font = font(700, 30);
  const n = encounters.length;
  ctx.fillText(
    isAr ? `${n} ${n === 1 ? "لقاء" : "لقاءات"} في الظفرة` : `${n} encounter${n === 1 ? "" : "s"} in Al Dhafra`,
    x0,
    940,
  );

  ctx.fillStyle = ink;
  ctx.font = font(500, 28);
  // Four lines fit above the dunes; the rest are summarised so nothing overlaps.
  const shown = n > 5 ? 4 : n;
  encounters.slice(0, shown).forEach((e, i) => {
    const line = e.with ? (isAr ? `${e.title} — مع ${e.with}` : `${e.title} — with ${e.with}`) : e.title;
    ctx.fillText(`•  ${line}`, x0, 995 + i * 44);
  });
  if (n > shown) {
    ctx.fillStyle = "#77746C";
    ctx.fillText(isAr ? `و${n - shown} أخرى` : `and ${n - shown} more`, x0, 995 + shown * 44);
  }

  if (trailsDone.length) {
    ctx.fillStyle = "#7A3A22";
    ctx.font = font(700, 26);
    ctx.fillText((isAr ? "مسارات مكتملة: " : "Trails completed: ") + trailsDone.join(isAr ? "، " : ", "), x0, 1232);
  }


  ctx.direction = "ltr";
  ctx.textAlign = "center";
  ctx.fillStyle = burgundy;
  ctx.font = `700 22px 'DM Sans', sans-serif`;
  ctx.fillText("WHY STOP? GO BEYOND.   ·   لماذا نتوقف؟ لنذهب أبعد", W / 2, H - 70);
  return canvas.toDataURL("image/png");
}
