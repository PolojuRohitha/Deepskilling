import React from 'react';

// Technique 3: Logical && operator (element variable) and inline prevention of rendering
function CourseDetails({ isEnrolled, hasCertificate }) {
  return (
    <div>
      <h2>Course Details</h2>
      {isEnrolled && <p>You are enrolled in this course.</p>}
      {!isEnrolled && <p>You have not enrolled in this course yet.</p>}
      {hasCertificate && <p>Certificate: Available for download.</p>}
    </div>
  );
}

export default CourseDetails;
