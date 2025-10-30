'use client';
import {
  Auth,
  signInAnonymously,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  setPersistence,
  browserSessionPersistence,
} from 'firebase/auth';

/** Initiate anonymous sign-in (non-blocking). */
export function initiateAnonymousSignIn(authInstance: Auth): void {
  signInAnonymously(authInstance);
}

/** Initiate email/password sign-up (non-blocking). */
export function initiateEmailSignUp(
  authInstance: Auth,
  email: string,
  password: string
): void {
  // Use session persistence for sign-up by default
  setPersistence(authInstance, browserSessionPersistence).then(() => {
    createUserWithEmailAndPassword(authInstance, email, password);
  });
}

/** Initiate email/password sign-in (non-blocking). */
export function initiateEmailSignIn(
  authInstance: Auth,
  email: string,
  password: string
): void {
  // This function might be called from places where persistence is already set.
  // The login page now handles persistence explicitly.
  signInWithEmailAndPassword(authInstance, email, password);
}
