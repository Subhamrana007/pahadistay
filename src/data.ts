import type { Homestay } from './types'

const photos = {
  mountains: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85',
  cabin: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=85',
  lake: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=85',
  forest: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=85',
  valley: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85',
  cottage: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=85',
  river: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=1200&q=85',
  peaks: 'https://images.unsplash.com/photo-1464278533981-50106e6176b1?auto=format&fit=crop&w=1200&q=85',
  room: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=85',
  woods: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=85',
  alpine: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85',
}

const sharedReviews = [
  { author: 'Aarav Mehta', date: 'October 2025', rating: 5, text: 'A warm welcome, thoughtful local food, and a view we will remember for years.' },
  { author: 'Riya Sharma', date: 'September 2025', rating: 5, text: 'Peaceful, beautifully kept, and a lovely base for exploring the hills.' },
]

export const homestays: Homestay[] = [
  { id: 'cedar-haven', name: 'Cedar Haven Retreat', destination: 'Mussoorie', description: 'Wake up among cedar trees in this sunlit family home, just a short stroll from Landour’s quiet lanes. Enjoy slow breakfasts on the veranda and wide Himalayan views on clear mornings.', price: 3200, rating: 4.9, reviewCount: 84, capacity: 4, type: 'Cottage', amenities: ['Mountain view', 'Breakfast', 'Wi-Fi', 'Hot water', 'Balcony', 'Heating'], host: 'Meera & Dev', images: [photos.cabin, photos.room, photos.mountains, photos.woods], reviews: sharedReviews },
  { id: 'lakeview-nest', name: 'The Lakeview Nest', destination: 'Nainital', description: 'A cosy hillside hideaway with a picture-perfect view of Naini Lake. Unwind in the garden after a day on the water, or ask your host for their favourite sunrise viewpoint.', price: 2800, rating: 4.8, reviewCount: 67, capacity: 3, type: 'Homestay', amenities: ['Lake view', 'Wi-Fi', 'Parking', 'Breakfast', 'Hot water'], host: 'Anjali Bisht', images: [photos.lake, photos.cottage, photos.room, photos.valley], reviews: sharedReviews },
  { id: 'ganga-grove', name: 'Ganga Grove Stay', destination: 'Rishikesh', description: 'A leafy, locally run stay on the quieter edge of Rishikesh. Walk to the riverside, share a home-cooked dinner, and return to the sound of the forest.', price: 2200, rating: 4.7, reviewCount: 103, capacity: 5, type: 'Guesthouse', amenities: ['Garden', 'Wi-Fi', 'Kitchen', 'Parking', 'Hot water'], host: 'Kavita Rawat', images: [photos.river, photos.forest, photos.room, photos.cabin], reviews: sharedReviews },
  { id: 'snowline-chalet', name: 'Snowline Chalet', destination: 'Auli', description: 'A bright alpine chalet with cosy corners and snow-capped views. Your host can help arrange a local guide for forest walks and winter adventures.', price: 4500, rating: 4.9, reviewCount: 56, capacity: 6, type: 'Mountain retreat', amenities: ['Mountain view', 'Heating', 'Breakfast', 'Wi-Fi', 'Parking'], host: 'Naveen Panwar', images: [photos.peaks, photos.cabin, photos.room, photos.alpine], reviews: sharedReviews },
  { id: 'bugyal-homestead', name: 'Bugyal Homestead', destination: 'Chopta', description: 'Set beside a meadow and oak forest, this simple, soulful homestead is made for early treks, starry nights, and long cups of chai after a day outdoors.', price: 1800, rating: 4.8, reviewCount: 91, capacity: 4, type: 'Homestay', amenities: ['Mountain view', 'Breakfast', 'Hot water', 'Parking'], host: 'Sanjay Negi', images: [photos.valley, photos.mountains, photos.cottage, photos.forest], reviews: sharedReviews },
  { id: 'oak-meadow', name: 'Oak & Meadow Cottage', destination: 'Mukteshwar', description: 'A private cottage tucked into an orchard with an uninterrupted view of the Kumaon peaks. Spend the afternoon on the deck or explore nearby village trails.', price: 3600, rating: 4.9, reviewCount: 72, capacity: 4, type: 'Cottage', amenities: ['Mountain view', 'Kitchen', 'Wi-Fi', 'Balcony', 'Heating'], host: 'Poonam Karki', images: [photos.cottage, photos.alpine, photos.room, photos.mountains], reviews: sharedReviews },
  { id: 'pinecourt', name: 'Pinecourt House', destination: 'Lansdowne', description: 'A welcoming heritage home nestled in tall pines. Enjoy home-style Garhwali meals, forest walks, and a slower pace in this peaceful cantonment town.', price: 2400, rating: 4.6, reviewCount: 48, capacity: 5, type: 'Villa', amenities: ['Garden', 'Breakfast', 'Parking', 'Hot water', 'Wi-Fi'], host: 'Rohit Negi', images: [photos.woods, photos.cabin, photos.room, photos.forest], reviews: sharedReviews },
  { id: 'cloud-end', name: 'Cloud End Hideaway', destination: 'Kanatal', description: 'A warm timber retreat above the clouds, with a generous deck and plenty of room to gather. Great for family escapes and quiet weekends in the hills.', price: 4200, rating: 4.8, reviewCount: 39, capacity: 6, type: 'Mountain retreat', amenities: ['Mountain view', 'Heating', 'Kitchen', 'Parking', 'Balcony'], host: 'Deepa Rana', images: [photos.mountains, photos.cottage, photos.valley, photos.room], reviews: sharedReviews },
  { id: 'bhimtal-bloom', name: 'Bhimtal Bloom', destination: 'Bhimtal', description: 'A light-filled home by the lake, with a garden for slow mornings and easy access to local cafés. Borrow a book, take a lakeside walk, and feel right at home.', price: 2600, rating: 4.7, reviewCount: 62, capacity: 3, type: 'Homestay', amenities: ['Lake view', 'Garden', 'Wi-Fi', 'Breakfast', 'Hot water'], host: 'Sushila Joshi', images: [photos.lake, photos.room, photos.river, photos.cottage], reviews: sharedReviews },
  { id: 'almora-terrace', name: 'Almora Terrace House', destination: 'Almora', description: 'A traditional Kumaoni home thoughtfully opened to guests. Take in golden-hour mountain views from the terrace and discover the lively lanes of old Almora.', price: 1900, rating: 4.8, reviewCount: 75, capacity: 4, type: 'Guesthouse', amenities: ['Mountain view', 'Breakfast', 'Wi-Fi', 'Hot water', 'Balcony'], host: 'Harish Tiwari', images: [photos.alpine, photos.valley, photos.room, photos.mountains], reviews: sharedReviews },
]

export const destinations = [
  { name: 'Mussoorie', detail: 'Colonial charm & cedar trails', image: photos.mountains },
  { name: 'Nainital', detail: 'Lake days & pine-scented air', image: photos.lake },
  { name: 'Rishikesh', detail: 'River rhythms & adventure', image: photos.river },
  { name: 'Auli', detail: 'Alpine meadows & mountain views', image: photos.peaks },
  { name: 'Chopta', detail: 'Meadows beneath the peaks', image: photos.valley },
  { name: 'Mukteshwar', detail: 'Orchards & Himalayan horizons', image: photos.cottage },
]

export const experiences = [
  { title: 'Mountain trekking', icon: 'mountain', text: 'Follow quiet trails with guides who know every bend.' },
  { title: 'Village life', icon: 'home', text: 'Share stories and everyday moments with local families.' },
  { title: 'Garhwali cuisine', icon: 'utensils', text: 'Taste slow-cooked regional favourites made at home.' },
  { title: 'Camp under stars', icon: 'tent', text: 'Find your own patch of sky in the Himalayan foothills.' },
  { title: 'Nature photography', icon: 'camera', text: 'Discover the landscapes and small details worth keeping.' },
  { title: 'Riverside days', icon: 'waves', text: 'Take a gentler route beside Uttarakhand’s clear rivers.' },
]
