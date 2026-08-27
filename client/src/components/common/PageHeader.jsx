import React from 'react';

export function PageHeader({ eyebrow, title, text }) {
  return (
    <section className="page">
      <div className="container">
        {eyebrow && <label>{eyebrow}</label>}
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
    </section>
  );
}
