"use client";

import { useRouter } from "next/navigation";
import styles from "./NotePreview.module.css";

export interface Note {
  id: string;
  title: string;
  content: string;
  tag: string;
  createdAt: string;
}

export default function NotePreview({ note }: { note: Note }) {
  const router = useRouter();

  return (
    <div className={styles.container}>
      <button className={styles.backBtn} onClick={() => router.back()}>
        ← Back
      </button>

      <div className={styles.item}>
        <div className={styles.header}>
          <h2>{note.title}</h2>
          <span className={styles.tag}>{note.tag}</span>
        </div>

        <div className={styles.content}>{note.content}</div>

        <div className={styles.date}>
          Created: {new Date(note.createdAt).toLocaleString()}
        </div>
      </div>
    </div>
  );
}
