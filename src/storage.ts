import type { Booking, DemoUser, Homestay } from './types'
import { homestays } from './data'

const keys = {
  bookings: 'pahadistay.bookings',
  users: 'pahadistay.users',
  currentUser: 'pahadistay.currentUser',
  properties: 'pahadistay.properties',
}

function read<T>(key: string, fallback: T): T {
  try {
    const stored = localStorage.getItem(key)
    return stored ? (JSON.parse(stored) as T) : fallback
  } catch {
    return fallback
  }
}

function write<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value))
}

export const getBookings = (): Booking[] => read(keys.bookings, [])
export const saveBookings = (bookings: Booking[]): void => write(keys.bookings, bookings)
export const getUsers = (): DemoUser[] => read(keys.users, [])
export const saveUsers = (users: DemoUser[]): void => write(keys.users, users)
export const getCurrentUser = (): DemoUser | null => read(keys.currentUser, null)
export const setCurrentUser = (user: DemoUser | null): void => {
  if (user) write(keys.currentUser, user)
  else localStorage.removeItem(keys.currentUser)
}
export const getCustomProperties = (): Homestay[] => read(keys.properties, [])
export const saveCustomProperties = (properties: Homestay[]): void => write(keys.properties, properties)
export const getAllProperties = (): Homestay[] => [...homestays, ...getCustomProperties()]

export function nightsBetween(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0
  const start = new Date(`${checkIn}T00:00:00`)
  const end = new Date(`${checkOut}T00:00:00`)
  return Math.max(0, Math.round((end.getTime() - start.getTime()) / 86_400_000))
}

export function formatDate(date: string): string {
  if (!date) return '—'
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}
