import { describe, it, expect, vi, beforeEach } from 'vitest';
import { storeService } from '../../src/services/store.js';
import * as firebaseFirestore from 'firebase/firestore';

vi.mock('firebase/firestore', () => ({
  getFirestore: vi.fn(),
  collection: vi.fn(),
  onSnapshot: vi.fn(),
  doc: vi.fn(),
  setDoc: vi.fn(),
  updateDoc: vi.fn(),
  deleteDoc: vi.fn(),
  query: vi.fn(),
  orderBy: vi.fn(),
}));

vi.mock('../../src/services/firebase.js', () => ({
  db: {}
}));

describe('StoreService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should be defined', () => {
    expect(storeService).toBeDefined();
  });

  it('addLocation should call setDoc with correct data', async () => {
    const location = { name: 'Test Sale', lat: 34, lng: -118 };
    const id = await storeService.addLocation(location);
    
    expect(firebaseFirestore.setDoc).toHaveBeenCalled();
    expect(id).toBeDefined();
    expect(id.length).toBe(64); // SHA-256 hex length
  });

  it('updateLocation should call updateDoc', async () => {
    const id = 'test-id';
    const updates = { name: 'Updated Name' };
    await storeService.updateLocation(id, updates);
    
    expect(firebaseFirestore.updateDoc).toHaveBeenCalled();
  });

  it('deleteLocation should call deleteDoc', async () => {
    const id = 'test-id';
    await storeService.deleteLocation(id);
    
    expect(firebaseFirestore.deleteDoc).toHaveBeenCalled();
  });
});
