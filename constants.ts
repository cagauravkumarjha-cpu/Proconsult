
import { Profession, Professional } from './types';

export const CITIES = [
  'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Ahmedabad', 
  'Chennai', 'Kolkata', 'Pune', 'Jaipur', 'Lucknow'
];

export const INITIAL_DATA: Professional[] = [
  {
    id: '1',
    name: 'CA Ananya Iyer',
    profession: Profession.CA,
    specialization: 'Taxation & Audit',
    experience: 10,
    city: 'Bangalore',
    rating: 4.9,
    reviewsCount: 85,
    consultationFee: 2000,
    imageUrl: 'https://picsum.photos/seed/ca1/400/400',
    bio: 'Expert in international taxation and GST compliance for startups and SMEs.',
    availability: 'Mon-Fri, 9 AM - 5 PM',
    contact: '9876543211'
  },
  {
    id: '2',
    name: 'Adv. Rohan Mehra',
    profession: Profession.ADVOCATE,
    specialization: 'Corporate Law',
    experience: 12,
    city: 'Delhi',
    rating: 4.7,
    reviewsCount: 64,
    consultationFee: 3000,
    imageUrl: 'https://picsum.photos/seed/law1/400/400',
    bio: 'Corporate legal advisor specializing in mergers, acquisitions, and intellectual property rights.',
    availability: 'Mon-Fri, 11 AM - 7 PM',
    contact: '9876543212'
  },
  {
    id: '3',
    name: 'CFA Vikram Singh',
    profession: Profession.CFA,
    specialization: 'Portfolio Management',
    experience: 8,
    city: 'Pune',
    rating: 4.6,
    reviewsCount: 42,
    consultationFee: 2500,
    imageUrl: 'https://picsum.photos/seed/fin1/400/400',
    bio: 'Dedicated portfolio manager helping clients achieve long-term financial goals through strategic asset allocation.',
    availability: 'Tue-Sat, 10 AM - 4 PM',
    contact: '9876543213'
  },
  {
    id: '4',
    name: 'CS Priya Deshmukh',
    profession: Profession.CS,
    specialization: 'Governance & Compliance',
    experience: 7,
    city: 'Mumbai',
    rating: 4.8,
    reviewsCount: 31,
    consultationFee: 1800,
    imageUrl: 'https://picsum.photos/seed/cs1/400/400',
    bio: 'Specialist in SEBI regulations and corporate governance for listed companies.',
    availability: 'Mon-Fri, 10 AM - 6 PM',
    contact: '9876543214'
  }
];
