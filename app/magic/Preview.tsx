"use client";
import { useEffect, useRef } from "react";
import Scene from "./Scene";
import type { Wish } from "../../lib/festivals";
export default function Preview({ w, close }: { w: Wish; close: () => void }) {
  const modal = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    modal.current?.showModal();
  }, []);
  return (
    <dialog
      className="demo-screen"
      ref={modal}
      onClose={close}
      aria-label="Surprise preview"
    >
      <Scene wish={w} preview close={close} />
    </dialog>
  );
}
