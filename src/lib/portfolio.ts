'use client';
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  type Firestore,
} from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { type PortfolioItem } from '@/lib/types';

const PORTFOLIO_COLLECTION = 'portfolio';

export async function getPortfolioItems(
  db: Firestore
): Promise<PortfolioItem[]> {
  const portfolioCollection = collection(db, PORTFOLIO_COLLECTION);
  const snapshot = await getDocs(portfolioCollection);
  return snapshot.docs.map(
    (doc) => ({ id: doc.id, ...doc.data() } as PortfolioItem)
  );
}

export function addPortfolioItem(db: Firestore, item: Omit<PortfolioItem, 'id'>) {
  const portfolioCollection = collection(db, PORTFOLIO_COLLECTION);
  addDoc(portfolioCollection, item).catch((error) => {
    errorEmitter.emit(
      'permission-error',
      new FirestorePermissionError({
        path: portfolioCollection.path,
        operation: 'create',
        requestResourceData: item,
      })
    );
  });
}

export function deletePortfolioItem(db: Firestore, id: string) {
  const docRef = doc(db, PORTFOLIO_COLLECTION, id);
  deleteDoc(docRef).catch((error) => {
    errorEmitter.emit(
      'permission-error',
      new FirestorePermissionError({
        path: docRef.path,
        operation: 'delete',
      })
    );
  });
}
