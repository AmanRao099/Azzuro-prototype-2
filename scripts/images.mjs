// Run with `npm run images` after changing anything in src/assets.
// Every size is made ahead of time, so the server never has to resize a photo for a visitor.
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

// ratio is height / width
const photos = [
  { name: "pods-wide", file: "pod-room.jpg", crop: [0, 130, 1334, 720], ratio: 720 / 1334, widths: [1000, 1334] },
  { name: "pods-tall", file: "pod-room.jpg", ratio: 1, widths: [480, 760, 1000] },
  { name: "room-mixed", file: "mixed-room.jpg", ratio: 3 / 4, widths: [420, 760] },
  { name: "room-ensuite", file: "ensuite-room.jpg", ratio: 3 / 4, widths: [420, 760] },
  { name: "room-female", file: "female-room.jpg", ratio: 3 / 4, widths: [420, 760] },
  { name: "room-double", file: "olympic-room.jpg", ratio: 3 / 4, widths: [420, 760] },
  { name: "pasta", file: "pasta.webp", ratio: 3 / 4, widths: [480, 860, 1500] },
  { name: "darling-harbour", file: "darling-harbour.webp", ratio: 3 / 4, widths: [420, 760, 1200] },
  { name: "central-sydney", file: "central-sydney.webp", ratio: 3 / 4, widths: [420, 760, 1200] },
  { name: "potts-point", file: "potts-point.jpg", ratio: 3 / 4, widths: [420, 760, 1200] },
  { name: "olympic", file: "olympic.jpg", ratio: 3 / 4, widths: [420, 760, 1200] },
];

await mkdir("public/photos", { recursive: true });
await Promise.all(
  photos.flatMap(({ name, file, crop, ratio, position = "centre", widths }) =>
    widths.flatMap((width) => {
      let image = sharp(`src/assets/${file}`);
      if (crop) image = image.extract({ left: crop[0], top: crop[1], width: crop[2], height: crop[3] });
      image = image.resize(width, Math.round(width * ratio), { fit: "cover", position });
      return [
        image.clone().avif({ quality: 48, effort: 6 }).toFile(`public/photos/${name}-${width}.avif`),
        image.clone().webp({ quality: 68 }).toFile(`public/photos/${name}-${width}.webp`),
      ];
    }),
  ),
);
await sharp("src/assets/pod-room.jpg").extract({ left: 0, top: 150, width: 1334, height: 700 }).resize(1200, 630).jpeg({ quality: 78 }).toFile("public/share.jpg");
