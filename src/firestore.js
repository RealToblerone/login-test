import { doc, getDoc, setDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { db } from './firebase';

// Collection name for user data
const USER_DATA_COLLECTION = 'userData';

export async function getUserData(uid) {
  const docRef = doc(db, USER_DATA_COLLECTION, uid);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return docSnap.data();
  }
  return null;
}

export async function saveUserData(uid, data) {
  const docRef = doc(db, USER_DATA_COLLECTION, uid);
  await setDoc(docRef, {
    ...data,
    updatedAt: serverTimestamp()
  }, { merge: true });
}

export async function updateUserData(uid, data) {
  const docRef = doc(db, USER_DATA_COLLECTION, uid);
  await updateDoc(docRef, {
    ...data,
    updatedAt: serverTimestamp()
  });
}

// Default data structure for new users
export function getDefaultUserData() {
  return {
    notes: '',
    theme: 'light',
    favoriteColor: '#3b82f6',
    customMessage: 'Welcome to your dashboard!',
    todoList: [],
    counter: 0
  };
}