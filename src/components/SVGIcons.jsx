// src/components/SVGIcons.jsx
import React from 'react';
import logoPng from '../assets/logo.png';

export const BirdSvgWhite = ({ className, style }) => (
  <div 
    className={className} 
    style={{ 
      display: 'inline-block', 
      width: '28px', 
      height: '24px', 
      overflow: 'hidden', 
      position: 'relative',
      verticalAlign: 'middle',
      ...style 
    }}
  >
    <img 
      src={logoPng} 
      alt="SCAI Space" 
      style={{ 
        position: 'absolute', 
        top: '0', 
        left: '0', 
        width: '100%', 
        height: 'auto',
        transform: 'scale(1.4) translateY(-10%)',
      }} 
    />
  </div>
);

export const BirdSvgBlue = ({ className, style }) => (
  <div 
    className={className} 
    style={{ 
      display: 'inline-block', 
      width: '44px', 
      height: '37px', 
      overflow: 'hidden', 
      position: 'relative',
      verticalAlign: 'middle',
      ...style 
    }}
  >
    <img 
      src={logoPng} 
      alt="SCAI Space" 
      style={{ 
        position: 'absolute', 
        top: '0', 
        left: '0', 
        width: '100%', 
        height: 'auto',
        transform: 'scale(1.4) translateY(-10%)',
      }} 
    />
  </div>
);
