package com.eventflow.repository;

import com.eventflow.model.Event;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface EventRepository extends JpaRepository<Event, Long> {
    List<Event> findByCategory(String category);
    List<Event> findByAvailableSeatsGreaterThan(Integer seats);

    @Query("SELECT e FROM Event e ORDER BY e.eventDate ASC")
    List<Event> findAllOrderByEventDateAsc();
}
