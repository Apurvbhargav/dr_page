import { useEffect, useRef, useState } from "react";
import "./App.css";
const HER_NAME = "Dr. Soumya ❤️"; // CHANGE NAME

const photos = [
  "/photos/1.jpg",
  "/photos/2.jpg",
  "/photos/3.jpg",
];

const MESSAGES = [
  "Your smile brightens my world ✨",
  "You're my favorite person 💕",
  "Forever grateful for you 🌹",
  "My heart skips when you smile 💗",
];

export default function App() {
  const [hearts, setHearts] = useState([]);
  const [floatingText, setFloatingText] = useState([]);
  const [buttonClicked, setButtonClicked] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef(null);

  // Floating hearts generator
  useEffect(() => {
    const timer = setInterval(() => {
      setHearts((prev) => [
        ...prev,
        { id: Date.now(), left: Math.random() * 100 },
      ]);
    }, 700);
    return () => clearInterval(timer);
  }, []);

  // Auto-play music on load
  useEffect(() => {
    audioRef.current.play().catch(err => console.log("Auto-play prevented:", err));
    setMusicOn(true);
  }, []);

  // Music toggle
  const toggleMusic = (e) => {
    e.stopPropagation();
    if (musicOn) {
      audioRef.current.pause();
      setMusicOn(false);
    } else {
      audioRef.current.play().catch(err => console.log("Play failed:", err));
      setMusicOn(true);
    }
  };

  // Heart burst on tap with floating text
  const burst = (e) => {
    // Create heart burst
    const el = document.createElement("div");
    el.className = "heart-burst";
    el.style.left = e.clientX + "px";
    el.style.top = e.clientY + "px";
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1000);

    // Create floating message
    const messageIndex = Math.floor(Math.random() * MESSAGES.length);
    const newText = {
      id: Date.now(),
      message: MESSAGES[messageIndex],
      left: e.clientX,
      top: e.clientY,
    };
    setFloatingText((prev) => [...prev, newText]);
    setTimeout(() => {
      setFloatingText((prev) => prev.filter((t) => t.id !== newText.id));
    }, 2500);
  };

  // Forever Yours button click handler
  const handleLoveClick = (e) => {
    e.stopPropagation();
    setButtonClicked(true);
    
    // Romantic messages for popups
    const romanticMessages = [
      "You make me smile 😊",
      
      "You're amazing 👑",
      
      "Thinking of you 🌹",
      
    ];
    
    // Create confetti/hearts explosion
    for (let i = 0; i < 15; i++) {
      setTimeout(() => {
        const el = document.createElement("div");
        el.className = "heart-burst";
        el.style.left = e.currentTarget.getBoundingClientRect().left + 50 + "px";
        el.style.top = e.currentTarget.getBoundingClientRect().top + "px";
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 1000);
      }, i * 50);
    }
    
    // Create romantic popups
    for (let i = 0; i < 5; i++) {
      setTimeout(() => {
        const popup = document.createElement("div");
        popup.className = "romantic-popup";
        const message = romanticMessages[Math.floor(Math.random() * romanticMessages.length)];
        popup.textContent = message;
        popup.style.left = Math.random() * 80 + 10 + "%";
        popup.style.top = Math.random() * 60 + 20 + "%";
        document.body.appendChild(popup);
        setTimeout(() => popup.remove(), 3000);
      }, i * 200);
    }
    
    // Reset button state
    setTimeout(() => setButtonClicked(false), 500);
  };

  return (
    <div className="app" onClick={burst}>
      <audio ref={audioRef} loop src="music/romantic.mp3" />

      {/* Floating hearts */}
      {hearts.map((h) => (
        <div key={h.id} className="floating-heart" style={{ left: `${h.left}%` }}>
          💖
        </div>
      ))}

      {/* Floating text messages */}
      {floatingText.map((t) => (
        <div
          key={t.id}
          className="floating-heart"
          style={{
            left: `${t.left}px`,
            top: `${t.top}px`,
            fontSize: "12px",
            animation: "floatUp 2.5s linear forwards",
          }}
        >
          {t.message}
        </div>
      ))}

      <button className="music-btn" onClick={toggleMusic}>
        {musicOn ? "🔊 Music On" : "🎵 Play Music"}
      </button>

      <div className="card">
        <div className="tooth glow">🦷</div>

        <h1>Happy Valentine’s Day</h1>
        <h2>{HER_NAME}</h2>

        <p>
          You perfect smiles for a living,<br />
          and quietly made someone's feel complete.
        </p>

        {/* Brush Animation - Dentist Theme */}
        <div className="brush-area">
          <div className="brush">🪥</div>
          <div className="mini-tooth">✨</div>
        </div>

        {/* Gallery */}
        <div className="gallery">
          {photos.map((p, i) => (
            <img key={i} src={p} alt="memory" />
          ))}
        </div>

        <div className="badge">
          ✨ Smile Designer ✨
        </div>

        <button 
          className={`love-btn ${buttonClicked ? 'clicked' : ''}`}
          onClick={handleLoveClick}
        >
          <span className="btn-text">
            
            <span className="btn-label">Hit me</span>
            
          </span>
          <span className="btn-sparkle">✨</span>
        </button>
      </div>
    </div>
  );
}
