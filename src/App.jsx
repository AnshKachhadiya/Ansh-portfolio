
import { useEffect, useRef, useState } from "react";

function App() {
  const canvasRef = useRef(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [robotMotion, setRobotMotion] = useState({
    x: 0, y: 0, rotate: 0, eyeX: 0, eyeY: 0,
  });

  const links = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  const skills = [
    {
      title: "Backend Development",
      icon: "⌘",
      color: "#a78bfa",
      items: ["Java", "Spring Boot", "Spring Security", "REST APIs", "JWT Authentication", "Hibernate"],
    },
    {
      title: "Database & Caching",
      icon: "◈",
      color: "#67e8f9",
      items: ["MongoDB", "MySQL", "PostgreSQL", "Redis"],
    },
    {
      title: "DevOps & Messaging",
      icon: "⚙",
      color: "#86efac",
      items: ["Docker", "Apache Kafka", "Git", "GitHub", "Postman"],
    },
    {
      title: "Frontend Development",
      icon: "◇",
      color: "#f9a8d4",
      items: ["HTML", "CSS", "JavaScript", "React", "Responsive Design", "Tailwind CSS"],
    },
  ];

  const projects = [
    {
      number: "01",
      title: "ShopSphere",
      subtitle: "E-Commerce Backend",
      status: "COMPLETED PROJECT",
      description:
        "A backend-focused e-commerce application built to manage products, users, authentication, shopping carts and orders. Focused on secure APIs and scalable backend architecture.",
      technologies: ["Java", "Spring Boot", "MongoDB", "Spring Security", "JWT", "REST APIs"],
      color: "#a78bfa",
      icon: "🛒",
    },
    {
      number: "02",
      title: "Journal App",
      subtitle: "Advanced Backend Application",
      status: "COMPLETED PROJECT",
      description:
        "A feature-rich journal application built with Spring Boot. Includes secure JWT authentication, MongoDB, Redis caching, Kafka messaging, Docker containerization and external API integration.",
      technologies: ["Java", "Spring Boot", "MongoDB", "JWT", "Kafka", "Docker", "Redis", "Swagger", "External API"],
      color: "#67e8f9",
      icon: "📓",
    },
    {
      number: "03",
      title: "Student Feedback System",
      subtitle: "Full Stack Application",
      status: "COMPLETED PROJECT",
      description:
        "A full stack web application developed to collect and manage student feedback. It combines a frontend built with HTML, CSS and JavaScript with a Java Spring Boot backend.",
      technologies: ["HTML", "CSS", "JavaScript", "Java", "Spring Boot", "MySQL"],
      color: "#86efac",
      icon: "🎓",
    },
  ];

  const contacts = [
    {
      icon: "✉",
      title: "Email",
      description: "Connect with me via email",
      action: "Send Email",
      link: "mailto:anshkachhadiya6@gmail.com",
    },
    {
      icon: "⌘",
      title: "GitHub",
      description: "Explore my projects and code",
      action: "Visit GitHub",
      link: "https://github.com/AnshKachhadiya",
    },
    {
      icon: "in",
      title: "LinkedIn",
      description: "Connect professionally",
      action: "Connect on LinkedIn",
      link: "https://www.linkedin.com/in/ansh-kachhadiya/",
    },
  ];

  // Animated particle network background
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let animationId;
    let width = 0;
    let height = 0;
    let particles = [];

    const createParticles = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;

      const count = Math.min(85, Math.floor(width / 15));

      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        radius: Math.random() * 1.5 + 0.5,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((particle, i) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < 0 || particle.x > width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > height) particle.vy *= -1;

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(167,139,250,0.65)";
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const other = particles[j];
          const dx = particle.x - other.x;
          const dy = particle.y - other.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 115) {
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `rgba(103,232,249,${0.12 * (1 - distance / 115)})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      });

      animationId = requestAnimationFrame(draw);
    };

    createParticles();
    draw();

    window.addEventListener("resize", createParticles);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", createParticles);
    };
  }, []);

  // Scroll progress and section reveal
  useEffect(() => {
    const updateScroll = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;

      setScrollProgress(
        scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0
      );
    };

    window.addEventListener("scroll", updateScroll, { passive: true });
    updateScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(".reveal").forEach((element) => {
      observer.observe(element);
    });

    return () => {
      window.removeEventListener("scroll", updateScroll);
      observer.disconnect();
    };
  }, []);

  // Cursor glow position
  useEffect(() => {
    const handlePointer = (event) => {
      setMouse({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener("pointermove", handlePointer, { passive: true });

    return () => window.removeEventListener("pointermove", handlePointer);
  }, []);

  const handleHeroMouseMove = (event) => {
    if (window.innerWidth < 768) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const mouseX = event.clientX - (rect.left + rect.width / 2);
    const mouseY = event.clientY - (rect.top + rect.height / 2);

    setRobotMotion({
      x: Math.max(-20, Math.min(20, mouseX / 18)),
      y: Math.max(-16, Math.min(16, mouseY / 18)),
      rotate: Math.max(-12, Math.min(12, mouseX / 35)),
      eyeX: Math.max(-6, Math.min(6, mouseX / 55)),
      eyeY: Math.max(-5, Math.min(5, mouseY / 55)),
    });
  };

  const resetRobotMotion = () => {
    setRobotMotion({ x: 0, y: 0, rotate: 0, eyeX: 0, eyeY: 0 });
  };

  const handleCardMove = (event) => {
    if (window.innerWidth < 768) return;

    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 12;
    const rotateX = ((0.5 - y / rect.height)) * 10;

    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-7px)`;
    card.style.setProperty("--glow-x", `${x}px`);
    card.style.setProperty("--glow-y", `${y}px`);
  };

  const resetCard = (event) => {
    event.currentTarget.style.transform = "";
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Inter:wght@400;500;600;700;800;900&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          scroll-behavior: smooth;
        }

        :root {
          --bg: #070b14;
          --surface: #0d1422;
          --surface2: #101a2c;
          --text: #f3f6ff;
          --muted: #94a3b8;
          --purple: #a78bfa;
          --cyan: #67e8f9;
          --border: rgba(148,163,184,.14);
        }

        body {
          background: var(--bg);
          color: var(--text);
          font-family: 'Inter', sans-serif;
          overflow-x: hidden;
        }

        a { color: inherit; text-decoration: none; }
        button { font-family: inherit; }
        ::selection { background: #a78bfa; color: #070b14; }

        .app {
          min-height: 100vh;
          position: relative;
          overflow: hidden;
          background:
            radial-gradient(ellipse at 12% 15%, rgba(124,58,237,.10), transparent 35%),
            radial-gradient(ellipse at 90% 40%, rgba(34,211,238,.07), transparent 35%),
            var(--bg);
        }

        .particle-canvas {
          position: fixed;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 0;
          opacity: .75;
        }

        .cursor-glow {
          position: fixed;
          width: 340px;
          height: 340px;
          border-radius: 50%;
          pointer-events: none;
          z-index: 0;
          background: radial-gradient(circle, rgba(103,232,249,.055), transparent 70%);
          transform: translate(-50%, -50%);
          transition: left .12s ease-out, top .12s ease-out;
        }

        .scroll-progress {
          position: fixed;
          top: 0;
          left: 0;
          height: 3px;
          background: linear-gradient(90deg, #a78bfa, #67e8f9);
          z-index: 100;
          box-shadow: 0 0 12px #67e8f9;
          transition: width .1s linear;
        }

        .grid-background {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          opacity: .12;
          background-image:
            linear-gradient(rgba(148,163,184,.07) 1px, transparent 1px),
            linear-gradient(90deg, rgba(148,163,184,.07) 1px, transparent 1px);
          background-size: 55px 55px;
          mask-image: linear-gradient(to bottom, black, transparent 90%);
        }

        .orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(95px);
          pointer-events: none;
          opacity: .16;
          animation: orbFloat 12s ease-in-out infinite alternate;
        }

        .orb-one {
          width: 300px;
          height: 300px;
          background: #7c3aed;
          top: 250px;
          left: -160px;
        }

        .orb-two {
          width: 280px;
          height: 280px;
          background: #0891b2;
          top: 950px;
          right: -160px;
          animation-delay: 2s;
        }

        .orb-three {
          width: 240px;
          height: 240px;
          background: #6d28d9;
          top: 1900px;
          left: 35%;
          animation-delay: 4s;
        }

        @keyframes orbFloat {
          from { transform: translate3d(0,-20px,0) scale(.95); }
          to { transform: translate3d(35px,55px,0) scale(1.12); }
        }

        .container {
          width: min(1160px, calc(100% - 48px));
          margin: auto;
          position: relative;
          z-index: 1;
        }

        /* NAVBAR */

        .navbar {
          height: 82px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid var(--border);
          position: relative;
          z-index: 10;
        }

        .logo {
          font-size: 20px;
          font-weight: 900;
          letter-spacing: -1px;
        }

        .logo span { color: var(--purple); }

        .logo-small {
          font-family: 'DM Mono', monospace;
          font-size: 9px;
          color: var(--muted);
          letter-spacing: 3px;
          margin-top: 4px;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 34px;
        }

        .nav-links a {
          font-size: 12px;
          color: var(--muted);
          transition: .3s;
          font-weight: 600;
          position: relative;
        }

        .nav-links a:not(.nav-contact)::after {
          content: "";
          position: absolute;
          bottom: -7px;
          left: 0;
          width: 0;
          height: 1px;
          background: var(--cyan);
          transition: width .3s;
        }

        .nav-links a:hover { color: var(--cyan); }
        .nav-links a:hover::after { width: 100%; }

        .nav-contact {
          border: 1px solid rgba(167,139,250,.5);
          padding: 11px 18px;
          border-radius: 7px;
          color: var(--purple) !important;
        }

        .nav-contact:hover { background: rgba(167,139,250,.12); }

        .menu-toggle {
          display: none;
          background: none;
          color: white;
          border: 1px solid var(--border);
          border-radius: 8px;
          width: 42px;
          height: 42px;
          font-size: 22px;
          cursor: pointer;
        }

        /* HERO */

        .hero {
          min-height: 700px;
          display: grid;
          grid-template-columns: 1.15fr .85fr;
          align-items: center;
          gap: 35px;
          padding: 65px 0 85px;
          position: relative;
        }

        .hero-content {
          position: relative;
          z-index: 2;
          animation: heroEnter .9s cubic-bezier(.2,.8,.2,1) both;
        }

        @keyframes heroEnter {
          from { opacity: 0; transform: translateY(35px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: var(--cyan);
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          letter-spacing: 2px;
          border: 1px solid rgba(103,232,249,.22);
          background: rgba(103,232,249,.05);
          padding: 10px 14px;
          border-radius: 5px;
          margin-bottom: 30px;
          box-shadow: 0 0 25px rgba(103,232,249,.04);
        }

        .status-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #4ade80;
          box-shadow: 0 0 12px #4ade80;
          animation: blink 1.5s infinite;
        }

        @keyframes blink {
          50% { opacity: .35; transform: scale(.8); }
        }

        .hero-small {
          font-size: 14px;
          font-weight: 700;
          color: var(--muted);
          letter-spacing: 5px;
          margin-bottom: 10px;
        }

        .hero h1 {
          font-size: clamp(42px, 6.2vw, 76px);
          line-height: 1.04;
          font-weight: 900;
          letter-spacing: -4px;
          max-width: 680px;
        }

        .gradient-text {
          background: linear-gradient(100deg, #c4b5fd 5%, #67e8f9 90%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: gradientMove 5s linear infinite;
        }

        @keyframes gradientMove {
          to { background-position: 200% center; }
        }

        .hero-role {
          font-size: 20px;
          color: var(--cyan);
          margin-top: 24px;
          font-weight: 600;
        }

        .hero-description {
          color: var(--muted);
          font-size: 14px;
          line-height: 1.9;
          max-width: 520px;
          margin-top: 19px;
        }

        .hero-buttons {
          display: flex;
          gap: 13px;
          margin-top: 32px;
          flex-wrap: wrap;
        }

        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          padding: 14px 22px;
          border-radius: 7px;
          font-size: 12px;
          font-weight: 700;
          transition: .3s;
          border: 1px solid transparent;
        }

        .btn-primary {
          color: #090d18;
          background: linear-gradient(110deg, #c4b5fd, #67e8f9);
          box-shadow: 0 0 25px rgba(103,232,249,.12);
        }

        .btn-primary:hover {
          transform: translateY(-5px) scale(1.03);
          box-shadow: 0 12px 35px rgba(103,232,249,.25);
        }

        .btn-outline {
          border-color: var(--border);
          color: white;
          background: rgba(255,255,255,.02);
        }

        .btn-outline:hover {
          border-color: var(--purple);
          color: var(--purple);
          transform: translateY(-4px);
          box-shadow: 0 0 25px rgba(167,139,250,.1);
        }

        .hero-socials {
          display: flex;
          gap: 20px;
          margin-top: 34px;
        }

        .hero-socials a {
          font-size: 12px;
          color: var(--muted);
          transition: .3s;
        }

        .hero-socials a:hover {
          color: var(--cyan);
          transform: translateY(-3px);
        }

        /* ROBOT SCENE */

        .hero-visual {
          min-height: 490px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          perspective: 1000px;
          animation: visualEnter 1.2s .2s both;
        }

        @keyframes visualEnter {
          from { opacity: 0; transform: translateY(30px) scale(.94); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        .visual-ring {
          position: absolute;
          width: 390px;
          height: 390px;
          border: 1px solid rgba(167,139,250,.23);
          border-radius: 50%;
          animation: spin 24s linear infinite;
        }

        .visual-ring::before,
        .visual-ring::after {
          content: "";
          position: absolute;
          border: 1px dashed rgba(103,232,249,.3);
          border-radius: 50%;
          inset: 25px;
        }

        .visual-ring::after {
          inset: 55px;
          border-style: solid;
          border-color: rgba(167,139,250,.2);
        }

        .ring-orbit {
          position: absolute;
          width: 12px;
          height: 12px;
          background: var(--cyan);
          border-radius: 50%;
          top: 30px;
          left: 50%;
          box-shadow: 0 0 18px var(--cyan);
        }

        .ring-orbit-two {
          position: absolute;
          width: 8px;
          height: 8px;
          background: var(--purple);
          border-radius: 50%;
          bottom: 70px;
          right: 10px;
          box-shadow: 0 0 18px var(--purple);
        }

        @keyframes spin { to { transform: rotate(360deg); } }

        .profile-frame {
          width: 285px;
          height: 350px;
          position: relative;
          z-index: 2;
          border-radius: 140px 140px 25px 25px;
          padding: 7px;
          background: linear-gradient(145deg, #a78bfa, #67e8f9, transparent 80%);
          box-shadow: 0 0 65px rgba(124,58,237,.22);
          animation: profileFloat 5s ease-in-out infinite;
        }

        @keyframes profileFloat {
          50% { transform: translateY(-13px) rotateY(3deg); }
        }

        .profile-inner {
          width: 100%;
          height: 100%;
          border-radius: 135px 135px 20px 20px;
          overflow: hidden;
          background: #111827;
          position: relative;
        }

        .profile-photo {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center top;
          display: block;
          transition: transform .8s;
        }

        .profile-frame:hover .profile-photo { transform: scale(1.06); }

        .profile-inner::after {
          content: "";
          position: absolute;
          inset: 50% 0 0;
          background: linear-gradient(transparent, rgba(7,11,20,.45));
          pointer-events: none;
        }

        .robot-companion {
          position: absolute;
          z-index: 4;
          width: 125px;
          height: 145px;
          right: -12px;
          top: 65px;
          transform:
            translate3d(${robotMotion.x}px, ${robotMotion.y}px, 0)
            rotate(${robotMotion.rotate}deg);
          transition: transform .18s ease-out;
          animation: robotFloat 4s ease-in-out infinite;
          filter: drop-shadow(0 12px 25px rgba(103,232,249,.2));
        }

        @keyframes robotFloat {
          50% { margin-top: -13px; }
        }

        .robot-antenna {
          width: 3px;
          height: 18px;
          background: #67e8f9;
          position: absolute;
          left: 62px;
          top: 0;
          box-shadow: 0 0 10px #67e8f9;
        }

        .robot-antenna::before {
          content: "";
          position: absolute;
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: #a78bfa;
          left: -4px;
          top: -6px;
          box-shadow: 0 0 15px #a78bfa;
          animation: antennaPulse 1.4s infinite alternate;
        }

        @keyframes antennaPulse {
          to { box-shadow: 0 0 25px #a78bfa, 0 0 35px #67e8f9; transform: scale(1.3); }
        }

        .robot-head {
          position: absolute;
          top: 17px;
          left: 12px;
          width: 102px;
          height: 79px;
          border-radius: 25px 25px 30px 30px;
          border: 2px solid #67e8f9;
          background: linear-gradient(145deg, #24334b, #101827);
          box-shadow: inset 0 0 20px rgba(103,232,249,.12), 0 0 22px rgba(103,232,249,.2);
        }

        .robot-ear {
          position: absolute;
          width: 9px;
          height: 25px;
          top: 43px;
          border-radius: 5px;
          background: #67e8f9;
          box-shadow: 0 0 12px #67e8f9;
        }

        .robot-ear.left { left: 4px; }
        .robot-ear.right { right: 4px; }

        .robot-eyes {
          position: absolute;
          top: 27px;
          left: 19px;
          right: 19px;
          display: flex;
          justify-content: space-between;
        }

        .robot-eye {
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: #67e8f9;
          box-shadow: 0 0 14px #67e8f9;
          position: relative;
          animation: eyeBlink 5s infinite;
        }

        @keyframes eyeBlink {
          0%, 45%, 48%, 100% { transform: scaleY(1); }
          46%, 47% { transform: scaleY(.1); }
        }

        .robot-eye::after {
          content: "";
          position: absolute;
          width: 6px;
          height: 6px;
          background: #fff;
          border-radius: 50%;
          top: 3px;
          left: 3px;
          transform: translate(${robotMotion.eyeX}px, ${robotMotion.eyeY}px);
        }

        .robot-mouth {
          position: absolute;
          width: 25px;
          height: 7px;
          border-bottom: 2px solid #a78bfa;
          border-radius: 50%;
          bottom: 12px;
          left: 37px;
        }

        .robot-body {
          position: absolute;
          width: 70px;
          height: 42px;
          bottom: 0;
          left: 28px;
          border: 2px solid #a78bfa;
          border-radius: 18px 18px 12px 12px;
          background: linear-gradient(145deg, #29344c, #111827);
          box-shadow: 0 0 20px rgba(167,139,250,.2);
        }

        .robot-core {
          position: absolute;
          width: 17px;
          height: 17px;
          border-radius: 50%;
          background: #a78bfa;
          top: 10px;
          left: 24px;
          box-shadow: 0 0 17px #a78bfa;
          animation: corePulse 1.5s infinite alternate;
        }

        @keyframes corePulse {
          to { opacity: .45; transform: scale(.8); }
        }

        .floating-label {
          position: absolute;
          padding: 9px 13px;
          border: 1px solid var(--border);
          background: rgba(13,20,34,.88);
          backdrop-filter: blur(10px);
          border-radius: 7px;
          font-family: 'DM Mono', monospace;
          font-size: 9px;
          color: var(--cyan);
          letter-spacing: 1px;
          z-index: 5;
        }

        .label-one {
          top: 90px;
          left: -5px;
          animation: labelFloat 4s infinite ease-in-out;
        }

        .label-two {
          bottom: 75px;
          right: -10px;
          color: var(--purple);
          animation: labelFloat 5s infinite ease-in-out reverse;
        }

        @keyframes labelFloat {
          50% { transform: translateY(-10px); }
        }

        .visual-caption {
          position: absolute;
          bottom: 12px;
          text-align: center;
          font-family: 'DM Mono', monospace;
          font-size: 9px;
          letter-spacing: 3px;
          color: var(--muted);
        }

        /* SECTION COMMON */

        section { scroll-margin-top: 35px; }

        .section {
          padding: 100px 0;
          border-top: 1px solid var(--border);
          position: relative;
        }

        .section-heading { margin-bottom: 48px; }

        .section-kicker {
          color: var(--cyan);
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          letter-spacing: 3px;
          margin-bottom: 13px;
        }

        .section-title {
          font-size: clamp(30px, 4vw, 43px);
          font-weight: 900;
          letter-spacing: -2px;
        }

        .section-title span { color: var(--purple); }

        .section-description {
          color: var(--muted);
          font-size: 13px;
          line-height: 1.8;
          margin-top: 14px;
          max-width: 600px;
        }

        /* SCROLL REVEAL */

        .reveal {
          opacity: 0;
          transform: translateY(35px);
          transition: opacity .8s ease, transform .8s cubic-bezier(.2,.7,.2,1);
        }

        .reveal.visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* ABOUT */

        .about-grid {
          display: grid;
          grid-template-columns: 1.1fr .9fr;
          gap: 50px;
          align-items: center;
        }

        .about-text p {
          color: var(--muted);
          font-size: 14px;
          line-height: 2;
          margin-bottom: 17px;
        }

        .about-text strong { color: #e2e8f0; }

        .about-terminal {
          background: #0a101c;
          border: 1px solid var(--border);
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 20px 60px rgba(0,0,0,.2);
          transition: .35s;
        }

        .about-terminal:hover {
          transform: translateY(-6px);
          border-color: rgba(103,232,249,.4);
          box-shadow: 0 20px 55px rgba(103,232,249,.07);
        }

        .terminal-top {
          padding: 14px 17px;
          display: flex;
          align-items: center;
          gap: 7px;
          border-bottom: 1px solid var(--border);
          color: var(--muted);
          font-family: 'DM Mono', monospace;
          font-size: 10px;
        }

        .terminal-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #f87171;
        }

        .terminal-dot:nth-child(2) { background: #fbbf24; }
        .terminal-dot:nth-child(3) { background: #4ade80; }

        .terminal-body {
          padding: 24px;
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          line-height: 2.2;
          color: #94a3b8;
          overflow-wrap: anywhere;
        }

        .terminal-body .purple { color: #c4b5fd; }
        .terminal-body .cyan { color: #67e8f9; }
        .terminal-body .green { color: #86efac; }

        .terminal-cursor {
          display: inline-block;
          width: 7px;
          height: 13px;
          background: #67e8f9;
          vertical-align: middle;
          animation: blink .8s infinite;
        }

        /* SKILLS */

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 18px;
        }

        .skill-card {
          background: linear-gradient(145deg, rgba(16,26,44,.9), rgba(10,16,28,.9));
          border: 1px solid var(--border);
          padding: 27px;
          border-radius: 12px;
          transition: .35s;
          position: relative;
          overflow: hidden;
        }

        .skill-card::before {
          content: "";
          position: absolute;
          width: 180px;
          height: 180px;
          border-radius: 50%;
          background: var(--skill-color);
          filter: blur(100px);
          opacity: 0;
          right: -60px;
          top: -80px;
          transition: .35s;
        }

        .skill-card:hover {
          transform: translateY(-8px) scale(1.015);
          border-color: var(--skill-color);
          box-shadow: 0 15px 40px rgba(0,0,0,.2);
        }

        .skill-card:hover::before { opacity: .15; }

        .skill-card-top {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 23px;
          position: relative;
        }

        .skill-icon {
          width: 42px;
          height: 42px;
          display: grid;
          place-items: center;
          border-radius: 9px;
          font-size: 22px;
          color: var(--skill-color);
          background: color-mix(in srgb, var(--skill-color) 12%, transparent);
          border: 1px solid color-mix(in srgb, var(--skill-color) 25%, transparent);
        }

        .skill-card h3 { font-size: 15px; font-weight: 700; }

        .skill-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
          position: relative;
        }

        .skill-tag {
          padding: 8px 11px;
          border-radius: 5px;
          border: 1px solid var(--border);
          background: rgba(255,255,255,.025);
          font-size: 10px;
          color: #cbd5e1;
          transition: .25s;
        }

        .skill-tag:hover {
          border-color: var(--skill-color);
          color: var(--skill-color);
          transform: translateY(-3px);
        }

        /* PROJECTS */

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
          perspective: 1200px;
        }

        .project-card {
          position: relative;
          background: linear-gradient(145deg, rgba(16,26,44,.94), rgba(10,16,28,.95));
          border: 1px solid var(--border);
          border-radius: 13px;
          padding: 27px;
          overflow: hidden;
          transition: transform .18s ease, border-color .3s, box-shadow .3s;
          transform-style: preserve-3d;
          will-change: transform;
        }

        .project-card::before {
          content: "";
          position: absolute;
          inset: 0;
          opacity: 0;
          pointer-events: none;
          background: radial-gradient(
            circle at var(--glow-x, 50%) var(--glow-y, 50%),
            rgba(103,232,249,.12),
            transparent 48%
          );
          transition: opacity .3s;
        }

        .project-card:hover::before { opacity: 1; }

        .project-card:hover {
          border-color: var(--project-color);
          box-shadow: 0 18px 50px rgba(0,0,0,.25);
        }

        .project-card::after {
          content: "";
          position: absolute;
          width: 170px;
          height: 170px;
          border-radius: 50%;
          background: var(--project-color);
          filter: blur(100px);
          opacity: .07;
          right: -80px;
          bottom: -80px;
          pointer-events: none;
        }

        .project-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 25px;
        }

        .project-number {
          font-family: 'DM Mono', monospace;
          color: var(--project-color);
          font-size: 12px;
        }

        .project-icon {
          width: 45px;
          height: 45px;
          border: 1px solid var(--border);
          border-radius: 10px;
          display: grid;
          place-items: center;
          font-size: 22px;
          transition: transform .4s;
        }

        .project-card:hover .project-icon {
          transform: rotate(12deg) scale(1.12);
        }

        .project-status {
          display: inline-block;
          font-family: 'DM Mono', monospace;
          font-size: 8px;
          letter-spacing: 1px;
          color: var(--project-color);
          padding: 7px 9px;
          border: 1px solid color-mix(in srgb, var(--project-color) 30%, transparent);
          background: color-mix(in srgb, var(--project-color) 8%, transparent);
          border-radius: 4px;
          margin-bottom: 15px;
        }

        .project-card h3 {
          font-size: 22px;
          letter-spacing: -.6px;
          margin-bottom: 7px;
        }

        .project-subtitle {
          font-size: 11px;
          color: var(--project-color);
          margin-bottom: 17px;
          font-weight: 600;
        }

        .project-description {
          color: var(--muted);
          font-size: 12px;
          line-height: 1.9;
          min-height: 90px;
        }

        .project-tech {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
          margin-top: 22px;
          padding-top: 19px;
          border-top: 1px solid var(--border);
        }

        .tech-tag {
          font-family: 'DM Mono', monospace;
          font-size: 9px;
          color: #cbd5e1;
          background: rgba(255,255,255,.04);
          padding: 7px 9px;
          border-radius: 4px;
          transition: .25s;
        }

        .tech-tag:hover {
          color: var(--cyan);
          background: rgba(103,232,249,.08);
        }

        /* CONTACT */

        .contact-layout {
          display: grid;
          grid-template-columns: .8fr 1.2fr;
          gap: 45px;
          align-items: start;
        }

        .contact-intro {
          color: var(--muted);
          font-size: 13px;
          line-height: 2;
          margin-top: 18px;
        }

        .contact-status {
          display: inline-flex;
          gap: 9px;
          align-items: center;
          margin-top: 25px;
          padding: 11px 14px;
          border: 1px solid rgba(74,222,128,.2);
          background: rgba(74,222,128,.05);
          color: #86efac;
          border-radius: 6px;
          font-size: 10px;
        }

        .contact-cards { display: grid; gap: 13px; }

        .contact-card {
          display: flex;
          align-items: center;
          gap: 17px;
          padding: 20px;
          border: 1px solid var(--border);
          border-radius: 10px;
          background: rgba(16,26,44,.65);
          transition: .3s;
        }

        .contact-card:hover {
          transform: translateX(7px);
          border-color: var(--cyan);
          background: rgba(103,232,249,.04);
          box-shadow: 0 10px 35px rgba(103,232,249,.05);
        }

        .contact-icon {
          width: 46px;
          height: 46px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          border-radius: 9px;
          color: var(--cyan);
          background: rgba(103,232,249,.08);
          font-size: 18px;
          font-weight: 800;
        }

        .contact-info { flex: 1; }
        .contact-info h3 { font-size: 13px; margin-bottom: 5px; }
        .contact-info p { font-size: 10px; color: var(--muted); }

        .contact-action {
          color: var(--cyan);
          font-size: 10px;
          font-weight: 700;
          white-space: nowrap;
        }

        /* FOOTER */

        .footer {
          border-top: 1px solid var(--border);
          padding: 27px 0;
        }

        .footer-inner {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
        }

        .footer p { font-size: 10px; color: var(--muted); }

        .back-top {
          font-size: 10px;
          color: var(--cyan);
          transition: .3s;
        }

        .back-top:hover {
          color: var(--purple);
          transform: translateY(-3px);
        }

        /* RESPONSIVE */

        @media (max-width: 900px) {
          .hero {
            grid-template-columns: 1fr .8fr;
            gap: 10px;
          }

          .hero h1 { font-size: 55px; }
          .visual-ring { width: 310px; height: 310px; }
          .profile-frame { width: 235px; height: 310px; }
          .robot-companion { right: -10px; }
        }

        @media (max-width: 700px) {
          .container { width: min(100% - 36px, 540px); }

          .cursor-glow { display: none; }
          .navbar { height: 72px; }
          .menu-toggle { display: block; }

          .nav-links {
            display: none;
            position: absolute;
            top: 72px;
            left: 0;
            right: 0;
            padding: 18px;
            background: #0d1422;
            border: 1px solid var(--border);
            border-radius: 10px;
            flex-direction: column;
            align-items: stretch;
            gap: 0;
            box-shadow: 0 20px 35px rgba(0,0,0,.3);
          }

          .nav-links.open { display: flex; }

          .nav-links a {
            padding: 14px 10px;
            border-bottom: 1px solid var(--border);
          }

          .nav-links a:last-child {
            border-bottom: none;
            margin-top: 8px;
            text-align: center;
          }

          .hero {
            grid-template-columns: 1fr;
            padding: 65px 0 55px;
            gap: 25px;
          }

          .hero-content { text-align: center; }

          .hero h1 {
            font-size: clamp(43px, 11vw, 62px);
            letter-spacing: -2.8px;
            margin: auto;
          }

          .hero-small { font-size: 12px; letter-spacing: 4px; }
          .hero-role { font-size: 17px; }

          .hero-description {
            margin-left: auto;
            margin-right: auto;
            font-size: 13px;
          }

          .hero-buttons, .hero-socials { justify-content: center; }

          .hero-visual { min-height: 400px; }
          .visual-ring { width: 300px; height: 300px; }
          .profile-frame { width: 225px; height: 295px; }

          .robot-companion {
            right: 2px;
            top: 60px;
            transform: scale(.78) !important;
          }

          .label-one { left: 0; }
          .label-two { right: 0; }

          .section { padding: 75px 0; }
          .section-heading { margin-bottom: 33px; }

          .about-grid, .contact-layout {
            grid-template-columns: 1fr;
            gap: 28px;
          }

          .skills-grid, .projects-grid { grid-template-columns: 1fr; }
          .project-description { min-height: auto; }

          .project-card:hover {
            transform: translateY(-4px);
          }

          .footer-inner {
            flex-direction: column;
            text-align: center;
          }

          .reveal {
            transform: translateY(22px);
          }
        }

        @media (max-width: 380px) {
          .container { width: calc(100% - 28px); }
          .hero h1 { font-size: 39px; }
          .eyebrow { font-size: 8px; }

          .profile-frame { width: 205px; height: 275px; }
          .visual-ring { width: 270px; height: 270px; }

          .robot-companion {
            right: -7px;
            transform: scale(.68) !important;
          }

          .skill-card, .project-card { padding: 21px; }
          .contact-card { padding: 15px; gap: 11px; }
          .contact-action { font-size: 9px; }
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
            transition-duration: .01ms !important;
          }
        }
      `}</style>

      <div className="app">
        <canvas ref={canvasRef} className="particle-canvas" />
        <div className="grid-background"></div>
        <div
          className="cursor-glow"
          style={{ left: mouse.x, top: mouse.y }}
        />
        <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />

        <div className="orb orb-one"></div>
        <div className="orb orb-two"></div>
        <div className="orb orb-three"></div>

        <div className="container">
          {/* NAVBAR */}

          <nav className="navbar">
            <a href="#home" className="logo">
              ANSH<span>.</span>
              <div className="logo-small">KACHHADIYA / PORTFOLIO</div>
            </a>

            <div className={`nav-links ${mobileMenuOpen ? "open" : ""}`}>
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={link.name === "Contact" ? "nav-contact" : ""}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
            </div>

            <button
              className="menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? "×" : "☰"}
            </button>
          </nav>

          <main>
            {/* HERO */}

            <section
              className="hero"
              id="home"
              onMouseMove={handleHeroMouseMove}
              onMouseLeave={resetRobotMotion}
            >
              <div className="hero-content">
                <div className="eyebrow">
                  <span className="status-dot"></span>
                  ASPIRING FULL STACK DEVELOPER
                </div>

                <p className="hero-small">HELLO, I'M</p>

                <h1>
                  ANSH
                  <br />
                  <span className="gradient-text">KACHHADIYA.</span>
                </h1>

                <div className="hero-role">Java Backend Developer</div>

                <p className="hero-description">
                  I build backend applications using Java, Spring Boot,
                  MongoDB and REST APIs. Currently expanding my skills in
                  HTML, CSS, JavaScript and React to become a Full Stack
                  Developer.
                </p>

                <div className="hero-buttons">
                  <a href="#projects" className="btn btn-primary">
                    Explore Projects <span>↗</span>
                  </a>
                  <a href="#contact" className="btn btn-outline">
                    Let's Connect <span>→</span>
                  </a>
                </div>

                <div className="hero-socials">
                  <a href="https://github.com/AnshKachhadiya" target="_blank" rel="noreferrer">
                    GitHub ↗
                  </a>
                  <a href="https://www.linkedin.com/in/ansh-kachhadiya/" target="_blank" rel="noreferrer">
                    LinkedIn ↗
                  </a>
                  <a href="mailto:anshkachhadiya6@gmail.com">Email ↗</a>
                </div>
              </div>

              <div className="hero-visual">
                <div className="visual-ring">
                  <div className="ring-orbit"></div>
                  <div className="ring-orbit-two"></div>
                </div>

                <div className="floating-label label-one">JAVA.DEVELOPER</div>

                <div className="profile-frame">
                  <div className="profile-inner">
                    <img
                      className="profile-photo"
                      src="/ansh-profile.jpeg"
                      alt="Ansh Kachhadiya"
                    />
                  </div>
                </div>

                <div className="robot-companion">
                  <div className="robot-antenna"></div>
                  <div className="robot-ear left"></div>
                  <div className="robot-ear right"></div>

                  <div className="robot-head">
                    <div className="robot-eyes">
                      <div className="robot-eye"></div>
                      <div className="robot-eye"></div>
                    </div>
                    <div className="robot-mouth"></div>
                  </div>

                  <div className="robot-body">
                    <div className="robot-core"></div>
                  </div>
                </div>

                <div className="floating-label label-two">SYSTEM.ONLINE</div>
                <div className="visual-caption">HUMAN × TECHNOLOGY</div>
              </div>
            </section>

            {/* ABOUT */}

            <section className="section reveal" id="about">
              <div className="section-heading">
                <div className="section-kicker">01 / WHO I AM</div>
                <h2 className="section-title">About <span>Me.</span></h2>
                <p className="section-description">
                  A little introduction about my journey, interests and development goals.
                </p>
              </div>

              <div className="about-grid">
                <div className="about-text">
                  <p>
                    Hey! I'm <strong>Ansh Kachhadiya</strong>, a passionate
                    Java Backend Developer who enjoys building reliable,
                    secure and scalable applications.
                  </p>
                  <p>
                    My main focus is backend development with{" "}
                    <strong>Java, Spring Boot, REST APIs and MongoDB.</strong>{" "}
                    I have also worked with JWT authentication, Redis,
                    Apache Kafka and Docker.
                  </p>
                  <p>
                    I'm currently learning <strong>HTML, CSS, JavaScript
                    and React</strong> to expand my frontend skills and
                    become a Full Stack Developer.
                  </p>
                  <p>
                    I enjoy learning new technologies, solving problems and
                    turning ideas into practical applications.
                  </p>
                  <a href="#contact" className="btn btn-outline">Get In Touch →</a>
                </div>

                <div className="about-terminal">
                  <div className="terminal-top">
                    <span className="terminal-dot"></span>
                    <span className="terminal-dot"></span>
                    <span className="terminal-dot"></span>
                    <span style={{ marginLeft: 8 }}>developer.js</span>
                  </div>

                  <div className="terminal-body">
                    <div><span className="purple">const</span> developer = {"{"}</div>
                    <div style={{ paddingLeft: 18 }}><span className="cyan">name</span>: "Ansh Kachhadiya",</div>
                    <div style={{ paddingLeft: 18 }}><span className="cyan">role</span>: "Java Backend Developer",</div>
                    <div style={{ paddingLeft: 18 }}><span className="cyan">focus</span>: "Backend Development",</div>
                    <div style={{ paddingLeft: 18 }}><span className="cyan">learning</span>: "React & Frontend",</div>
                    <div style={{ paddingLeft: 18 }}><span className="cyan">goal</span>: "Full Stack Developer",</div>
                    <div>{"}"}</div>
                    <br />
                    <div><span className="green">// Always learning...</span></div>
                    <div><span className="purple">while</span> (true) {"{"}</div>
                    <div style={{ paddingLeft: 18 }}>build(); learn(); improve();</div>
                    <div>{"}"}</div>
                    <span className="terminal-cursor"></span>
                  </div>
                </div>
              </div>
            </section>

            {/* SKILLS */}

            <section className="section reveal" id="skills">
              <div className="section-heading">
                <div className="section-kicker">02 / MY EXPERTISE</div>
                <h2 className="section-title">Technical <span>Skills.</span></h2>
                <p className="section-description">
                  Technologies and tools I use to build applications and continuously improve my development skills.
                </p>
              </div>

              <div className="skills-grid">
                {skills.map((skill) => (
                  <div
                    className="skill-card"
                    key={skill.title}
                    style={{ "--skill-color": skill.color }}
                  >
                    <div className="skill-card-top">
                      <div className="skill-icon">{skill.icon}</div>
                      <h3>{skill.title}</h3>
                    </div>
                    <div className="skill-tags">
                      {skill.items.map((item) => (
                        <span className="skill-tag" key={item}>{item}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* PROJECTS */}

            <section className="section reveal" id="projects">
              <div className="section-heading">
                <div className="section-kicker">03 / WHAT I'VE BUILT</div>
                <h2 className="section-title">Featured <span>Projects.</span></h2>
                <p className="section-description">
                  A selection of projects where I apply my knowledge, experiment with technologies and solve practical problems.
                </p>
              </div>

              <div className="projects-grid">
                {projects.map((project) => (
                  <article
                    className="project-card"
                    key={project.number}
                    style={{ "--project-color": project.color }}
                    onMouseMove={handleCardMove}
                    onMouseLeave={resetCard}
                  >
                    <div className="project-top">
                      <span className="project-number">/ {project.number}</span>
                      <div className="project-icon">{project.icon}</div>
                    </div>

                    <div className="project-status">{project.status}</div>
                    <h3>{project.title}</h3>
                    <div className="project-subtitle">{project.subtitle}</div>
                    <p className="project-description">{project.description}</p>

                    <div className="project-tech">
                      {project.technologies.map((tech) => (
                        <span className="tech-tag" key={tech}>{tech}</span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* CONTACT */}

            <section className="section reveal" id="contact">
              <div className="contact-layout">
                <div>
                  <div className="section-kicker">04 / GET IN TOUCH</div>
                  <h2 className="section-title">
                    Let's Build
                    <br />
                    Something <span>Great.</span>
                  </h2>
                  <p className="contact-intro">
                    I'm always interested in connecting with developers,
                    exploring opportunities, learning new technologies and
                    working on exciting projects.
                    <br /><br />
                    Feel free to reach out. Let's connect!
                  </p>
                  <div className="contact-status">
                    <span className="status-dot"></span>
                    OPEN TO INTERNSHIP OPPORTUNITIES
                  </div>
                </div>

                <div className="contact-cards">
                  {contacts.map((contact) => (
                    <a
                      className="contact-card"
                      href={contact.link}
                      key={contact.title}
                      target={contact.title === "Email" ? undefined : "_blank"}
                      rel="noreferrer"
                    >
                      <div className="contact-icon">{contact.icon}</div>
                      <div className="contact-info">
                        <h3>{contact.title}</h3>
                        <p>{contact.description}</p>
                      </div>
                      <div className="contact-action">{contact.action} ↗</div>
                    </a>
                  ))}
                </div>
              </div>
            </section>
          </main>

          {/* FOOTER */}

          <footer className="footer">
            <div className="footer-inner">
              <p>
                © {new Date().getFullYear()} Ansh Kachhadiya. All rights reserved.
              </p>
              <a href="#home" className="back-top">BACK TO TOP ↑</a>
            </div>
          </footer>
        </div>
      </div>
    </>
  );
}

export default App;
