import Dexie, { Table } from 'dexie';
import { StudySession, Task, Note, Flashcard, Deck } from '@/types';

export class StudyDB extends Dexie {
  sessions!: Table<StudySession, string>;
  tasks!: Table<Task, string>;
  notes!: Table<Note, string>;
  decks!: Table<Deck, string>;
  flashcards!: Table<Flashcard, string>;

  constructor() {
    super('study-app-db');
    this.version(1).stores({
      sessions: 'id, startedAt, mode',
      tasks: 'id, done, dueDate, createdAt',
      notes: 'id, subject, updatedAt',
      decks: 'id, name',
      flashcards: 'id, deckId, dueDate',
    });
  }
}

export const db = new StudyDB();
