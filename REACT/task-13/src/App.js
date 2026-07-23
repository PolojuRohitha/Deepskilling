import React from 'react';
import BookDetails from './BookDetails';
import BlogDetails from './BlogDetails';
import CourseDetails from './CourseDetails';

function App() {
  return (
    <div style={{ margin: '20px' }}>
      <h1>Blogger App - Conditional Rendering Techniques</h1>
      <BookDetails available={true} />
      <BlogDetails isPublished={false} />
      <CourseDetails isEnrolled={true} hasCertificate={false} />
    </div>
  );
}

export default App;
