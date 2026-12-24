import type { Metadata } from "next";

import NoteForm from "@/components/NoteForm/NoteForm";

import css from "./CreateNote.module.css";

const title = "Create note | NoteHub";
const description = "Create and save a new note in NoteHub.";
const url = "/notes/action/create";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: url,
  },
  openGraph: {
    title,
    description,
    url,
    images: [
      {
        url: "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg",
        alt: "NoteHub",
      },
    ],
  },
};

export default function CreateNote() {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <h1 className={css.title}>Create note</h1>
        <NoteForm />
      </div>
    </main>
  );
}