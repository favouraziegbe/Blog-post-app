import React, { useState } from 'react';
import './App.css';

function App() {
const [posts, setPosts] = useState([]);
const [title, setTitle] = useState('');
const [content, setContent] = useState('');

const createPost = () => {
if (title.trim() === '' || content.trim() === '') {
alert('Please enter a title and content.');
return;
}

const newPost = {
  id: Date.now(),
  title: title,
  content: content,
  likes: 0
};

setPosts([newPost, ...posts]);
setTitle('');
setContent('');

};

const likePost = (id) => {
setPosts(posts.map(post =>
post.id === id ? { ...post, likes: post.likes + 1 } : post
));
};

const deletePost = (id) => {
setPosts(posts.filter(post => post.id !== id));
};

return (
<div className="container">
<h1>My Blog</h1>

  <div className="post-form">
    <h2>Create a Post</h2>

    <input
      type="text"
      placeholder="Enter post title"
      value={title}
      onChange={(e) => setTitle(e.target.value)}
    />

    <textarea
      placeholder="Write your blog post..."
      value={content}
      onChange={(e) => setContent(e.target.value)}
    />

    <button onClick={createPost}>Publish Post</button>
  </div>

  <div className="posts">
    <h2>Published Posts</h2>

    {posts.length === 0 ? (
      <p>No posts yet. Create your first post!</p>
    ) : (
      posts.map(post => (
        <div className="post-card" key={post.id}>
          <h3>{post.title}</h3>
          <p>{post.content}</p>

          <button onClick={() => likePost(post.id)}>
            ❤️ Like ({post.likes})
          </button>

          <button onClick={() => deletePost(post.id)}>
            🗑️ Delete
          </button>
        </div>
      ))
    )}
  </div>
</div>

);
}

export default App;
