package com.eventflow.service;

import com.eventflow.dto.DTOs.*;
import com.eventflow.model.Booking;
import com.eventflow.model.Event;
import com.eventflow.model.User;
import com.eventflow.repository.BookingRepository;
import com.eventflow.repository.EventRepository;
import com.eventflow.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;
    @Autowired
    private EventRepository eventRepository;
    @Autowired
    private UserRepository userRepository;

    @Transactional
    public ApiResponse createBooking(BookingRequest request) {
        User user = userRepository.findById(request.getUserId()).orElse(null);
        if (user == null)
            return new ApiResponse(false, "User not found.", null);

        Event event = eventRepository.findById(request.getEventId()).orElse(null);
        if (event == null)
            return new ApiResponse(false, "Event not found.", null);

        if (event.getAvailableSeats() < request.getTicketCount()) {
            return new ApiResponse(false, "Only " + event.getAvailableSeats() + " seats left.", null);
        }

        BigDecimal totalPrice = event.getPrice().multiply(BigDecimal.valueOf(request.getTicketCount()));
        Booking booking = new Booking();
        booking.setUser(user);
        booking.setEvent(event);
        booking.setTicketCount(request.getTicketCount());
        booking.setTotalPrice(totalPrice);
        booking.setStatus("CONFIRMED");
        Booking saved = bookingRepository.save(booking);

        event.setAvailableSeats(event.getAvailableSeats() - request.getTicketCount());
        eventRepository.save(event);

        return new ApiResponse(true, "Booking confirmed! Ref: " + saved.getBookingReference(),
                mapToResponse(saved));
    }

    @Transactional(readOnly = true)
    public List<BookingResponse> getBookingsByUser(Long userId) {
        return bookingRepository.findByUserId(userId)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<BookingResponse> getAllBookings() {
        return bookingRepository.findAllWithDetails()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Transactional
    public ApiResponse cancelBooking(Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId).orElse(null);
        if (booking == null)
            return new ApiResponse(false, "Booking not found.", null);
        if (booking.getStatus().equals("CANCELLED"))
            return new ApiResponse(false, "Already cancelled.", null);

        Event event = booking.getEvent();
        event.setAvailableSeats(event.getAvailableSeats() + booking.getTicketCount());
        eventRepository.save(event);
        booking.setStatus("CANCELLED");
        bookingRepository.save(booking);
        return new ApiResponse(true, "Booking cancelled successfully.", null);
    }

    private BookingResponse mapToResponse(Booking b) {
        return new BookingResponse(
                b.getId(),
                b.getBookingReference(),
                b.getUser().getId(),
                b.getUser().getName(),
                b.getUser().getEmail(),
                b.getEvent().getId(),
                b.getEvent().getTitle(),
                b.getEvent().getLocation(),
                b.getEvent().getEventDate(),
                b.getTicketCount(),
                b.getTotalPrice(),
                b.getStatus(),
                b.getBookedAt());
    }
}