import React from 'react';

// Technique 2: Ternary operator
function BlogDetails({ isPublished }) {
  return (
    <div>
      <h2>Blog Details</h2>
      <p>{isPublished ? 'This blog post is published.' : 'This blog post is a draft.'}</p>
    </div>
  );
}

export default BlogDetails;
