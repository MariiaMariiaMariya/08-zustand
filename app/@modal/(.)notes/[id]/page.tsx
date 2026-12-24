import NoteDetailsPage from "../../../notes/[id]/page";

import NotePreview from "./NotePreview.client";

interface NoteModalPageProps {
  params: Promise<{ id: string }>;
}

export default function NoteModalPage({ params }: NoteModalPageProps) {
  return (
    <NotePreview>
      <NoteDetailsPage params={params} />
    </NotePreview>
  );
}
