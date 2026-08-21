package Blogproject.Blogapplication.Controller;

import Blogproject.Blogapplication.model.Post;
import Blogproject.Blogapplication.service.PostService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/posts")
public class PostController {

    @Autowired
    private PostService postService;

    // Sabhi posts dekhne ke liye (GET)
    @GetMapping
    public List<Post> getAllPosts() {
        return postService.getAll();
    }

    // ID se single post dekhne ke liye (GET)
    @GetMapping("/{id}")
    public Post getPostById(@PathVariable Long id) {
        return postService.getById(id);
    }

    // Naya post banane ke liye (POST)
    @PostMapping
    public Post createPost(@RequestBody Post post) {
        return postService.create(post);
    }

    // Post update karne ke liye (PUT)
    @PutMapping("/{id}")
    public Post updatePost(@PathVariable Long id, @RequestBody Post postDetails) {
        return postService.update(id, postDetails);
    }

    // Post delete karne ke liye (DELETE)
    @DeleteMapping("/{id}")
    public void deletePost(@PathVariable Long id) {
        postService.delete(id);
    }
}
