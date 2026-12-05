// src/lib/matchingAlgorithm.js
// Smart matching algorithm — calculates real compatibility scores
// between two student profiles based on multiple weighted factors.

/**
 * Calculate compatibility score between current user and a candidate student.
 * Returns a score from 0–100.
 */
export function calculateMatchScore(currentUser, candidate) {
  let score = 0;
  let totalWeight = 0;

  // ── 1. Skills Complementarity (40%) ──────────────────────────
  // High score when skills are DIFFERENT but related (fill gaps)
  const userSkillNames   = getSkillNames(currentUser.skills);
  const candSkillNames   = getSkillNames(candidate.skills);
  const overlap          = userSkillNames.filter(s => candSkillNames.includes(s)).length;
  const uniqueToCandidate = candSkillNames.filter(s => !userSkillNames.includes(s)).length;
  const complementarity  = uniqueToCandidate / Math.max(candSkillNames.length, 1);
  // Penalize if too much overlap (clone), reward complementarity
  const skillScore = Math.min(100, complementarity * 80 + (overlap > 0 && overlap < 3 ? 20 : 0));
  score       += skillScore * 0.40;
  totalWeight += 0.40;

  // ── 2. Availability / Hours per Week (25%) ───────────────────
  const userHours = parseHours(currentUser.hoursPerWeek || currentUser.availability);
  const candHours = parseHours(candidate.hoursPerWeek || candidate.availability);
  const hoursDiff = Math.abs(userHours - candHours);
  const hourScore = Math.max(0, 100 - hoursDiff * 5); // -5 per hour difference
  score       += hourScore * 0.25;
  totalWeight += 0.25;

  // ── 3. Timezone Compatibility (20%) ──────────────────────────
  const tzScore = getTimezoneScore(
    currentUser.location || currentUser.timezone,
    candidate.location  || candidate.timezone
  );
  score       += tzScore * 0.20;
  totalWeight += 0.20;

  // ── 4. Shared Interests (15%) ────────────────────────────────
  const userInterests = currentUser.interests || [];
  const candInterests = candidate.interests   || [];
  const sharedInterests = userInterests.filter(i =>
    candInterests.some(ci => ci.toLowerCase().includes(i.toLowerCase()))
  ).length;
  const interestScore = Math.min(100, sharedInterests * 25);
  score       += interestScore * 0.15;
  totalWeight += 0.15;

  return Math.round(score / totalWeight);
}

function getSkillNames(skills) {
  if (!skills || !Array.isArray(skills)) return [];
  return skills.map(s => (typeof s === 'string' ? s : (s?.name || '')).toLowerCase()).filter(Boolean);
}

function parseHours(value) {
  if (!value) return 10;
  if (typeof value === 'number') return value;
  const match = String(value).match(/\d+/);
  return match ? parseInt(match[0]) : 10;
}

function getTimezoneScore(loc1, loc2) {
  if (!loc1 || !loc2) return 50;
  const tzMap = {
    PST: -8, MST: -7, CST: -6, EST: -5,
    GMT: 0, CET: 1, EET: 2, IST: 5.5,
    CST_ASIA: 8, JST: 9, AEST: 10
  };
  const getOffset = (str) => {
    for (const [key, offset] of Object.entries(tzMap)) {
      if (str.toUpperCase().includes(key)) return offset;
    }
    return 0;
  };
  const diff = Math.abs(getOffset(loc1) - getOffset(loc2));
  if (diff === 0) return 100;
  if (diff <= 2) return 85;
  if (diff <= 4) return 65;
  if (diff <= 6) return 40;
  return 20;
}

/**
 * Sort and rank a list of students against the current user.
 * Returns students array with added `matchPercentage` field.
 */
export function rankStudents(currentUser, students) {
  return students
    .map(student => ({
      ...student,
      matchPercentage: student.matchPercentage ?? calculateMatchScore(currentUser, student)
    }))
    .sort((a, b) => b.matchPercentage - a.matchPercentage);
}

