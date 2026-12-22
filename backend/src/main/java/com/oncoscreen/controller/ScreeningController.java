package com.oncoscreen.controller;

import com.oncoscreen.model.Patient;
import com.oncoscreen.model.Screening;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@RestController
@RequestMapping("/api/screenings")
public class ScreeningController {
    private final Map<String,Screening> screenings = new ConcurrentHashMap<>();
    private final Map<String,Patient> patients = new ConcurrentHashMap<>();
    private final AtomicLong counter = new AtomicLong(2000);

    public ScreeningController(PatientController patientController) {
        // The patient controller remains the source of registered records.
        this.patientController = patientController;
    }
    private final PatientController patientController;

    @GetMapping public List<Screening> all() {
        return screenings.values().stream().sorted(Comparator.comparing(Screening::getSubmittedAt)).toList();
    }

    @PostMapping public Screening create(@RequestBody Screening input) {
        Patient patient=patientController.all().stream()
            .filter(p->p.getId().equals(input.getPatientId())).findFirst()
            .orElseThrow(()->new ResponseStatusException(HttpStatus.BAD_REQUEST,"Patient not found"));
        if (input.getSymptoms()==null || input.getSymptoms().isBlank() || input.getDuration()==null || input.getDuration().isBlank())
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Symptoms and duration are required");
        String text=(input.getSymptoms()+" "+Objects.toString(input.getHistory(),"")).toLowerCase();
        String priority;
        if(text.contains("emergency")||text.contains("severe")||text.contains("urgent")) priority="Urgent Review";
        else if(input.getDuration().equals("More than 3 months")||input.getDuration().equals("1–3 months")) priority="Review Soon";
        else priority="Routine";
        String id="CASE-"+counter.incrementAndGet();
        Screening saved=new Screening(id,patient.getId(),input.getSymptoms(),input.getDuration(),
            input.getHistory(),input.getObservations(),priority);
        screenings.put(id,saved);
        return saved;
    }
}
