package com.BlogApplication.service;

import com.BlogApplication.model.post;
import com.BlogApplication.model.post;
import com.BlogApplication.repository.postRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class postService {

    @Autowired
    private postRepository repo;

    public List<post> getAll() {
        return repo.findAll();
    }
    public post getById(Long id) {
        return repo.findById(id).orElseThrow();}

    public post create(post post) {
        return repo.save(post);}

    public void  delete(Long id) {
        repo.deleteById(id);}

    public post update(Long id, post post) {
        post pre=repo.findById(id).orElseThrow();

        pre.setTitle(post.getTitle());
        pre.setContent(post.getContent());
        pre.setAuthor(post.getAuthor());
        return repo.save(pre);

    }
        }


