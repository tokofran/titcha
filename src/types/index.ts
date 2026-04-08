export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'teacher' | 'student' | 'admin';
  avatar?: string;
  bio?: string;
  rating: number;
  reviewCount: number;
  joinDate: string;
  verified: boolean;
  phone?: string;
  location?: string;
  website?: string;
  linkedin?: string;
  language?: 'fr' | 'en' | 'es';
}

export interface Course {
  id: string;
  title: string;
  description: string;
  subject: string;
  level: 'Débutant' | 'Intermédiaire' | 'Avancé';
  price: number;
  duration: number; // en minutes
  format: 'En ligne' | 'Présentiel' | 'Hybride';
  maxStudents: number;
  currentStudents: number;
  teacherId: string;
  teacher: User;
  images: string[];
  rating: number;
  reviewCount: number;
  createdAt: string;
  availableSlots: TimeSlot[];
  tags: string[];
  location?: string;
  status: 'active' | 'inactive' | 'pending';
}

export interface TimeSlot {
  id: string;
  date: string;
  time: string;
  available: boolean;
}

export interface Booking {
  id: string;
  courseId: string;
  course: Course;
  studentId: string;
  student: User;
  timeSlotId: string;
  timeSlot: TimeSlot;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  amount: number;
  commission: number;
  createdAt: string;
  completedAt?: string;
}

export interface Review {
  id: string;
  bookingId: string;
  reviewerId: string;
  reviewer: User;
  revieweeId: string;
  reviewee: User;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  sender: User;
  content: string;
  createdAt: string;
  read: boolean;
}

export interface Conversation {
  id: string;
  participants: User[];
  lastMessage?: Message;
  updatedAt: string;
}

export interface ChatBotMessage {
  id: string;
  content: string;
  isBot: boolean;
  timestamp: string;
}

export interface Language {
  code: 'fr' | 'en' | 'es';
  name: string;
  flag: string;
}