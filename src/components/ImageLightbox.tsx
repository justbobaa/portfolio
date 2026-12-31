import { useRef } from "react";
import "./ImageLightbox.css";

type Props = { src: string; alt: string };

const OPEN_MS = 380;
const CLOSE_MS = 280;
const REDUCED_MS = 150;
const EASE_OUT = "cubic-bezier(0.2, 0.8, 0.2, 1)";
const EASE_IN_OUT = "cubic-bezier(0.4, 0, 0.2, 1)";

// Transform that makes the dialog look like it sits exactly on the thumbnail.
function flipTransform(from: DOMRect, to: DOMRect) {
  const scale = from.width / to.width;
  const dx = from.left + from.width / 2 - (to.left + to.width / 2);
  const dy = from.top + from.height / 2 - (to.top + to.height / 2);
  return `translate(${dx}px, ${dy}px) scale(${scale})`;
}

export default function ImageLightbox({ src, alt }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const thumbRef = useRef<HTMLImageElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const running = useRef<Animation[]>([]);
  const closing = useRef(false);

  const stop = () => {
    running.current.forEach((a) => a.cancel());
    running.current = [];
  };

  // Runs once the dialog is closed, however it got closed.
  const reset = () => {
    stop();
    closing.current = false;
    if (thumbRef.current) thumbRef.current.style.visibility = "";
    if (dialogRef.current) dialogRef.current.style.overflow = "";
  };

  const play = (direction: "open" | "close") => {
    const dialog = dialogRef.current;
    const thumb = thumbRef.current;
    const closeBtn = closeRef.current;
    if (!dialog || !thumb) return Promise.resolve(false);

    stop(); // so the measurements below aren't skewed by a half-finished animation

    const opening = direction === "open";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const from = thumb.getBoundingClientRect();
    const to = dialog.getBoundingClientRect();
    const onScreen =
      from.bottom > 0 && from.top < window.innerHeight &&
      from.right > 0 && from.left < window.innerWidth;

    const duration = reduce ? REDUCED_MS : opening ? OPEN_MS : CLOSE_MS;
    const easing = opening ? EASE_OUT : EASE_IN_OUT;
    const fill: FillMode = opening ? "none" : "forwards";

    const rest = { transform: "none", opacity: 1 };
    const away = {
      transform: reduce ? "none" : onScreen ? flipTransform(from, to) : "scale(0.94)",
      opacity: reduce || !onScreen ? 0 : 1,
    };

    dialog.style.overflow = "hidden"; // no scrollbar flashing while it scales

    const fadeFrames = opening ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 1 }, { opacity: 0 }];
    const anims = [
      dialog.animate(opening ? [away, rest] : [rest, away], { duration, easing, fill }),
      dialog.animate(fadeFrames, { duration, easing: "ease-out", fill, pseudoElement: "::backdrop" }),
    ];
    if (closeBtn && !reduce) {
      anims.push(
        closeBtn.animate(fadeFrames, {
          duration: duration * 0.5,
          delay: opening ? duration * 0.5 : 0,
          easing: "linear",
          fill: opening ? "backwards" : "forwards",
        }),
      );
    }
    running.current = anims;

    return Promise.all(anims.map((a) => a.finished)).then(
      () => {
        dialog.style.overflow = "";
        return true;
      },
      () => false, // cancelled
    );
  };

  const open = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    void play("open");
    // The dialog image now stands in for the thumbnail, so hide the original.
    if (thumbRef.current) thumbRef.current.style.visibility = "hidden";
  };

  const close = async () => {
    const dialog = dialogRef.current;
    if (!dialog?.open || closing.current) return;
    closing.current = true;
    await play("close");
    if (dialog.open) dialog.close();
    reset();
  };

  return (
    <>
      <button
        type="button"
        className="lightbox__trigger"
        aria-label={`View larger: ${alt}`}
        onClick={open}
      >
        <img ref={thumbRef} className="card__image" src={src} alt={alt} />
        <span className="lightbox__hint" aria-hidden="true">
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor"
              strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9.5 2H14v4.5M6.5 14H2V9.5M14 2 9 7M2 14l5-5" />
          </svg>
          Enlarge
        </span>
      </button>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={alt}
        onCancel={(e) => {
          e.preventDefault(); // Escape: play the closing animation instead
          void close();
        }}
        onClose={reset}
        onClick={(e) => {
          if (e.target === e.currentTarget) void close();
        }}
      >
        <button ref={closeRef} type="button" className="lightbox__close" onClick={() => void close()}>
          Close
        </button>
        <img className="lightbox__image" src={src} alt={alt} />
      </dialog>
    </>
  );
}