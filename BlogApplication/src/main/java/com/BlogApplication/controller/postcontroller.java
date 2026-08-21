package com.BlogApplication.controller;

import com.BlogApplication.model.post;
import com.BlogApplication.service.postService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/post")
public class postcontroller {
    @Autowired
    private postService service;

    @GetMapping
    public List<post> getalll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public post getone(@PathVariable Long id) {
        return service.getById(id);
    }

    @GetMapping
    public post create(@RequestBody post post) {
        return service.create(post);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }

    @PutMapping("/{id}")
    public post update(@PathVariable Long id, @RequestBody post post) {
        return service.update(id, post);
    }
}



