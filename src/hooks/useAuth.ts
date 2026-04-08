import { useState, useEffect, createContext, useContext } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  register: (userData: Partial<User> & { password: string }) => Promise<void>;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const useAuthProvider = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simuler la vérification du token
    const token = localStorage.getItem('auth_token');
    const userData = localStorage.getItem('user_data');
    
    if (token && userData) {
      try {
        setUser(JSON.parse(userData));
      } catch (error) {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user_data');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      // Simulation d'API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      let mockUser: User;
      
      if (email.includes('admin')) {
        mockUser = {
          id: '1',
          email,
          firstName: 'Admin',
          lastName: 'Titcha',
          role: 'admin',
          rating: 5.0,
          reviewCount: 0,
          joinDate: '2023-01-15',
          verified: true,
          bio: 'Administrateur de la plateforme',
          language: 'fr'
        };
      } else if (email.includes('teacher')) {
        mockUser = {
          id: '2',
          email,
          firstName: 'Marie',
          lastName: 'Dubois',
          role: 'teacher',
          rating: 4.8,
          reviewCount: 127,
          joinDate: '2023-01-15',
          verified: true,
          bio: 'Enseignante passionnée avec 10 ans d\'expérience',
          language: 'fr'
        };
      } else {
        mockUser = {
          id: '3',
          email,
          firstName: 'Jean',
          lastName: 'Dupont',
          role: 'student',
          rating: 0,
          reviewCount: 0,
          joinDate: '2023-01-15',
          verified: true,
          bio: 'Étudiant motivé',
          language: 'fr'
        };
      }

      localStorage.setItem('auth_token', 'mock_token');
      localStorage.setItem('user_data', JSON.stringify(mockUser));
      setUser(mockUser);
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData: Partial<User> & { password: string }) => {
    setLoading(true);
    try {
      // Simulation d'API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newUser: User = {
        id: Date.now().toString(),
        email: userData.email!,
        firstName: userData.firstName!,
        lastName: userData.lastName!,
        role: userData.role!,
        rating: 0,
        reviewCount: 0,
        joinDate: new Date().toISOString(),
        verified: false,
        bio: userData.bio || '',
        language: 'fr'
      };

      localStorage.setItem('auth_token', 'mock_token');
      localStorage.setItem('user_data', JSON.stringify(newUser));
      setUser(newUser);
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_data');
    setUser(null);
  };

  return {
    user,
    login,
    logout,
    register,
    loading
  };
};

export { AuthContext };