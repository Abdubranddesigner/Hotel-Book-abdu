import React from 'react'
import { assets } from '../assets/assets'

function StarRating({ rating = 4 }) {
  return (
    <div style={{ display: 'flex', gap: '4px' }}>
      {Array(5).fill('').map((_, index) => (
        <img
          key={index}
          src={rating > index ? assets.starIconFilled : assets.starIconOutlined}
          alt="star-icon"
        />
      ))}
    </div>
  );
}


export default StarRating