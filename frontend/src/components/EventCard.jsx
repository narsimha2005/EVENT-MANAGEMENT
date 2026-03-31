import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const CAT_MAP = {
  Music:    { cls: 'cat-music',    emoji: 'music' },
  Tech:     { cls: 'cat-tech',     emoji: 'tech' },
  Sports:   { cls: 'cat-sports',   emoji: 'sports' },
  Arts:     { cls: 'cat-arts',     emoji: 'arts' },
  Food:     { cls: 'cat-food',     emoji: 'food' },
  Business: { cls: 'cat-business', emoji: 'biz' },
};

const GRADIENTS = [
  'linear-gradient(135deg,rgba(139,92,246,.3),rgba(236,72,153,.3))',
  'linear-gradient(135deg,rgba(6,182,212,.3),rgba(139,92,246,.3))',
  'linear-gradient(135deg,rgba(245,158,11,.3),rgba(239,68,68,.3))',
  'linear-gradient(135deg,rgba(16,185,129,.3),rgba(6,182,212,.3))',
  'linear-gradient(135deg,rgba(236,72,153,.3),rgba(245,158,11,.3))',
];

const EMOJIS = {
  music: '🎵', tech: '💻', sports: '⚽', arts: '🎨', food: '🍕', biz: '💼'
};

const EventCard = ({ event, index = 0 }) => {
  const navigate  = useNavigate();
  const { isLoggedIn } = useAuth();

  const cat      = CAT_MAP[event.category] || { cls: 'cat-default', emoji: 'biz' };
  const gradient = GRADIENTS[index % GRADIENTS.length];
  const isSoldOut = event.availableSeats === 0;
  const isLow     = event.availableSeats > 0 && event.availableSeats <= 10;

  const fmtDate = (d) => new Date(d).toLocaleDateString('en-US',
    { weekday:'short', month:'short', day:'numeric', year:'numeric' });
  const fmtTime = (d) => new Date(d).toLocaleTimeString('en-US',
    { hour:'2-digit', minute:'2-digit' });

  const handleBook = (e) => {
    e.stopPropagation();
    if (!isLoggedIn()) { navigate('/login'); return; }
    navigate('/book/' + event.id);
  };

  const displayEmoji = event.imageUrl || EMOJIS[cat.emoji] || '🎉';

  return (
    <div className="event-card" onClick={handleBook}>
      <div className="event-card-img" style={{ background: gradient }}>
        <span>{displayEmoji}</span>
      </div>
      <div className="event-card-body">
        <span className={'event-category ' + cat.cls}>{event.category || 'Event'}</span>
        <h3 className="event-title">{event.title}</h3>
        <div className="event-meta">
          <span>📅 {fmtDate(event.eventDate)} · {fmtTime(event.eventDate)}</span>
          <span>📍 {event.location}</span>
        </div>
        <div className="event-footer">
          <div>
            <div className="event-price">
              {Number(event.price) === 0 ? 'FREE' : '$' + Number(event.price).toFixed(2)}
            </div>
            <div className="event-seats">
              <span className={'seats-dot' + (isSoldOut ? ' none' : isLow ? ' low' : '')} />
              {isSoldOut ? 'Sold Out' : isLow ? 'Only ' + event.availableSeats + ' left!' : event.availableSeats + ' seats'}
            </div>
          </div>
          <button
            className={'btn btn-sm ' + (isSoldOut ? 'btn-secondary' : 'btn-primary')}
            onClick={handleBook}
            disabled={isSoldOut}
          >
            {isSoldOut ? 'Sold Out' : 'Book Now'}
          </button>
        </div>
      </div>
    </div>
  );
};
export default EventCard;
