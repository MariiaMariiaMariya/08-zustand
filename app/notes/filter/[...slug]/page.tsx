import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";

import { notesQueryOptions } from "@/lib/noteQueries";
import { NOTE_TAGS } from "@/types/note";

import Loading from "../../../loading";
import NotesClient from "./Notes.client";

interface FilterPageProps {
  params: Promise<{ slug: string[] }>;
}

export default function FilterPage({ params }: FilterPageProps) {
  return (
    <Suspense fallback={<Loading />}>
      <FilteredNotes params={params} />
    </Suspense>
  );
}

async function FilteredNotes({ params }: FilterPageProps) {
  await connection();

  const { slug } = await params;
  const [selectedTag] = slug;

  if (slug.length !== 1) {
    notFound();
  }

  const tag = NOTE_TAGS.find((item) => item === selectedTag);

  if (selectedTag !== "all" && tag === undefined) {
    notFound();
  }

  const queryClient = new QueryClient();
  await queryClient.fetchQuery(notesQueryOptions(1, "", tag));

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient key={selectedTag} tag={tag} />
    </HydrationBoundary>
  );
}
