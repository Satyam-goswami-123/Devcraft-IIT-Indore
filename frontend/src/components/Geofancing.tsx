import React from 'react';

const steps = [
  '1️⃣ Define geo-zones for worksites or delivery areas',
  '2️⃣ Worker enters zone & system verifies presence instantly',
  '3️⃣ Auto-confirm tasks only within correct zone — cheating impossible',
  '4️⃣ Managers get instant alerts & logs for every zone event',
];

const GeoFencedConfirmation: React.FC = () => {
  return (
    <div
      style={{
        fontFamily: "'Montserrat', Arial, sans-serif",
        backgroundColor: '#f5f9fb',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '2rem 1rem 3rem',
        boxSizing: 'border-box',
        color: '#202c43',
      }}
    >
      <div
        style={{
          backgroundColor: '#13bb54',
          color: '#fff',
          textAlign: 'center',
          padding: '1.8rem 0 1.1rem',
          fontSize: '2.4rem',
          fontWeight: 700,
          borderRadius: 30,
          boxShadow: '0 4px 32px rgba(19, 187, 84, 0.13)',
          maxWidth: 800,
          width: '100%',
          marginBottom: '2.4rem',
          letterSpacing: 1,
          userSelect: 'none',
        }}
      >
        Geo-fenced Confirmation
      </div>
      <div
        style={{
          backgroundColor: '#fff',
          maxWidth: 800,
          width: '100%',
          borderRadius: 18,
          padding: '2.7rem 2rem 2.8rem 2rem',
          boxShadow: '0 4px 20px rgba(19, 187, 84, 0.1)',
          textAlign: 'center',
          userSelect: 'none',
        }}
      >
        <h2
          style={{
            fontSize: '2.1rem',
            marginBottom: '0.6rem',
            color: '#16823d',
            fontWeight: 700,
          }}
        >
          Smart Zone-Based Verification
        </h2>
        <p
          style={{
            fontSize: '1.12rem',
            marginBottom: '2rem',
            lineHeight: 1.57,
            color: '#2a3c4e',
          }}
        >
          Geo-fenced Confirmation automatically validates every task when workers enter or exit assigned zones.
          No manual check-ins needed; location ensures authenticity and accuracy.
        </p>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: '18px',
            flexWrap: 'wrap',
          }}
        >
          {steps.map((step, index) => (
            <div
              key={index}
              style={{
                backgroundColor: '#e6fbf1',
                border: '4px solid #13bb54',
                borderRadius: 12,
                padding: '14px 19px',
                flex: '1 1 170px',
                fontWeight: 600,
                color: '#16823d',
                fontSize: '1rem',
                boxSizing: 'border-box',
                cursor: 'default',
                userSelect: 'none',
                transition: 'transform 0.3s ease',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget.style.transform = 'scale(1.05)');
                (e.currentTarget.style.boxShadow = '0 6px 18px rgba(19, 187, 84, 0.23)');
              }}
              onMouseLeave={(e) => {
                (e.currentTarget.style.transform = 'scale(1)');
                (e.currentTarget.style.boxShadow = 'none');
              }}
            >
              {step}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GeoFencedConfirmation;