import { useEffect, useState } from "react";

type Screen =
  | "dialer"
  | "home"
  | "help"
  | "request"
  | "dispatched"
  | "bystander"
  | "lock"
  | "contact";

const A = "/assets";

function HomeIndicator({ light = false }: { light?: boolean }) {
  return <div className={`home-indicator ${light ? "bg-white" : "bg-black"}`} />;
}

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button className="back-button" onClick={onClick} aria-label="Go back">
      ←
    </button>
  );
}

function Microphone({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`microphone ${dark ? "bg-[#be2229]" : "bg-[#da9297]"}`}>
      <span className="mic-capsule" />
      <span className="mic-stem" />
    </div>
  );
}

function PhoneDialer({ navigate }: { navigate: (screen: Screen) => void }) {
  const [number, setNumber] = useState("");
  const keys = [
    ["1", ""],
    ["2", "A B C"],
    ["3", "D E F"],
    ["4", "G H I"],
    ["5", "J K L"],
    ["6", "M N O"],
    ["7", "P Q R S"],
    ["8", "T U V"],
    ["9", "W X Y Z"],
    ["*", ""],
    ["0", "+"],
    ["#", ""],
  ];

  return (
    <main className="screen dialer-screen">
      <button
        className="contact-add"
        onClick={() => navigate("lock")}
        aria-label="Open trusted contact alert preview"
      >
        <span>+</span>
      </button>
      <div className="dialed-number">{number}</div>
      <div className="keypad">
        {keys.map(([digit, letters]) => (
          <button
            key={digit}
            className="dial-key"
            onClick={() => setNumber((value) => value + digit)}
            aria-label={`Dial ${digit}`}
          >
            <span>{digit}</span>
            <small>{letters}</small>
          </button>
        ))}
      </div>
      <div className="dial-actions">
        <button className="sos-button" onClick={() => navigate("home")}>
          SOS
        </button>
        <button className="call-button" onClick={() => setNumber("")} aria-label="Call">
          <span className="phone-glyph">●</span>
        </button>
        <button
          className={`delete-button ${number ? "visible" : ""}`}
          onClick={() => setNumber((value) => value.slice(0, -1))}
          aria-label="Delete last digit"
        >
          ⌫
        </button>
      </div>
      <nav className="phone-tabs" aria-label="Phone">
        {[
          ["★", "Favorites"],
          ["◷", "Recents"],
          ["●", "Contacts"],
          ["⠿", "Keypad"],
          ["◎", "Voicemail"],
        ].map(([icon, label]) => (
          <button key={label} className={label === "Keypad" ? "active" : ""}>
            <span>{icon}</span>
            <small>{label}</small>
          </button>
        ))}
      </nav>
      <HomeIndicator />
    </main>
  );
}

function HomeScreen({ navigate }: { navigate: (screen: Screen) => void }) {
  return (
    <main className="screen home-screen">
      <BackButton onClick={() => navigate("dialer")} />
      <button
        className="settings-button"
        onClick={() => navigate("lock")}
        aria-label="Trusted contact"
      >
        <img src={`${A}/62e8c.svg`} alt="" />
      </button>
      <h1 className="emergency-title">Emergency</h1>
      <h2 className="hero-heading">Emergency assistance when it matters the most</h2>
      <img className="ambulance-art" src={`${A}/80c53.png`} alt="Ambulance in a city" />
      <img className="home-mic-art" src={`${A}/5e4b2.svg`} alt="" />
      <section className="home-actions">
        <h3>How can we help you?</h3>
        <button className="primary-button" onClick={() => navigate("help")}>
          <span>I need emergency help</span>
          <span>→</span>
        </button>
        <button className="secondary-button" onClick={() => navigate("bystander")}>
          <span>I am helping someone</span>
          <span>→</span>
        </button>
      </section>
      <HomeIndicator />
    </main>
  );
}

function HelpScreen({ navigate }: { navigate: (screen: Screen) => void }) {
  const choose = () => navigate("request");
  return (
    <main className="screen help-screen">
      <BackButton onClick={() => navigate("home")} />
      <section className="help-options">
        <h1>What kind of help do you need?</h1>
        <button className="option-card highlighted" onClick={choose}>
          <img src={`${A}/309a5.svg`} alt="" />
          <span>
            <strong>Ambulance</strong>
            <small>(Call ambulance and share location)</small>
          </span>
        </button>
        <button className="option-card" onClick={choose}>
          <img src={`${A}/f7a2b.svg`} alt="" />
          <span>
            <strong>Police</strong>
            <small>(Call police and share location)</small>
          </span>
        </button>
      </section>
      <HomeIndicator />
    </main>
  );
}

function RequestSent({ navigate }: { navigate: (screen: Screen) => void }) {
  useEffect(() => {
    const timeout = window.setTimeout(() => navigate("dispatched"), 1100);
    return () => window.clearTimeout(timeout);
  }, [navigate]);

  return (
    <main className="screen request-screen fade-in">
      <h1>
        Sending your
        <br />
        emergency request...
      </h1>
      <div className="request-icon">
        <img src={`${A}/bbedd.svg`} alt="" />
      </div>
      <div className="progress-list">
        {[
          "Getting your location",
          "Contacting emergency services",
          "Notifying your emergency contacts",
        ].map((label, index) => (
          <div key={label} style={{ animationDelay: `${index * 180}ms` }}>
            <img src={`${A}/d2063.svg`} alt="" />
            <span>{label}</span>
          </div>
        ))}
      </div>
      <HomeIndicator />
    </main>
  );
}

function MapPanel() {
  return (
    <div className="map-panel">
      <img className="map-image" src={`${A}/87f36.png`} alt="Map of Birmingham" />
      <div className="map-time">
        <strong>Time</strong>
        <span>08:00</span>
      </div>
      <img className="zoom-controls" src={`${A}/9d633.svg`} alt="" />
      <div className="street-view">
        <img src={`${A}/68ec0.png`} alt="" />
      </div>
      <img className="google-logo" src={`${A}/5345d.svg`} alt="Google" />
      <div className="map-legal">
        <span>Map data @2019 Google</span>
        <span>Terms of Use</span>
        <span>Report a map error</span>
      </div>
    </div>
  );
}

function DispatchedScreen() {
  return (
    <main className="screen dispatched-screen fade-in">
      <img className="success-icon" src={`${A}/049df.svg`} alt="" />
      <h1>Help is on the way</h1>
      <p>Ambulance Dispatched</p>
      <MapPanel />
      <HomeIndicator />
    </main>
  );
}

function BystanderScreen({ navigate }: { navigate: (screen: Screen) => void }) {
  return (
    <main className="screen bystander-screen">
      <BackButton onClick={() => navigate("home")} />
      <section className="bystander-content">
        <h1>What’s the situation?</h1>
        <img src={`${A}/be98a.svg`} alt="" />
        <p>What do you see?</p>
        {[
          ["Unconscious", ""],
          ["Injured", "(Bleeding, fractured)"],
          ["Road Accident", ""],
        ].map(([title, note]) => (
          <button key={title} className="situation-card" onClick={() => navigate("dispatched")}>
            <strong>{title}</strong>
            {note && <small>{note}</small>}
          </button>
        ))}
      </section>
      <HomeIndicator />
    </main>
  );
}

function LockScreen({ navigate }: { navigate: (screen: Screen) => void }) {
  return (
    <main className="screen lock-screen">
      <img className="lock-bg" src={`${A}/db780.png`} alt="" />
      <div className="lock-content">
        <img className="lock-icon" src={`${A}/0f641.svg`} alt="" />
        <div className="lock-time">9:41</div>
        <div className="lock-date">Monday, June 3</div>
        <button className="notification" onClick={() => navigate("contact")}>
          <strong>
            Emergency <span>9:41</span>
          </strong>
          <span>Your loved one has requested emergency assistance.</span>
          <span>Tap for updates.</span>
        </button>
      </div>
      <img className="flashlight" src={`${A}/4bd6b.svg`} alt="" />
      <img className="camera" src={`${A}/19708.svg`} alt="" />
      <HomeIndicator light />
    </main>
  );
}

function ContactScreen() {
  const [notice, setNotice] = useState("");
  return (
    <main className="screen contact-screen fade-in">
      <h1>
        Your loved one has
        <br />
        requested emergency
        <br />
        assistance
      </h1>
      <p>Help is on the way</p>
      <MapPanel />
      <div className="contact-actions">
        <button onClick={() => setNotice("Message opened")}>
          <img src={`${A}/03b43.svg`} alt="" /> Message
        </button>
        <button className="call-contact" onClick={() => setNotice("Calling emergency contact…")}>
          <img src={`${A}/a8994.svg`} alt="" /> Call
        </button>
      </div>
      {notice && (
        <div className="toast" role="status">
          {notice}
        </div>
      )}
      <HomeIndicator />
    </main>
  );
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("dialer");
  const navigate = (next: Screen) => setScreen(next);

  if (screen === "dialer") return <PhoneDialer navigate={navigate} />;
  if (screen === "home") return <HomeScreen navigate={navigate} />;
  if (screen === "help") return <HelpScreen navigate={navigate} />;
  if (screen === "request") return <RequestSent navigate={navigate} />;
  if (screen === "bystander") return <BystanderScreen navigate={navigate} />;
  if (screen === "lock") return <LockScreen navigate={navigate} />;
  if (screen === "contact") return <ContactScreen />;
  return <DispatchedScreen />;
}
