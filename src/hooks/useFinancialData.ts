import { useState, useEffect } from 'react';
import { User } from '../types';

export interface Transaction {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  description: string;
  date: string;
  courseId?: string;
  courseName?: string;
  teacherName?: string;
  studentName?: string;
  status: 'completed' | 'pending' | 'cancelled';
}

export interface FinancialStats {
  totalIncome: number;
  totalExpenses: number;
  monthlyIncome: number;
  monthlyExpenses: number;
  pendingPayments: number;
  completedCourses: number;
  averageRating: number;
}

export const useFinancialData = (user: User | null) => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [stats, setStats] = useState<FinancialStats>({
    totalIncome: 0,
    totalExpenses: 0,
    monthlyIncome: 0,
    monthlyExpenses: 0,
    pendingPayments: 0,
    completedCourses: 0,
    averageRating: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    // Simuler le chargement des données financières
    const loadFinancialData = () => {
      setLoading(true);
      
      // Vérifier si c'est un nouveau compte (moins de 7 jours)
      const joinDate = new Date(user.joinDate);
      const now = new Date();
      const daysSinceJoin = Math.floor((now.getTime() - joinDate.getTime()) / (1000 * 60 * 60 * 24));
      const isNewAccount = daysSinceJoin < 7;

      if (isNewAccount) {
        // Nouveau compte - pas de données financières
        setTransactions([]);
        setStats({
          totalIncome: 0,
          totalExpenses: 0,
          monthlyIncome: 0,
          monthlyExpenses: 0,
          pendingPayments: 0,
          completedCourses: 0,
          averageRating: user.rating || 0
        });
      } else {
        // Compte existant - générer des données de démonstration
        if (user.role === 'teacher') {
          const teacherTransactions: Transaction[] = [
            {
              id: '1',
              type: 'income',
              amount: 45,
              description: 'Cours Python Débutant',
              date: '2024-01-15',
              courseId: '1',
              courseName: 'Python Débutant',
              studentName: 'Alice Martin',
              status: 'completed'
            },
            {
              id: '2',
              type: 'income',
              amount: 55,
              description: 'Cours JavaScript Avancé',
              date: '2024-01-14',
              courseId: '2',
              courseName: 'JavaScript Avancé',
              studentName: 'Bob Durand',
              status: 'completed'
            },
            {
              id: '3',
              type: 'income',
              amount: 40,
              description: 'Cours React Basics',
              date: '2024-01-13',
              courseId: '3',
              courseName: 'React Basics',
              studentName: 'Claire Petit',
              status: 'pending'
            },
            {
              id: '4',
              type: 'income',
              amount: 50,
              description: 'Cours Node.js',
              date: '2024-01-12',
              courseId: '4',
              courseName: 'Node.js',
              studentName: 'David Moreau',
              status: 'completed'
            }
          ];

          setTransactions(teacherTransactions);
          
          const completedTransactions = teacherTransactions.filter(t => t.status === 'completed');
          const totalIncome = completedTransactions.reduce((sum, t) => sum + t.amount, 0);
          const pendingPayments = teacherTransactions
            .filter(t => t.status === 'pending')
            .reduce((sum, t) => sum + t.amount, 0);

          setStats({
            totalIncome,
            totalExpenses: 0,
            monthlyIncome: totalIncome,
            monthlyExpenses: 0,
            pendingPayments,
            completedCourses: completedTransactions.length,
            averageRating: user.rating || 0
          });

        } else if (user.role === 'student') {
          const studentTransactions: Transaction[] = [
            {
              id: '1',
              type: 'expense',
              amount: 45,
              description: 'Cours Python Débutant',
              date: '2024-01-15',
              courseId: '1',
              courseName: 'Python Débutant',
              teacherName: 'Marie Dubois',
              status: 'completed'
            },
            {
              id: '2',
              type: 'expense',
              amount: 35,
              description: 'Cours Mathématiques',
              date: '2024-01-10',
              courseId: '2',
              courseName: 'Mathématiques Terminale',
              teacherName: 'Jean Martin',
              status: 'completed'
            },
            {
              id: '3',
              type: 'expense',
              amount: 40,
              description: 'Cours Anglais',
              date: '2024-01-08',
              courseId: '3',
              courseName: 'Anglais Business',
              teacherName: 'Sarah Johnson',
              status: 'completed'
            }
          ];

          setTransactions(studentTransactions);
          
          const totalExpenses = studentTransactions
            .filter(t => t.status === 'completed')
            .reduce((sum, t) => sum + t.amount, 0);

          setStats({
            totalIncome: 0,
            totalExpenses,
            monthlyIncome: 0,
            monthlyExpenses: totalExpenses,
            pendingPayments: 0,
            completedCourses: studentTransactions.filter(t => t.status === 'completed').length,
            averageRating: 0
          });
        }
      }

      setLoading(false);
    };

    // Simuler un délai de chargement
    setTimeout(loadFinancialData, 500);
  }, [user]);

  return { transactions, stats, loading };
};