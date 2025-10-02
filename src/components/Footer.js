import React from 'react';

function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer>
      <div className="container">
        <p>&copy; {currentYear} IT Инвентаризация. Все права защищены.</p>
      </div>
    </footer>
  );
}

export default Footer;