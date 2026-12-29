import { useRef } from "react";
import "./ImageLightbox.css";

type Props = { src: string; alt: string };

export default function ImageLightbox({ src, alt }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        className="lightbox__trigger"
        aria-label={`View larger: ${alt}`}
        onClick={() => dialogRef.current?.showModal()}
      >
        <img className="card__image" src={src} alt={alt} />
      </button>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={alt}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialogRef.current?.close();
        }}
      >
        <button type="button" className="lightbox__close" onClick={() => dialogRef.current?.close()}>
          Close
        </button>
        <img className="lightbox__image" src={src} alt={alt} />
      </dialog>
    </>
  );
}