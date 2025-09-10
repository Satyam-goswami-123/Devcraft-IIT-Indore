//multilanguage voice guide 


import React, { useState } from 'react';

const languages = [
  { label: 'English', value: 'en-US', text: 'Please turn left and proceed towards your destination.' },
  { label: 'Hindi', value: 'hi-IN', text: 'कृपया बाईं ओर मुड़ें और अपने गंतव्य की ओर बढ़ें।' },
  { label: 'Marathi', value: 'mr-IN', text: 'कृपया डावीकडे वळा आणि आपल्या गंतव्याकडे जा.' },
  { label: 'Tamil', value: 'ta-IN', text: 'தயவு செய்து இடது பக்கம் திரும்பி உங்கள் இலக்கை நோக்கிச் செல்லவும்.' },
  { label: 'Gujarati', value: 'gu-IN', text: 'કૃપા કરીને ડાબી બાજુ વાળો અને તમારા સ્થાન પર જાઓ.' },
  { label: 'Bengali', value: 'bn-IN', text: 'অনুগ্রহ করে বাম পাশে ঘুরুন এবং আপনার গন্তব্যে যান।' },
];

const MultilingualVoiceGuidance: React.FC = () => {
  const [selectedLang, setSelectedLang] = useState('en-US');

  const speakGuide = () => {
    const langData = languages.find((lang) => lang.value === selectedLang);
    if (!langData || !window.speechSynthesis) {
      alert('Speech synthesis not supported or language not found.');
      return;
    }
    const msg = new SpeechSynthesisUtterance(langData.text);
    msg.lang = langData.value;

    // Optional: Pick a voice matching the selected language if available
    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find((v) => v.lang.startsWith(langData.value));
    if (voice) {
      msg.voice = voice;
    }

    window.speechSynthesis.speak(msg);
  };

  return (
    <div
      style={{
        margin: 0,
        background: '#f7fafd',
        fontFamily: "'Montserrat', Arial, sans-serif",
        color: '#232d43',
        minHeight: '100vh',
      }}
    >
      <div
        style={{
          backgroundColor: '#7b42f8',
          color: '#fff',
          padding: '2rem 0 1.1rem 0',
          textAlign: 'center',
          fontSize: '2.1rem',
          fontWeight: 700,
          borderRadius: '0 0 30px 30px',
          boxShadow: '0 4px 30px rgba(123,66,248,0.13)',
          marginBottom: '1rem',
          letterSpacing: '1px',
        }}
      >
        <span style={{ verticalAlign: 'middle' }}>🔊</span> Multilingual Voice Guidance
      </div>
      <section
        style={{
          maxWidth: 900,
          margin: '0 auto',
          padding: '40px 12px 32px 12px',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '2.1rem',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            flex: '1 1 330px',
            minWidth: 280,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=700&q=80"
            alt="Voice Guidance illustration"
            style={{
              width: '96%',
              maxWidth: 340,
              borderRadius: 16,
              boxShadow: '0 6px 30px rgba(123,66,248,0.10)',
              background: '#ede2fe',
            }}
          />
        </div>
        <div
          style={{
            flex: '1.5 1 400px',
            minWidth: 310,
            background: '#fff',
            borderRadius: 18,
            padding: '2.4rem 2rem 1.6rem 2rem',
            boxShadow: '0 4px 22px rgba(123,66,248,0.08)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 19,
              backgroundColor: '#7b42f8',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 8,
            }}
          >
            <svg
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
              style={{ width: 30, height: 30, color: '#fff' }}
            >
              <path d="M11 5L6 9H2v6h4l5 4V5z" />
              <path d="M17 9a3 3 0 0 1 0 6" />
            </svg>
          </div>
          <h2
            style={{
              fontSize: '1.7rem',
              fontWeight: 700,
              margin: '7px 0 10px 0',
              color: '#6241c6',
              textAlign: 'center',
            }}
          >
            Voice in Any Language
          </h2>
          <p
            style={{
              fontSize: '1.12rem',
              marginBottom: 10,
              lineHeight: 1.7,
              textAlign: 'center',
              color: '#312066',
            }}
          >
            Get navigation and instructions in your preferred language! Multilingual Voice Guidance helps every user,
            driver, or staff understand routes or tasks hands-free — with instant voice instructions in Hindi, English,
            and many more Indian languages.
          </p>
          <div
            style={{
              textAlign: 'center',
              width: '100%',
              margin: '18px 0 10px 0',
            }}
          >
            <label
              htmlFor="language"
              style={{
                marginRight: 10,
                fontSize: '1.05rem',
                fontWeight: 500,
                color: '#6a2cff',
              }}
            >
              Choose Language:
            </label>
            <select
              id="language"
              value={selectedLang}
              onChange={(e) => setSelectedLang(e.target.value)}
              style={{
                fontSize: '1.05rem',
                padding: '4px 8px',
                borderRadius: 6,
                border: '1.5px solid #7b42f8',
                outline: 'none',
                cursor: 'pointer',
                minWidth: 140,
              }}
            >
              {languages.map((lang) => (
                <option key={lang.value} value={lang.value}>
                  {lang.label}
                </option>
              ))}
            </select>
          </div>
          <button
            onClick={speakGuide}
            style={{
              marginTop: 18,
              background:
                'linear-gradient(90deg,#7b42f8 35%, #6241c6 100%)',
              color: '#fff',
              border: 'none',
              borderRadius: 8,
              padding: '12px 34px',
              fontWeight: 600,
              fontSize: '1.02rem',
              boxShadow: '0 2px 20px rgba(123,66,248,0.10)',
              cursor: 'pointer',
              transition: 'background 0.19s',
              userSelect: 'none',
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background =
                'linear-gradient(90deg,#6241c6 25%, #7b42f8 100%)')
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background =
                'linear-gradient(90deg,#7b42f8 35%, #6241c6 100%)')
            }
          >
            ▶ Speak Guidance
          </button>
          <div
            style={{
              fontSize: '1.06rem',
              color: '#6a2cff',
              marginTop: 12,
              textAlign: 'center',
            }}
          >
            💡 Supports Hindi, English, Marathi, Tamil, Gujarati, Bengali &amp; more (as per device &amp; browser)!
          </div>
        </div>
      </section>
    </div>
  );
};

export default MultilingualVoiceGuidance;