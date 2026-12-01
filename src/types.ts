export type PropertyType = 'Homestay' | 'Cottage' | 'Villa' | 'Guesthouse' | 'Mountain retreat'

export interface Review {
  author: string
  date: string
  rating: number
  text: string
}

export interface Homestay {
  id: string
  name: string
  destination: string
  description: string
  price: number
  rating: number
  reviewCount: number
  capacity: number
  type: PropertyType
  amenities: string[]
  host: string
  images: string[]
  reviews: Review[]
}

export interface Booking {
  id: string
  propertyId: string
  guestName: string
  email: string
  phone: string
  checkIn: string
  checkOut: string
  guests: number
  requests: string
  total: number
  status: 'Confirmed' | 'Cancelled' | 'Completed'
  createdAt: string
}

export interface DemoUser {
  name: string
  email: string
  password: string
}

export interface SearchCriteria {
  destination: string
  checkIn: string
  checkOut: string
  guests: number
}
