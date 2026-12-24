"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";

const Modal = dynamic(() => import("@/components/Modal/Modal"), {
  ssr: false,
});

export default function NotePreview({ children }: { children: ReactNode }) {
  const router = useRouter();

  return (
    <Modal label="Note details" onClose={() => router.back()}>
      <button type="button" onClick={() => router.back()}>
        Close
      </button>
      {children}
    </Modal>
  );
}
