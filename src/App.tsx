import { createContext, useContext, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import {
  ArrowRight, ArrowUpRight, CalendarDays, Camera, Check, ChevronDown, ChevronLeft, ChevronRight,
  CircleCheck, Compass, Flame, Globe2, Heart, House, Info, Leaf, LogOut, Mail,
  MapPin, Menu, Mountain, ParkingCircle, Pencil, Plus, Search, ShieldCheck, SlidersHorizontal,
  Star, Tent, Trash2, UserRound, Users, UtensilsCrossed, Waves, Wifi, X,
} from 'lucide-react'
import { Link, NavLink, Route, Routes, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { destinations, experiences, homestays } from './data'
import {
  formatDate, getAllProperties, getBookings, getCurrentUser, getUsers, nightsBetween, saveBookings,
  saveCustomProperties, saveUsers, setCurrentUser,
} from './storage'
import type { Booking, DemoUser, Homestay, PropertyType, SearchCriteria } from './types'

type Notice = { id: number; message: string; kind: 'success' | 'error' }
type AppContextValue = {
  user: DemoUser | null
  setUser: (user: DemoUser | null) => void
  notify: (message: string, kind?: Notice['kind']) => void
  properties: Homestay[]
  refreshProperties: () => void
}

const AppContext = createContext<AppContextValue | null>(null)
const useApp = () => {
  const context = useContext(AppContext)
  if (!context) throw new Error('App context is unavailable')
  return context
}

const propertyTypes: PropertyType[] = ['Homestay', 'Cottage', 'Villa', 'Guesthouse', 'Mountain retreat']
const imageFallback = 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=80'
const now = new Date()
const today = new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 10)
const currentYear = new Date().getFullYear()
const inr = (amount: number) => `₹${amount.toLocaleString('en-IN')}`

function App() {
  const [user, setUserState] = useState<DemoUser | null>(() => getCurrentUser())
  const [notices, setNotices] = useState<Notice[]>([])
  const [properties, setProperties] = useState<Homestay[]>(() => getAllProperties())
  const refreshProperties = () => setProperties(getAllProperties())
  const setUser = (next: DemoUser | null) => {
    setCurrentUser(next)
    setUserState(next)
  }
  const notify = (message: string, kind: Notice['kind'] = 'success') => {
    const id = Date.now()
    setNotices((current) => [...current, { id, message, kind }])
    window.setTimeout(() => setNotices((current) => current.filter((notice) => notice.id !== id)), 3600)
  }
  return (
    <AppContext.Provider value={{ user, setUser, notify, properties, refreshProperties }}>
      <div className="app-shell">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/homestay/:id" element={<HomestayDetails />} />
            <Route path="/booking/:id" element={<BookingPage />} />
            <Route path="/login" element={<AuthPage mode="login" />} />
            <Route path="/register" element={<AuthPage mode="register" />} />
            <Route path="/my-bookings" element={<MyBookings />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <div className="toast-stack" aria-live="polite">
          {notices.map((notice) => (
            <div className={`toast toast-${notice.kind}`} key={notice.id}>
              {notice.kind === 'success' ? <CircleCheck size={18} /> : <X size={18} />}
              {notice.message}
              <button aria-label="Dismiss notification" onClick={() => setNotices((items) => items.filter((item) => item.id !== notice.id))}><X size={15} /></button>
            </div>
          ))}
        </div>
      </div>
    </AppContext.Provider>
  )
}

function Navbar() {
  const { user, setUser, notify } = useApp()
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const logout = () => {
    setUser(null)
    notify('You have been logged out.')
    navigate('/')
  }
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link to="/" className="brand" aria-label="PahadiStay home">
          <span className="brand-mark"><Mountain size={21} strokeWidth={2.2} /></span>
          <span>Pahadi<span>Stay</span><small>STAY A LITTLE CLOSER</small></span>
        </Link>
        <button className="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        <nav className={`main-nav ${open ? 'nav-open' : ''}`}>
          <NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink>
          <NavLink to="/explore" onClick={() => setOpen(false)}>Explore stays</NavLink>
          <a href="/#destinations" onClick={() => setOpen(false)}>Destinations</a>
          <NavLink to="/about" onClick={() => setOpen(false)}>Our story</NavLink>
          <div className="mobile-nav-actions">
            {user ? <><Link to="/my-bookings">My trips</Link><button className="text-button" onClick={logout}>Log out</button></> : <><Link to="/login">Log in</Link><Link className="button button-green" to="/register">Join us <ArrowRight size={15} /></Link></>}
          </div>
        </nav>
        <div className="nav-actions">
          {user ? <><Link to="/my-bookings" className="trip-link"><UserRound size={17} /> My trips</Link><button className="icon-button" aria-label="Log out" title="Log out" onClick={logout}><LogOut size={18} /></button></> : <><Link to="/login" className="login-link">Log in</Link><Link to="/register" className="button button-green nav-join">Join us <ArrowRight size={15} /></Link></>}
        </div>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-about">
            <Link to="/" className="brand footer-brand"><span className="brand-mark"><Mountain size={20} /></span><span>Pahadi<span>Stay</span><small>STAY A LITTLE CLOSER</small></span></Link>
            <p>Discover Uttarakhand. Stay local. Experience more. Travel thoughtfully, one mountain home at a time.</p>
            <div className="socials"><a href="https://instagram.com" aria-label="Instagram"><Camera size={17} /></a><a href="https://facebook.com" aria-label="Facebook"><Globe2 size={17} /></a></div>
          </div>
          <div><h4>Explore</h4><Link to="/explore">Find a stay</Link><a href="/#destinations">Destinations</a><a href="/#experiences">Local experiences</a></div>
          <div><h4>About</h4><Link to="/about">Our story</Link><Link to="/contact">Contact us</Link><Link to="/admin">Host dashboard</Link></div>
          <div><h4>Get in touch</h4><a href="mailto:hello@pahadistay.in"><Mail size={15} /> hello@pahadistay.in</a><p className="footer-detail">Made with care in Uttarakhand, India</p></div>
        </div>
        <div className="footer-bottom"><span>© {currentYear} PahadiStay. Made for the mountains.</span><span>Demo experience · No real reservations or payments</span></div>
      </div>
    </footer>
  )
}

function Image({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false)
  return <img className={className} src={failed ? imageFallback : src} alt={alt} loading="lazy" onError={() => setFailed(true)} />
}

function Rating({ rating, count }: { rating: number; count?: number }) {
  return <span className="rating"><Star size={14} fill="currentColor" /> <b>{rating.toFixed(1)}</b>{count !== undefined && <span className="rating-count">({count} reviews)</span>}</span>
}

function Home() {
  const [search, setSearch] = useState<SearchCriteria>({ destination: '', checkIn: '', checkOut: '', guests: 2 })
  const navigate = useNavigate()
  const submitSearch = (event: FormEvent) => {
    event.preventDefault()
    const params = new URLSearchParams()
    Object.entries(search).forEach(([key, value]) => { if (value) params.set(key, String(value)) })
    navigate(`/explore?${params.toString()}`)
  }
  return (
    <>
      <section className="hero">
        <Image src="https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=2200&q=90" alt="Golden light over a Himalayan valley" className="hero-photo" />
        <div className="hero-overlay" />
        <div className="hero-content container">
          <div className="hero-kicker"><span /> THE HIMALAYAS, A LITTLE CLOSER</div>
          <h1>Find your kind<br />of <em>mountain</em> quiet.</h1>
          <p>Thoughtful stays, local stories, and the kind of welcome that makes a place feel like yours.</p>
          <form className="search-panel" onSubmit={submitSearch}>
            <label className="search-field location-field"><MapPin size={19} /><span><b>Where to?</b><input value={search.destination} onChange={(e) => setSearch({ ...search, destination: e.target.value })} placeholder="Uttarakhand, India" /></span></label>
            <label className="search-field"><CalendarDays size={18} /><span><b>Check in</b><input type="date" min={today} value={search.checkIn} onChange={(e) => setSearch({ ...search, checkIn: e.target.value })} /></span></label>
            <label className="search-field"><CalendarDays size={18} /><span><b>Check out</b><input type="date" min={search.checkIn || today} value={search.checkOut} onChange={(e) => setSearch({ ...search, checkOut: e.target.value })} /></span></label>
            <label className="search-field guest-field"><Users size={19} /><span><b>Guests</b><select value={search.guests} onChange={(e) => setSearch({ ...search, guests: Number(e.target.value) })}>{[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n} {n === 1 ? 'guest' : 'guests'}</option>)}</select></span><ChevronDown size={15} /></label>
            <button type="submit" className="search-submit"><Search size={19} /><span>Find a stay</span></button>
          </form>
          <div className="hero-note"><ShieldCheck size={15} /> Locally hosted. Thoughtfully chosen.</div>
        </div>
        <div className="hero-caption">GARHWAL, UTTARAKHAND <span>30.0668° N, 79.0193° E</span></div>
      </section>
      <section className="section container destinations-section" id="destinations">
        <div className="section-heading"><div><p className="eyebrow">A PLACE FOR EVERY PACE</p><h2>Find your corner<br /><em>of the hills.</em></h2></div><Link className="under-link" to="/explore">Explore all destinations <ArrowUpRight size={17} /></Link></div>
        <div className="destination-grid">
          {destinations.map((destination, index) => <Link className={`destination-card destination-${index + 1}`} to={`/explore?destination=${encodeURIComponent(destination.name)}`} key={destination.name}>
            <Image src={destination.image} alt={`${destination.name} landscape`} />
            <div className="destination-shade" /><div className="destination-copy"><small>UTTARAKHAND</small><h3>{destination.name}</h3><span>{destination.detail}</span></div><span className="destination-arrow"><ArrowUpRight size={19} /></span>
          </Link>)}
        </div>
      </section>
      <section className="section section-sand">
        <div className="container">
          <div className="section-heading"><div><p className="eyebrow">STAYS WITH A STORY</p><h2>Make yourself<br /><em>at home.</em></h2></div><Link className="under-link" to="/explore">See all stays <ArrowUpRight size={17} /></Link></div>
          <div className="stay-grid">
            {homestays.slice(0, 6).map((stay) => <HomestayCard stay={stay} key={stay.id} />)}
          </div>
        </div>
      </section>
      <section className="section container experience-section" id="experiences">
        <div className="section-heading"><div><p className="eyebrow">GO BEYOND THE VIEW</p><h2>Little moments,<br /><em>big memories.</em></h2></div><p className="section-intro">The best parts of a place are often shared over a cup of chai, a walk with a local, or a meal made from the garden.</p></div>
        <div className="experience-grid">{experiences.map((item) => {
          const Icon = item.icon === 'mountain' ? Mountain : item.icon === 'home' ? House : item.icon === 'utensils' ? UtensilsCrossed : item.icon === 'tent' ? Tent : item.icon === 'camera' ? Camera : Waves
          return <div className="experience-card" key={item.title}><span className="experience-icon"><Icon size={20} /></span><h3>{item.title}</h3><p>{item.text}</p></div>
        })}</div>
      </section>
      <section className="why-section">
        <div className="container why-grid">
          <div><p className="eyebrow">WHY PAHADISTAY</p><h2>Travel that<br /><em>feels good.</em></h2><p className="why-lead">We believe a better trip starts with the people who call a place home.</p><Link className="button button-cream" to="/about">Our way of travel <ArrowRight size={17} /></Link></div>
          <div className="why-list">
            <Feature icon={<House />} title="Locally owned, always" body="Your stay supports the people who call the hills home." />
            <Feature icon={<Heart />} title="Culture, shared with care" body="Meet local traditions through genuine, everyday experiences." />
            <Feature icon={<Check />} title="Good value, no surprises" body="Comfortable stays and clear prices for your mountain escape." />
            <Feature icon={<Compass />} title="Somewhere new to you" body="Explore quiet corners beyond the usual itinerary." />
            <Feature icon={<Leaf />} title="A lighter footprint" body="Travel thoughtfully and help local communities thrive." />
          </div>
        </div>
      </section>
      <section className="host-cta container">
        <Image src="https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1600&q=85" alt="Warm wooden mountain cottage" />
        <div className="host-cta-shade" /><div className="host-cta-copy"><p className="eyebrow">HAVE A HOME IN THE HILLS?</p><h2>Let the world<br />feel at home here.</h2><p>Share your corner of Uttarakhand with travellers who care.</p><Link to="/admin" className="button button-cream">Become a host <ArrowRight size={16} /></Link></div>
      </section>
    </>
  )
}

function Feature({ icon, title, body }: { icon: React.ReactNode; title: string; body: string }) {
  return <div className="feature-row"><span>{icon}</span><div><h3>{title}</h3><p>{body}</p></div></div>
}

function HomestayCard({ stay }: { stay: Homestay }) {
  const [saved, setSaved] = useState(false)
  const location = useLocation()
  const detailUrl = `/homestay/${stay.id}${location.search}`
  return <article className="stay-card">
    <Link to={detailUrl} className="stay-image-wrap"><Image src={stay.images[0]} alt={stay.name} className="stay-image" /><span className="stay-type">{stay.type}</span></Link>
    <button className={`save-button ${saved ? 'saved' : ''}`} onClick={() => setSaved(!saved)} aria-label={saved ? 'Remove from saved stays' : 'Save stay'}><Heart size={17} fill={saved ? 'currentColor' : 'none'} /></button>
    <div className="stay-card-content"><div className="stay-location"><MapPin size={13} /> {stay.destination}, Uttarakhand <Rating rating={stay.rating} /></div><Link to={detailUrl} className="stay-title">{stay.name}</Link><p className="stay-blurb">{stay.capacity} guests · {stay.amenities.slice(0, 2).join(' · ')}</p><div className="stay-card-bottom"><span><strong>{inr(stay.price)}</strong> <small>/ night</small></span><Link to={detailUrl} aria-label={`View ${stay.name}`}><ArrowUpRight size={17} /></Link></div></div>
  </article>
}

function Explore() {
  const [query, setQuery] = useSearchParams()
  const { properties } = useApp()
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [destination, setDestination] = useState(query.get('destination') || '')
  const [maxPrice, setMaxPrice] = useState('')
  const [minRating, setMinRating] = useState('')
  const [guests, setGuests] = useState(query.get('guests') || '')
  const [type, setType] = useState('')
  const [sort, setSort] = useState('recommended')
  const [term, setTerm] = useState(query.get('destination') || '')
  const filtered = useMemo(() => {
    let stays = properties.filter((stay) => {
      const locationMatch = `${stay.destination} ${stay.name}`.toLowerCase().includes(term.trim().toLowerCase()) && (!destination || stay.destination.toLowerCase().includes(destination.toLowerCase()))
      return locationMatch && (!maxPrice || stay.price <= Number(maxPrice)) && (!minRating || stay.rating >= Number(minRating)) && (!guests || stay.capacity >= Number(guests)) && (!type || stay.type === type)
    })
    if (sort === 'price-low') stays = stays.sort((a, b) => a.price - b.price)
    if (sort === 'price-high') stays = stays.sort((a, b) => b.price - a.price)
    if (sort === 'rating') stays = stays.sort((a, b) => b.rating - a.rating)
    return stays
  }, [properties, term, destination, maxPrice, minRating, guests, type, sort])
  const clear = () => { setDestination(''); setMaxPrice(''); setMinRating(''); setGuests(''); setType(''); setTerm(''); setQuery({}) }
  return <div className="page-wrap container">
    <div className="page-heading explore-heading"><div><p className="eyebrow">YOUR NEXT GOOD MORNING</p><h1>Find your stay<br /><em>in the hills.</em></h1><p>Handpicked local homes across Uttarakhand, made for going a little slower.</p></div><div className="heading-stamp"><Leaf size={19} /><span>Locally hosted<br />with care</span></div></div>
    <div className="explore-toolbar"><label className="explore-search"><Search size={19} /><input value={term} onChange={(e) => setTerm(e.target.value)} placeholder="Search a place or a stay" /></label><button className="button button-outline filter-toggle" onClick={() => setFiltersOpen(!filtersOpen)}><SlidersHorizontal size={17} /> Filters <span>{[destination, maxPrice, minRating, guests, type].filter(Boolean).length || ''}</span></button><label className="sort-control">Sort by <select value={sort} onChange={(e) => setSort(e.target.value)}><option value="recommended">Recommended</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="rating">Highest rated</option></select><ChevronDown size={15} /></label></div>
    <div className="explore-layout">
      <aside className={`filter-panel ${filtersOpen ? 'filter-open' : ''}`}><div className="filter-title"><h3>Filter stays</h3><button onClick={clear}>Clear all</button></div><FilterLabel title="Destination"><select value={destination} onChange={(e) => setDestination(e.target.value)}><option value="">All Uttarakhand</option>{[...new Set(properties.map((stay) => stay.destination))].sort().map((place) => <option key={place}>{place}</option>)}</select></FilterLabel><FilterLabel title="Guests"><select value={guests} onChange={(e) => setGuests(e.target.value)}><option value="">Any group size</option>{[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n}+ guests</option>)}</select></FilterLabel><FilterLabel title="Maximum price per night"><div className="price-input"><span>₹</span><input type="number" min="0" placeholder="Any price" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} /></div></FilterLabel><FilterLabel title="Property type"><select value={type} onChange={(e) => setType(e.target.value)}><option value="">Any type</option>{propertyTypes.map((option) => <option key={option}>{option}</option>)}</select></FilterLabel><FilterLabel title="Guest rating"><select value={minRating} onChange={(e) => setMinRating(e.target.value)}><option value="">Any rating</option><option value="4.5">4.5+ excellent</option><option value="4">4.0+ very good</option><option value="3.5">3.5+ good</option></select></FilterLabel><button className="button button-green filter-done" onClick={() => setFiltersOpen(false)}>Show {filtered.length} stays</button></aside>
      <section className="results-section"><div className="results-top"><span><b>{filtered.length}</b> {filtered.length === 1 ? 'stay' : 'stays'} to fall for</span><span>Across the hills of Uttarakhand</span></div>{filtered.length ? <div className="stay-grid explore-grid">{filtered.map((stay) => <HomestayCard stay={stay} key={stay.id} />)}</div> : <div className="empty-state"><span><Mountain size={28} /></span><h3>No stays found just yet</h3><p>Try a different destination or clear a filter to see more places.</p><button className="button button-green" onClick={clear}>Clear filters</button></div>}</section>
    </div>
  </div>
}

function FilterLabel({ title, children }: { title: string; children: React.ReactNode }) {
  return <label className="filter-field"><span>{title}</span>{children}</label>
}

function HomestayDetails() {
  const { id } = useParams()
  const { properties } = useApp()
  const location = useLocation()
  const stay = properties.find((property) => property.id === id)
  const [galleryOpen, setGalleryOpen] = useState(false)
  const [activePhoto, setActivePhoto] = useState(0)
  const [checkIn, setCheckIn] = useState(() => new URLSearchParams(location.search).get('checkIn') || '')
  const [checkOut, setCheckOut] = useState(() => new URLSearchParams(location.search).get('checkOut') || '')
  const [guests, setGuests] = useState(() => Number(new URLSearchParams(location.search).get('guests')) || 2)
  const navigate = useNavigate()
  if (!stay) return <NotFound />
  const nights = nightsBetween(checkIn, checkOut)
  return <div className="detail-page container">
    <div className="breadcrumb"><Link to="/explore">Explore stays</Link><ChevronRight size={14} /><span>{stay.destination}</span><ChevronRight size={14} /><span>{stay.name}</span></div>
    <div className="detail-title-row"><div><p className="eyebrow">{stay.type.toUpperCase()} · {stay.destination.toUpperCase()}</p><h1>{stay.name}</h1><p className="detail-location"><MapPin size={16} /> {stay.destination}, Uttarakhand <span>·</span><Rating rating={stay.rating} count={stay.reviewCount} /></p></div><button className="share-button" onClick={() => { navigator.clipboard?.writeText(window.location.href); }}>↗ &nbsp;Share</button></div>
    <div className="photo-gallery">
      <button className="gallery-main" onClick={() => { setActivePhoto(0); setGalleryOpen(true) }}><Image src={stay.images[0]} alt={`${stay.name} exterior`} /></button>
      {stay.images.slice(1, 4).map((image, index) => <button className="gallery-small" key={image} onClick={() => { setActivePhoto(index + 1); setGalleryOpen(true) }}><Image src={image} alt={`${stay.name} view ${index + 2}`} /></button>)}
      <button className="gallery-all" onClick={() => { setActivePhoto(0); setGalleryOpen(true) }}>View all photos <ArrowUpRight size={16} /></button>
    </div>
    <div className="detail-columns">
      <div className="detail-main">
        <div className="host-summary"><div><h2>A lovely home in {stay.destination}</h2><p>{stay.capacity} guests <span>·</span> Hosted by {stay.host}</p></div><span className="host-avatar">{stay.host.split(' ').map((part) => part[0]).join('').slice(0, 2)}</span></div>
        <div className="detail-divider" />
        <div className="host-note"><span className="detail-icon"><House /></span><div><h3>A warm welcome from {stay.host.split(' ')[0]}</h3><p>Local hosts who love sharing their corner of Uttarakhand with thoughtful travellers.</p></div></div>
        <div className="detail-divider" />
        <div className="description"><p>{stay.description}</p><p>Settle into the rhythm of the hills. Whether you’re here for a few days of fresh air or a longer escape, this home is a comfortable base to explore, rest, and feel a little more connected to the place.</p></div>
        <div className="detail-divider" />
        <section className="amenities"><h2>What this place offers</h2><div className="amenity-grid">{stay.amenities.map((amenity) => <div key={amenity}><span className="amenity-icon">{amenity.includes('Wi-Fi') ? <Wifi /> : amenity.includes('Parking') ? <ParkingCircle /> : amenity.includes('Breakfast') ? <UtensilsCrossed /> : amenity.includes('view') || amenity.includes('Lake') ? <Mountain /> : amenity.includes('Heating') ? <Flame /> : <Check />}</span>{amenity}</div>)}</div></section>
        <div className="detail-divider" />
        <section className="location-section"><h2>Find us in {stay.destination}</h2><p>A peaceful spot in Uttarakhand, with local trails and town favourites nearby.</p><div className="map-panel"><div className="map-lines" /><span className="map-pin"><MapPin size={21} fill="currentColor" /></span><span className="map-label">{stay.destination}<small>Uttarakhand, India</small></span></div></section>
        <div className="detail-divider" />
        <section className="reviews-section"><h2><Star size={20} fill="currentColor" /> {stay.rating.toFixed(1)} <span>· {stay.reviewCount} thoughtful reviews</span></h2><div className="review-grid">{stay.reviews.slice(0, 4).map((review) => <article className="review-card" key={review.author}><div className="review-author"><span className="review-avatar">{review.author.split(' ').map((part) => part[0]).join('')}</span><div><b>{review.author}</b><small>{review.date}</small></div></div><Rating rating={review.rating} /><p>{review.text}</p></article>)}</div></section>
      </div>
      <aside className="booking-card"><div className="booking-price"><strong>{inr(stay.price)}</strong> <span>/ night</span><Rating rating={stay.rating} /></div><div className="booking-date-grid"><label>CHECK-IN<input type="date" min={today} value={checkIn} onChange={(e) => setCheckIn(e.target.value)} /></label><label>CHECK-OUT<input type="date" min={checkIn || today} value={checkOut} onChange={(e) => setCheckOut(e.target.value)} /></label></div><label className="booking-guests">GUESTS<select value={guests} onChange={(e) => setGuests(Number(e.target.value))}>{Array.from({ length: stay.capacity }, (_, i) => i + 1).map((n) => <option value={n} key={n}>{n} {n === 1 ? 'guest' : 'guests'}</option>)}</select></label><button className="button button-green reserve-button" onClick={() => navigate(`/booking/${stay.id}`, { state: { checkIn, checkOut, guests } })}>Reserve this stay <ArrowRight size={17} /></button><small className="no-charge">Demo booking · No payment required</small>{nights > 0 && <div className="price-breakdown"><span>{inr(stay.price)} × {nights} nights</span><b>{inr(stay.price * nights)}</b><span>Taxes & fees</span><b>Included</b><div /><strong>Total</strong><strong>{inr(stay.price * nights)}</strong></div>}</aside>
    </div>
    {galleryOpen && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo gallery"><button className="lightbox-close" onClick={() => setGalleryOpen(false)} aria-label="Close gallery"><X /></button><button className="lightbox-arrow prev" onClick={() => setActivePhoto((activePhoto + stay.images.length - 1) % stay.images.length)} aria-label="Previous photo"><ChevronLeft /></button><Image src={stay.images[activePhoto]} alt={`${stay.name}, photo ${activePhoto + 1}`} /><button className="lightbox-arrow next" onClick={() => setActivePhoto((activePhoto + 1) % stay.images.length)} aria-label="Next photo"><ChevronRight /></button><span>{activePhoto + 1} / {stay.images.length}</span></div>}
  </div>
}

function BookingPage() {
  const { id } = useParams()
  const { properties, notify, user } = useApp()
  const stay = properties.find((property) => property.id === id)
  const location = useLocation()
  const navigate = useNavigate()
  const initial = (location.state || {}) as Partial<SearchCriteria>
  const [form, setForm] = useState({ guestName: user?.name || '', email: user?.email || '', phone: '', checkIn: initial.checkIn || '', checkOut: initial.checkOut || '', guests: initial.guests || 2, requests: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [confirmed, setConfirmed] = useState<Booking | null>(null)
  if (!stay) return <NotFound />
  const nights = nightsBetween(form.checkIn, form.checkOut)
  const total = nights * stay.price
  const update = (key: keyof typeof form, value: string | number) => setForm((current) => ({ ...current, [key]: value }))
  const submit = (event: FormEvent) => {
    event.preventDefault()
    const nextErrors: Record<string, string> = {}
    if (!form.guestName.trim()) nextErrors.guestName = 'Please enter the guest’s full name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = 'Enter a valid email address.'
    const phoneDigits = form.phone.replace(/\D/g, '')
    if (!/^[+]?[\d\s()-]+$/.test(form.phone.trim()) || phoneDigits.length < 10 || phoneDigits.length > 15) nextErrors.phone = 'Enter a valid phone number (10–15 digits).'
    if (!form.checkIn || form.checkIn < today) nextErrors.checkIn = 'Choose a check-in date from today onwards.'
    if (!form.checkOut || form.checkOut <= form.checkIn) nextErrors.checkOut = 'Check-out must be after check-in.'
    if (form.guests > stay.capacity) nextErrors.guests = `This stay can host up to ${stay.capacity} guests.`
    if (form.guests < 1) nextErrors.guests = 'At least one guest is required.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return
    const booking: Booking = { ...form, id: `PHS-${crypto.randomUUID().toUpperCase()}`, propertyId: stay.id, total, status: 'Confirmed', createdAt: new Date().toISOString() }
    saveBookings([booking, ...getBookings()])
    setConfirmed(booking)
    notify('Your demo booking is confirmed.')
  }
  return <div className="container page-wrap booking-page">
    <div className="breadcrumb"><Link to={`/homestay/${stay.id}`}>{stay.name}</Link><ChevronRight size={14} /><span>Demo booking</span></div>
    <div className="page-heading compact-heading"><p className="eyebrow">A FEW DETAILS, THEN YOU’RE SET</p><h1>Plan your <em>stay.</em></h1><p>Complete this demo form to save your booking details on this device.</p></div>
    <div className="booking-layout"><form className="form-card booking-form" onSubmit={submit} noValidate>
      <h2>Your details</h2><p className="form-intro">We’ll use these details for your demo reservation.</p>
      <div className="field"><label htmlFor="guestName">Full name</label><input id="guestName" value={form.guestName} onChange={(e) => update('guestName', e.target.value)} placeholder="e.g. Ananya Sharma" />{errors.guestName && <small className="field-error">{errors.guestName}</small>}</div>
      <div className="form-row"><div className="field"><label htmlFor="email">Email address</label><input id="email" type="email" value={form.email} onChange={(e) => update('email', e.target.value)} placeholder="you@example.com" />{errors.email && <small className="field-error">{errors.email}</small>}</div><div className="field"><label htmlFor="phone">Phone number</label><input id="phone" type="tel" value={form.phone} onChange={(e) => update('phone', e.target.value)} placeholder="+91 98765 43210" />{errors.phone && <small className="field-error">{errors.phone}</small>}</div></div>
      <div className="form-row"><div className="field"><label htmlFor="check-in">Check-in</label><input id="check-in" type="date" min={today} value={form.checkIn} onChange={(e) => update('checkIn', e.target.value)} />{errors.checkIn && <small className="field-error">{errors.checkIn}</small>}</div><div className="field"><label htmlFor="check-out">Check-out</label><input id="check-out" type="date" min={form.checkIn || today} value={form.checkOut} onChange={(e) => update('checkOut', e.target.value)} />{errors.checkOut && <small className="field-error">{errors.checkOut}</small>}</div></div>
      <div className="field"><label htmlFor="guests">Number of guests</label><select id="guests" value={form.guests} onChange={(e) => update('guests', Number(e.target.value))}>{Array.from({ length: Math.max(stay.capacity, 6) }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{n} {n === 1 ? 'guest' : 'guests'}</option>)}</select>{errors.guests && <small className="field-error">{errors.guests}</small>}</div>
      <div className="field"><label htmlFor="requests">Special requests <span>(optional)</span></label><textarea id="requests" rows={3} value={form.requests} onChange={(e) => update('requests', e.target.value)} placeholder="Anything you’d like your host to know?" /></div>
      <div className="demo-disclaimer"><ShieldCheck size={17} /><span><b>Demo experience</b><br />No payment is collected and no real reservation is made.</span></div>
      <button className="button button-green full-button" type="submit">Confirm demo booking <ArrowRight size={17} /></button>
    </form><aside className="booking-summary"><div className="summary-stay"><Image src={stay.images[0]} alt={stay.name} /><div><span>{stay.type} · {stay.destination}</span><b>{stay.name}</b><Rating rating={stay.rating} count={stay.reviewCount} /></div></div><div className="summary-divider" /><h3>Your price summary</h3><div className="summary-line"><span>{inr(stay.price)} × {nights || '—'} {nights === 1 ? 'night' : 'nights'}</span><b>{nights ? inr(total) : '—'}</b></div><div className="summary-line"><span>Taxes & service fees</span><b>Included</b></div><div className="summary-divider" /><div className="summary-line summary-total"><strong>Total</strong><strong>{nights ? inr(total) : '—'}</strong></div><p className="summary-note">Prices shown in Indian Rupees (INR).</p></aside></div>
    {confirmed && <BookingConfirmation booking={confirmed} stay={stay} onClose={() => { setConfirmed(null); navigate('/my-bookings') }} />}
  </div>
}

function BookingConfirmation({ booking, stay, onClose }: { booking: Booking; stay: Homestay; onClose: () => void }) {
  return <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="confirmation-title"><div className="confirmation-modal"><button className="modal-close" onClick={onClose} aria-label="Close"><X /></button><div className="confirmation-mark"><Check size={29} /></div><p className="eyebrow">ALL SET FOR THE HILLS</p><h2 id="confirmation-title">Your demo booking<br /><em>is saved.</em></h2><p className="confirmation-copy">We’ve saved the details on this device. This is a demo only — no real reservation or payment was made.</p><div className="confirmation-details"><span>Booking reference</span><b>{booking.id}</b><span>Your stay</span><b>{stay.name} · {stay.destination}</b><span>Dates</span><b>{formatDate(booking.checkIn)} — {formatDate(booking.checkOut)}</b><span>Total</span><b>{inr(booking.total)}</b></div><button className="button button-green full-button" onClick={onClose}>View my bookings <ArrowRight size={17} /></button></div></div>
}

function AuthPage({ mode }: { mode: 'login' | 'register' }) {
  const isRegister = mode === 'register'
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const { setUser, notify } = useApp()
  const navigate = useNavigate()
  const submit = (event: FormEvent) => {
    event.preventDefault()
    setError('')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError('Please enter a valid email address.')
    if (password.length < 6) return setError('Your password must be at least 6 characters.')
    const users = getUsers()
    if (isRegister) {
      if (!name.trim()) return setError('Please enter your full name.')
      if (password !== confirm) return setError('Your passwords don’t match.')
      if (users.some((item) => item.email.toLowerCase() === email.toLowerCase())) return setError('An account with this email already exists.')
      const user = { name: name.trim(), email: email.trim(), password }
      saveUsers([...users, user])
      setUser(user)
      notify('Welcome to PahadiStay — your demo account is ready.')
    } else {
      const user = users.find((item) => item.email.toLowerCase() === email.toLowerCase() && item.password === password)
      if (!user) return setError('We couldn’t find an account with those details.')
      setUser(user)
      notify(`Welcome back, ${user.name.split(' ')[0]}.`)
    }
    navigate('/')
  }
  return <div className="auth-page container"><div className="auth-image"><Image src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1300&q=85" alt="Peaceful alpine valley" /><div><p className="eyebrow">A DIFFERENT KIND OF GETAWAY</p><h2>Come for the<br /><em>mountains.</em><br />Stay for the feeling.</h2></div><span>UTTARAKHAND, INDIA</span></div><div className="auth-form-side"><div className="auth-form-wrap"><p className="eyebrow">{isRegister ? 'JOIN OUR LITTLE COMMUNITY' : 'WELCOME BACK'}</p><h1>{isRegister ? <>Make yourself<br /><em>at home.</em></> : <>Good to see<br /><em>you again.</em></>}</h1><p className="auth-subtitle">{isRegister ? 'Create a demo account to keep your trips together.' : 'Log in to revisit your saved trips and plans.'}</p><form className="auth-form" onSubmit={submit} noValidate>{isRegister && <div className="field"><label htmlFor="name">Your name</label><input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" autoComplete="name" /></div>}<div className="field"><label htmlFor="auth-email">Email address</label><input id="auth-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" /></div><div className="field"><label htmlFor="auth-password">Password</label><div className="password-input"><input id="auth-password" type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 6 characters" autoComplete={isRegister ? 'new-password' : 'current-password'} /><button type="button" onClick={() => setShowPassword(!showPassword)}>{showPassword ? 'Hide' : 'Show'}</button></div></div>{isRegister && <div className="field"><label htmlFor="confirm-password">Confirm password</label><input id="confirm-password" type={showPassword ? 'text' : 'password'} value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Enter your password again" /></div>}{error && <div className="form-error"><X size={16} />{error}</div>}<button className="button button-green full-button">{isRegister ? 'Create demo account' : 'Log in'} <ArrowRight size={17} /></button></form><p className="auth-switch">{isRegister ? 'Already have an account?' : 'New to PahadiStay?'} <Link to={isRegister ? '/login' : '/register'}>{isRegister ? 'Log in' : 'Create an account'}</Link></p><div className="demo-disclaimer"><ShieldCheck size={17} /><span>Demo authentication is stored locally in your browser and is not production-grade security.</span></div></div></div></div>
}

function MyBookings() {
  const { user, notify } = useApp()
  const [bookings, setBookings] = useState<Booking[]>(() => getBookings())
  const [showPast, setShowPast] = useState(false)
  const [pendingCancel, setPendingCancel] = useState<Booking | null>(null)
  const properties = getAllProperties()
  const visible = bookings.filter((booking) => !user || booking.email.toLowerCase() === user.email.toLowerCase())
  const upcoming = visible.filter((booking) => booking.status === 'Confirmed' && booking.checkOut >= today)
  const past = visible.filter((booking) => booking.status === 'Completed' || booking.checkOut < today || booking.status === 'Cancelled')
  const cancel = (booking: Booking) => {
    const updated = bookings.map((item) => item.id === booking.id ? { ...item, status: 'Cancelled' as const } : item)
    setBookings(updated)
    saveBookings(updated)
    setPendingCancel(null)
    notify('Demo booking cancelled.')
  }
  const renderBooking = (booking: Booking) => {
    const stay = properties.find((property) => property.id === booking.propertyId)
    return <article className="trip-card" key={booking.id}><Image src={stay?.images[0] || imageFallback} alt={stay?.name || 'Homestay'} /><div className="trip-info"><div className="trip-info-top"><span className={`status status-${booking.status.toLowerCase()}`}>{booking.status}</span><span className="booking-id">{booking.id}</span></div><h3>{stay?.name || 'Homestay'}</h3><p><MapPin size={14} /> {stay?.destination || 'Uttarakhand'}, Uttarakhand</p><div className="trip-meta"><span><CalendarDays size={15} /> {formatDate(booking.checkIn)} — {formatDate(booking.checkOut)}</span><span><Users size={15} /> {booking.guests} guests</span></div></div><div className="trip-price"><b>{inr(booking.total)}</b><small>Total · demo only</small>{booking.status === 'Confirmed' && booking.checkOut >= today && <button className="text-button cancel-booking" onClick={() => setPendingCancel(booking)}>Cancel booking</button>}</div></article>
  }
  return <><div className="container page-wrap trips-page"><div className="page-heading compact-heading"><p className="eyebrow">YOUR HILL-TIME, ALL IN ONE PLACE</p><h1>{user ? <>Hello, <em>{user.name.split(' ')[0]}.</em></> : <>Your saved <em>trips.</em></>}</h1><p>Demo bookings are kept on this device so you can pick up where you left off.</p></div><div className="trip-stats"><div><span>{visible.length}</span><small>Total bookings</small></div><div><span>{upcoming.length}</span><small>Upcoming</small></div><div><span>{past.length}</span><small>Past or cancelled</small></div></div>{visible.length === 0 ? <div className="empty-state trips-empty"><span><Compass size={29} /></span><h3>Nothing on the calendar yet</h3><p>Your next favourite place is out there. Let’s find it.</p><Link to="/explore" className="button button-green">Explore stays <ArrowRight size={17} /></Link></div> : <><section className="trip-section"><div className="trip-section-heading"><h2>Coming up</h2><span>{upcoming.length} {upcoming.length === 1 ? 'trip' : 'trips'}</span></div>{upcoming.length ? <div className="trip-list">{upcoming.map(renderBooking)}</div> : <p className="muted-copy">No upcoming trips booked — yet.</p>}</section>{past.length > 0 && <section className="trip-section"><button className="trip-section-heading past-toggle" onClick={() => setShowPast(!showPast)}><h2>Past & cancelled</h2><span>{past.length} trips <ChevronDown className={showPast ? 'rotate-icon' : ''} size={17} /></span></button>{showPast && <div className="trip-list">{past.map(renderBooking)}</div>}</section>}</>}</div>{pendingCancel && <ConfirmDialog title="Cancel this demo booking?" message={`Booking ${pendingCancel.id} will be marked as cancelled on this device.`} confirmLabel="Cancel booking" onConfirm={() => cancel(pendingCancel)} onClose={() => setPendingCancel(null)} />}</>
}

function About() {
  return <div className="about-page"><section className="about-hero"><Image src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2200&q=90" alt="Mountain peaks of Uttarakhand" /><div className="about-hero-overlay" /><div className="container about-hero-copy"><p className="eyebrow">A NOTE FROM THE HILLS</p><h1>Come closer<br />to <em>Uttarakhand.</em></h1><p>Not just to see it. To feel it, share a table, and leave a little lighter.</p></div></section><section className="container about-story"><div><p className="eyebrow">OUR STORY</p><h2>A place to stay.<br /><em>A way to belong.</em></h2></div><div><p>PahadiStay began with a simple idea: travel feels different when the people who call a place home are part of your journey. We bring together locally owned stays and travellers looking for something more meaningful than a room key.</p><p>From quiet Kumaoni villages to the forest paths of Garhwal, we help you find a thoughtful place to land — and the local stories, flavours, and experiences that make Uttarakhand unforgettable.</p><Link className="under-link" to="/explore">Find your stay <ArrowRight size={16} /></Link></div></section><section className="about-values"><div className="container"><p className="eyebrow">WHAT WE BELIEVE IN</p><h2>Good travel leaves<br /><em>something good behind.</em></h2><div className="values-grid"><Feature icon={<House />} title="Local homes, local livelihoods" body="Supporting hosts and families who make these places what they are." /><Feature icon={<Leaf />} title="Travel with care" body="Encouraging responsible tourism that respects nature and local culture." /><Feature icon={<Compass />} title="Room for discovery" body="Helping travellers find the hidden places beyond the familiar route." /></div></div></section><section className="about-bottom container"><h2>The mountains are calling.<br /><em>We saved you a seat.</em></h2><Link to="/explore" className="button button-green">Explore Uttarakhand <ArrowRight size={17} /></Link></section></div>
}

function Contact() {
  const { notify } = useApp()
  const [sent, setSent] = useState(false)
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const email = String(data.get('email') || '')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      notify('Please enter a valid email address.', 'error')
      return
    }
    setSent(true)
    event.currentTarget.reset()
    notify('Thanks for reaching out. Your demo message is ready.')
  }
  return <div className="container page-wrap contact-page"><div className="contact-intro"><p className="eyebrow">WE’RE JUST A NOTE AWAY</p><h1>Let’s talk<br /><em>about the hills.</em></h1><p>Questions about a stay, a place, or how PahadiStay works? We’d love to hear from you.</p><div className="contact-detail"><span><Mail size={18} /></span><div><small>WRITE TO US</small><b>hello@pahadistay.in</b></div></div><div className="contact-detail"><span><MapPin size={18} /></span><div><small>ROOTED IN</small><b>Uttarakhand, India</b></div></div></div><form className="form-card contact-form" onSubmit={submit}><p className="eyebrow">SEND A MESSAGE</p><h2>We’re listening.</h2><div className="field"><label htmlFor="contact-name">Your name</label><input id="contact-name" name="name" required placeholder="Full name" /></div><div className="field"><label htmlFor="contact-email">Email address</label><input id="contact-email" name="email" type="email" required placeholder="you@example.com" /></div><div className="field"><label htmlFor="subject">Subject</label><input id="subject" name="subject" required placeholder="How can we help?" /></div><div className="field"><label htmlFor="message">Your message</label><textarea id="message" name="message" rows={5} required placeholder="Tell us a little more..." /></div><button className="button button-green full-button">Send your note <ArrowRight size={17} /></button>{sent && <p className="sent-note"><CircleCheck size={16} /> Thanks — we’ve got your message.</p>}<small className="form-footnote">Demo form only. Nothing is sent to an email service.</small></form></div>
}

type PropertyDraft = Pick<Homestay, 'name' | 'destination' | 'price' | 'capacity' | 'type'>
const emptyDraft: PropertyDraft = { name: '', destination: '', price: 2400, capacity: 4, type: 'Homestay' }

function Admin() {
  const { properties, refreshProperties, notify } = useApp()
  const [bookings, setBookings] = useState<Booking[]>(() => getBookings())
  const [draft, setDraft] = useState<PropertyDraft>(emptyDraft)
  const [editing, setEditing] = useState<string | null>(null)
  const [formOpen, setFormOpen] = useState(false)
  const [pendingDelete, setPendingDelete] = useState<Homestay | null>(null)
  const customProperties = properties.filter((property) => !homestays.some((sample) => sample.id === property.id))
  const users = getUsers()
  const revenue = bookings.filter((booking) => booking.status !== 'Cancelled').reduce((sum, booking) => sum + booking.total, 0)
  const saveProperty = (event: FormEvent) => {
    event.preventDefault()
    if (!draft.name.trim() || !draft.destination.trim() || draft.price < 500 || draft.capacity < 1) {
      notify('Add a name, destination, a price above ₹500, and guest capacity.', 'error')
      return
    }
    const currentCustom = properties.filter((property) => !homestays.some((sample) => sample.id === property.id))
    if (editing) {
      const target = currentCustom.find((property) => property.id === editing)
      if (!target) return
      const updated = currentCustom.map((property) => property.id === editing ? { ...property, ...draft } : property)
      saveCustomProperties(updated)
      notify('Homestay details updated.')
    } else {
      const property: Homestay = {
        ...draft, id: `host-${crypto.randomUUID()}`, description: `A welcoming locally hosted stay in ${draft.destination}, Uttarakhand. Settle in, slow down, and discover the hills with a host who knows them best.`,
        rating: 4.8, reviewCount: 0, host: 'PahadiStay Host', amenities: ['Mountain view', 'Wi-Fi', 'Hot water', 'Breakfast'],
        images: [imageFallback, homestays[0].images[1], homestays[0].images[2]], reviews: [],
      }
      saveCustomProperties([...currentCustom, property])
      notify('Your demo homestay has been added.')
    }
    refreshProperties()
    setDraft(emptyDraft)
    setEditing(null)
    setFormOpen(false)
  }
  const beginEdit = (stay: Homestay) => {
    setDraft({ name: stay.name, destination: stay.destination, price: stay.price, capacity: stay.capacity, type: stay.type })
    setEditing(stay.id)
    setFormOpen(true)
    document.getElementById('property-editor')?.scrollIntoView({ behavior: 'smooth' })
  }
  const deleteProperty = (stay: Homestay) => {
    saveCustomProperties(customProperties.filter((property) => property.id !== stay.id))
    refreshProperties()
    setPendingDelete(null)
    notify('Demo property removed.')
  }
  const updateStatus = (booking: Booking, status: Booking['status']) => {
    const updated = bookings.map((item) => item.id === booking.id ? { ...item, status } : item)
    setBookings(updated)
    saveBookings(updated)
    notify(`Booking ${booking.id} marked ${status.toLowerCase()}.`)
  }
  return <div className="container page-wrap admin-page"><div className="admin-heading"><div><p className="eyebrow">PAHADISTAY HOST SPACE · DEMO</p><h1>Your host <em>dashboard.</em></h1><p>A local-only preview of your property and booking management tools.</p></div><span className="admin-demo-badge"><ShieldCheck size={16} /> Demo admin</span></div><div className="admin-stats"><Stat icon={<House />} label="Total properties" value={properties.length} /><Stat icon={<CalendarDays />} label="Total bookings" value={bookings.length} /><Stat icon={<Users />} label="Demo users" value={users.length} /><Stat icon={<span className="rupee-icon">₹</span>} label="Demo revenue" value={inr(revenue)} /></div>
    <section className="admin-section"><div className="admin-section-heading"><div><p className="eyebrow">YOUR LISTINGS</p><h2>Property management</h2></div><button className="button button-green" onClick={() => { setDraft(emptyDraft); setEditing(null); setFormOpen(!formOpen) }}><Plus size={17} /> Add a stay</button></div>
      {formOpen && <form id="property-editor" className="property-editor" onSubmit={saveProperty}><div className="editor-title"><h3>{editing ? 'Edit your homestay' : 'Add a new homestay'}</h3><button type="button" className="icon-button" onClick={() => setFormOpen(false)} aria-label="Close form"><X size={18} /></button></div><div className="form-row"><div className="field"><label htmlFor="property-name">Property name</label><input id="property-name" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} placeholder="e.g. The Cedar House" required /></div><div className="field"><label htmlFor="property-destination">Destination</label><input id="property-destination" value={draft.destination} onChange={(e) => setDraft({ ...draft, destination: e.target.value })} placeholder="e.g. Almora" required /></div></div><div className="form-row editor-row"><div className="field"><label htmlFor="property-price">Price per night (₹)</label><input id="property-price" type="number" min="500" value={draft.price} onChange={(e) => setDraft({ ...draft, price: Number(e.target.value) })} required /></div><div className="field"><label htmlFor="property-capacity">Guest capacity</label><input id="property-capacity" type="number" min="1" max="30" value={draft.capacity} onChange={(e) => setDraft({ ...draft, capacity: Number(e.target.value) })} required /></div><div className="field"><label htmlFor="property-type">Property type</label><select id="property-type" value={draft.type} onChange={(e) => setDraft({ ...draft, type: e.target.value as PropertyType })}>{propertyTypes.map((value) => <option key={value}>{value}</option>)}</select></div></div><div className="editor-actions"><button type="button" className="button button-outline" onClick={() => { setFormOpen(false); setEditing(null) }}>Cancel</button><button className="button button-green">{editing ? 'Save changes' : 'Add property'} <ArrowRight size={16} /></button></div></form>}
      <div className="admin-property-list">{properties.map((stay) => <div className="admin-property-row" key={stay.id}><Image src={stay.images[0]} alt={stay.name} /><div className="admin-property-name"><b>{stay.name}</b><span>{stay.destination} · {stay.type}</span></div><div className="admin-property-price"><b>{inr(stay.price)}</b><small>per night</small></div>{customProperties.some((property) => property.id === stay.id) ? <div className="admin-row-actions"><button className="icon-button" onClick={() => beginEdit(stay)} aria-label={`Edit ${stay.name}`}><Pencil size={16} /></button><button className="icon-button danger-icon" onClick={() => setPendingDelete(stay)} aria-label={`Delete ${stay.name}`}><Trash2 size={16} /></button></div> : <span className="sample-label">Sample listing</span>}</div>)}</div>
      <p className="admin-hint">Sample listings are read-only; properties you add here are stored in this browser.</p>
    </section>
    <section className="admin-section"><div className="admin-section-heading"><div><p className="eyebrow">RESERVATION OVERVIEW</p><h2>Recent bookings</h2></div><span className="table-count">{bookings.length} total</span></div>{bookings.length ? <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Reference</th><th>Guest</th><th>Stay</th><th>Dates</th><th>Total</th><th>Status</th></tr></thead><tbody>{bookings.slice(0, 8).map((booking) => <tr key={booking.id}><td className="table-booking-id">{booking.id}</td><td>{booking.guestName}<small>{booking.email}</small></td><td>{properties.find((property) => property.id === booking.propertyId)?.name || 'Homestay'}</td><td>{formatDate(booking.checkIn)}<small>to {formatDate(booking.checkOut)}</small></td><td>{inr(booking.total)}</td><td><select className={`table-status status-${booking.status.toLowerCase()}`} aria-label={`Update status for ${booking.id}`} value={booking.status} onChange={(e) => updateStatus(booking, e.target.value as Booking['status'])}><option>Confirmed</option><option>Completed</option><option>Cancelled</option></select></td></tr>)}</tbody></table></div> : <div className="admin-empty">New demo bookings will appear here.</div>}</section>
    <p className="admin-disclaimer"><ShieldCheck size={16} /> This is a demonstration dashboard. Changes are saved only in your browser and are not shared with a real business.</p>
    {pendingDelete && <ConfirmDialog title="Remove this demo listing?" message={`${pendingDelete.name} will be removed from this browser’s listings.`} confirmLabel="Remove listing" onConfirm={() => deleteProperty(pendingDelete)} onClose={() => setPendingDelete(null)} />}
  </div>
}

function ConfirmDialog({ title, message, confirmLabel, onConfirm, onClose }: { title: string; message: string; confirmLabel: string; onConfirm: () => void; onClose: () => void }) {
  return <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="confirm-title"><div className="confirm-modal"><button className="modal-close" onClick={onClose} aria-label="Close dialog"><X /></button><span className="confirm-icon"><Info size={20} /></span><h2 id="confirm-title">{title}</h2><p>{message}</p><div className="confirm-actions"><button className="button button-outline" onClick={onClose}>Keep it</button><button className="button button-green" onClick={onConfirm}>{confirmLabel}</button></div></div></div>
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string | number }) {
  return <div className="stat-card"><span className="stat-icon">{icon}</span><div><small>{label}</small><b>{value}</b></div></div>
}

function NotFound() {
  return <div className="not-found container"><span>404 · OFF THE MAP</span><Mountain size={43} /><h1>This trail leads<br /><em>nowhere.</em></h1><p>Looks like this page wandered off. Let’s get you back to somewhere lovely.</p><Link className="button button-green" to="/">Back to home <ArrowRight size={16} /></Link></div>
}

export default App
