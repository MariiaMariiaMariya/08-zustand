import { connection } from "next/server";
import { Suspense } from "react";

import NoteDetailsPage from "../../../notes/[id]/page";

import NotePreview from "./NotePreview.client";

interface NoteModalPageProps {
  params: Promise<{ id: string }>;
}

async function RequestTimeMarker() {
  await connection();
  return null;
}

export default function NoteModalPage({ params }: NoteModalPageProps) {
  return (
    <>
      <Suspense fallback={null}>
        <RequestTimeMarker />
      </Suspense>

      <NotePreview>
        <NoteDetailsPage params={params} />
      </NotePreview>
    </>
  );
}
