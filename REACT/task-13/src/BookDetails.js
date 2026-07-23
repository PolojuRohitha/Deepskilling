import React from 'react';

// Technique 1: if-else statement inside a function
function BookDetails({ available }) {
  function renderStatus() {
    if (available) {
      return <p>The book is available in the library.</p>;
    } else {
      return <p>The book is currently checked out.</p>;
    }
  }

  return (
    <div>
      <h2>Book Details</h2>
      {renderStatus()}
    </div>
  );
}

export default BookDetails;
