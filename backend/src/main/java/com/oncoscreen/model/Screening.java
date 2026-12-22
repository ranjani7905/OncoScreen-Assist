package com.oncoscreen.model;

import java.time.Instant;

public class Screening {
    private String id, patientId, symptoms, duration, history, observations, priority, status;
    private Instant submittedAt;
    public Screening() {}
    public Screening(String id, String patientId, String symptoms, String duration, String history, String observations, String priority) {
        this.id=id; this.patientId=patientId; this.symptoms=symptoms; this.duration=duration;
        this.history=history; this.observations=observations; this.priority=priority;
        this.status="Submitted for review"; this.submittedAt=Instant.now();
    }
    public String getId(){return id;} public void setId(String v){id=v;}
    public String getPatientId(){return patientId;} public void setPatientId(String v){patientId=v;}
    public String getSymptoms(){return symptoms;} public void setSymptoms(String v){symptoms=v;}
    public String getDuration(){return duration;} public void setDuration(String v){duration=v;}
    public String getHistory(){return history;} public void setHistory(String v){history=v;}
    public String getObservations(){return observations;} public void setObservations(String v){observations=v;}
    public String getPriority(){return priority;} public void setPriority(String v){priority=v;}
    public String getStatus(){return status;} public void setStatus(String v){status=v;}
    public Instant getSubmittedAt(){return submittedAt;} public void setSubmittedAt(Instant v){submittedAt=v;}
}
