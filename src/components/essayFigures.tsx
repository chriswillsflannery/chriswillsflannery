// Shared figures for essays: framed artwork with a linked caption, and a dark card for graphics.
import Image from "next/image";

export const BLUE = "#6079A8";
export const TAN = "#A8977A";
export const GOLD = "#A8864A";

export const Painting = ({
  src,
  width,
  height,
  alt,
  caption,
  href,
}: {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  href: string;
}) => (
  <figure className="my-8">
    <Image
      src={src}
      width={width}
      height={height}
      alt={alt}
      className="mx-auto"
      style={{ width: "auto", maxWidth: "100%", maxHeight: "70vh", height: "auto" }}
    />
    <figcaption className="mt-2 text-center text-sm text-neutral-500">
      <a href={href} target="_blank" rel="noopener noreferrer">
        {caption}
      </a>
    </figcaption>
  </figure>
);

export const Video = ({
  id,
  title,
  caption,
  start,
}: {
  id: string;
  title: string;
  caption: string;
  start?: number;
}) => (
  <figure className="my-8">
    <div className="relative w-full" style={{ aspectRatio: "16 / 9" }}>
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}${start ? `?start=${start}` : ""}`}
        title={title}
        className="absolute inset-0 h-full w-full"
        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
    <figcaption className="mt-2 text-center text-sm text-neutral-500">
      <a href={`https://www.youtube.com/watch?v=${id}${start ? `&t=${start}s` : ""}`} target="_blank" rel="noopener noreferrer">
        {caption}
      </a>
    </figcaption>
  </figure>
);

export const Quote = ({
  children,
  cite,
  href,
}: {
  children: React.ReactNode;
  cite?: string;
  href?: string;
}) => (
  <figure className="my-6 border-l-2 border-neutral-600 pl-5">
    <blockquote className="italic text-neutral-200">{children}</blockquote>
    {cite && (
      <figcaption className="mt-2 text-sm text-neutral-500">
        {href ? (
          <a href={href} target="_blank" rel="noopener noreferrer">
            {cite}
          </a>
        ) : (
          cite
        )}
      </figcaption>
    )}
  </figure>
);

export const Card = ({
  title,
  subtitle,
  note,
  children,
}: {
  title: string;
  subtitle?: string;
  note: string;
  children: React.ReactNode;
}) => (
  <figure className="my-8 rounded-2xl border border-neutral-700 bg-neutral-900 p-5 sm:p-6">
    <h4 className="!mt-0 !mb-1 text-lg font-semibold text-neutral-100">{title}</h4>
    {subtitle && <p className="!mb-4 text-sm text-neutral-400">{subtitle}</p>}
    {children}
    <figcaption className="mt-4 text-sm text-neutral-400">{note}</figcaption>
  </figure>
);
