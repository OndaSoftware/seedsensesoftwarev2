import Image from "next/image";
import { s3Media } from "@/lib/media";

interface ArticleFigureProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
}

/** An article image with the shared rounded/shadow treatment and optional caption. */
export default function ArticleFigure({
  src,
  alt,
  width,
  height,
  caption,
  priority,
  className = "",
  imageClassName = "",
}: ArticleFigureProps) {
  const image = (
    <Image
      src={s3Media(src)}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      sizes="(max-width: 768px) 100vw, 720px"
      className={`w-full rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.1)] ${imageClassName}`}
    />
  );

  if (!caption) {
    return <div className={`mb-12 ${className}`}>{image}</div>;
  }

  return (
    <figure className={`my-8 ${className}`}>
      {image}
      <figcaption className="mt-3 text-center text-[0.85rem] text-[#718096]">
        {caption}
      </figcaption>
    </figure>
  );
}
