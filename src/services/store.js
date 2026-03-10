import { db } from './firebase.js';
import { 
  collection, 
  onSnapshot, 
  doc, 
  setDoc, 
  updateDoc, 
  deleteDoc, 
  query,
  orderBy
} from "firebase/firestore";
import { generateContentID } from '../utils/id-helper.js';

class StoreService {
  static instance = null;

  constructor() {
    if (StoreService.instance) {
      return StoreService.instance;
    }
    StoreService.instance = this;
  }

  getLocations(callback) {
    if (!db) {
      console.warn("Firestore not initialized. Using empty local state.");
      callback([]);
      return () => {};
    }
    const q = query(collection(db, "locations"), orderBy("createdAt", "desc"));
    return onSnapshot(q, (snapshot) => {
      const locations = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      callback(locations);
    });
  }

  async addLocation(location) {
    if (!db) throw new Error("Firestore not initialized");
    try {
      const data = {
        ...location,
        createdAt: new Date().toISOString()
      };
      const id = await generateContentID(data);
      await setDoc(doc(db, "locations", id), data);
      return id;
    } catch (error) {
      console.error("Error adding location:", error);
      throw error;
    }
  }

  async updateLocation(id, updates) {
    if (!db) throw new Error("Firestore not initialized");
    try {
      const locationRef = doc(db, "locations", id);
      await updateDoc(locationRef, {
        ...updates,
        updatedAt: new Date().toISOString()
      });
    } catch (error) {
      console.error("Error updating location:", error);
      throw error;
    }
  }

  async deleteLocation(id) {
    if (!db) throw new Error("Firestore not initialized");
    try {
      await deleteDoc(doc(db, "locations", id));
    } catch (error) {
      console.error("Error deleting location:", error);
      throw error;
    }
  }

  getRoutes(callback) {
    if (!db) {
      callback([]);
      return () => {};
    }
    const q = query(collection(db, "routes"), orderBy("name"));
    return onSnapshot(q, (snapshot) => {
      const routes = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      callback(routes);
    });
  }

  async addRoute(route) {
    if (!db) throw new Error("Firestore not initialized");
    try {
      const data = {
        ...route,
        createdAt: new Date().toISOString()
      };
      const id = await generateContentID(data);
      await setDoc(doc(db, "routes", id), data);
      return id;
    } catch (error) {
      console.error("Error adding route:", error);
      throw error;
    }
  }

  async updateRoute(id, updates) {
    if (!db) throw new Error("Firestore not initialized");
    try {
      const routeRef = doc(db, "routes", id);
      await updateDoc(routeRef, {
        ...updates,
        updatedAt: new Date().toISOString()
      });
    } catch (error) {
      console.error("Error updating route:", error);
      throw error;
    }
  }

  async deleteRoute(id) {
    if (!db) throw new Error("Firestore not initialized");
    try {
      await deleteDoc(doc(db, "routes", id));
    } catch (error) {
      console.error("Error deleting route:", error);
      throw error;
    }
  }
}

export const storeService = new StoreService();
