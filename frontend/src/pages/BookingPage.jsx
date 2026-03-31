import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { eventAPI, bookingAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const BookingPage = () => {
  const { eventId } = useParams();
  const { user }    = useAuth();
  const navigate    = useNavigate();

  const [event,        setEvent]        = useState(null);
  const [ticketCount,  setTicketCount]  = useState(1);
  const [loading,      setLoading]      = useState(true);
  const [booking,      setBooking]      = useState(false);
  const [error,        setError]        = useState('');
  const [confirmation, setConfirmation] = useState(null);

  useEffect(() => {
    eventAPI.getById(eventId)
      .then(res => setEvent(res.data))
      .catch(() => setError('Event not found.'))
      .finally(() => setLoading(false));
  }, [eventId]);

  const totalPrice = event ? (event.price * ticketCount).toFixed(2) : 0;

  const fmtDate = (d) => new Date(d).toLocaleDateString('en-US',
    { weekday:'long', year:'numeric', month:'long', day:'numeric' });
  const fmtTime = (d) => new Date(d).toLocaleTimeString('en-US',
    { hour:'2-digit', minute:'2-digit' });

  const handleBook = async () => {
    setBooking(true); setError('');
    try {
      const res = await bookingAPI.create({ userId: user.id, eventId: parseInt(eventId), ticketCount });
      if (res.data.success) setConfirmation(res.data.data);
      else setError(res.data.message);
    } catch (err) {
      setError(err.response?.data?.message || 'Booking failed. Please try again.');
    } finally {
      setBooking(false);
    }
  };

  if (loading) return <div className="loading-screen"><div className="spinner" /></div>;
  if (error && !event) return <div className="page"><div className="alert alert-error">{error}</div></div>;

  if (confirmation) {
    return (
      <div className="page" style={{maxWidth:'600px',margin:'0 auto'}}>
        <div className="confirmation-card">
          <div className="confirmation-icon">🎉</div>
          <h2 style={{fontFamily:'var(--font-display)',fontSize:'1.6rem',fontWeight:800,marginBottom:'.5rem'}}>
            Booking Confirmed!
          </h2>
          <p style={{color:'var(--text-secondary)',marginBottom:'1.5rem'}}>
            Your tickets are booked. Have an amazing time!
          </p>
          <div className="ref-box">
            <div style={{fontSize:'.75rem',color:'var(--text-muted)',marginBottom:'.3rem',textTransform:'uppercase',letterSpacing:'1px'}}>
              Booking Reference
            </div>
            <div className="booking-ref">{confirmation.bookingReference}</div>
          </div>
          <div style={{textAlign:'left',background:'var(--bg-dark)',borderRadius:'var(--radius-sm)',padding:'1rem',marginBottom:'1.5rem'}}>
            {[
              ['Event',    confirmation.eventTitle],
              ['Location', confirmation.eventLocation],
              ['Date',     fmtDate(confirmation.eventDate)],
              ['Time',     fmtTime(confirmation.eventDate)],
              ['Tickets',  confirmation.ticketCount],
              ['Total',    '$' + Number(confirmation.totalPrice).toFixed(2)],
            ].map(([label, value]) => (
              <div key={label} style={{display:'flex',justifyContent:'space-between',padding:'.4rem 0',borderBottom:'1px solid var(--border)',fontSize:'.875rem'}}>
                <span style={{color:'var(--text-secondary)'}}>{label}</span>
                <span style={{fontWeight:600}}>{value}</span>
              </div>
            ))}
          </div>
          <div style={{display:'flex',gap:'.75rem',justifyContent:'center'}}>
            <button className="btn btn-secondary" onClick={() => navigate('/my-bookings')}>View My Bookings</button>
            <button className="btn btn-primary"   onClick={() => navigate('/events')}>Explore More</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-header">
        <button className="btn btn-secondary btn-sm" onClick={() => navigate('/events')} style={{marginBottom:'1rem'}}>
          Back to Events
        </button>
        <h1 className="page-title">Book Your <span className="gradient-text">Tickets</span></h1>
      </div>

      {error && <div className="alert alert-error" style={{maxWidth:'800px',margin:'0 auto 1rem'}}>{error}</div>}

      <div className="booking-layout">
        <div className="booking-event-card">
          <div className="booking-event-img" style={{background:'linear-gradient(135deg,rgba(139,92,246,.3),rgba(236,72,153,.3))'}}>
            <span style={{fontSize:'5rem'}}>{event?.imageUrl || '🎭'}</span>
          </div>
          <div className="booking-event-info">
            <span className="event-category cat-default" style={{marginBottom:'.75rem',display:'inline-block'}}>
              {event?.category}
            </span>
            <h2 style={{fontFamily:'var(--font-display)',fontSize:'1.5rem',fontWeight:800,marginBottom:'1rem'}}>
              {event?.title}
            </h2>
            <p style={{color:'var(--text-secondary)',fontSize:'.9rem',marginBottom:'1.5rem',lineHeight:1.6}}>
              {event?.description}
            </p>
            {[
              ['Date',      fmtDate(event?.eventDate)],
              ['Time',      fmtTime(event?.eventDate)],
              ['Venue',     event?.location],
              ['Available', event?.availableSeats + ' of ' + event?.capacity + ' seats'],
            ].map(([label, value]) => (
              <div key={label} style={{display:'flex',gap:'.75rem',marginBottom:'.6rem',fontSize:'.9rem'}}>
                <span style={{color:'var(--text-secondary)',minWidth:'80px'}}>{label}</span>
                <span style={{fontWeight:500}}>{value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="booking-form-card">
          <h3 style={{fontFamily:'var(--font-display)',fontSize:'1.2rem',fontWeight:700,marginBottom:'1.25rem'}}>
            Select Tickets
          </h3>
          <div className="form-group">
            <label className="form-label">Number of Tickets</label>
            <div className="ticket-counter">
              <button className="counter-btn" onClick={() => setTicketCount(Math.max(1, ticketCount - 1))} disabled={ticketCount <= 1}>−</button>
              <span className="counter-num">{ticketCount}</span>
              <button className="counter-btn" onClick={() => setTicketCount(Math.min(event?.availableSeats || 10, ticketCount + 1))} disabled={ticketCount >= (event?.availableSeats || 10)}>+</button>
            </div>
          </div>

          <div className="price-breakdown">
            <div className="price-line"><span>Price per ticket</span><span>${Number(event?.price).toFixed(2)}</span></div>
            <div className="price-line"><span>Tickets</span><span>x {ticketCount}</span></div>
            <div className="price-total">
              <span>Total</span>
              <span style={{color:'var(--neon-violet)'}}>${totalPrice}</span>
            </div>
          </div>

          <div style={{fontSize:'.8rem',color:'var(--text-muted)',marginBottom:'1rem'}}>
            Booking as: <strong style={{color:'var(--text-secondary)'}}>{user?.email}</strong>
          </div>

          <button className="btn btn-primary btn-full" onClick={handleBook}
            disabled={booking || event?.availableSeats === 0}>
            {booking ? 'Processing...' : 'Confirm Booking — $' + totalPrice}
          </button>
          <p style={{fontSize:'.75rem',color:'var(--text-muted)',textAlign:'center',marginTop:'.75rem'}}>
            Secure booking · Instant confirmation
          </p>
        </div>
      </div>
    </div>
  );
};
export default BookingPage;
