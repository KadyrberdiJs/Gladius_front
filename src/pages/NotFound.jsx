import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="container section-spacing" style={{ textAlign: 'center' }}>
      <h1 className="title-page">404</h1>
      <p className="text-muted">Sahypa tapylmady.</p>
      <Link to="/" style={{ marginTop: 'var(--space-md)', display: 'inline-block', color: 'var(--color-accent)' }}>
        Baş sahypa dolan →
      </Link>
    </div>
  );
};

export default NotFound;
