import { describe, it, expect, vi, beforeEach } from 'vitest';
import { authService } from '../../src/services/auth.js';
import * as firebaseAuth from 'firebase/auth';

vi.mock('firebase/auth', () => ({
  getAuth: vi.fn(),
  signInWithEmailAndPassword: vi.fn(),
  signOut: vi.fn(),
  onAuthStateChanged: vi.fn(),
}));

vi.mock('../../src/services/firebase.js', () => ({
  auth: {}
}));

describe('AuthService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should be defined', () => {
    expect(authService).toBeDefined();
  });

  it('login should call signInWithEmailAndPassword', async () => {
    firebaseAuth.signInWithEmailAndPassword.mockResolvedValueOnce({
      user: { email: 'test@example.com' }
    });
    
    await authService.login('test@example.com', 'password');
    expect(firebaseAuth.signInWithEmailAndPassword).toHaveBeenCalled();
  });

  it('logout should call signOut', async () => {
    await authService.logout();
    expect(firebaseAuth.signOut).toHaveBeenCalled();
  });
});
