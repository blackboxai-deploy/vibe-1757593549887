// Authentication service - Mock implementation
export interface User {
  id: string;
  email: string;
  name: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

// Mock user database
const mockUsers = [
  { id: '1', email: 'admin@example.com', password: 'password123', name: 'Admin User' },
  { id: '2', email: 'user@example.com', password: 'user123', name: 'Test User' },
  { id: '3', email: 'demo@example.com', password: 'demo123', name: 'Demo User' }
];

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const authService = {
  async loginWithEmail(email: string, password: string): Promise<AuthResponse> {
    await delay(1000); // Simulate network delay

    if (!email || !password) {
      throw new Error('Email and password are required');
    }

    if (!email.includes('@')) {
      throw new Error('Please enter a valid email address');
    }

    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters long');
    }

    const user = mockUsers.find(u => u.email === email && u.password === password);
    
    if (!user) {
      throw new Error('Invalid email or password');
    }

    const token = btoa(`${user.id}:${Date.now()}`);
    
    return {
      user: { id: user.id, email: user.email, name: user.name },
      token
    };
  },

  async verifyToken(token: string): Promise<User | null> {
    await delay(500);
    
    try {
      const decoded = atob(token);
      const [userId] = decoded.split(':');
      const user = mockUsers.find(u => u.id === userId);
      
      if (user) {
        return { id: user.id, email: user.email, name: user.name };
      }
    } catch (error) {
      // Invalid token format
    }
    
    return null;
  },

  logout(): void {
    // Clear any stored tokens
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_token');
    }
  }
};

// Storage utilities
export const tokenStorage = {
  get(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('auth_token');
  },

  set(token: string): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem('auth_token', token);
  },

  remove(): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem('auth_token');
  }
};