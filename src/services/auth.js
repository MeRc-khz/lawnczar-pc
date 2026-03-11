import { auth } from './firebase.js';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signOut, 
  onAuthStateChanged 
} from "firebase/auth";

class AuthService {
  static instance = null;
  #user = null;

  constructor() {
    if (AuthService.instance) {
      return AuthService.instance;
    }
    AuthService.instance = this;
    
    // Initial sync
    if (auth) {
      onAuthStateChanged(auth, (user) => {
        this.#user = user;
      });
    }
  }

  async login(email, password) {
    if (!auth) throw new Error("Firebase Auth not initialized");
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      this.#user = userCredential.user;
      return this.#user;
    } catch (error) {
      console.error("Login failed:", error);
      throw error;
    }
  }

  async signup(email, password) {
    if (!auth) throw new Error("Firebase Auth not initialized");
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      this.#user = userCredential.user;
      return this.#user;
    } catch (error) {
      console.error("Signup failed:", error);
      throw error;
    }
  }

  async logout() {
    if (!auth) return;
    try {
      await signOut(auth);
      this.#user = null;
    } catch (error) {
      console.error("Logout failed:", error);
      throw error;
    }
  }

  onAuthStateChanged(callback) {
    if (!auth) return () => {};
    return onAuthStateChanged(auth, (user) => {
      this.#user = user;
      callback(user);
    });
  }

  getCurrentUser() {
    return this.#user || (auth ? auth.currentUser : null);
  }
}

export const authService = new AuthService();
