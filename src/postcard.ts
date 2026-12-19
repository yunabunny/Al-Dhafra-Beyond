/**
 * Journey postcard: a 1080×1350 bilingual image drawn on a <canvas> from the visitor's own
 * passport. Nothing is uploaded; the image is created on the device for the visitor to save or share.
 */
type PostcardInput = {
  locale: "en" | "ar";
  encounters: { title: string; with: string }[];
  trailsDone: string[];
  photo?: string; // data: URL only, so the canvas is never tainted by cross-origin images
};

const loadImage = (src: string) =>
  new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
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
    await document.fonts?.ready;
  } catch {
    /* fonts optional */
  }
  const font = (weight: number, size: number) =>
    `${weight} ${size}px ${isAr ? "'Noto Sans Arabic', 'DM Sans'" : "'DM Sans', 'Noto Sans Arabic'"}, sans-serif`;
  const burgundy = "#713c45",
    green = "#29463e",
    gold = "#b58a50",
    ink = "#292824";

  ctx.fillStyle = "#f4ebdd";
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
    ctx.fillStyle = "#f4e4c4";
    ctx.textAlign = "center";
    ctx.font = `700 150px 'DM Sans', sans-serif`;
    ctx.fillText("B", W / 2, py + ph / 2 + 52);
    ctx.font = `600 24px 'DM Sans', sans-serif`;
    ctx.fillText("AL DHAFRA · UAE", W / 2, py + ph - 50);
  }
  ctx.restore();

  ctx.direction = isAr ? "rtl" : "ltr";
  const x0 = isAr ? W - 90 : 90;
  ctx.textAlign = isAr ? "right" : "left";
  ctx.fillStyle = ink;
  ctx.font = font(800, 64);
  ctx.fillText(isAr ? "الأماكن تُظهر." : "Places show.", x0, 800);
  ctx.fillStyle = burgundy;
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
  encounters.slice(0, 5).forEach((e, i) => {
    const line = e.with ? (isAr ? `${e.title} — مع ${e.with}` : `${e.title} — with ${e.with}`) : e.title;
    ctx.fillText(`•  ${line}`, x0, 995 + i * 44);
  });
  if (n > 5) {
    ctx.fillStyle = "#77746c";
    ctx.fillText(isAr ? `و${n - 5} أخرى` : `and ${n - 5} more`, x0, 995 + 5 * 44);
  }

  if (trailsDone.length) {
    ctx.fillStyle = gold;
    ctx.font = font(700, 26);
    ctx.fillText((isAr ? "مسارات مكتملة: " : "Trails completed: ") + trailsDone.join(isAr ? "، " : ", "), x0, 1240);
  }

  ctx.direction = "ltr";
  ctx.textAlign = "center";
  ctx.fillStyle = burgundy;
  ctx.font = `700 22px 'DM Sans', sans-serif`;
  ctx.fillText("WHY STOP? GO BEYOND.   ·   لماذا نتوقف؟ لنذهب أبعد", W / 2, H - 70);
  return canvas.toDataURL("image/png");
}
