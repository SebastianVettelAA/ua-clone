import { initializeApp, getApps, type FirebaseApp } from 'firebase/app'
import { getAuth, type Auth } from 'firebase/auth'
import { getFirestore, type Firestore } from 'firebase/firestore'

export interface FirebaseServices {
  app: FirebaseApp | null
  auth: Auth | null
  db: Firestore | null
  isConfigured: boolean
}

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig().public

  const hasRequiredKeys =
    Boolean(config.firebaseApiKey) &&
    !config.firebaseApiKey.startsWith('your_') &&
    Boolean(config.firebaseProjectId) &&
    !config.firebaseProjectId.startsWith('your_')

  if (!hasRequiredKeys) {
    const emptyServices: FirebaseServices = {
      app: null,
      auth: null,
      db: null,
      isConfigured: false,
    }
    return {
      provide: {
        firebase: emptyServices,
      },
    }
  }

  const firebaseConfig = {
    apiKey: config.firebaseApiKey,
    authDomain: config.firebaseAuthDomain,
    projectId: config.firebaseProjectId,
    storageBucket: config.firebaseStorageBucket,
    messagingSenderId: config.firebaseMessagingSenderId,
    appId: config.firebaseAppId,
  }

  const app = getApps().length > 0 ? getApps()[0]! : initializeApp(firebaseConfig)
  const auth = getAuth(app)
  const db = getFirestore(app)

  const services: FirebaseServices = {
    app,
    auth,
    db,
    isConfigured: true,
  }

  return {
    provide: {
      firebase: services,
    },
  }
})
