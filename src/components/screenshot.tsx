"use client";
import Image from "next/image";
import { Maximize2, X } from "lucide-react";
import { useRef } from "react";

const Screenshot = ({
  src,
  alt,
  mobile = false,
}: {
  src: string;
  alt: string;
  mobile?: boolean;
}) => {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        type="button"
        className={
          "group relative cursor-zoom-in " +
          (mobile ? "w-3/5 sm:w-[23%]" : "w-full sm:w-[74%]")
        }
        onClick={() => dialog.current?.showModal()}
        aria-label={"Enlarge " + alt}
        aria-haspopup="dialog"
      >
        <Image
          src={src}
          width={mobile ? 390 : 1440}
          height={mobile ? 844 : 960}
          sizes={
            mobile
              ? "(max-width:640px) 60vw, 23vw"
              : "(max-width:640px) 90vw, 65vw"
          }
          alt={alt}
          className="rounded-xl border w-full h-auto"
        />
        <span className="absolute right-3 top-3 rounded-full bg-paper p-2 text-ink shadow-sm group-hover:bg-ink group-hover:text-paper">
          <Maximize2 size={16} />
        </span>
      </button>
      <dialog
        ref={dialog}
        className="m-auto bg-transparent max-w-[96vw] max-h-[94dvh] backdrop:bg-black/80"
        aria-label={alt}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <button
          type="button"
          className="fixed right-4 top-4 rounded-full p-3 bg-paper text-ink shadow-xl"
          aria-label="Close preview"
          onClick={() => dialog.current?.close()}
        >
          <X size={20} />
        </button>
        <Image
          src={src}
          width={mobile ? 390 : 1440}
          height={mobile ? 844 : 960}
          unoptimized
          className="max-h-[92dvh] w-auto mx-auto rounded-lg"
          alt={alt}
        />
      </dialog>
    </>
  );
};
export { Screenshot };
