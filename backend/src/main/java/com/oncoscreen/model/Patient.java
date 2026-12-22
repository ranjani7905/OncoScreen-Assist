package com.oncoscreen.model;

import java.time.Instant;

public class Patient {
    private String id, name, sex, contact;
    private int age;
    private boolean consent;
    private Instant createdAt;

    public Patient() {}
    public Patient(String id, String name, int age, String sex, String contact, boolean consent) {
        this.id=id; this.name=name; this.age=age; this.sex=sex; this.contact=contact;
        this.consent=consent; this.createdAt=Instant.now();
    }
    public String getId(){return id;} public void setId(String v){id=v;}
    public String getName(){return name;} public void setName(String v){name=v;}
    public int getAge(){return age;} public void setAge(int v){age=v;}
    public String getSex(){return sex;} public void setSex(String v){sex=v;}
    public String getContact(){return contact;} public void setContact(String v){contact=v;}
    public boolean isConsent(){return consent;} public void setConsent(boolean v){consent=v;}
    public Instant getCreatedAt(){return createdAt;} public void setCreatedAt(Instant v){createdAt=v;}
}
