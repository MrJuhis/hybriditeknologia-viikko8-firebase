import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

export interface Task {
    id: string;
    title: string;
    description: string;
    completed: boolean;
    createdAt: Date;
}
    export const firebaseConfig = {
        apiKey: process.env.EXPO_PUBLIC_apiKey,
        authDomain: process.env.EXPO_PUBLIC_authDomain,
        projectId: process.env.EXPO_PUBLIC_projectId,
        storageBucket: process.env.EXPO_PUBLIC_storageBucket,
        messagingSenderId: process.env.EXPO_PUBLIC_messagingSenderId,
        appId: process.env.EXPO_PUBLIC_appId
    };

    export const app = initializeApp(firebaseConfig);
    export const db = getFirestore(app);
    export const storage = getStorage(app);
