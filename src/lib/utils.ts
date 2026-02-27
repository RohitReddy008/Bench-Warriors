import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(price)
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date))
}

export function generateQRData(userId: string, timestamp: number): string {
  return btoa(JSON.stringify({ userId, timestamp, platform: 'campuscraft' }))
}

export function validateCampusEmail(email: string): boolean {
  // NHCE email format: USN@newhorizonindia.edu (e.g., 1NH21CS001@newhorizonindia.edu, 1NH23IS041@newhorizonindia.edu)
  const usnEmailPattern = /^1NH[0-9]{2}[A-Z]{2,4}[0-9]{2,3}@newhorizonindia\.edu$/i
  return usnEmailPattern.test(email)
}
