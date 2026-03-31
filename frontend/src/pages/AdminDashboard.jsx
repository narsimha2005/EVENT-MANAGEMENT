import React, { useState, useEffect } from 'react';
import { eventAPI, bookingAPI } from '../services/api';

const EMPTY_EVENT = {
  title:'', description:'', location:'', eventDate:'',
  price:'', capacity:'', category:'Music', imageUrl:''
};
const CATEGORIES = ['Music','Tech','Sports','Arts','Food','Business'];

const AdminDashboard = () => {
  const [tab,          setTab]          = useState('events');
  const [events,       setEvents]       = useState([]);
  const [bookings,     setBookings]     = useState([]);
  const [loading,      setLoading]      = useState(true);
  const [showModal,    setShowModal]    = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [form,         setForm]         = useState(EMPTY_EVENT);
  const [saving,       setSaving]       = useState(false);
  const [msg,          setMsg]          = useState('');

  useEffect(() => { fetchAll(); }, []);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [evRes, bkRes] = await Promise.all([eventAPI.getAll(), bookingAPI.getAll()]);
      setEvents(evRes.data);
      setBookings(bkRes.data);
    } catch {
      setMsg('Failed to load data. Make sure backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const openCreate = () => {
    setEditingEvent(null);
    setForm(EMPTY_EVENT);
    setShowModal(true);
  };

  const openEdit = (event) => {
    setEditingEvent(event);
    const localDate = new Date(event.eventDate).toISOString().slice(0, 16);
    setForm({
      title:       event.title,
      description: event.description || '',
      location:    event.location,
      eventDate:   localDate,
      price:       event.price.toString(),
      capacity:    event.capacity.toString(),
      category:    event.category || 'Music',
      imageUrl:    event.imageUrl || '',
    });
    setShowModal(true);
  };

  const handleFormChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        price:    parseFloat(form.price),
        capacity: parseInt(form.capacity),
      };
      if (editingEvent) {
        await eventAPI.update(editingEvent.id, payload);
        setMsg('Event updated successfully!');
      } else {
        await eventAPI.create(payload);
        setMsg('Event created successfully!');
      }
      setShowModal(false);
      fetchAll();
    } catch {
      setMsg('Failed to save event. Check all fields.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this event? This cannot be undone.')) return;
    try {
      await eventAPI.delete(id);
      setMsg('Event deleted successfully.');
      fetchAll();
    } catch {
      setMsg('Failed to delete event.');
    }
  };

  const fmtDate = (d) => new Date(d).toLocaleDateString('en-US',
    { month:'short', day:'numeric', year:'numeric' });

  const totalRevenue = bookings
    .filter(b => b.status === 'CONFIRMED')
    .reduce((acc, b) => acc + Number(b.totalPrice), 0);

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Admin <span className="gradient-text">Dashboard</span></h1>
        <p className="page-subtitle">Manage events and view all bookings</p>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        {[
          { icon:'🎭', num:events.length,                                          label:'Total Events',    color:'rgba(139,92,246,.2)' },
          { icon:'🎟️', num:bookings.length,                                        label:'Total Bookings',  color:'rgba(6,182,212,.2)'  },
          { icon:'✅', num:bookings.filter(b=>b.status==='CONFIRMED').length,      label:'Confirmed',       color:'rgba(16,185,129,.2)' },
          { icon:'💰', num:'$'+totalRevenue.toFixed(0),                            label:'Revenue',         color:'rgba(245,158,11,.2)' },
        ].map(({ icon, num, label, color }) => (
          <div className="stat-card" key={label}>
            <div className="stat-card-icon" style={{ background: color }}>{icon}</div>
            <div className="stat-card-num">{num}</div>
            <div className="stat-card-label">{label}</div>
          </div>
        ))}
      </div>

      {/* Message */}
      {msg && (
        <div className={'alert ' + (msg.includes('Failed') ? 'alert-error' : 'alert-success')}
          style={{ marginBottom:'1rem', display:'flex', justifyContent:'space-between' }}>
          <span>{msg}</span>
          <button onClick={() => setMsg('')}
            style={{ background:'none', border:'none', cursor:'pointer', color:'inherit' }}>✕</button>
        </div>
      )}

      {/* Tabs */}
      <div className="admin-tabs">
        <button className={'admin-tab' + (tab==='events'   ? ' active' : '')} onClick={() => setTab('events')}>
          Events ({events.length})
        </button>
        <button className={'admin-tab' + (tab==='bookings' ? ' active' : '')} onClick={() => setTab('bookings')}>
          Bookings ({bookings.length})
        </button>
      </div>

      {/* ── EVENTS TAB ── */}
      {tab === 'events' && (
        <>
          <div style={{ display:'flex', justifyContent:'flex-end', marginBottom:'1rem' }}>
            <button className="btn btn-primary" onClick={openCreate}>+ Add New Event</button>
          </div>

          {loading
            ? <div style={{ textAlign:'center', padding:'2rem' }}><div className="spinner" style={{ margin:'0 auto' }} /></div>
            : (
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Event</th>
                      <th>Category</th>
                      <th>Date</th>
                      <th>Location</th>
                      <th>Price</th>
                      <th>Seats</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {events.length === 0 && (
                      <tr>
                        <td colSpan={7} style={{ textAlign:'center', padding:'2rem', color:'var(--text-muted)' }}>
                          No events yet. Click "+ Add New Event" to create one!
                        </td>
                      </tr>
                    )}
                    {events.map(event => (
                      <tr key={event.id}>
                        <td style={{ fontWeight:600, maxWidth:'180px' }}>{event.title}</td>
                        <td>
                          <span className={'event-category cat-default'}
                            style={{ display:'inline-block', fontSize:'.7rem' }}>
                            {event.category}
                          </span>
                        </td>
                        <td style={{ color:'var(--text-secondary)', fontSize:'.85rem' }}>
                          {fmtDate(event.eventDate)}
                        </td>
                        <td style={{ color:'var(--text-secondary)', fontSize:'.85rem', maxWidth:'150px' }}>
                          {event.location}
                        </td>
                        <td style={{ fontWeight:600 }}>${Number(event.price).toFixed(2)}</td>
                        <td>
                          <span style={{
                            color: event.availableSeats === 0 ? '#f87171'
                                 : event.availableSeats <= 10 ? 'var(--neon-amber)'
                                 : 'var(--neon-emerald)'
                          }}>
                            {event.availableSeats}/{event.capacity}
                          </span>
                        </td>
                        <td>
                          <div style={{ display:'flex', gap:'.5rem' }}>
                            <button className="btn btn-secondary btn-sm" onClick={() => openEdit(event)}>
                              Edit
                            </button>
                            <button className="btn btn-danger btn-sm" onClick={() => handleDelete(event.id)}>
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          }
        </>
      )}

      {/* ── BOOKINGS TAB ── */}
      {tab === 'bookings' && (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Reference</th>
                <th>User</th>
                <th>Event</th>
                <th>Tickets</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {bookings.length === 0 && (
                <tr>
                  <td colSpan={7} style={{ textAlign:'center', padding:'2rem', color:'var(--text-muted)' }}>
                    No bookings yet.
                  </td>
                </tr>
              )}
              {bookings.map(b => (
                <tr key={b.id}>
                  <td style={{ fontFamily:'monospace', fontSize:'.8rem', color:'var(--text-muted)' }}>
                    {b.bookingReference}
                  </td>
                  <td>
                    <div style={{ fontWeight:600 }}>{b.userName}</div>
                    <div style={{ fontSize:'.75rem', color:'var(--text-muted)' }}>{b.userEmail}</div>
                  </td>
                  <td style={{ maxWidth:'160px', fontSize:'.875rem' }}>{b.eventTitle}</td>
                  <td style={{ textAlign:'center' }}>{b.ticketCount}</td>
                  <td style={{ fontWeight:600 }}>${Number(b.totalPrice).toFixed(2)}</td>
                  <td>
                    <span className={'booking-status ' + (b.status==='CONFIRMED' ? 'status-confirmed' : 'status-cancelled')}>
                      {b.status}
                    </span>
                  </td>
                  <td style={{ color:'var(--text-secondary)', fontSize:'.8rem' }}>{fmtDate(b.bookedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ── CREATE / EDIT MODAL ── */}
      {showModal && (
        <div className="modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) setShowModal(false); }}>
          <div className="modal">
            <div className="modal-header">
              <h2 className="modal-title">{editingEvent ? 'Edit Event' : 'Add New Event'}</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>

            <form onSubmit={handleSave}>
              <div className="form-group">
                <label className="form-label">Event Title *</label>
                <input name="title" className="form-input" value={form.title}
                  onChange={handleFormChange} placeholder="e.g. Summer Music Festival" required />
              </div>

              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea name="description" className="form-textarea" value={form.description}
                  onChange={handleFormChange} placeholder="Describe the event..." />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Category *</label>
                  <select name="category" className="form-select" value={form.category} onChange={handleFormChange}>
                    {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Emoji / Icon</label>
                  <input name="imageUrl" className="form-input" value={form.imageUrl}
                    onChange={handleFormChange} placeholder="e.g. 🎵 (optional)" />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Location / Venue *</label>
                <input name="location" className="form-input" value={form.location}
                  onChange={handleFormChange} placeholder="e.g. Madison Square Garden, NY" required />
              </div>

              <div className="form-group">
                <label className="form-label">Date & Time *</label>
                <input type="datetime-local" name="eventDate" className="form-input"
                  value={form.eventDate} onChange={handleFormChange} required />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Price ($) *</label>
                  <input type="number" name="price" className="form-input" value={form.price}
                    onChange={handleFormChange} placeholder="0.00" min="0" step="0.01" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Capacity *</label>
                  <input type="number" name="capacity" className="form-input" value={form.capacity}
                    onChange={handleFormChange} placeholder="e.g. 500" min="1" required />
                </div>
              </div>

              <div style={{ display:'flex', gap:'.75rem', marginTop:'.5rem' }}>
                <button type="button" className="btn btn-secondary" style={{ flex:1 }}
                  onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" style={{ flex:2 }} disabled={saving}>
                  {saving ? 'Saving...' : editingEvent ? 'Save Changes' : 'Create Event'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
export default AdminDashboard;
