interface PhotoBandProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  title: string;
  children: string;
}

/** Una foto a todo lo ancho con su pie, para abrir una sección con personas. */
export function PhotoBand({ src, alt, width, height, title, children }: PhotoBandProps) {
  return (
    <div className="moments moments--band">
      <figure className="moments__shot" data-reveal="shot">
        <div className="moments__frame">
          <img src={src} alt={alt} width={width} height={height} loading="lazy" />
        </div>
        <figcaption>
          <strong>{title}</strong>
          {children}
        </figcaption>
      </figure>
    </div>
  );
}
