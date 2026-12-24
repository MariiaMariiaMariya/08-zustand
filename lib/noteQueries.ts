import { queryOptions } from "@tanstack/react-query";
import type { NoteTag } from "@/types/note";
import { fetchNoteById, fetchNotes } from "@/lib/api";

export function notesQueryOptions(page: number, search: string, tag?: NoteTag) {
  return queryOptions({
    queryKey: ["notes", page, search, tag ?? null],
    queryFn: () => fetchNotes({ page, search, tag }),
  });
}

export function noteDetailsQueryOptions(id: string) {
  return queryOptions({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
  });
}
