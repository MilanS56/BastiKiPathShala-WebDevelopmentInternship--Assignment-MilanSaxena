import React from 'react'

const Footer = () => (
  <footer className="footer" style={{ backgroundColor: '#fcb101', color: '#402A1D', padding: '1.5rem 0', textAlign: 'center' }}>
    <div>
      <h2 className="font-bold text-lg mb-2">Basti Ki Pathshala Foundation</h2>
      <p className="text-base">© {new Date().getFullYear()} All rights reserved.</p>
    </div>
  </footer>
)

export default Footer