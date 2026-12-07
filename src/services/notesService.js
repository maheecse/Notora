import {
  collection, query, where, getDocs, addDoc, updateDoc, deleteDoc, doc, serverTimestamp,
} from 'firebase/firestore';
import { db } from '../firebase/config.js';

const notesCol = collection(db, 'notes');
const ms = (n) => n.createdAt?.toMillis?.() ?? Date.now();

export async function listNotes(uid) {
  const snap = await getDocs(query(notesCol, where('userId', '==', uid)));
  return snap.docs
    .map((d) => ({ id: d.id, ...d.data() }))
    .sort((a, b) => ms(b) - ms(a));
}

export function createNote(uid, { title, content }) {
  return addDoc(notesCol, { title, content, userId: uid, createdAt: serverTimestamp() });
}

export function updateNote(id, { title, content }) {
  return updateDoc(doc(db, 'notes', id), { title, content });
}

export function deleteNote(id) {
  return deleteDoc(doc(db, 'notes', id));
}
