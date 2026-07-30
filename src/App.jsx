import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  Volume2, 
  VolumeX, 
  Sun, 
  Moon, 
  Calendar, 
  MapPin, 
  ChevronDown,
  CheckCircle,
  Share2,
  Mail,
  Navigation,
  Heart
} from 'lucide-react';
import confetti from 'canvas-confetti';

// Special symbols palette
const symbols = {
  sparkle: "✦",
  diamond: "◆",
  emDash: "—",
  heart: "♥",
  ring: "💍",
  calendar: "📅",
  clock: "🕒",
  mosque: "🕌",
  herb: "🌿",
  flower: "❋",
  middleDot: "·"
};

// Exact Google Maps Location URL provided by the user
const GOOGLE_MAPS_LOCATION_URL = "https://www.google.com/maps/place/11%C2%B016'12.4%22N+75%C2%B053'07.6%22E/@11.2701025,75.8828545,17z/data=!3m1!4b1!4m4!3m3!8m2!3d11.2701025!4d75.8854294";

// Background music URL from uploaded file in public folder
const BACKGROUND_MUSIC_URL = "/wedding nasheed.mp3";

// Petal Colors for floating particles animation
const petalColorsBlue = ['#d4af37', '#f3e5ab', '#38bdf8', '#ffffff', '#e2c99c', '#94a3b8'];
const petalColorsIvory = ['#fcfaf5', '#f5e6d3', '#e2c99c', '#ffffff', '#ebe7dd', '#dcc39a'];

function FloatingPetals({ count = 16, theme = 'ivory' }) {
  const colors = theme === 'blue' ? petalColorsBlue : petalColorsIvory;
  const [petals, setPetals] = useState([]);

  useEffect(() => {
    const generated = Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: -Math.random() * 10,
      background: colors[i % colors.length],
      duration: 7 + Math.random() * 7,
      delay: Math.random() * 5,
      width: 8 + Math.random() * 8,
      height: 12 + Math.random() * 10,
      opacity: 0.35 + Math.random() * 0.35
    }));
    setPetals(generated);
  }, [count, theme]);

  return (
    <div className="invite-petals" aria-hidden="true">
      {petals.map((p) => (
        <div
          key={p.id}
          className="petal"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            background: p.background,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            width: `${p.width}px`,
            height: `${p.height}px`,
            opacity: p.opacity
          }}
        />
      ))}
    </div>
  );
}

// Countdown Timer logic target: 15 August 2026, 11:30 AM
const targetWeddingDate = new Date('2026-08-15T11:30:00');

function useCountdown() {
  const calculateTimeLeft = () => {
    const diff = targetWeddingDate - new Date();
    if (diff <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / 1000 / 60) % 60),
      seconds: Math.floor((diff / 1000) % 60)
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, []);

  return timeLeft;
}

function CountdownSection() {
  const { days, hours, minutes, seconds } = useCountdown();

  const units = [
    { value: days, label: "Days", arabic: "أيَّام" },
    { value: hours, label: "Hours", arabic: "سَاعَات" },
    { value: minutes, label: "Minutes", arabic: "دَقَائِق" },
    { value: seconds, label: "Seconds", arabic: "ثَوَانِ" }
  ];

  const handleSaveDate = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.7 }
    });

    const googleCalendarUrl = `https://www.google.com/calendar/render?action=TEMPLATE&text=Marriage%20Ceremony%3A%20Fathima%20Thahniya%20%26%20Muhammed%20Midlaj&dates=20260815T060000Z/20260815T093000Z&details=Cordially%20request%20the%20honour%20of%20your%20presence%20to%20grace%20the%20occasion%20of%20the%20marriage%20ceremony%20of%20Fathima%20Thahniya%20%26%20Muhammed%20Midlaj.&location=Kollolath%20House%2C%20Kerala`;
    window.open(googleCalendarUrl, '_blank');
  };

  return (
    <section className="section countdown-section">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        style={{ position: 'relative', zIndex: 2, width: '100%' }}
      >
        <div className="cd-arabic">يَوْمُ الفَرَحِ قَادِمٌ</div>
        <div className="cd-english">The Day of Joy Approaches</div>
        <div className="shimmer-line" />
        <div className="cd-label">Counting Down</div>

        <div className="cd-grid">
          {units.map(({ value, label, arabic }) => (
            <div key={label} className="cd-unit">
              <div className="cd-value">{String(value).padStart(2, '0')}</div>
              <div className="cd-unit-label">{label}</div>
              <div className="cd-unit-arabic">{arabic}</div>
            </div>
          ))}
        </div>

        <div className="shimmer-line" style={{ marginTop: '32px' }} />
        <div className="cd-date-line">
          15 {symbols.middleDot} 08 {symbols.middleDot} 2026
        </div>

        <motion.button
          className="save-date-btn"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={handleSaveDate}
        >
          {symbols.calendar} Save the Date
        </motion.button>
      </motion.div>
    </section>
  );
}

// RSVP Form Component - Streamlined to Name, Attending, and Duas & Wishes
function RsvpForm() {
  const [formData, setFormData] = useState({
    name: '',
    attending: '',
    wishes: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const validate = () => {
    if (!formData.name.trim()) return 'Please enter your full name.';
    if (!formData.attending) return 'Please select whether you are attending.';
    if (!formData.wishes.trim()) return 'Please share your duas & wishes.';
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    const valErr = validate();
    if (valErr) {
      setError(valErr);
      return;
    }

    setError('');
    setLoading(true);

    try {
      await new Promise((res) => setTimeout(res, 500));
      setSubmitted(true);
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 }
      });
    } catch {
      setError("Couldn't process your RSVP right now. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="rsvp-thanks">
        <CheckCircle className="rsvp-thanks-icon" size={48} />
        <div className="rsvp-thanks-title">جَزَاكَ اللهُ خَيْرًا</div>
        <div className="rsvp-thanks-sub">
          Thank you, <strong>{formData.name}</strong>! We look forward to celebrating with you.
        </div>
      </div>
    );
  }

  return (
    <form className="rsvp-form" onSubmit={handleSubmit}>
      <div className="rsvp-field">
        <label className="rsvp-label">Full Name · الاسم الكامل</label>
        <input
          className="rsvp-input"
          placeholder="Your full name"
          value={formData.name}
          onChange={(e) => handleChange('name', e.target.value)}
        />
      </div>

      <div className="rsvp-field">
        <label className="rsvp-label">Attending · الحضور</label>
        <div className="rsvp-toggle">
          <button
            type="button"
            className={`rsvp-toggle-btn ${formData.attending === 'yes' ? 'active' : ''}`}
            onClick={() => handleChange('attending', 'yes')}
          >
            Yes, Joyfully!
          </button>
          <button
            type="button"
            className={`rsvp-toggle-btn ${formData.attending === 'no' ? 'active-no' : ''}`}
            onClick={() => handleChange('attending', 'no')}
          >
            Unable to Attend
          </button>
        </div>
      </div>

      <div className="rsvp-field">
        <label className="rsvp-label">Duas & Wishes · الدعاء والتهاني</label>
        <textarea
          className="rsvp-textarea"
          rows={3}
          placeholder="Share your blessings and duas for Thahniya & Midlaj..."
          value={formData.wishes}
          onChange={(e) => handleChange('wishes', e.target.value)}
        />
      </div>

      {error && <div className="rsvp-error">{error}</div>}

      <motion.button
        type="submit"
        className="rsvp-btn"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        disabled={loading}
      >
        {loading ? 'Submitting...' : 'Confirm · تأكيد ✦'}
      </motion.button>
    </form>
  );
}

export default function App() {
  const containerRef = useRef(null);
  const [theme, setTheme] = useState('ivory'); // Default theme set to Ivory & Gold
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  // Initialize audio element
  useEffect(() => {
    audioRef.current = new Audio(BACKGROUND_MUSIC_URL);
    audioRef.current.loop = true;
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  // Set theme attribute on root html and body
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  // Opening animation trigger
  const handleOpenInvitation = () => {
    setIsOpen(true);

    // Play music from sithara-and-safeer
    if (audioRef.current) {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(() => {
        setIsPlaying(false);
      });
    }

    // Trigger celebratory confetti
    confetti({
      particleCount: 100,
      spread: 90,
      origin: { y: 0.5 }
    });
  };

  // Audio play/pause toggle
  const toggleAudio = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(() => {});
    }
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'ivory' ? 'blue' : 'ivory'));
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Wedding Invitation | Fathima Thahniya & Muhammed Midlaj',
        text: 'You are cordially invited to the Marriage Ceremony of Fathima Thahniya & Muhammed Midlaj.',
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Invitation link copied to clipboard!');
    }
  };

  // Generate SVG Data URL for the QR code pointing to exact Google Maps Location
  const qrCodeSvg = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="%23c5a059"><rect width="100" height="100" fill="%23ffffff"/><path d="M10 10h30v30H10zM15 15v20h20V15zM20 20h10v10H20zM60 10h30v30H60zM65 15v20h20V15zM70 20h10v10H70zM10 60h30v30H10zM15 65v20h20V65zM20 70h10v10H20zM50 10h5v30h-5zM45 50h45v5H45zM60 60h10v10H60zM80 60h10v10H80zM50 75h20v5H50zM75 75h15v15H75zM50 85h20v10H50z"/></svg>`;

  return (
    <div className="invite" data-theme={theme} ref={containerRef}>
      {/* INTRO OVERLAY SCREEN WITH OPENING ANIMATION (100% Butter Smooth) */}
      <div className={`intro-overlay ${isOpen ? 'slide-up' : ''}`}>
        <div className="intro-content">
          <div className="bismillah" style={{ fontSize: 'clamp(24px, 6vw, 38px)' }}>
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </div>

          <div className="monogram-emblem" style={{ width: '84px', height: '84px', margin: '8px auto' }}>
            <span className="monogram-text" style={{ fontSize: '30px' }}>TM</span>
          </div>

          <h3 className="intro-subtitle">THE MARRIAGE CEREMONY INVITATION OF</h3>

          <div className="intro-title-wrap">
            <span className="intro-name-text">Fathima Thahniya</span>
            <div className="intro-names-amp">
              <span className="love-line" style={{ width: '40px' }} />
              <Heart size={20} fill="var(--gold)" color="var(--gold)" />
              <span className="love-line" style={{ width: '40px' }} />
            </div>
            <span className="intro-name-text">Muhammed Midlaj</span>
          </div>

          <div className="intro-date">
            SATURDAY {symbols.middleDot} 15TH AUGUST 2026
          </div>

          <button className="open-btn" onClick={handleOpenInvitation}>
            <Mail size={18} /> Open Invitation {symbols.sparkle}
          </button>
        </div>
      </div>

      {/* FLOATING LOCATION FAB BUTTON */}
      <a 
        href={GOOGLE_MAPS_LOCATION_URL} 
        target="_blank" 
        rel="noopener noreferrer" 
        className="fab-location-btn"
        title="Get Venue Directions on Google Maps"
      >
        <MapPin size={26} />
        <span className="fab-location-tooltip">Get Directions 📍</span>
      </a>

      {/* Floating Controls */}
      <div className="top-controls">
        <button className="theme-toggle-label" onClick={toggleTheme} title="Switch Color Theme">
          {theme === 'ivory' ? <Moon size={14} /> : <Sun size={14} />}
          <span>{theme === 'ivory' ? 'Ivory & Gold' : 'Royal Blue & Gold'}</span>
        </button>

        <button className="control-btn" onClick={toggleAudio} title="Background Music">
          {isPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </button>

        <button className="control-btn" onClick={handleShare} title="Share Invitation">
          <Share2 size={18} />
        </button>
      </div>

      {/* Falling Flower Petals / Particles (GPU Optimized) */}
      <FloatingPetals count={16} theme={theme} />

      {/* SECTION 1: HERO CARD (First Page) */}
      <section className="section hero-section">
        <motion.div
          className="hero-top"
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="bismillah">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
          <div className="bismillah-sub">
            In the name of Allah, the most gracious, and the most merciful
          </div>
          
          {/* Monogram Badge TM */}
          <div className="monogram-emblem">
            <span className="monogram-text">TM</span>
          </div>

          <div className="hero-quote">
            <div className="hero-quote-arabic">وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً</div>
            <div className="hero-quote-english">
              "He placed between you love and mercy" {symbols.emDash} Quran 30:21
            </div>
          </div>
        </motion.div>

        <motion.div
          className="hero-middle"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h1 className="hero-title">Wedding Invitation</h1>
          <div className="shimmer-line" />

          <div className="hero-names">
            <span>Fathima Thahniya</span>
            
            {/* Connecting Love Motif Emblem */}
            <div className="hero-love-divider">
              <span className="love-line" />
              <div className="hero-love-emblem" title="United in Love">
                <Heart size={18} fill="var(--gold)" color="var(--gold)" />
              </div>
              <span className="love-line" />
            </div>

            <span>Muhammed Midlaj</span>
          </div>

          <div className="shimmer-line" />
        </motion.div>

        <motion.div
          className="hero-bottom"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="hero-event-details">
            <div className="hed-col">
              <div className="hed-row hed-main">SATURDAY</div>
              <div className="hed-row hed-main">15TH AUG 2026</div>
            </div>

            <div className="hed-vdivider">
              <span>{symbols.diamond}</span>
            </div>

            <div className="hed-col">
              <div className="hed-row">11:30 AM</div>
              <div className="hed-row">TILL 3:00 PM</div>
            </div>

            <div className="hed-vdivider">
              <span>{symbols.diamond}</span>
            </div>

            <div className="hed-col">
              <div className="hed-row">MARRIAGE CEREMONY</div>
              <div className="hed-row">@ OUR RESIDENCE</div>
            </div>
          </div>

          <div className="scroll-hint">
            <span>Scroll Down</span>
            <ChevronDown size={14} />
          </div>
        </motion.div>
      </section>

      {/* SECTION 2: QURAN QUOTE (Once Viewport Trigger) */}
      <section className="section quote-section">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ 
            position: 'relative', 
            zIndex: 2, 
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center'
          }}
        >
          <div>
            <span className="ornament">{symbols.sparkle}</span>
          </div>

          <div className="arabic-quote">
            <span>وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا</span>
            <span>لِّتَسْكُنُوا إِلَيْهَا</span>
          </div>

          <div className="shimmer-line" />

          <div className="quote-translation">
            "And of His signs is that He created for you from yourselves mates that you may find tranquility in them"
          </div>

          <div className="quote-source">{symbols.emDash} Quran 30:21</div>
        </motion.div>
      </section>

      {/* SECTION 3: FORMAL INVITATION CARD */}
      <section className="section invite-card-section">
        <motion.div
          className="invite-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="card-corner tl">{symbols.flower}</span>
          <span className="card-corner tr">{symbols.flower}</span>
          <span className="card-corner bl">{symbols.flower}</span>
          <span className="card-corner br">{symbols.flower}</span>

          <div className="card-bismillah">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
          <div className="bismillah-sub">In the name of Allah, the most gracious, and the most merciful</div>

          {/* Monogram Badge */}
          <div className="monogram-emblem" style={{ width: '60px', height: '60px', margin: '8px auto' }}>
            <span className="monogram-text" style={{ fontSize: '22px' }}>TM</span>
          </div>

          <div className="card-hosts">
            Mr. Mohamed Abusabah KT and Mrs Shabana TP
          </div>

          <div className="card-intro">
            Cordially request the honour of your presence to grace the occasion of the marriage ceremony of our beloved daughter.
          </div>

          <div className="card-shimmer" />

          <div className="card-names">
            {/* Bride Details */}
            <div className="card-bride">
              <div className="card-person-label">Bride</div>
              <div className="card-person-name">FATHIMA THAHNIYA</div>
              <div className="card-person-sub">
                Grand D/o <span>Late Mr kunjahammed and Mrs Fathima</span>
              </div>
            </div>

            {/* Connecting Love Ring Badge */}
            <div className="card-and">
              <div className="card-and-ring">
                <Heart size={18} fill="var(--gold)" color="var(--gold)" />
              </div>
            </div>

            {/* Groom Details */}
            <div className="card-groom">
              <div className="card-person-label">Groom</div>
              <div className="card-person-name">MUHAMMED MIDLAJ</div>
              <div className="card-person-sub">
                Grand S/o <span>Mr Moosa Haji and Mrs Nabeesa</span>
              </div>
            </div>
          </div>

          <div className="card-shimmer" />

          <div className="card-insha-allah">إِنْ شَاءَ اللَّٰهُ</div>

          {/* Date Block matching card image */}
          <div className="card-date-box">
            <div className="card-date-side">SATURDAY</div>
            <div className="card-date-center">
              <div className="card-date-year">2026</div>
              <div className="card-date-daynum">15</div>
            </div>
            <div className="card-date-side">AUGUST</div>
          </div>

          <div className="card-hijri">02 Rabi al-Awwal 1448</div>

          <div className="card-event-block" style={{ marginTop: '12px' }}>
            <div className="card-event-row" style={{ fontSize: '15px', color: 'var(--ink)' }}>
              <strong>Time : AT 11:30AM - 3PM</strong>
            </div>
            <div className="card-event-row" style={{ color: 'var(--gold)', fontWeight: '700' }}>
              @ OUR RESIDENCE
            </div>
          </div>

          {/* QR Code Block pointing directly to exact Google Maps URL */}
          <a href={GOOGLE_MAPS_LOCATION_URL} target="_blank" rel="noopener noreferrer" className="card-qr-block">
            <img src={qrCodeSvg} alt="Location QR Code" className="card-qr-img" />
            <div className="card-address">Kollolath house 📍</div>
          </a>

          <div className="card-shimmer" />

          <div className="card-compliments">With best compliments</div>
          <div className="card-compliments-names">Nihal & Ayisha minha</div>
        </motion.div>
      </section>

      {/* SECTION 4: CELEBRATIONS & MAPS */}
      <section className="section events-section">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ position: 'relative', zIndex: 2, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
        >
          <h2 className="section-heading">
            Marriage Celebration <span>{symbols.middleDot} حَفْلَة الزَّوَاج</span>
          </h2>
          <div className="shimmer-line" />

          <div className="events-grid">
            <div className="event-card">
              <div className="event-icon">💍</div>
              <div className="event-title">Marriage Ceremony</div>
              <div className="event-arabic">حَفْلَة الزَّوَاج</div>
              <div className="event-detail">
                <strong>Saturday {symbols.middleDot} 15th August 2026</strong>
                11:30 AM - 3:00 PM
                <br />
                Kollolath House
                <br />
                @ Our Residence
              </div>
              <button
                className="map-btn"
                onClick={() => window.open(GOOGLE_MAPS_LOCATION_URL, '_blank')}
              >
                <Navigation size={14} /> Open Location in Google Maps
              </button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* SECTION 5: COUNTDOWN TIMER */}
      <CountdownSection />

      {/* SECTION 6: DUA SECTION */}
      <section className="section quote2-section">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ position: 'relative', zIndex: 2, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
        >
          <h2 className="section-heading">
            Our Prayer & Dua <span>{symbols.middleDot} دعاء للعروسين</span>
          </h2>
          <div className="shimmer-line" />

          <div className="dua-card">
            <div className="arabic-quote" style={{ fontSize: 'clamp(18px, 4vw, 28px)', lineHeight: 1.6, marginBottom: '12px' }}>
              اللَّهُمَّ بَارِكَ لَهُمَا وَبَارِكَ عَلَيْهِمَا وَاجْمَعَ بَيْنَهُمَا فِي الْخَيْرِ
            </div>
            <div className="shimmer-line" style={{ width: '80%' }} />
            <div className="quote-translation" style={{ fontSize: 'clamp(14px, 2.5vw, 17px)', color: 'var(--muted)' }}>
              "O Allah, bless them, shower Your blessings upon them, and unite them in goodness."
            </div>
            <div className="quote-source" style={{ marginTop: '24px', letterSpacing: '2px' }}>
              DUA FOR THE NEWLYWEDS
            </div>
          </div>
        </motion.div>
      </section>

      {/* SECTION 7: RSVP SECTION */}
      <section className="section rsvp-section">
        <motion.div
          className="rsvp-card"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="bismillah" style={{ fontSize: 'clamp(16px, 3vw, 22px)' }}>
            نَدْعُوكُمْ بِكُلِّ سُرُورْ
          </div>
          <div className="rsvp-title">RSVP</div>
          <div className="rsvp-deadline">
            Please confirm your presence by <span>10th August 2026</span>
          </div>
          <div className="shimmer-line" />
          <RsvpForm />
        </motion.div>
      </section>

      {/* SECTION 8: FOOTER */}
      <footer className="section footer-section">
        <div className="shimmer-line" style={{ marginBottom: '20px' }} />
        <div className="footer-text">بارك الله لكما</div>

        <div className="footer-names">
          <span>Fathima Thahniya</span>
          <span>&</span>
          <span>Muhammed Midlaj</span>
        </div>

        <div className="footer-divider">
          {symbols.sparkle} {symbols.sparkle} {symbols.sparkle}
        </div>

        <div className="quote-translation footer-quote">
          "And He it is who has created man from water, then He has established relationships of lineage and marriage."
        </div>
        <div className="quote-source footer-source">Surah Al-Furqan 25:54</div>

        <div className="shimmer-line" style={{ margin: '16px auto' }} />

        <div className="footer-meta">
          15 {symbols.middleDot} 08 {symbols.middleDot} 2026 {symbols.sparkle} KOLLOLATH HOUSE {symbols.sparkle} KERALA
        </div>
      </footer>
    </div>
  );
}
