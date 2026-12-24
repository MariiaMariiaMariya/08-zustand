"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { createNote } from "@/lib/api";
import { useNoteStore } from "@/lib/store/noteStore";
import { NOTE_TAGS } from "@/types/note";

import css from "./NoteForm.module.css";

export default function NoteForm() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const draft = useNoteStore((state) => state.draft);
  const setDraft = useNoteStore((state) => state.setDraft);
  const clearDraft = useNoteStore((state) => state.clearDraft);

  const [isDraftReady, setIsDraftReady] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const createMutation = useMutation({ mutationFn: createNote });

  useEffect(() => {
    let active = true;

    async function restoreDraft() {
      try {
        await useNoteStore.persist?.rehydrate();
      } finally {
        if (active) setIsDraftReady(true);
      }
    }

    void restoreDraft().catch(() => {
      // Если хранилище недоступно, форма откроется с текущими значениями.
    });

    return () => {
      active = false;
    };
  }, []);

  async function submitNote(formData: FormData) {
    setErrorMessage("");

    const title = String(formData.get("title") ?? "").trim();
    const content = String(formData.get("content") ?? "");
    const tag = NOTE_TAGS.find((item) => item === formData.get("tag"));

    if (title.length < 3 || title.length > 50) {
      setErrorMessage("Title must be between 3 and 50 characters.");
      return;
    }

    if (content.length > 500) {
      setErrorMessage("Content must be 500 characters or fewer.");
      return;
    }

    if (!tag) {
      setErrorMessage("Select a valid tag.");
      return;
    }

    try {
      await createMutation.mutateAsync({ title, content, tag });
    } catch {
      setErrorMessage("Unable to create the note. Please try again.");
      return;
    }

    clearDraft();
    void queryClient.invalidateQueries({ queryKey: ["notes"] });
    router.back();
  }

  if (!isDraftReady) {
    return <p role="status">Loading draft…</p>;
  }

  const isSubmitting = createMutation.isPending;

  return (
    <form className={css.form}>
      <div className={css.formGroup}>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          type="text"
          className={css.input}
          value={draft.title}
          onChange={(event) => setDraft({ title: event.target.value })}
          minLength={3}
          maxLength={50}
          required
          disabled={isSubmitting}
        />
      </div>

      <div className={css.formGroup}>
        <label htmlFor="content">Content</label>
        <textarea
          id="content"
          name="content"
          rows={8}
          className={css.textarea}
          value={draft.content}
          onChange={(event) => setDraft({ content: event.target.value })}
          maxLength={500}
          disabled={isSubmitting}
        />
      </div>

      <div className={css.formGroup}>
        <label htmlFor="tag">Tag</label>
        <select
          id="tag"
          name="tag"
          className={css.select}
          value={draft.tag}
          onChange={(event) => {
            const tag = NOTE_TAGS.find((item) => item === event.target.value);
            if (tag) setDraft({ tag });
          }}
          disabled={isSubmitting}
        >
          {NOTE_TAGS.map((tag) => (
            <option key={tag} value={tag}>
              {tag}
            </option>
          ))}
        </select>
      </div>

      {errorMessage && (
        <p className={css.error} role="alert">
          {errorMessage}
        </p>
      )}

      <div className={css.actions}>
        <button
          type="button"
          className={css.cancelButton}
          onClick={() => router.back()}
          disabled={isSubmitting}
        >
          Cancel
        </button>

        <button
          type="submit"
          className={css.submitButton}
          formAction={submitNote}
          disabled={isSubmitting}
        >
          {isSubmitting ? "Creating…" : "Create note"}
        </button>
      </div>
    </form>
  );
}
