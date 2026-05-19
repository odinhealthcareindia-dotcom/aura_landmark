import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const siteConfig = {
  name: 'Aura Landmark',
  legalName: 'Aura Landmark',
  description:
    'Aura Landmark is a premier real estate development and investment firm based in Kasauli, Himachal Pradesh — building hill-station residences and curated land assets for the discerning Indian investor.',
  url: 'https://www.auralandmark.in',
  ogImage: '/og-image.jpg',
  email: 'contact@auralandmark.in',
  phone: '+91 99999 99999',
  address: {
    floor: 'Ground Floor',
    plot: 'Plot No. 1',
    building: 'Aura Landmark',
    street: 'Industrial Area',
    city: 'Kasauli',
    district: 'Solan',
    state: 'Himachal Pradesh',
    pin: '173209',
    country: 'India'
  },
  social: {
    facebook: '#',
    instagram: '#',
    linkedin: '#',
    youtube: '#',
    twitter: '#'
  }
};
