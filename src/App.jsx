import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "motion/react";
import { useEffect, useState } from "react";
import "./App.css";

function App() {
   const { scrollYProgress } = useScroll();
  const [activeRitual, setActiveRitual] = useState("restore");
  const [menuOpen, setMenuOpen] = useState(false);
 useEffect(() => {
  const cursor = document.querySelector(".custom-cursor");

  if (!cursor) return;

  const moveCursor = (event) => {
  const target = event.target.closest(
    "button, a, .ritual-button, .menu-links button, .cta-button"
  );

  let x = event.clientX;
  let y = event.clientY;

  if (target) {
    const rect = target.getBoundingClientRect();

    const targetX = rect.left + rect.width / 2;
    const targetY = rect.top + rect.height / 2;

    x += (targetX - x) * 0.12;
    y += (targetY - y) * 0.12;
  }

  cursor.style.setProperty("--cursor-x", `${x}px`);
  cursor.style.setProperty("--cursor-y", `${y}px`);
};
const moveAmbientLight = (event) => {
  document.documentElement.style.setProperty(
    "--mouse-x",
    `${event.clientX}px`
  );

  document.documentElement.style.setProperty(
    "--mouse-y",
    `${event.clientY}px`
  );
};
  const interactiveElements = document.querySelectorAll(
    "button, a, .ritual-button"
  );

  const handleEnter = (event) => {
    cursor.classList.add("cursor-hover");

    const label = cursor.querySelector(".cursor-label");

    if (!label) return;

    if (event.currentTarget.classList.contains("menu-button")) {
      label.textContent = "MENU";
    } else if (event.currentTarget.classList.contains("cta-button")) {
      label.textContent = "EXPLORE";
    } else if (event.currentTarget.classList.contains("ritual-button")) {
      label.textContent = "SELECT";
    } else {
      label.textContent = "OPEN";
    }
  };

  const handleLeave = () => {
    cursor.classList.remove("cursor-hover");

    const label = cursor.querySelector(".cursor-label");

    if (label) {
      label.textContent = "";
    }
  };

  window.addEventListener("mousemove", moveCursor);
window.addEventListener("mousemove", moveAmbientLight);
  interactiveElements.forEach((element) => {
    element.addEventListener("mouseenter", handleEnter);
    element.addEventListener("mouseleave", handleLeave);
  });

  return () => {
    window.removeEventListener("mousemove", moveCursor);
    window.removeEventListener("mousemove", moveAmbientLight);
    interactiveElements.forEach((element) => {
      element.removeEventListener("mouseenter", handleEnter);
      element.removeEventListener("mouseleave", handleLeave);
    });
  };
}, []);
  const rituals = {
    restore: {
      number: "01",
      name: "RESTORE",
      title: "Recover with intention.",
      description:
        "Electrolytes + minerals designed for everyday hydration and recovery.",
      detail: "MAGNESIUM / POTASSIUM / VITAMIN B6",
    },
    focus: {
      number: "02",
      name: "FOCUS",
      title: "Stay clear. Stay present.",
      description:
        "A refined hydration ritual for long study sessions, work and deep focus.",
      detail: "MINERALS / TRACE ELEMENTS / B-VITAMINS",
    },
    move: {
      number: "03",
      name: "MOVE",
      title: "Hydration for motion.",
      description:
        "Built around active days, training sessions and everything in between.",
      detail: "ELECTROLYTES / MINERALS / RECOVERY",
    },
  };

  const active = rituals[activeRitual];
  const bottleY = useTransform(
    scrollYProgress,
    [0, 0.45, 1],
    [0, -80, -260]
  );

  const bottleRotate = useTransform(
    scrollYProgress,
    [0, 0.45, 1],
    [0, 8, -12]
  );

  const bottleScale = useTransform(
    scrollYProgress,
    [0, 0.45, 1],
    [1, 1.08, 0.82]
  );
   const storyBottleY = useTransform(
  scrollYProgress,
  [0.18, 0.32, 0.5, 0.68, 0.82],
  [220, 80, -10, -80, -180]
);

const storyBottleRotate = useTransform(
  scrollYProgress,
  [0.18, 0.35, 0.52, 0.7, 0.82],
  [-18, -6, 2, 10, 18]
);

const storyBottleScale = useTransform(
  scrollYProgress,
  [0.18, 0.35, 0.52, 0.7, 0.82],
  [0.58, 0.82, 1.05, 0.9, 0.62]
);

const storyBottleX = useTransform(
  scrollYProgress,
  [0.18, 0.35, 0.52, 0.7, 0.82],
  [80, 35, 0, -35, -80]
);

const storyBottleOpacity = useTransform(
  scrollYProgress,
  [0.16, 0.24, 0.72, 0.84],
  [0, 1, 1, 0]
);

  return (
    <main className="soma-page">
       <div className="custom-cursor">
      <span className="cursor-dot" />
      <span className="cursor-ring" />
      <span className="cursor-label" />
    </div>
 <div className="ambient-background">
      <div className="ambient-glow ambient-glow-one" />
      <div className="ambient-glow ambient-glow-two" />
      <div className="ambient-grain" />
    </div>
      <header className="nav">
        <div className="logo">SŌMA</div>

        <div className="nav-meta">
          <span>01 / 03</span>
          <span>Functional hydration</span>
        </div>

      <button
  className={`menu-button ${menuOpen ? "is-open" : ""}`}
  type="button"
  onClick={() => setMenuOpen((open) => !open)}
>
  {menuOpen ? "Close" : "Menu"}
</button>
      </header>
<AnimatePresence>
  {menuOpen && (
    <motion.div
      className="menu-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
    >
      <div className="menu-overlay-inner">

        <div className="menu-eyebrow">
          SŌMA / NAVIGATION
        </div>

        <nav className="menu-links">

          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              });
            }}
          >
            <span>01</span>
            <strong>HOME</strong>
            <i>↗</i>
          </button>

          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              document
                .querySelector(".story-section")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <span>02</span>
            <strong>RESTORE</strong>
            <i>↗</i>
          </button>

          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              document
                .querySelector(".ritual-section")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <span>03</span>
            <strong>YOUR RITUAL</strong>
            <i>↗</i>
          </button>

          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              document
                .querySelector(".material-section")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <span>04</span>
            <strong>THE FORMULA</strong>
            <i>↗</i>
          </button>
<button
  type="button"
  onClick={() => {
    setMenuOpen(false);
    document
      .querySelector(".ritual-day-section")
      ?.scrollIntoView({ behavior: "smooth" });
  }}
>
  <span>05</span>
  <strong>DAILY RITUAL</strong>
  <i>↗</i>
</button>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              document
                .querySelector(".final-cta-section")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <span>06</span>
            <strong>FIND YOUR RITUAL</strong>
            <i>↗</i>
          </button>

        </nav>

        <div className="menu-footer">
          <span>FUNCTIONAL HYDRATION</span>
          <span>SŌMA / 2026</span>
        </div>

      </div>
    </motion.div>
  )}
</AnimatePresence>
      <section className="hero">
        <div className="hero-copy">
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            Functional hydration / 01
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            Drink less
            <br />
            ordinary.
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.75,
              delay: 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            Everyday hydration, refined for how you move,
            recover and live.
          </motion.p>
        </div>

        <div className="product-stage">
          <div className="product-glow" />

          <motion.img
            src="/assets/soma-01-restore.png"
            alt="SŌMA Restore functional hydration bottle"
            className="bottle"
            initial={{
              opacity: 0,
              y: 100,
              scale: 0.88,
              rotate: -4,
            }}
            animate={{
  opacity: 1,
  y: [100, -12, 0],
  scale: [0.88, 1.02, 1],
  rotate: [-4, 1, 0],
}}
transition={{
  duration: 1.6,
  delay: 0.2,
  ease: [0.16, 1, 0.3, 1],
}}
style={{
  y: bottleY,
  rotate: bottleRotate,
  scale: bottleScale,
}}
          />

          <motion.div
            className="product-label"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <span>01</span>
            <strong>RESTORE</strong>
            <small>Electrolytes + minerals</small>
          </motion.div>
        </div>

        <motion.div
          className="scroll-hint"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <span>Scroll to discover</span>
          <span className="scroll-line" />
        </motion.div>
      </section>
     <section className="story-section">
  <div className="story-grid">

    <motion.div
      className="story-copy"
      initial={{ opacity: 0, x: -70 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{
        duration: 1,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <span className="story-index">02 / RESTORE</span>

      <h2>
        Hydration,
        <br />
        <em>redefined.</em>
      </h2>

      <p>
        A precise blend of electrolytes and minerals,
        designed for everyday recovery.
      </p>

      <div className="story-meta">
        <span>MAGNESIUM</span>
        <span>POTASSIUM</span>
        <span>VITAMIN B6</span>
      </div>
    </motion.div>

    <motion.div
      className="story-bottle"
      style={{
        y: storyBottleY,
        x: storyBottleX,
        rotate: storyBottleRotate,
        scale: storyBottleScale,
        opacity: storyBottleOpacity,
      }}
    >
      <div className="story-bottle-glow" />

      <img
        src="/assets/soma-01-restore.png"
        alt="SŌMA Restore"
      />
    </motion.div>

    <motion.div
      className="story-orbit"
      initial={{
        opacity: 0,
        scale: 0.7,
        rotate: -25,
      }}
      whileInView={{
        opacity: 1,
        scale: 1,
        rotate: 0,
      }}
      viewport={{
        once: true,
        amount: 0.3,
      }}
      transition={{
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <div className="orbit-ring orbit-ring-one" />
      <div className="orbit-ring orbit-ring-two" />

      <span className="orbit-word">
        ELECTROLYTES
      </span>

      <span className="orbit-word orbit-word-two">
        MINERALS
      </span>

      <div className="orbit-dot" />

      <div className="orbit-center">
        <span>02</span>
        <strong>RESTORE</strong>
      </div>
    </motion.div>

  </div>
</section>
      <section className="ritual-section">
        <div className="ritual-heading">
          <span>03 / YOUR RITUAL</span>

          <h2>
            Choose your
            <br />
            <em>rhythm.</em>
          </h2>
        </div>

        <div className="ritual-layout">
          <div className="ritual-selector">
            {Object.entries(rituals).map(([key, ritual]) => (
              <button
                key={key}
                type="button"
                className={`ritual-button ${
                  activeRitual === key ? "active" : ""
                }`}
                onClick={() => setActiveRitual(key)}
              >
                <span>{ritual.number}</span>
                <strong>{ritual.name}</strong>
                <i>↗</i>
              </button>
            ))}
          </div>

          <motion.div
            className="ritual-display"
            key={activeRitual}
            initial={{ opacity: 0, y: 35, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.65,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <div className="ritual-visual">
  <div className="ritual-visual-ring ring-one" />
  <div className="ritual-visual-ring ring-two" />

  <div className="ritual-visual-core">
    <span>{active.number}</span>
    <strong>{active.name}</strong>
  </div>
</div>
            <span className="ritual-number">{active.number}</span>

            <h3>{active.name}</h3>

            <h4>{active.title}</h4>

            <p>{active.description}</p>

            <div className="ritual-detail">
              {active.detail}
            </div>
          </motion.div>
        </div>
      </section>
      <section className="material-section">
  <div className="material-intro">
    <span>04 / THE FORMULA</span>

    <h2>
      What goes
      <br />
      <em>inside.</em>
    </h2>

    <p>
      Three essential elements. One refined hydration ritual.
    </p>
  </div>

  <div className="material-stage">
    <motion.div
      className="material-orb orb-magnesium"
      animate={{
        y: [0, -18, 0],
        x: [0, 12, 0],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <span>Mg</span>
    </motion.div>

    <motion.div
      className="material-orb orb-potassium"
      animate={{
        y: [0, 20, 0],
        x: [0, -15, 0],
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut",
        delay: 0.5,
      }}
    >
      <span>K</span>
    </motion.div>

    <motion.div
      className="material-orb orb-b6"
      animate={{
        y: [0, -14, 0],
        x: [0, -10, 0],
      }}
      transition={{
        duration: 4.5,
        repeat: Infinity,
        ease: "easeInOut",
        delay: 1,
      }}
    >
      <span>B6</span>
    </motion.div>

    <div className="material-center">
      <span>FORMULA / 01</span>

      <strong>SŌMA</strong>

      <small>
        Electrolytes
        <br />
        Minerals
        <br />
        Recovery
      </small>
    </div>
  </div>

  <div className="material-list">
    <div>
      <span>01</span>
      <strong>MAGNESIUM</strong>
      <small>Everyday recovery</small>
    </div>

    <div>
      <span>02</span>
      <strong>POTASSIUM</strong>
      <small>Fluid balance</small>
    </div>

    <div>
      <span>03</span>
      <strong>VITAMIN B6</strong>
      <small>Daily function</small>
    </div>
  </div>
</section>
<section className="ritual-day-section">
  <div className="day-header">
    <span>05 / DAILY RITUAL</span>

    <h2>
      Designed for
      <br />
      <em>your day.</em>
    </h2>
  </div>

  <div className="day-timeline">
    <motion.div
      className="day-line"
      initial={{ scaleY: 0 }}
      whileInView={{ scaleY: 1 }}
      viewport={{ once: true }}
      transition={{
        duration: 1.4,
        ease: [0.16, 1, 0.3, 1],
      }}
    />

    <motion.article
      className="day-moment"
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.8 }}
    >
      <span>06:30</span>

      <div>
        <small>WAKE</small>
        <h3>Start clear.</h3>
        <p>
          Begin the day with a clean hydration ritual
          before the world gets loud.
        </p>
      </div>
    </motion.article>

    <motion.article
      className="day-moment day-moment-right"
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.8, delay: 0.15 }}
    >
      <span>12:40</span>

      <div>
        <small>RESET</small>
        <h3>Find your rhythm.</h3>
        <p>
          A mineral reset for long days, deep work
          and everything between.
        </p>
      </div>
    </motion.article>

    <motion.article
      className="day-moment"
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.8, delay: 0.15 }}
    >
      <span>18:20</span>

      <div>
        <small>RECOVER</small>
        <h3>Come back stronger.</h3>
        <p>
          Replenish what the day took from you
          and slow things down.
        </p>
      </div>
    </motion.article>

    <motion.article
      className="day-moment day-moment-right"
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.8, delay: 0.15 }}
    >
      <span>23:10</span>

      <div>
        <small>REST</small>
        <h3>End softly.</h3>
        <p>
          A simple ritual to close the day
          and prepare for tomorrow.
        </p>
      </div>
    </motion.article>
  </div>
</section>
<section className="final-cta-section">
  <div className="cta-noise" />

  <motion.div
    className="cta-bottle"
    initial={{ opacity: 0, y: 100, scale: 0.82, rotate: -8 }}
    whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{
      duration: 1.3,
      ease: [0.16, 1, 0.3, 1],
    }}
  >
    <img
      src="/assets/soma-01-restore.png"
      alt="SŌMA Restore"
    />
  </motion.div>

  <div className="cta-copy">
    <span>06 / FIND YOUR RITUAL</span>

    <h2>
      Make hydration
      <br />
      <em>intentional.</em>
    </h2>

    <p>
      One bottle. One ritual. Better days,
      one sip at a time.
    </p>

    <button
      type="button"
      className="cta-button"
      onClick={() =>
        document
          .querySelector(".ritual-section")
          ?.scrollIntoView({ behavior: "smooth" })
      }
    >
      <span>EXPLORE SŌMA</span>
      <strong>↗</strong>
    </button>
  </div>

  <div className="cta-meta">
    <span>SŌMA / 2026</span>
    <span>FUNCTIONAL HYDRATION</span>
  </div>
</section>
    </main>
  );
}

export default App;