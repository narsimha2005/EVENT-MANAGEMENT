package com.eventflow.repository;

import com.eventflow.model.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {
    List<Booking> findByUserId(Long userId);
    List<Booking> findByEventId(Long eventId);
    Optional<Booking> findByBookingReference(String bookingReference);

    @Query("SELECT b FROM Booking b JOIN FETCH b.user JOIN FETCH b.event")
    List<Booking> findAllWithDetails();
}
