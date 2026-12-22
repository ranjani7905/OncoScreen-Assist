package com.oncoscreen.controller;

import com.oncoscreen.model.Patient;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@RestController
@RequestMapping("/api/patients")
public class PatientController {
    private final Map<String,Patient> patients = new ConcurrentHashMap<>();
    private final AtomicLong counter = new AtomicLong(1000);

    @GetMapping public List<Patient> all() {
        return patients.values().stream().sorted(Comparator.comparing(Patient::getCreatedAt)).toList();
    }

    @PostMapping public Patient create(@Valid @RequestBody Patient input) {
        if (input.getName()==null || input.getName().isBlank() || input.getAge()<1 || input.getAge()>120 || !input.isConsent())
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Valid demo patient details and consent are required");
        String id="PAT-"+counter.incrementAndGet();
        Patient saved=new Patient(id,input.getName().trim(),input.getAge(),input.getSex(),input.getContact(),input.isConsent());
        patients.put(id,saved);
        return saved;
    }
}
