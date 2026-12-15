// Branched Menu — Vanilla JS Implementation
// Mimics the React BranchedMenu component

const DEFAULT_ITEMS = [
  {
    label: 'Getting started',
    children: [
      { value: 'install', label: 'Installation' },
      { value: 'quick', label: 'Quick start' },
      { value: 'config', label: 'Configuration' },
      { value: 'theming', label: 'Theming' }
    ]
  },
  {
    label: 'Components',
    children: [
      { value: 'buttons', label: 'Buttons' },
      { value: 'typography', label: 'Typography' },
      { value: 'overlays', label: 'Overlays' },
      { value: 'toasts', label: 'Toasts' }
    ]
  }
];

const PAD = 6;
const MARK = 16;

function toSet(open) {
  if (Array.isArray(open)) return new Set(open);
  if (typeof open === 'number') return open >= 0 ? new Set([open]) : new Set();
  return new Set();
}

function createBranchedMenu(container, options) {
  const {
    items = DEFAULT_ITEMS,
    defaultOpen = 0,
    defaultActive = '',
    onSelect,
    onToggle,
    color = '#f5f5f5',
    accentColor = '#f5f5f5',
    lineColor = '#3f3f46',
    width = 240,
    rowHeight = 36,
    indent = 40,
    trunk = 14,
    radius = 10,
    lineWidth = 1.5,
    fontSize = 14,
    drawDuration = 400,
    foldDuration = 300,
    className = ''
  } = options;

  let open = toSet(defaultOpen);
  let active = defaultActive;
  if (!active) {
    const first = items.find((it, i) => it.children && toSet(defaultOpen).has(i));
    active = first?.children?.[0]?.value ?? '';
  }

  const r = Math.min(radius, rowHeight / 2 - 2);
  const endX = indent - 8;
  const rowY = (k) => PAD + k * rowHeight + rowHeight / 2;
  const branch = (k) => `M ${trunk} ${rowY(k) - r} A ${r} ${r} 0 0 0 ${trunk + r} ${rowY(k)} H ${endX}`;
  const reach = (k) => `M ${trunk} 0 V ${rowY(k) - r} A ${r} ${r} 0 0 0 ${trunk + r} ${rowY(k)} H ${endX}`;
  const length = (k) => rowY(k) - r + (Math.PI * r) / 2 + (endX - trunk - r);

  const nav = document.createElement('nav');
  nav.className = `branched-menu${className ? ' ' + className : ''}`;
  nav.style.cssText = `
    --bm-w: ${width}px;
    --bm-ink: ${color};
    --bm-accent: ${accentColor};
    --bm-line: ${lineColor};
    --bm-font: ${fontSize}px;
    --bm-row: ${rowHeight}px;
    --bm-indent: ${indent}px;
    --bm-line-w: ${lineWidth};
    --bm-draw: ${drawDuration}ms;
    --bm-fold: ${foldDuration}ms;
  `;

  const marker = document.createElement('span');
  marker.className = 'branched-menu__marker';
  marker.setAttribute('aria-hidden', 'true');
  nav.appendChild(marker);

  const heads = [];

  items.forEach((item, i) => {
    const kids = item.children;
    const section = document.createElement('div');
    section.className = 'branched-menu__section';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'branched-menu__head';
    btn.textContent = item.label;
    heads.push(btn);

    if (kids) {
      const isOpen = open.has(i);
      if (isOpen) section.setAttribute('data-open', '');

      const leafValue = item.value ?? item.label;
      const leafActive = !kids && leafValue === active;
      if (leafActive) {
        btn.setAttribute('data-active', '');
        btn.setAttribute('aria-current', 'true');
      }

      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');

      btn.addEventListener('click', () => {
        const wasOpen = section.hasAttribute('data-open');
        if (wasOpen) {
          section.removeAttribute('data-open');
          btn.setAttribute('aria-expanded', 'false');
          open.delete(i);
        } else {
          section.setAttribute('data-open', '');
          btn.setAttribute('aria-expanded', 'true');
          open.add(i);
        }
        if (onToggle) onToggle(i, !wasOpen);
      });

      const body = document.createElement('div');
      body.className = 'branched-menu__body';

      const fold = document.createElement('div');
      fold.className = 'branched-menu__fold';

      const bodyH = PAD * 2 + kids.length * rowHeight;
      const tree = document.createElement('div');
      tree.className = 'branched-menu__tree';
      tree.style.height = bodyH + 'px';

      // SVG lines
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'branched-menu__lines');
      svg.setAttribute('width', indent);
      svg.setAttribute('height', bodyH);
      svg.setAttribute('aria-hidden', 'true');

      // Base trunk
      const baseTrunk = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      baseTrunk.setAttribute('class', 'branched-menu__base');
      baseTrunk.setAttribute('d', `M ${trunk} 0 V ${rowY(kids.length - 1) - r}`);
      svg.appendChild(baseTrunk);

      // Branches
      kids.forEach((kid, k) => {
        const baseBranch = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        baseBranch.setAttribute('class', 'branched-menu__base');
        baseBranch.setAttribute('d', branch(k));
        svg.appendChild(baseBranch);

        const reachPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        reachPath.setAttribute('class', 'branched-menu__reach');
        reachPath.setAttribute('d', reach(k));
        reachPath.style.strokeDasharray = length(k);
        reachPath.style.strokeDashoffset = kid.value === active ? 0 : length(k);
        svg.appendChild(reachPath);
      });

      tree.appendChild(svg);

      // Child items
      kids.forEach(kid => {
        const itemBtn = document.createElement('button');
        itemBtn.type = 'button';
        itemBtn.className = 'branched-menu__item';
        itemBtn.tabIndex = isOpen ? 0 : -1;
        if (kid.value === active) {
          itemBtn.setAttribute('data-active', '');
          itemBtn.setAttribute('aria-current', 'true');
        }

        if (kid.icon) {
          const iconSpan = document.createElement('span');
          iconSpan.className = 'branched-menu__icon';
          iconSpan.setAttribute('aria-hidden', 'true');
          iconSpan.textContent = kid.icon;
          itemBtn.appendChild(iconSpan);
        }

        const labelSpan = document.createElement('span');
        labelSpan.className = 'branched-menu__label';
        labelSpan.textContent = kid.label;
        itemBtn.appendChild(labelSpan);

        itemBtn.addEventListener('click', () => {
          active = kid.value;
          // Update active states
          nav.querySelectorAll('.branched-menu__item').forEach(b => {
            b.removeAttribute('data-active');
            b.removeAttribute('aria-current');
          });
          itemBtn.setAttribute('data-active', '');
          itemBtn.setAttribute('aria-current', 'true');
          // Update reach paths
          svg.querySelectorAll('.branched-menu__reach').forEach((p, idx) => {
            const k = kids[idx];
            p.style.strokeDashoffset = k.value === active ? 0 : length(idx);
          });
          if (onSelect) onSelect(kid.value, kid);
        });

        tree.appendChild(itemBtn);
      });

      fold.appendChild(tree);
      body.appendChild(fold);
      section.appendChild(body);
    } else {
      const leafValue = item.value ?? item.label;
      const leafActive = leafValue === active;
      if (leafActive) {
        btn.setAttribute('data-active', '');
        btn.setAttribute('aria-current', 'true');
      }

      btn.addEventListener('click', () => {
        active = leafValue;
        nav.querySelectorAll('.branched-menu__head').forEach(h => {
          h.removeAttribute('data-active');
          h.removeAttribute('aria-current');
        });
        btn.setAttribute('data-active', '');
        btn.setAttribute('aria-current', 'true');
        if (onSelect) onSelect(leafValue, item);
      });
    }

    section.insertBefore(btn, section.firstChild);
    nav.appendChild(section);
  });

  // Marker positioning
  const updateMarker = () => {
    const activeSection = items.findIndex(it => it.children?.some(kid => kid.value === active));
    const markerShown = activeSection >= 0 && open.has(activeSection);
    const el = heads[activeSection];
    if (markerShown && el) {
      marker.style.top = (el.offsetTop + (el.offsetHeight - MARK) / 2) + 'px';
      marker.setAttribute('data-on', '');
    } else {
      marker.removeAttribute('data-on');
    }
  };

  requestAnimationFrame(updateMarker);

  container.appendChild(nav);
  return nav;
}

// Auto-init if container exists
document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('branched-menu-container');
  if (container) {
    createBranchedMenu(container, {
      items: DEFAULT_ITEMS,
      defaultOpen: 0,
      defaultActive: 'quick',
      onSelect: (value) => console.log('Selected:', value)
    });
  }
});
