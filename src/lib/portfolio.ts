'use client';
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
  type Firestore,
} from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { type PortfolioItem } from '@/lib/types';

const PORTFOLIO_COLLECTION = 'portfolio';

// Real-time listener for portfolio items
export function getPortfolioItems(
  db: Firestore,
  callback: (items: PortfolioItem[]) => void
) {
  const portfolioCollection = collection(db, PORTFOLIO_COLLECTION);
  const q = query(portfolioCollection, orderBy('title', 'asc'));

  const unsubscribe = onSnapshot(
    q,
    (querySnapshot) => {
      const items = querySnapshot.docs.map(
        (doc) => ({ id: doc.id, ...doc.data() } as PortfolioItem)
      );
      callback(items);
    },
    (error) => {
      console.error('Error fetching portfolio items:', error);
      const contextualError = new FirestorePermissionError({
        path: portfolioCollection.path,
        operation: 'list',
      });
      errorEmitter.emit('permission-error', contextualError);
    }
  );

  return unsubscribe; // Return the unsubscribe function for cleanup
}

// Add a new portfolio item
export async function addPortfolioItem(db: Firestore, item: Omit<PortfolioItem, 'id'>) {
  const portfolioCollection = collection(db, PORTFOLIO_COLLECTION);
  try {
    await addDoc(portfolioCollection, item);
  } catch (error) {
    errorEmitter.emit(
      'permission-error',
      new FirestorePermissionError({
        path: portfolioCollection.path,
        operation: 'create',
        requestResourceData: item,
      })
    );
    // Optionally re-throw or handle the error in the UI
    throw error;
  }
}

// Delete a portfolio item
export async function deletePortfolioItem(db: Firestore, id: string) {
  const docRef = doc(db, PORTFOLIO_COLLECTION, id);
  try {
    await deleteDoc(docRef);
  } catch (error) {
    errorEmitter.emit(
      'permission-error',
      new FirestorePermissionError({
        path: docRef.path,
        operation: 'delete',
      })
    );
    // Optionally re-throw or handle the error in the UI
    throw error;
  }
}
