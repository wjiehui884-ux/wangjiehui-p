import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import BorderGlow from './BorderGlow.jsx';
import CircularGallery from './CircularGallery.jsx';
import TextType from './TextType.jsx';
import { profile, projects, strengths } from './content.js';
import './styles.css';

const navItems = [
  { label: 'Strengths', href: '#strengths' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

function getProjectFromPath() {
  const match = window.location.pathname.match(/^\/projects\/([^/]+)/);
  return match?.[1] ?? null;
}

function useRoute() {
  const [projectId, setProjectId] = useState(getProjectFromPath);

  useEffect(() => {
    const onPopState = () => setProjectId(getProjectFromPath());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const openProject = (id) => {
    window.history.pushState({}, '', `/projects/${id}`);
    setProjectId(id);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const goHome = () => {
    window.history.pushState({}, '', '/');
    setProjectId(null);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const goSection = (sectionId) => {
    window.history.pushState({}, '', `/#${sectionId}`);
    setProjectId(null);
    window.requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'instant', block: 'start' });
    });
  };

  return { projectId, openProject, goHome, goSection };
}

function Header({ onHome, onNavigate }) {
  const handleNavClick = (event, href) => {
    const sectionId = href.replace('#', '');
    if (!sectionId) return;
    event.preventDefault();
    onNavigate?.(sectionId);
  };

  return (
    <header className="site-header">
      <nav className="nav">
        {navItems.map((item) => (
          <a key={item.href} href={item.href} onClick={(event) => handleNavClick(event, item.href)}>
            {item.label}
          </a>
        ))}
      </nav>
      <a className="contact-pill" href={`mailto:${profile.email}`}>
        Contact
      </a>
    </header>
  );
}

function Hero() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const hasStartedVideoRef = useRef(false);
  const [videoPhase, setVideoPhase] = useState('idle');

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return undefined;

    let frameId = 0;

    const updateHeroProgress = () => {
      frameId = 0;
      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const rawProgress = Math.min(1, Math.max(0, -rect.top / scrollable));
      const progress = Math.min(1, rawProgress / 0.72);
      section.style.setProperty('--hero-progress', progress.toFixed(4));

      if (progress > 0.015) {
        if (!hasStartedVideoRef.current) {
          hasStartedVideoRef.current = true;
          setVideoPhase('scrolling');
          video.play().catch(() => {
            hasStartedVideoRef.current = false;
          });
        }
      } else {
        hasStartedVideoRef.current = false;
        video.pause();
        video.currentTime = 0;
        setVideoPhase('idle');
      }
    };

    const requestUpdate = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(updateHeroProgress);
      }
    };
    const handleVideoEnded = () => setVideoPhase('ended');

    updateHeroProgress();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    video.addEventListener('loadedmetadata', requestUpdate);
    video.addEventListener('ended', handleVideoEnded);

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      video.removeEventListener('loadedmetadata', requestUpdate);
      video.removeEventListener('ended', handleVideoEnded);
    };
  }, []);

  return (
    <section ref={sectionRef} className={`hero hero-${videoPhase}`}>
      <div className="hero-sticky">
        <div className="video-bg" aria-hidden="true">
          <video
            ref={videoRef}
            muted
            playsInline
            preload="metadata"
            poster="/assets/home-poster-clean.webp"
          >
            <source src="/assets/home-background.mp4" type="video/mp4" />
          </video>
          <div className="motion-grid" />
        </div>
        <div className="hero-inner page-shell">
          <div className="hero-manifesto" aria-label="Portfolio opening text">
            <div className="manifesto-title-row">
              <h1>
                <TextType
                  text={[
                    'WELCOME TO MY PORTFOLIO\n欢迎来到我的作品集',
                    'SCROLL.\n我们开始吧',
                  ]}
                  typingSpeed={58}
                  deletingSpeed={24}
                  pauseDuration={1450}
                  initialDelay={360}
                  loop={false}
                  variableSpeed={{ min: 34, max: 86 }}
                  cursorCharacter="_"
                />
              </h1>
            </div>
            <p className="manifesto-signature">WANG JIEHUI · UX DESIGNER</p>
          </div>
          {videoPhase === 'idle' && <p className="play-hint">Scroll to begin</p>}
        </div>
      </div>
    </section>
  );
}

function Projects({ onOpenProject }) {
  const galleryItems = useMemo(
    () =>
      projects.map((project) => ({
        id: project.id,
        image: project.cover,
        text: project.title,
        meta: `${project.type} · ${project.year}`,
      })),
    [],
  );

  return (
    <section id="projects" className="section project-directory page-shell">
      <div className="section-heading project-directory-heading">
        <p className="section-kicker">PROJECT DIRECTORY</p>
        <h2>精选项目目录</h2>
        <p>拖拽或滚动浏览项目封面，点击卡片进入详情页，查看项目背景、设计策略与关键页面。</p>
      </div>
      <CircularGallery
        items={galleryItems}
        bend={3}
        scrollSpeed={2}
        scrollEase={0.06}
        onSelect={(item) => onOpenProject(item.id)}
      />
    </section>
  );
}

function Strengths() {
  return (
    <section id="strengths" className="section page-shell">
      <div className="section-heading compact">
        <p className="section-kicker">DESIGN STRENGTHS</p>
        <h2>我的设计优势</h2>
      </div>
      <div className="strength-grid">
        {strengths.map((item, index) => (
          <BorderGlow
            key={item.title}
            className="strength-card"
            edgeSensitivity={22}
            glowColor={index === 1 ? '326 88 72' : index === 2 ? '194 88 68' : '266 88 76'}
            backgroundColor="rgba(11, 14, 23, 0.82)"
            borderRadius={24}
            glowRadius={34}
            glowIntensity={0.82}
            coneSpread={22}
            animated={index === 0}
            fillOpacity={0.32}
            colors={index === 1 ? ['#ff7ab6', '#8b5cf6', '#37d5ff'] : index === 2 ? ['#38bdf8', '#22c55e', '#c084fc'] : ['#c084fc', '#f472b6', '#38bdf8']}
          >
            <span>{String(index + 1).padStart(2, '0')}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </BorderGlow>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="page-shell contact-inner">
        <p className="section-kicker">LET'S CREATE NEXT EXPERIENCE</p>
        <h2>期待把下一个产品问题，设计成更清晰的答案。</h2>
        <div className="contact-list">
          <a href={`tel:${profile.phone}`}>{profile.phone}</a>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <span>WeChat {profile.wechat}</span>
        </div>
        <a className="primary-action" href={`mailto:${profile.email}`}>
          联系我
        </a>
      </div>
    </section>
  );
}

function HomePage({ onOpenProject, onHome, onNavigate }) {
  return (
    <>
      <Header onHome={onHome} onNavigate={onNavigate} />
      <main>
        <Hero />
        <Strengths />
        <Projects onOpenProject={onOpenProject} />
        <Contact />
      </main>
    </>
  );
}

function ProjectDetail({ project, onBack, onHome, onNavigate }) {
  const relatedProjects = useMemo(
    () => projects.filter((item) => item.id !== project.id),
    [project.id],
  );

  return (
    <>
      <Header onHome={onHome} onNavigate={onNavigate} />
      <main className="detail-main">
        <section className="detail-hero page-shell">
          <button className="back-button" onClick={() => onBack()} type="button">
            返回项目目录
          </button>
          <div className="detail-title">
            <p className="section-kicker">{project.type} · {project.year}</p>
            <h1>{project.title}</h1>
            <p>{project.summary}</p>
          </div>
          <img src={project.detailCover || project.cover} alt={`${project.title}项目封面`} />
        </section>
        <section className="detail-section page-shell">
          <div className="detail-text-card">
            <p className="section-kicker">PROBLEM</p>
            <h2>项目问题</h2>
            <p>{project.problem}</p>
          </div>
          <div className="detail-text-card">
            <p className="section-kicker">STRATEGY</p>
            <h2>设计策略</h2>
            <ul>
              {project.strategy.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
        <section className="detail-gallery page-shell">
          {project.images.map((image, index) => (
            <figure key={image}>
              <img src={image} alt={`${project.title}关键页面 ${index + 1}`} />
            </figure>
          ))}
        </section>
        <section className="detail-section page-shell">
          <div className="detail-text-card wide">
            <p className="section-kicker">OUTCOME</p>
            <h2>结果沉淀</h2>
            <div className="outcome-grid">
              {project.outcome.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        </section>
        {relatedProjects.length > 0 && (
          <section className="next-project page-shell">
            <p className="section-kicker">NEXT PROJECT</p>
            <button type="button" onClick={() => onBack(relatedProjects[0].id)}>
              {relatedProjects[0].title}
            </button>
          </section>
        )}
      </main>
    </>
  );
}

function App() {
  const { projectId, openProject, goHome, goSection } = useRoute();
  const project = projects.find((item) => item.id === projectId);

  if (project) {
    return (
      <ProjectDetail
        project={project}
        onBack={(nextId) => (nextId ? openProject(nextId) : goSection('projects'))}
        onHome={goHome}
        onNavigate={goSection}
      />
    );
  }

  return <HomePage onOpenProject={openProject} onHome={goHome} onNavigate={goSection} />;
}

createRoot(document.getElementById('root')).render(<App />);
