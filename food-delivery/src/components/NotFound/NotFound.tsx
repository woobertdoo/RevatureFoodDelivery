import React, { useState } from 'react';
import './NotFound.css';

const NotFound: React.FC = () => {
  const [currentUrl] = useState(() => window.location.href);

  return (
    <div className="not-found">
      <h1 className="not-found__title">404</h1>
      <p className="not-found__message">
        The resource at <span className="not-found__url">{currentUrl}</span> was not found.
      </p>
      <a href="/" className="not-found__button">
        Return Home
      </a>
    </div>
  );
};

export default NotFound;
