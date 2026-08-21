package com.BlogApplication.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class post {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;
    private String title;
    @Column(length = 5000)
    private String content;
    private String author;
    }
