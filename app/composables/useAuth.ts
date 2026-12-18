import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import type { UserProfile } from '~/types'

function mapAuthError(code: string): string {
  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'E-posta veya şifre hatalı.'
    case 'auth/email-already-in-use':
      return 'Bu e-posta adresi zaten kullanımda.'
    case 'auth/weak-password':
      return 'Şifre en az 6 karakter olmalıdır.'
    case 'auth/too-many-requests':
      return 'Çok fazla deneme yapıldı. Lütfen biraz sonra tekrar deneyin.'
    case 'auth/popup-closed-by-user':
      return 'Google giriş penceresi kapatıldı.'
    case 'auth/popup-blocked':
      return 'Tarayıcı açılır pencereyi engelledi. Lütfen izin verip tekrar deneyin.'
    case 'auth/account-exists-with-different-credential':
      return 'Bu e-posta adresi farklı bir giriş yöntemiyle kayıtlı.'
    default:
      return 'Kimlik doğrulama işlemi sırasında bir hata oluştu.'
  }
}

export function useAuth() {
  const authStore = useAuthStore()
  const toast = useToast()

  function getFirebase() {
    const nuxtApp = useNuxtApp()
    return nuxtApp.$firebase
  }

  async function initAuthListener(): Promise<void> {
    if (!import.meta.client || authStore.initialized) return
    const fb = getFirebase()
    if (!fb || !fb.isConfigured || !fb.auth) {
      authStore.setInitialized(true)
      return
    }

    onAuthStateChanged(fb.auth, async (firebaseUser) => {
      if (!firebaseUser) {
        authStore.setUser(null)
        authStore.setInitialized(true)
        return
      }

      let profile: UserProfile = {
        uid: firebaseUser.uid,
        email: firebaseUser.email || '',
        displayName: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'Üye',
        phone: '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }

      if (fb.db) {
        try {
          const snap = await getDoc(doc(fb.db, 'users', firebaseUser.uid))
          if (snap.exists()) {
            const data = snap.data() as Partial<UserProfile>
            profile = {
              ...profile,
              displayName: data.displayName || profile.displayName,
              phone: data.phone || '',
              createdAt: data.createdAt || profile.createdAt,
              updatedAt: data.updatedAt || profile.updatedAt,
            }
          }
        } catch {
          // Profil okunamazsa Auth bilgileriyle devam et
        }
      }

      authStore.setUser(profile)
      authStore.setInitialized(true)
    })
  }

  async function login(email: string, password: string): Promise<{ ok: boolean; error?: string }> {
    const fb = getFirebase()
    if (!fb?.isConfigured || !fb.auth) {
      return { ok: false, error: 'Firebase yapılandırması bulunamadı (.env kontrol edin).' }
    }
    authStore.setLoading(true)
    try {
      await signInWithEmailAndPassword(fb.auth, email.trim(), password)
      toast.success('Hoş geldiniz', 'Başarıyla giriş yapıldı.')
      return { ok: true }
    } catch (err: unknown) {
      const code = (err as { code?: string }).code || ''
      const message = mapAuthError(code)
      return { ok: false, error: message }
    } finally {
      authStore.setLoading(false)
    }
  }

  async function loginWithGoogle(): Promise<{ ok: boolean; error?: string }> {
    const fb = getFirebase()
    if (!fb?.isConfigured || !fb.auth || !fb.db) {
      return { ok: false, error: 'Firebase yapılandırması bulunamadı (.env kontrol edin).' }
    }
    authStore.setLoading(true)
    try {
      const provider = new GoogleAuthProvider()
      provider.setCustomParameters({ prompt: 'select_account' })
      const credential = await signInWithPopup(fb.auth, provider)
      const firebaseUser = credential.user

      const userRef = doc(fb.db, 'users', firebaseUser.uid)
      const existingSnap = await getDoc(userRef)
      const now = new Date().toISOString()

      let profile: UserProfile
      if (existingSnap.exists()) {
        const data = existingSnap.data() as Partial<UserProfile>
        profile = {
          uid: firebaseUser.uid,
          email: firebaseUser.email || data.email || '',
          displayName: data.displayName || firebaseUser.displayName || 'Üye',
          phone: data.phone || '',
          createdAt: data.createdAt || now,
          updatedAt: now,
        }
        await setDoc(userRef, { updatedAt: now }, { merge: true })
      } else {
        profile = {
          uid: firebaseUser.uid,
          email: firebaseUser.email || '',
          displayName: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'Üye',
          phone: '',
          createdAt: now,
          updatedAt: now,
        }
        await setDoc(userRef, profile)
      }

      authStore.setUser(profile)
      toast.success('Hoş geldiniz', 'Google hesabınızla giriş yapıldı.')
      return { ok: true }
    } catch (err: unknown) {
      const code = (err as { code?: string }).code || ''
      return { ok: false, error: mapAuthError(code) }
    } finally {
      authStore.setLoading(false)
    }
  }

  async function register(
    displayName: string,
    email: string,
    password: string,
    phone = ''
  ): Promise<{ ok: boolean; error?: string }> {
    const fb = getFirebase()
    if (!fb?.isConfigured || !fb.auth || !fb.db) {
      return { ok: false, error: 'Firebase yapılandırması bulunamadı (.env kontrol edin).' }
    }
    authStore.setLoading(true)
    try {
      const credential = await createUserWithEmailAndPassword(fb.auth, email.trim(), password)
      await updateProfile(credential.user, { displayName: displayName.trim() })

      const now = new Date().toISOString()
      const profile: UserProfile = {
        uid: credential.user.uid,
        email: email.trim(),
        displayName: displayName.trim(),
        phone: phone.trim(),
        createdAt: now,
        updatedAt: now,
      }

      await setDoc(doc(fb.db, 'users', credential.user.uid), profile)
      authStore.setUser(profile)
      toast.success('Hesabınız oluşturuldu', 'Alışverişe başlayabilirsiniz.')
      return { ok: true }
    } catch (err: unknown) {
      const code = (err as { code?: string }).code || ''
      return { ok: false, error: mapAuthError(code) }
    } finally {
      authStore.setLoading(false)
    }
  }

  async function logout(): Promise<void> {
    const fb = getFirebase()
    if (fb?.auth) {
      await signOut(fb.auth)
    }
    authStore.setUser(null)
    toast.info('Çıkış yapıldı', 'Oturumunuz kapatıldı.')
  }

  async function resetPassword(email: string): Promise<{ ok: boolean; error?: string }> {
    const fb = getFirebase()
    if (!fb?.isConfigured || !fb.auth) {
      return { ok: false, error: 'Firebase yapılandırması bulunamadı.' }
    }
    try {
      await sendPasswordResetEmail(fb.auth, email.trim())
      return { ok: true }
    } catch (err: unknown) {
      const code = (err as { code?: string }).code || ''
      return { ok: false, error: mapAuthError(code) }
    }
  }

  async function updateUserProfile(data: {
    displayName: string
    phone: string
  }): Promise<{ ok: boolean; error?: string }> {
    const fb = getFirebase()
    if (!authStore.user || !fb?.db) {
      return { ok: false, error: 'Oturum bulunamadı.' }
    }
    try {
      const updated: UserProfile = {
        ...authStore.user,
        displayName: data.displayName.trim(),
        phone: data.phone.trim(),
        updatedAt: new Date().toISOString(),
      }
      await setDoc(doc(fb.db, 'users', updated.uid), updated, { merge: true })
      if (fb.auth?.currentUser) {
        await updateProfile(fb.auth.currentUser, { displayName: updated.displayName })
      }
      authStore.setUser(updated)
      toast.success('Profil güncellendi')
      return { ok: true }
    } catch {
      return { ok: false, error: 'Profil kaydedilemedi.' }
    }
  }

  return {
    user: computed(() => authStore.user),
    isAuthenticated: computed(() => authStore.isAuthenticated),
    loading: computed(() => authStore.loading),
    initialized: computed(() => authStore.initialized),
    initAuthListener,
    login,
    loginWithGoogle,
    register,
    logout,
    resetPassword,
    updateUserProfile,
  }
}
