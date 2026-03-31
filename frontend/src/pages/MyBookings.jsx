import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { bookingAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const MyBookings = () => {
  const { user }    = useAuth();
  const navigate    = useNavigate();
  const [bookings,   setBookings]   = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [error,      setError]      = useState('');
  const [cancelling, setCancelling] = useState(null);

  useEffect(() => { fetchBookings(); }, []);

  const fetchBookings = async () => {
    try {
      const res = await bookingAPI.getByUser(user.id);
      setBookings(res.data.sort((a,b) => new Date(b.bookedAt) - new Date(a.bookedAt)));
    } catch {
      setError('Could not load your bookings.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (id) => {
    if (!window.confirm('Cancel this booking?')) return;
    setCancelling(id);
    try {
      const res = await bookingAPI.cancel(id);
      if (res.data.success)
        setBookings(bookings.map(b => b.id === id ? { ...b, status:'CANCELLED' } : b));
    } catch { alert('Failed to cancel.'); }
    finally { setCancelling(null); }
  };

  const fmtDate = (d) => new Date(d).toLocaleDateString('en-US',
    { month:'short', day:'numeric', year:'numeric', hour:'2-digit', minute:'2-digit' });

  const totalSpent = bookings
    .filter(b => b.status === 'CONFIRMED')
    .reduce((acc,b) => acc + Number(b.totalPrice), 0);

  if (loading) return <div className="loading-screen"><div className="spinner" /></div>;

  return (
    <div className="page">
      <div className="page-header" style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start'}}>
        <div>
          <h1 className="page-title">My <span className="gradient-text">Tickets</span></h1>
          <p className="page-subtitle">All your event bookings in one place</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/events')}>+ Book More Events</button>
      </div>

      {bookings.length > 0 && (
        <div className="stats-grid" style={{marginBottom:'2rem'}}>
          {[
            { icon:'🎟️', num:bookings.length, label:'Total Bookings', color:'rgba(139,92,246,.2)' },
            { icon:'✅', num:bookings.filter(b=>b.status==='CONFIRMED').length, label:'Active', color:'rgba(16,185,129,.2)' },
            { icon:'💰', num:'$'+totalSpent.toFixed(2), label:'Total Spent', color:'rgba(245,158,11,.2)' },
          ].map(({icon,num,label,color}) => (
            <div className="stat-card" key={label}>
              <div className="stat-card-icon" style={{background:color}}>{icon}</div>
              <div className="stat-card-num">{num}</div>
              <div className="stat-card-label">{label}</div>
            </div>
          ))}
        </div>
      )}

      {error && <div className="alert alert-error">{error}</div>}

      {bookings.length === 0 && !error && (
        <div className="empty-state">
          <div className="empty-icon">🎭</div>
          <div className="empty-title">No bookings yet</div>
          <p>You haven't booked any events yet!</p>
          <button className="btn btn-primary" style={{marginTop:'1.5rem'}} onClick={() => navigate('/events')}>
            Browse Events
          </button>
        </div>
      )}

      <div className="bookings-list">
        {bookings.map(booking => (
          <div key={booking.id} className={'booking-item' + (booking.status==='CANCELLED' ? ' cancelled' : '')}>
            <div>
              <div style={{display:'flex',alignItems:'center',gap:'.75rem',marginBottom:'.5rem',flexWrap:'wrap'}}>
                <h3 style={{fontFamily:'var(--font-display)',fontSize:'1.05rem',fontWeight:700}}>
                  {booking.eventTitle}
                </h3>
                <span className={'booking-status ' + (booking.status==='CONFIRMED' ? 'status-confirmed' : 'status-cancelled')}>
                  {booking.status}
                </span>
              </div>
              <div style={{display:'flex',gap:'1.5rem',flexWrap:'wrap',fontSize:'.85rem',color:'var(--text-secondary)'}}>
                <span>📍 {booking.eventLocation}</span>
                <span>📅 {fmtDate(booking.eventDate)}</span>
                <span>🎟️ {booking.ticketCount} ticket{booking.ticketCount > 1 ? 's' : ''}</span>
                <span>💰 ${Number(booking.totalPrice).toFixed(2)}</span>
              </div>
              <div className="booking-ref-code">REF: {booking.bookingReference}</div>
            </div>
            {booking.status === 'CONFIRMED' && (
              <button className="btn btn-danger btn-sm" onClick={() => handleCancel(booking.id)} disabled={cancelling === booking.id}>
                {cancelling === booking.id ? '...' : 'Cancel'}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
export default MyBookings;
