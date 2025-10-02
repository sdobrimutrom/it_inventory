import React from 'react';

function ErrorMessage({ message }) {
  return (
    <div className="error-message">
      <p>Ошибка: {message}</p>
      <p>Пожалуйста, попробуйте еще раз.</p>
    </div>
  );
}

export default ErrorMessage;