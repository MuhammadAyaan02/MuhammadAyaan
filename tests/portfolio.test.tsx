import React from 'react';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../App';
import Navbar from '../components/Navbar';
import Projects from '../components/Projects';
import HeroUI from '../components/HeroUI';
import { scrollToHash } from '../lib/smoothScroll';

let animationFrames: FrameRequestCallback[] = [];

const flushAnimationFrames = (time = performance.now() + 700) => {
  const frames = animationFrames.splice(0);
  frames.forEach((frame) => frame(time));
};

beforeEach(() => {
  animationFrames = [];
  window.history.replaceState(null, '', '/');
  vi.stubGlobal('matchMedia', vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })));
  vi.stubGlobal('requestAnimationFrame', vi.fn((callback: FrameRequestCallback) => {
    animationFrames.push(callback);
    return animationFrames.length;
  }));
  vi.stubGlobal('cancelAnimationFrame', vi.fn());
  vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);
});

describe('portfolio navigation and conversion paths', () => {
  it('opens, traps focus in, and closes the mobile menu with Escape', async () => {
    const user = userEvent.setup();
    render(<Navbar />);

    const trigger = screen.getByRole('button', { name: /open navigation menu/i });
    await user.click(trigger);

    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    const dialog = screen.getByRole('dialog', { name: /mobile navigation/i });
    const links = within(dialog).getAllByRole('link');
    expect(links[0]).toHaveFocus();

    links.at(-1)?.focus();
    await user.tab();
    expect(links[0]).toHaveFocus();

    links[0].focus();
    await user.tab({ shift: true });
    expect(links.at(-1)).toHaveFocus();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog', { name: /mobile navigation/i })).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it('closes the mobile menu and starts navigation after choosing a section', async () => {
    const user = userEvent.setup();
    render(<App />);
    flushAnimationFrames();
    await user.click(screen.getByRole('button', { name: /open navigation menu/i }));
    await user.click(within(screen.getByRole('dialog')).getByRole('link', { name: 'Work' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    flushAnimationFrames();
    expect(window.location.hash).toBe('#projects');
    expect(document.getElementById('projects')).toHaveFocus();
  });

  it('closes the mobile menu and restores page scrolling after rotating to desktop', async () => {
    const user = userEvent.setup();
    let desktopListener: ((event: MediaQueryListEvent) => void) | undefined;
    vi.stubGlobal('matchMedia', vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: (_type: string, listener: (event: MediaQueryListEvent) => void) => {
        if (query === '(min-width: 1024px)') desktopListener = listener;
      },
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })));

    render(<Navbar />);
    await user.click(screen.getByRole('button', { name: /open navigation menu/i }));
    expect(document.body.style.overflow).toBe('hidden');

    act(() => desktopListener?.({ matches: true } as MediaQueryListEvent));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe('');
  });

  it('exposes working project and email destinations without placeholder links', () => {
    render(<App />);

    expect(screen.getByRole('link', { name: /visit live website.*glock media/i })).toHaveAttribute('href', 'https://www.glockmedia.com/');
    expect(screen.queryByRole('link', { name: /visit live website.*the akkaas/i })).not.toBeInTheDocument();
    expect(screen.getByText('Full-Stack Developer')).toBeInTheDocument();
    expect(screen.getByText('Team Collaboration')).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /visit live website.*grapes/i })[0]).toHaveAttribute('href', 'https://grapes-sons.littlepanda024.workers.dev/');
    expect(document.querySelector('a[href="https://theakkaas.com/"]')).toBeNull();
    expect(document.querySelector('a[href="https://amazon-clone-we16.vercel.app/"]')).toBeNull();

    const primaryCtas = screen.getAllByRole('link', { name: /discuss a project/i });
    expect(primaryCtas.every((link) => link.getAttribute('href')?.startsWith('mailto:'))).toBe(true);
    expect(document.querySelector('a[href="#"]')).toBeNull();
  });

  it('shows design alongside development and omits the reviews section', () => {
    render(<App />);
    const capabilities = document.getElementById('services') as HTMLElement;

    expect(within(capabilities).getByRole('heading', { name: /the visual idea comes first/i })).toBeInTheDocument();
    expect(within(capabilities).getByRole('list', { name: 'Design focus areas' })).toHaveTextContent('Interface design');
    expect(within(capabilities).getAllByRole('article')).toHaveLength(4);
    expect(document.getElementById('testimonials')).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Proof' })).not.toBeInTheDocument();
  });

  it('smoothly scrolls internal links, preserves the hash, and offsets the sticky header', async () => {
    const user = userEvent.setup();
    render(<App />);

    const target = document.getElementById('projects') as HTMLElement;
    vi.spyOn(target, 'getBoundingClientRect').mockReturnValue({
      top: 1200, bottom: 1300, left: 0, right: 1000, width: 1000, height: 100, x: 0, y: 1200, toJSON: () => ({}),
    });

    await user.click(screen.getByRole('link', { name: /view selected work/i }));
    expect(window.location.hash).toBe('#projects');
    expect(window.scrollTo).toHaveBeenCalledTimes(1);
    expect(window.scrollTo).toHaveBeenCalledWith(expect.objectContaining({ behavior: 'smooth' }));
  });

  it('indexes the projects and preserves their verified details', () => {
    render(<App />);

    const expectedIds = [
      'project-grapes-and-sons', 'project-shining-vacation-homes', 'project-edukick', 'project-bilotta-traders',
      'project-perpetua-lis', 'project-aan-event-management',
      'project-luxeretail', 'project-flixsphere', 'project-glock-media', 'project-the-akkaas',
    ];
    const selectedWork = screen.getByRole('region', { name: 'Things I’ve built.' });
    const index = within(selectedWork).getByRole('list', { name: 'Project index' });
    const projectCards = Array.from(index.querySelectorAll<HTMLElement>('.gallery-card'));
    expect(projectCards.map((card) => card.id)).toEqual(expectedIds);
    for (const card of projectCards) {
      expect(card.querySelectorAll('.project-artwork')).toHaveLength(1);
    }
    expect(screen.getAllByText('Sole designer and developer')).toHaveLength(2);
    expect(within(selectedWork).getAllByRole('article')).toHaveLength(10);
    expect(document.getElementById('project-lumina')).not.toBeInTheDocument();
    expect(document.querySelector('#project-glock-media img')).toHaveAttribute('src', '/project-covers/glock-media.png');
    expect(document.querySelector('#project-the-akkaas img')).toHaveAttribute('src', '/project-covers/the-akkaas.png');
  });

  it('positions an initial deep link immediately instead of beginning a smooth animation', () => {
    window.history.replaceState(null, '', '/#contact');
    render(<App />);
    flushAnimationFrames();

    expect(window.scrollTo).toHaveBeenCalledTimes(1);
    expect(window.scrollTo).toHaveBeenCalledWith(expect.objectContaining({ behavior: 'auto' }));
  });

  it('browses featured projects with buttons and arrow keys and opens the selected case study', async () => {
    const user = userEvent.setup();
    render(<App />);
    flushAnimationFrames();
    const showcase = within(screen.getByRole('figure', { name: 'Featured projects' }));
    const previous = showcase.getByRole('button', { name: 'Previous featured project' });
    const next = showcase.getByRole('button', { name: 'Next featured project' });

    await user.click(previous);
    expect(showcase.getByRole('status')).toHaveTextContent('Glock Media, project 9 of 9');
    await user.keyboard('{ArrowRight}');
    expect(showcase.getByRole('status')).toHaveTextContent('Grapes & Sons Excavating, project 1 of 9');
    await user.click(next);
    expect(showcase.getByRole('status')).toHaveTextContent('LuxeRetail, project 2 of 9');

    showcase.getByRole('link', { name: 'LuxeRetail' }).focus();
    await user.keyboard('{Enter}');
    expect(window.location.hash).toBe('#project-luxeretail');
    expect(document.getElementById('project-luxeretail')).toHaveFocus();
  });

  it('filters the project stories', async () => {
    const user = userEvent.setup();
    render(<App />);
    const filters = within(screen.getByRole('group', { name: 'Filter projects' }));

    const conceptFilter = filters.getByRole('button', { name: 'Concepts' });
    await user.click(conceptFilter);
    expect(conceptFilter).toHaveAttribute('aria-pressed', 'true');
    const visible = Array.from(screen.getByRole('list', { name: 'Project index' }).querySelectorAll<HTMLElement>('.gallery-card'));
    expect(visible.map((card) => card.id)).toEqual([
      'project-perpetua-lis',
      'project-aan-event-management',
    ]);
    expect(document.getElementById('project-glock-media')).not.toBeInTheDocument();

    await user.click(filters.getByRole('button', { name: 'Products' }));
    expect(screen.getByRole('list', { name: 'Project index' }).querySelectorAll('.gallery-card')).toHaveLength(2);
    await user.click(filters.getByRole('button', { name: 'All work' }));
    expect(screen.getByRole('list', { name: 'Project index' }).querySelectorAll('.gallery-card')).toHaveLength(10);
  });

  it('automatically advances featured work, loops to the first slide, and can pause', () => {
    vi.useFakeTimers();
    try {
      render(<HeroUI />);
      const showcase = within(screen.getByRole('figure', { name: 'Featured projects' }));
      expect(showcase.getByRole('status')).toHaveTextContent('Grapes & Sons Excavating, project 1 of 9');

      act(() => { vi.advanceTimersByTime(5500); });
      expect(showcase.getByRole('status')).toHaveTextContent('LuxeRetail, project 2 of 9');

      fireEvent.click(showcase.getByRole('button', { name: 'Previous featured project' }));
      fireEvent.click(showcase.getByRole('button', { name: 'Previous featured project' }));
      expect(showcase.getByRole('status')).toHaveTextContent('Glock Media, project 9 of 9');

      act(() => { vi.advanceTimersByTime(5500); });
      expect(showcase.getByRole('status')).toHaveTextContent('Grapes & Sons Excavating, project 1 of 9');

      fireEvent.click(showcase.getByRole('button', { name: 'Pause featured project loop' }));
      act(() => { vi.advanceTimersByTime(11000); });
      expect(showcase.getByRole('status')).toHaveTextContent('Grapes & Sons Excavating, project 1 of 9');
    } finally {
      vi.useRealTimers();
    }
  });

  it('shows an image-led feature and keeps project details available', () => {
    render(<Projects />);
    const index = screen.getByRole('list', { name: 'Project index' });
    const firstCard = within(index).getAllByRole('article')[0];
    expect(firstCard.parentElement).toHaveClass('gallery-item--feature');
    expect(within(firstCard).getByRole('link', { name: /visit live website.*grapes/i })).toHaveAttribute('href', 'https://grapes-sons.littlepanda024.workers.dev/');
    expect(within(index).getAllByText('Inside the work').length).toBeGreaterThan(0);
  });

  it('scrolls a project deep link to its own card', () => {
    render(<App />);
    const card = document.getElementById('project-shining-vacation-homes') as HTMLElement;
    vi.spyOn(card, 'getBoundingClientRect').mockReturnValue({
      top: 1200, bottom: 1800, left: 0, right: 1000, width: 1000, height: 600, x: 0, y: 1200, toJSON: () => ({}),
    });

    expect(scrollToHash('#project-shining-vacation-homes', { updateHistory: true, focusTarget: true })).toBe(true);
    expect(window.location.hash).toBe('#project-shining-vacation-homes');
    expect(window.scrollTo).toHaveBeenCalledWith(expect.objectContaining({ top: 1184, behavior: 'smooth' }));
    expect(card).toHaveFocus();
  });

  it('accepts a horizontal swipe on the featured artwork and leaves vertical gestures alone', () => {
    render(<App />);
    const showcase = screen.getByRole('figure', { name: 'Featured projects' });
    const artwork = showcase.querySelector('.hero-artwork-window') as HTMLElement;
    const slideStatus = within(showcase).getByRole('status');

    fireEvent.touchStart(artwork, { touches: [{ clientX: 160, clientY: 80 }] });
    fireEvent.touchEnd(artwork, { changedTouches: [{ clientX: 75, clientY: 85 }] });
    expect(slideStatus).toHaveTextContent('LuxeRetail');

    fireEvent.touchStart(artwork, { touches: [{ clientX: 160, clientY: 80 }] });
    fireEvent.touchEnd(artwork, { changedTouches: [{ clientX: 100, clientY: 180 }] });
    expect(slideStatus).toHaveTextContent('LuxeRetail');
  });

});
