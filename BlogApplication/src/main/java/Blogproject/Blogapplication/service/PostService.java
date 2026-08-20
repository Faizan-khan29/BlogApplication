package Blogproject.Blogapplication.service;

import Blogproject.Blogapplication.model.Post;
import Blogproject.Blogapplication.model.PostRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PostService {

    @Autowired
    private PostRepository repo;

    public List<Post> getAll() {
        return repo.findAll();
    }

    public Post getById(Long id) {
        return repo.findById(id).orElseThrow(() -> new RuntimeException("Post not found with id: " + id));
    }

    public Post create(Post post) {
        return repo.save(post);
    }

    public Post update(Long id, Post postDetails) {
        Post post = getById(id);
        post.setTitle(postDetails.getTitle());
        post.setContent(postDetails.getContent());
        return repo.save(post);
    }

    public void delete(Long id) {
        Post post = getById(id);
        repo.delete(post);
    }
}
