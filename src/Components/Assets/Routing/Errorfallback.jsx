import React from "react";

const ErrorFallback = ({ error, resetErrorBoundary }) => {
  return (
    <div className="error" role="alert">
      <p className="error-number">504</p>
      <p className="error-message">{error.message}</p>
      <button onClick={resetErrorBoundary} className="error-button">
        Try Again
      </button>
    </div>
  );
};

export default ErrorFallback;
