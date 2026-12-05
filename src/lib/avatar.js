// src/lib/avatar.js
// Generates clean, lightweight SVG initials avatars.
// Eliminates all fake Unsplash stock model photos.

export function getInitialsAvatar(name = 'User', customBg = null) {
  const cleanName = String(name || 'User').trim();
  const parts = cleanName.split(/\s+/).filter(Boolean);
  
  let initials = 'U';
  if (parts.length >= 2) {
    initials = (parts[0][0] + parts[1][0]).toUpperCase();
  } else if (parts.length === 1 && parts[0].length > 0) {
    initials = parts[0].slice(0, 2).toUpperCase();
  }

  // Consistent palette derived from name string
  const colors = [
    '#6366F1', // Indigo
    '#7C3AED', // Purple
    '#EC4899', // Pink
    '#2563EB', // Blue
    '#059669', // Emerald
    '#D97706', // Amber
    '#0891B2', // Cyan
    '#4F46E5', // Violet
  ];

  let hash = 0;
  for (let i = 0; i < cleanName.length; i++) {
    hash = cleanName.charCodeAt(i) + ((hash << 5) - hash);
  }
  const bg = customBg || colors[Math.abs(hash) % colors.length];

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128">
    <rect width="100%" height="100%" rx="64" fill="${bg}"/>
    <text x="50%" y="54%" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="44" font-weight="700" fill="#ffffff" text-anchor="middle" dominant-baseline="middle">${initials}</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
