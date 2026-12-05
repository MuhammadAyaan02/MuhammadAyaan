type ScrollOptions = {
  updateHistory?: boolean;
  focusTarget?: boolean;
  immediate?: boolean;
};

const focusDestination = (target: HTMLElement) => {
  const hadTabIndex = target.hasAttribute('tabindex');
  if (!hadTabIndex) target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
  if (!hadTabIndex) {
    target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
  }
};

export const scrollToHash = (hash: string, options: ScrollOptions = {}) => {
  const id = decodeURIComponent(hash.replace(/^#/, ''));
  const target = document.getElementById(id);
  if (!target) return false;

  if (options.updateHistory && window.location.hash !== `#${id}`) {
    window.history.pushState(null, '', `#${id}`);
  }

  const header = document.querySelector<HTMLElement>('nav[aria-label="Primary navigation"]');
  const headerOffset = (header?.getBoundingClientRect().height ?? 0) + 16;
  const destination = Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerOffset);
  if (options.immediate || Math.abs(destination - window.scrollY) < 2) {
    window.scrollTo({ top: destination, behavior: 'auto' });
    if (options.focusTarget) focusDestination(target);
    return true;
  }

  window.scrollTo({ top: destination, behavior: 'smooth' });
  if (options.focusTarget) focusDestination(target);
  return true;
};

export const isInternalHashLink = (anchor: HTMLAnchorElement) => {
  if (!anchor.hash || anchor.origin !== window.location.origin || anchor.pathname !== window.location.pathname) return false;
  return Boolean(document.getElementById(decodeURIComponent(anchor.hash.slice(1))));
};
