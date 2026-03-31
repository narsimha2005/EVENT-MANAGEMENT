package com.eventflow.service;

import com.eventflow.dto.DTOs.*;
import com.eventflow.model.Event;
import com.eventflow.repository.EventRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class EventService {

    @Autowired
    private EventRepository eventRepository;

    @Transactional(readOnly = true)
    public List<EventResponse> getAllEvents() {
        return eventRepository.findAllOrderByEventDateAsc()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public Optional<EventResponse> getEventById(Long id) {
        return eventRepository.findById(id).map(this::mapToResponse);
    }

    @Transactional
    public EventResponse createEvent(EventRequest request) {
        Event event = new Event();
        event.setTitle(request.getTitle());
        event.setDescription(request.getDescription());
        event.setLocation(request.getLocation());
        event.setEventDate(request.getEventDate());
        event.setPrice(request.getPrice());
        event.setCapacity(request.getCapacity());
        event.setAvailableSeats(request.getCapacity());
        event.setCategory(request.getCategory());
        event.setImageUrl(request.getImageUrl());
        return mapToResponse(eventRepository.save(event));
    }

    @Transactional
    public Optional<EventResponse> updateEvent(Long id, EventRequest request) {
        return eventRepository.findById(id).map(event -> {
            event.setTitle(request.getTitle());
            event.setDescription(request.getDescription());
            event.setLocation(request.getLocation());
            event.setEventDate(request.getEventDate());
            event.setPrice(request.getPrice());
            event.setCategory(request.getCategory());
            event.setImageUrl(request.getImageUrl());
            int diff = request.getCapacity() - event.getCapacity();
            event.setCapacity(request.getCapacity());
            event.setAvailableSeats(Math.max(0, event.getAvailableSeats() + diff));
            return mapToResponse(eventRepository.save(event));
        });
    }

    @Transactional
    public boolean deleteEvent(Long id) {
        if (eventRepository.existsById(id)) {
            eventRepository.deleteById(id);
            return true;
        }
        return false;
    }

    private EventResponse mapToResponse(Event e) {
        return new EventResponse(
                e.getId(),
                e.getTitle(),
                e.getDescription(),
                e.getLocation(),
                e.getEventDate(),
                e.getPrice(),
                e.getCapacity(),
                e.getAvailableSeats(),
                e.getCategory(),
                e.getImageUrl(),
                e.getCreatedAt());
    }
}