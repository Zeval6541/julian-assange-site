import React from 'react';
import './InfiniteMenu.css'; // CSS specifico per il menu

export default function InfiniteMenu({ items }) {
  return (
    <div className="infinite-menu">
      {items.map((item, index) => (
        <a key={index} href={item.link} className="menu-item cursor-target">
          <img src={item.image} alt={item.title} />
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </a>
      ))}
    </div>
  );
}
