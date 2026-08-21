import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getPosts, deletePost } from '../services/api';

function PostList() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await getPosts();
      setPosts(res.data);
    } catch (err) {
      console.error("Error fetching posts:", err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      await deletePost(id);
      fetchPosts();
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '900px', margin: '0 auto', fontFamily: 'Arial, sans-serif' }}>
      
      {/* Top Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fff', padding: '15px 25px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', marginBottom: '25px' }}>
        <h1 style={{ margin: 0, fontSize: '22px', fontWeight: 'bold', color: '#333' }}>Blog App</h1>
        <Link to="/create" style={{ textDecoration: 'none' }}>
          <button style={{ backgroundColor: '#007bff', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px' }}>
            + Create Post
          </button>
        </Link>
      </div>

      {/* Latest Posts Box */}
      <div style={{ backgroundColor: '#fff', padding: '25px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <h2 style={{ margin: '0 0 20px 0', fontSize: '18px', color: '#444', borderBottom: '2px solid #f1f1f1', paddingBottom: '10px' }}>Latest Posts</h2>
        
        {posts.length === 0 ? (
          <p style={{ color: '#777', fontStyle: 'italic' }}>No posts available yet. Click "+ Create Post" to add one!</p>
        ) : (
          posts.map((post) => (
            <div key={post.id} style={{ border: '1px solid #eaeaea', borderRadius: '8px', padding: '20px', marginBottom: '20px', backgroundColor: '#fff', boxShadow: '0 1px 3px rgba(0,0,0,0.02)' }}>
              
              <h3 style={{ margin: '0 0 8px 0', fontSize: '20px', color: '#222', fontWeight: 'bold' }}>{post.title}</h3>
              <p style={{ margin: '0 0 12px 0', color: '#555', fontSize: '15px', lineHeight: '1.5' }}>{post.content}</p>
              
              <div style={{ fontSize: '13px', color: '#666', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                <span>✍️ By {post.author}</span>
              </div>
              
              <div style={{ display: 'flex', gap: '10px' }}>
                <Link to={`/edit/${post.id}`} style={{ textDecoration: 'none' }}>
                  <button style={{ backgroundColor: '#ffc107', border: 'none', color: '#000', padding: '6px 18px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', fontSize: '13px' }}>
                    Edit
                  </button>
                </Link>
                <button onClick={() => handleDelete(post.id)} style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '6px 18px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', fontSize: '13px' }}>
                  Delete
                </button>
              </div>

            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default PostList;