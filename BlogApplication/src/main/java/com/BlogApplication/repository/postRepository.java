package com.BlogApplication.repository;

import com.BlogApplication.model.post;
import org.springframework.data.jpa.repository.JpaRepository;

public interface postRepository extends JpaRepository<post,Long> {
}
