import React, { useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from 'react';
import { ArrowDownRight, ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import ProjectArtwork from './ProjectArtwork';
import { projects } from '../lib/projects';
import { useHeroMotion } from '../lib/portfolioMotion';

const featuredSlugs = ['grapes-and-sons', 'luxeretail', 'aan-event-management', 'edukick', 'bilotta-traders', 'shining-vacation-homes', 'perpetua-lis', 'flixsphere', 'glock-media'];
const featured = featuredSlugs.flatMap((slug) => projects.filter((project) => project.slug === slug));

const HeroUI: React.FC = () => {
  const heroRef = useHeroMotion();
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const [slide, setSlide] = useState({ index: 0, direction: 'next' });
  const [playing, setPlaying] = useState(true);
  const project = featured[slide.index];

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState !== 'hidden') {
        setSlide((current) => ({ index: (current.index + 1) % featured.length, direction: 'next' }));
      }
    }, 5500);
    return () => window.clearInterval(timer);
  }, [playing, slide.index]);

  const step = (direction: 'previous' | 'next') => {
    const offset = direction === 'next' ? 1 : -1;
    setSlide((current) => ({ index: (current.index + offset + featured.length) % featured.length, direction }));
  };

  const handleArrowKey = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    step(event.key === 'ArrowLeft' ? 'previous' : 'next');
  };

  const rememberTouch = (event: TouchEvent<HTMLDivElement>) => {
    touchStart.current = event.touches.length === 1
      ? { x: event.touches[0].clientX, y: event.touches[0].clientY }
      : null;
  };

  const finishTouch = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStart.current;
    const touch = event.changedTouches[0];
    touchStart.current = null;
    if (!start || !touch) return;
    const x = touch.clientX - start.x;
    const y = touch.clientY - start.y;
    if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y) * 1.35) step(x < 0 ? 'next' : 'previous');
  };

  return (
    <section className="editorial-hero" aria-labelledby="hero-title" ref={heroRef}>
      <div className="hero-spotlight" aria-hidden="true" />
      <div className="editorial-wrap hero-layout">
        <div className="hero-meta editorial-label">
          <p>Muhammad Ayaan</p>
          <p>Karachi, Pakistan</p>
        </div>
        <figure className="hero-frame" aria-label="Featured projects" data-playing={playing}>
          <div className="frame-bar" aria-hidden="true"><span /><span /><span /></div>
          <div className="hero-artwork-window" onTouchStart={rememberTouch} onTouchEnd={finishTouch} onTouchCancel={() => { touchStart.current = null; }}>
            <div key={project.slug} className="hero-artwork-track" data-direction={slide.direction}>
              <ProjectArtwork project={project} eager />
            </div>
          </div>
          <figcaption className="hero-frame-caption">
            <div className="hero-current-project">
              <span className="editorial-label">Featured work</span>
              <span className="sr-only" role="status">{project.title}, project {slide.index + 1} of {featured.length}</span>
              <a href={`#project-${project.slug}`}>{project.title}</a>
            </div>
            <div className="hero-frame-controls">
              <button type="button" onClick={() => step('previous')} onKeyDown={handleArrowKey} aria-label="Previous featured project"><ArrowLeft size={17} aria-hidden="true" /></button>
              <button type="button" onClick={() => setPlaying((current) => !current)} aria-label={playing ? 'Pause featured project loop' : 'Play featured project loop'}>{playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}</button>
              <button type="button" onClick={() => step('next')} onKeyDown={handleArrowKey} aria-label="Next featured project"><ArrowRight size={17} aria-hidden="true" /></button>
            </div>
          </figcaption>
          {playing && <span key={slide.index} className="hero-frame-progress" aria-hidden="true" />}
        </figure>
        <h1 id="hero-title" className="hero-title">
          <span className="hero-word"><span>Full-stack</span></span>
          <span className="hero-word hero-title-middle"><span>creative</span></span>
          <span className="hero-word"><em>developer.</em></span>
        </h1>
        <div className="hero-bottom">
          <p className="hero-statement">
            I’m Muhammad Ayaan. I design and build websites and software, from the interface to the code that runs it.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="editorial-button editorial-button--ink">View selected work <ArrowDownRight size={16} aria-hidden="true" /></a>
            <a href="mailto:muhammedayaan213@gmail.com?subject=Project%20enquiry" className="editorial-button editorial-button--light">Discuss a project</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroUI;
