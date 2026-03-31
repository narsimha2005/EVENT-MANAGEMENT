import React, { useState, useEffect } from 'react';
import { eventAPI } from '../services/api';
import EventCard from '../components/EventCard';

const CATEGORIES = ['All','Music','Tech','Sports','Arts','Food','Business'];

const Events = () => {
  const [events,   setEvents]   = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery,    setSearchQuery]    = useState('');

  useEffect(() => { fetchEvents(); }, []);

  useEffect(() => {
    let result = events;
    if (activeCategory !== 'All') result = result.filter(e => e.category === activeCategory);
    if (searchQuery.trim()) result = result.filter(e =>
      e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.location.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFiltered(result);
  }, [events, activeCategory, searchQuery]);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const res = await eventAPI.getAll();
      setEvents(res.data);
    } catch {
      setError('Could not load events. Make sure the backend is running!');
    } finally {
      setLoading(false);
    }
  };

  const upcomingCount = events.filter(e => new Date(e.eventDate) > new Date()).length;
  const totalSeats    = events.reduce((acc,e) => acc + e.availableSeats, 0);

  return (
    <div className="page">
      <div className="hero-banner">
        <h1 className="hero-title">
          Discover <span className="gradient-text">Amazing</span> Events
        </h1>
        <p className="hero-sub">From concerts to conferences — book your next unforgettable experience.</p>
        <div className="hero-stats">
          <div><div className="stat-num">{events.length}</div><div className="stat-label">Total Events</div></div>
          <div><div className="stat-num">{upcomingCount}</div><div className="stat-label">Upcoming</div></div>
          <div><div className="stat-num">{totalSeats.toLocaleString()}</div><div className="stat-label">Seats Available</div></div>
        </div>
      </div>

      <div className="filter-bar">
        {CATEGORIES.map(cat => (
          <button key={cat}
            className={'filter-chip' + (activeCategory === cat ? ' active' : '')}
            onClick={() => setActiveCategory(cat)}
          >{cat}</button>
        ))}
        <input type="text" className="search-input" placeholder="Search events..."
          value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
          style={{marginLeft:'auto'}} />
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {loading && (
        <div style={{textAlign:'center',padding:'4rem',color:'var(--text-secondary)'}}>
          <div className="spinner" style={{margin:'0 auto 1rem'}} />
          Loading events...
        </div>
      )}

      {!loading && filtered.length > 0 && (
        <div className="events-grid">
          {filtered.map((event, idx) => <EventCard key={event.id} event={event} index={idx} />)}
        </div>
      )}

      {!loading && filtered.length === 0 && !error && (
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <div className="empty-title">No events found</div>
          <p>Try a different category or search term.</p>
          {events.length === 0 && (
            <p style={{marginTop:'1rem',fontSize:'.85rem',color:'var(--text-muted)'}}>
              No events in the database yet. Login as admin to add some!
            </p>
          )}
        </div>
      )}
    </div>
  );
};
export default Events;
