import React from 'react';

export const BackgroundBlobs = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Top Left Blob - Purple/Blue */}
      <div 
        className="gradient-blob"
        style={{
          width: '600px',
          height: '600px',
          background: 'var(--gradient-bg-1)',
          top: '-200px',
          left: '-100px',
          animationDelay: '0s'
        }}
      />
      
      {/* Top Right Blob - Cyan */}
      <div 
        className="gradient-blob"
        style={{
          width: '500px',
          height: '500px',
          background: 'var(--gradient-bg-2)',
          top: '-150px',
          right: '-150px',
          animationDelay: '2s'
        }}
      />
      
      {/* Bottom Left Blob - Pink */}
      <div 
        className="gradient-blob"
        style={{
          width: '550px',
          height: '550px',
          background: 'var(--gradient-bg-3)',
          bottom: '-200px',
          left: '10%',
          animationDelay: '4s'
        }}
      />
      
      {/* Bottom Right Blob - Orange/Yellow */}
      <div 
        className="gradient-blob"
        style={{
          width: '650px',
          height: '650px',
          background: 'var(--gradient-bg-4)',
          bottom: '-250px',
          right: '-100px',
          animationDelay: '6s'
        }}
      />
      
      {/* Middle Accent Blob - Purple */}
      <div 
        className="gradient-blob"
        style={{
          width: '400px',
          height: '400px',
          background: 'var(--gradient-bg-1)',
          top: '40%',
          right: '20%',
          animationDelay: '3s'
        }}
      />
    </div>
  );
};
