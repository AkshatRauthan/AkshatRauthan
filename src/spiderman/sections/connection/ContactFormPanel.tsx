import React, { useState, useRef, useEffect } from 'react';
import { trackEvent } from '../../../lib/analytics';

interface ContactFormPanelProps {
  isMobile?: boolean;
}

export function ContactFormPanel({ isMobile }: ContactFormPanelProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // --- Audio setup for web-shot sound ---
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Create the audio element only once
    if (!audioRef.current) {
      const audio = new Audio('/spider_man_web_shot.mp3');
      audio.volume = 0.6; // adjust as needed
      audioRef.current = audio;
    }

    // Cleanup on unmount
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = ''; // release resources
        audioRef.current = null;
      }
    };
  }, []);

  // Helper to play the web-shot sound
  const playWebShotSound = () => {
    const audio = audioRef.current;
    if (!audio) return;

    // Stop any ongoing playback and rewind
    audio.pause();
    audio.currentTime = 0;

    // Play with error handling
    audio.play().catch((err) => {
      console.warn('Web-shot audio play failed:', err);
    });
  };

  const handleSend = async () => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      console.warn("[ConnectSection] Form submission blocked: One or more fields are empty.");
      setErrorMsg("All fields are required!");
      return;
    }

    setIsSending(true);
    setErrorMsg('');



    // 1. Check for Self-Email (to prevent sender and receiver being the same)
    const selfEmail = "akshatrauthan9433@gmail.com";
    if (trimmedEmail.toLowerCase() === selfEmail.toLowerCase()) {
      console.warn(`[ConnectSection SECURITY] Blocked self-email: "${trimmedEmail}" matches the owner's email.`);
      setErrorMsg("You cannot use your own email address to send a message.");
      setIsSending(false);
      return;
    }

    // 2. Format / E-mail regex validation (Prevent invalid formats)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      console.warn(`[ConnectSection VALIDATION] Invalid email format: "${trimmedEmail}"`);
      setErrorMsg("Please enter a valid email address.");
      setIsSending(false);
      return;
    }

    // 3. Length Constraints
    if (trimmedName.length > 100) {
      console.warn(`[ConnectSection VALIDATION] Name length too long (${trimmedName.length} chars)`);
      setErrorMsg("Name is too long (maximum 100 characters).");
      setIsSending(false);
      return;
    }
    if (trimmedEmail.length > 150) {
      console.warn(`[ConnectSection VALIDATION] Email length too long (${trimmedEmail.length} chars)`);
      setErrorMsg("Email is too long (maximum 150 characters).");
      setIsSending(false);
      return;
    }
    if (trimmedMessage.length > 2500) {
      console.warn(`[ConnectSection VALIDATION] Message length too long (${trimmedMessage.length} chars)`);
      setErrorMsg("Message is too long (maximum 2500 characters).");
      setIsSending(false);
      return;
    }

    // Web3Forms Access Key
    const accessKey = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string) || "YOUR_ACCESS_KEY_HERE";

    if (accessKey === "YOUR_ACCESS_KEY_HERE") {
      console.error("[ConnectSection ERROR] Web3Forms Access Key not set. Please configure VITE_WEB3FORMS_ACCESS_KEY in .env");
      setErrorMsg("Web3Forms Access Key not set. Please configure VITE_WEB3FORMS_ACCESS_KEY in your .env file.");
      setIsSending(false);
      return;
    }

    try {

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          subject: `New Portfolio Message from ${trimmedName}`,
          from_name: "Spider-Man Portfolio Connect Form",
        }),
      });


      const result = await response.json();


      if (result.success) {

        // --- Play the web-shot sound effect ---
        playWebShotSound();
        trackEvent('contact_form_submit', { status: 'success' });

        setSent(true);
        setName('');
        setEmail('');
        setMessage('');
        setTimeout(() => { setSent(false); }, 5000);
      } else {
        console.warn("[ConnectSection API FAILED] Web3Forms rejected: ", result.message);
        trackEvent('contact_form_submit', { status: 'failed', reason: result.message || 'web3forms_error' });
        setErrorMsg(result.message || "Failed to send message. Please try again.");
      }
    } catch (err) {
      console.error("[ConnectSection EXCEPTION] Network or Server Failure: ", err);
      trackEvent('contact_form_submit', { status: 'failed', reason: 'network_exception' });
      setErrorMsg("Network error. Please check your internet connection.");
    } finally {
      setIsSending(false);

    }
  };

  const inputStyle: React.CSSProperties = {
    border: '2.5px solid #111',
    borderRadius: '3px',
    padding: '9px 12px',
    fontFamily: 'inherit',
    fontSize: '13px',
    fontWeight: 700,
    outline: 'none',
    width: '100%',
    boxSizing: 'border-box',
    background: '#fffef5',
    color: '#111',
  };

  return (
    <div
      style={{
        position: 'relative',
        overflow: 'visible',
        background: '#fff',
        border: '3px solid #111',
        borderRadius: '4px',
        boxShadow: '5px 5px 0 #111',
        width: '100%',
        maxWidth: '340px',
        flexShrink: 0,
      }}
    >
      {!isMobile && (
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: '-24px',
            left: '-25px',
            fontFamily: "'Bangers', cursive",
            fontSize: '34px',
            color: '#FFD700',
            letterSpacing: '2px',
            textShadow: '3px 3px 0 #111, -1px -1px 0 #111, 1px -1px 0 #111, -1px 1px 0 #111',
            transform: 'rotate(-14deg)',
            pointerEvents: 'none',
            zIndex: 20,
            userSelect: 'none',
          }}
        >
          THWIP!
        </div>
      )}

      {/* Red header bar */}
      <div
        style={{
          background: '#e23636',
          padding: '12px 18px',
          borderBottom: '3px solid #111',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          borderTopLeftRadius: '1px',
          borderTopRightRadius: '1px',
        }}
      >
        <span
          style={{
            fontFamily: "'Bangers', cursive",
            fontSize: '24px',
            color: '#fff',
            letterSpacing: '1px',
            textShadow: '2px 2px 0 rgba(0,0,0,0.25)',
          }}
        >
          🕸 Shoot Me A Web!
        </span>
      </div>

      {/* Form body */}
      <div style={{ padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {sent ? (
          <div
            style={{
              textAlign: 'center',
              padding: '24px 0',
              fontFamily: "'Bangers', cursive",
              fontSize: '28px',
              color: '#1a8a46',
              letterSpacing: '1px',
            }}
          >
            🕷️ WEB SENT! I'll swing back soon.
          </div>
        ) : (
          <>
            <input
              style={inputStyle}
              type="text"
              placeholder="Your name, hero..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={isSending}
            />
            <input
              style={inputStyle}
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isSending}
            />
            <textarea
              style={{ ...inputStyle, resize: 'none', height: '80px' }}
              placeholder="Your message... (no villainy please)"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              disabled={isSending}
            />
            <button
              onClick={handleSend}
              disabled={isSending}
              style={{
                background: isSending ? '#888' : '#e23636',
                color: '#fff',
                border: '2.5px solid #111',
                borderRadius: '3px',
                padding: '11px',
                fontFamily: "'Bangers', cursive",
                fontSize: '20px',
                letterSpacing: '1px',
                cursor: isSending ? 'not-allowed' : 'pointer',
                boxShadow: isSending ? '1px 1px 0 #111' : '3px 3px 0 #111',
                transform: isSending ? 'translate(1px, 1px)' : 'none',
                transition: 'transform 0.1s, box-shadow 0.1s',
                width: '100%',
              }}
              onMouseEnter={(e) => {
                if (isSending) return;
                (e.currentTarget as HTMLButtonElement).style.transform = 'translate(-1px,-1px)';
                (e.currentTarget as HTMLButtonElement).style.boxShadow = '4px 4px 0 #111';
              }}
              onMouseLeave={(e) => {
                if (isSending) return;
                (e.currentTarget as HTMLButtonElement).style.transform = 'translate(0,0)';
                (e.currentTarget as HTMLButtonElement).style.boxShadow = '3px 3px 0 #111';
              }}
            >
              {isSending ? '🕸️ SENDING...' : '⚡ SEND IT!'}
            </button>
            {errorMsg && (
              <div
                style={{
                  color: '#e23636',
                  fontSize: '13px',
                  fontWeight: 'bold',
                  textAlign: 'center',
                  marginTop: '4px',
                  border: '2px solid #111',
                  background: '#fffef5',
                  padding: '6px',
                  borderRadius: '3px',
                  boxShadow: '2px 2px 0 #111',
                }}
              >
                ⚠️ {errorMsg}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
export default ContactFormPanel;