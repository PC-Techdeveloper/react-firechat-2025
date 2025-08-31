// Habilitar los Hooks de Firebase para utilizarlos.

import type React from 'react';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import {
  AuthProvider,
  FirestoreProvider,
  StorageProvider,
  useFirebaseApp
} from 'reactfire';

interface Props {
  children: React.ReactNode;
}

const FirebaseService = ({ children }: Props) => {
  /* Configuración de Firebase */
  const app = useFirebaseApp();
  /* Inicializar los servicios de Firebase */
  const auth = getAuth(app);
  const fireStore = getFirestore(app);
  const storage = getStorage(app);

  return (
    <AuthProvider sdk={auth}>
      <FirestoreProvider sdk={fireStore}>
        <StorageProvider sdk={storage}>{children}</StorageProvider>
      </FirestoreProvider>
    </AuthProvider>
  );
};

export default FirebaseService;
