// Nav toggle
const navToggle = document.getElementById('navToggle');
const navMobile = document.getElementById('navMobile');
if (navToggle) {
  navToggle.addEventListener('click', () => {
    navMobile.style.display = navMobile.style.display === 'block' ? 'none' : 'block';
  });
}

// Hero quick-convert demo
const caseFns = [
  { label: 'UPPER CASE', fn: t => t.toUpperCase() },
  { label: 'lower case', fn: t => t.toLowerCase() },
  { label: 'Title Case', fn: t => t.replace(/\w\S*/g, w => w[0].toUpperCase() + w.slice(1).toLowerCase()) },
  { label: 'Sentence case', fn: t => t.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, c => c.toUpperCase()) },
  { label: 'camelCase', fn: t => t.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (_, c) => c.toUpperCase()) },
  { label: 'snake_case', fn: t => t.trim().toLowerCase().replace(/[\s\-]+/g, '_').replace(/[^a-z0-9_]/g,'') },
  { label: 'kebab-case', fn: t => t.trim().toLowerCase().replace(/[\s_]+/g, '-').replace(/[^a-z0-9\-]/g,'') },
  { label: 'PascalCase', fn: t => t.replace(/[^a-zA-Z0-9]+(.)/g, (_,c) => c.toUpperCase()).replace(/^(.)/, c => c.toUpperCase()) },
];

const heroInput = document.getElementById('heroInput');
const demoChips = document.getElementById('demoChips');

if (heroInput && demoChips) {
  caseFns.forEach(c => {
    const chip = document.createElement('button');
    chip.className = 'demo-chip';
    chip.textContent = c.label;
    chip.onclick = () => {
      const raw = heroInput.value.trim() || 'Hello World Example';
      chip.textContent = c.fn(raw);
      chip.style.background = '#4f46e5';
      chip.style.color = '#fff';
      chip.style.borderColor = '#4f46e5';
      navigator.clipboard.writeText(c.fn(raw)).catch(()=>{});
      setTimeout(() => {
        chip.textContent = c.label;
        chip.style.background = '';
        chip.style.color = '';
        chip.style.borderColor = '';
      }, 1800);
    };
    demoChips.appendChild(chip);
  });
}
