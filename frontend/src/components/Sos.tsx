//SOS  alart

import React, { useState, useEffect, useRef } from 'react';

const SOSAlerts: React.FC = () => {
  const [alertVisible, setAlertVisible] = useState(false);
  const alertRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let timer: number;
    if (alertVisible) {
      timer = setTimeout(() => {
        setAlertVisible(false);
      }, 2500);
    }
    return () => clearTimeout(timer);
  }, [alertVisible]);

  const showAlert = () => {
    setAlertVisible(true);
  };

  return (
    <div
      style={{
        fontFamily: "'Montserrat', Arial, sans-serif",
        minHeight: '100vh',
        padding: '1rem',
        boxSizing: 'border-box',
        color: 'rgba(52, 24, 44, 0.88)',
        backgroundImage:
          "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80')",
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
        backgroundSize: 'cover',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
      role="main"
      aria-label="SOS Alerts"
    >
      <div
        style={{
          backgroundColor: 'rgba(255,230,230,0.84)',
          maxWidth: 900,
          width: '100%',
          borderRadius: 20,
          boxShadow: '0 10px 36px rgba(211, 6, 55, 0.15)',
          padding: '3rem 3.5rem',
          boxSizing: 'border-box',
          textAlign: 'center',
          userSelect: 'none',
        }}
      >
        <h1
          style={{
            fontSize: '2.3rem',
            color: '#d30637',
            margin: 0,
            fontWeight: 800,
            letterSpacing: '1.3px',
            textShadow: '0 0 7px rgba(211, 6, 55, 0.2)',
          }}
        >
          🚨 SOS Alerts
        </h1>
        <p
          style={{
            fontSize: '1.15rem',
            color: '#5d2a44',
            lineHeight: 1.6,
            maxWidth: 600,
            margin: '1rem auto 2rem auto',
          }}
        >
          Instant emergency assistance with just one tap. SOS Alerts automatically share live location, activate escalation protocols,
          and notify critical contacts to save precious time and protect your workforce.
        </p>
        <ul
          aria-label="Key features of SOS Alerts"
          style={{
            listStyle: 'none',
            margin: '0 auto 2.5rem auto',
            padding: 0,
            maxWidth: 700,
            display: 'flex',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          {[
            'One-tap SOS for immediate emergency response',
            'Auto-sharing of precise GPS location',
            'Automatic escalation & manager notifications',
            'Peace of mind for your team with rapid support',
          ].map((feature, index) => (
            <li
              key={index}
              style={{
                fontWeight: 600,
                fontSize: '1.03rem',
                color: '#d30637',
                width: '22%',
                paddingBottom: 8,
                borderBottom: '2px solid #d30637',
                boxSizing: 'border-box',
                userSelect: 'none',
                textAlign: 'center',
              }}
            >
              {feature}
            </li>
          ))}
        </ul>
        <button
          onClick={showAlert}
          aria-live="polite"
          aria-atomic="true"
          style={{
            background: 'linear-gradient(90deg,#d30637 60%, #a02035 100%)',
            color: '#fff',
            border: 'none',
            borderRadius: 12,
            padding: '14px 46px',
            fontWeight: 700,
            fontSize: '1.15rem',
            cursor: 'pointer',
            boxShadow: '0 7px 26px rgba(211,6,55,0.25)',
            transition: 'background 0.18s ease',
            userSelect: 'none',
            display: 'block',
            margin: '0 auto',
            maxWidth: 320,
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = 'linear-gradient(90deg,#a02035 40%, #d30637 100%)')}
          onMouseLeave={(e) => (e.currentTarget.style.background = 'linear-gradient(90deg,#d30637 60%, #a02035 100%)')}
        >
          Send SOS Alert
        </button>
        <div
          ref={alertRef}
          role="alert"
          aria-hidden={!alertVisible}
          style={{
            marginTop: 20,
            backgroundColor: '#d30637',
            color: 'white',
            textAlign: 'center',
            padding: '14px 24px',
            fontWeight: 600,
            borderRadius: 12,
            opacity: alertVisible ? 1 : 0,
            pointerEvents: alertVisible ? 'auto' : 'none',
            transition: 'opacity 0.45s ease',
            userSelect: 'none',
            maxWidth: 480,
            marginLeft: 'auto',
            marginRight: 'auto',
            letterSpacing: '0.03em',
          }}
        >
          🚨 SOS Alert Sent! Help is on the way.
        </div>
      </div>
    </div>
  );
};

export default SOSAlerts;
