const PHOTOS: Record<string, { widths: number[]; ratio: number }> = {
  "pods-wide": { widths: [1000, 1334], ratio: 720 / 1334 },
  "pods-tall": { widths: [480, 760, 1000], ratio: 1 },
  "room-mixed": { widths: [420, 760], ratio: 3 / 4 },
  "room-ensuite": { widths: [420, 760], ratio: 3 / 4 },
  "room-female": { widths: [420, 760], ratio: 3 / 4 },
  "room-double": { widths: [420, 760], ratio: 3 / 4 },
  pasta: { widths: [480, 860, 1500], ratio: 3 / 4 },
  "darling-harbour": { widths: [420, 760, 1200], ratio: 3 / 4 },
  "central-sydney": { widths: [420, 760, 1200], ratio: 3 / 4 },
  "potts-point": { widths: [420, 760, 1200], ratio: 3 / 4 },
  olympic: { widths: [420, 760, 1200], ratio: 3 / 4 },
};

const set = (name: string, type: string) =>
  PHOTOS[name].widths.map((w) => `/photos/${name}-${w}.${type} ${w}w`).join(", ");

type Props = { name: string; alt: string; sizes: string; /** Different crop from 800px up */ wide?: string; first?: boolean };

/** Plain <picture>: the photos are already resized by scripts/images.mjs. */
export function Photo({ name, alt, sizes, wide, first }: Props) {
  const { widths, ratio } = PHOTOS[name];
  const largest = widths[widths.length - 1];
  return (
    <picture>
      {wide && <source media="(min-width: 800px)" type="image/avif" srcSet={set(wide, "avif")} sizes="100vw" />}
      {wide && <source media="(min-width: 800px)" type="image/webp" srcSet={set(wide, "webp")} sizes="100vw" />}
      <source type="image/avif" srcSet={set(name, "avif")} sizes={sizes} />
      <img
        src={`/photos/${name}-${largest}.webp`}
        srcSet={set(name, "webp")}
        sizes={sizes}
        alt={alt}
        width={largest}
        height={Math.round(largest * ratio)}
        loading={first ? "eager" : "lazy"}
        fetchPriority={first ? "high" : undefined}
        decoding={first ? "sync" : "async"}
      />
    </picture>
  );
}
