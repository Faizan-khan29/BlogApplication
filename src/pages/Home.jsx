import React from 'react';
import PostList from '../components/PostList';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Blog App</h1>
        <Link to="/create">
          <button style={{ backgroundColor: '#007bff', color: 'white', padding: '10px 15px', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
            + Create Post
          </button>
        </Link>
      </div>
      <PostList />
    </div>
  );
}

export default Home;