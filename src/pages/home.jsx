import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import heroImg from '../assets/hero.png';

function Home() {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  const user = isLoggedIn ? JSON.parse(localStorage.getItem('user')) : null;

  // Agar user login nahi hai toh seedha Login page par bhej dein
  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login');
    }
  }, [isLoggedIn, navigate]);

  if (!user) return null;

  const cards = [
    { title: 'My Profile 👤', desc: `Email: ${user.email}` },
    { title: 'My Projects 💻', desc: 'React & Vite Web Application' },
    { title: 'Account Status ✅', desc: 'Active & Verified' }
  ];

  return (
    <div style={{ textAlign: 'center', padding: '40px 20px', fontFamily: 'sans-serif' }}>
      <h1 style={{ fontSize: '34px', color: '#2d3748' }}>
        Welcome, {user.name}! 👋
      </h1>
      <p style={{ fontSize: '17px', color: '#4a5568', maxWidth: '600px', margin: '10px auto' }}>
        Aapka React dashboard ab ready hai. Yahan se aap apni profile aur projects dekh sakti hain.
      </p>

      <img 
        src={heroImg} 
        alt="Hero Banner" 
        style={{ width: '240px', margin: '20px auto', borderRadius: '12px' }} 
      />

      {/* 3 Feature Cards */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        gap: '20px', 
        flexWrap: 'wrap', 
        marginTop: '30px' 
      }}>
        {cards.map((card, index) => (
          <div key={index} style={{
            width: '250px',
            padding: '20px',
            borderRadius: '10px',
            backgroundColor: '#f7fafc',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            border: '1px solid #e2e8f0'
          }}>
            <h3 style={{ color: '#2d3748', marginBottom: '8px' }}>{card.title}</h3>
            <p style={{ color: '#718096', fontSize: '14px' }}>{card.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;