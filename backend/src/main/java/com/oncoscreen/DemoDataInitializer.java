package com.oncoscreen;

import com.oncoscreen.controller.PatientController;
import com.oncoscreen.controller.ScreeningController;
import com.oncoscreen.model.Patient;
import com.oncoscreen.model.Screening;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DemoDataInitializer implements CommandLineRunner {
    private static final String[] SEXES = {
        "Female", "Male", "Other", "Prefer not to say"
    };
    private static final String[] DURATIONS = {
        "Less than 1 month", "1–3 months", "More than 3 months", "Not applicable"
    };
    private static final String[] SYMPTOMS = {
        "Synthetic demo symptom sample A",
        "Synthetic demo symptom sample B",
        "Synthetic demo symptom sample C",
        "Synthetic urgent workflow example"
    };

    private final PatientController patientController;
    private final ScreeningController screeningController;

    public DemoDataInitializer(
        PatientController patientController,
        ScreeningController screeningController
    ) {
        this.patientController = patientController;
        this.screeningController = screeningController;
    }

    @Override
    public void run(String... args) {
        for (int index = 1; index <= 100; index++) {
            Patient patientInput = new Patient(
                null,
                String.format("Demo Patient %03d", index),
                18 + (index * 7 % 73),
                SEXES[(index - 1) % SEXES.length],
                "",
                true
            );
            Patient patient = patientController.create(patientInput);

            Screening screeningInput = new Screening(
                null,
                patient.getId(),
                SYMPTOMS[(index - 1) % SYMPTOMS.length],
                DURATIONS[(index - 1) % DURATIONS.length],
                "Synthetic demo history",
                "Synthetic demo observation",
                null
            );
            screeningController.create(screeningInput);
        }
    }
}
