// src/lib/realDataStore.js
// Persistent store for real registered accounts and real projects.
// Replaces static fake mock data with real platform members.

import { getInitialsAvatar } from './avatar';

const USERS_STORAGE_KEY = 'myt_real_users_v2';
const PROJECTS_STORAGE_KEY = 'myt_real_projects_v2';

// Initial administrator user requested
export const DEFAULT_ADMIN = {
  id: 'usr_admin_01',
  name: 'Eslam Admin',
  email: 'ef12112612@gmail.com',
  role: 'admin',
  preferredRole: 'Campus System Administrator',
  university: 'System Administration',
  major: 'Computer Systems',
  status: 'Active',
  avatar: getInitialsAvatar('Eslam Admin', '#7C3AED'),
  bio: 'Platform System Administrator & Community Lead.',
  hoursPerWeek: 20,
  workingPreference: 'Full Availability (Admin & Oversight)',
  availability: '20 hrs/week',
  timezone: 'UTC+2 (Cairo)',
  location: 'Cairo, Egypt',
  matchPercentage: 98,
  links: {
    github: 'github.com',
    linkedin: 'linkedin.com',
    portfolio: 'admin.meetyourteam.com'
  },
  skills: [
    { name: 'System Security', level: 'Expert', category: 'DevOps', verified: true },
    { name: 'Project Moderation', level: 'Expert', category: 'Management', verified: true },
    { name: 'Full-Stack Architecture', level: 'Advanced', category: 'Backend', verified: true }
  ],
  interests: ['System Architecture', 'Community Management', 'Platform Security'],
  preferredRoles: ['System Administrator', 'DevOps Lead'],
  createdAt: new Date().toISOString()
};

export function getRealUsers() {
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY);
    if (!raw) {
      const initial = [DEFAULT_ADMIN];
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }
    const parsed = JSON.parse(raw);
    // Ensure default admin is present
    if (!parsed.some(u => u.email.toLowerCase() === DEFAULT_ADMIN.email.toLowerCase())) {
      parsed.unshift(DEFAULT_ADMIN);
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(parsed));
    }
    return parsed;
  } catch {
    return [DEFAULT_ADMIN];
  }
}

export function saveRealUser(userData) {
  try {
    const users = getRealUsers();
    const existingIndex = users.findIndex(u => 
      (userData.id && u.id === userData.id) || 
      (userData.email && u.email.toLowerCase() === userData.email.toLowerCase())
    );

    const newUser = {
      id: userData.id || `usr_${Date.now()}`,
      name: userData.name || userData.email.split('@')[0],
      email: userData.email,
      role: userData.role || (userData.email.toLowerCase() === DEFAULT_ADMIN.email.toLowerCase() ? 'admin' : 'student'),
      preferredRole: userData.preferredRole || userData.role || 'Software Engineer',
      university: userData.university || 'University Member',
      major: userData.major || 'Computer Science',
      year: userData.year || "Senior (Class of '25)",
      status: 'Active',
      avatar: userData.avatar || getInitialsAvatar(userData.name || userData.email),
      bio: userData.bio || 'New member on MeetYourTeam ready to collaborate.',
      hoursPerWeek: Number(userData.hoursPerWeek) || 15,
      workingPreference: userData.workingPreference || 'Hybrid (Sprints + Async)',
      availability: userData.availability || '10-15 hrs/week',
      location: userData.location || 'Remote',
      timezone: userData.timezone || 'UTC',
      matchPercentage: userData.matchPercentage || 90,
      links: userData.links || {
        github: 'github.com',
        linkedin: 'linkedin.com',
        portfolio: 'portfolio.dev'
      },
      skills: Array.isArray(userData.skills) && userData.skills.length > 0
        ? userData.skills.map(s => typeof s === 'string' ? { name: s, level: 'Intermediate', category: 'Frontend', verified: false } : s)
        : [
            { name: 'React', level: 'Intermediate', category: 'Frontend', verified: false },
            { name: 'JavaScript', level: 'Intermediate', category: 'Frontend', verified: false }
          ],
      interests: userData.interests || ['Web Development', 'Technology Projects'],
      preferredRoles: userData.preferredRoles || [userData.preferredRole || 'Developer'],
      createdAt: userData.createdAt || new Date().toISOString()
    };

    if (existingIndex >= 0) {
      users[existingIndex] = { ...users[existingIndex], ...newUser };
    } else {
      users.push(newUser);
    }

    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
    return newUser;
  } catch (e) {
    console.error('Failed to save user:', e);
    return userData;
  }
}

export function getRealProjects() {
  try {
    const raw = localStorage.getItem(PROJECTS_STORAGE_KEY);
    if (!raw) {
      return [];
    }
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveRealProject(projectData, creatorUser) {
  try {
    const projects = getRealProjects();
    const newProj = {
      id: projectData.id || `proj_${Date.now()}`,
      title: projectData.title,
      category: projectData.category || 'Software Project',
      type: projectData.type || 'Collaboration',
      status: 'Active Recruitment',
      summary: projectData.summary || 'New team project created by student.',
      teamLead: {
        name: creatorUser?.name || 'Lead Creator',
        avatar: creatorUser?.avatar || getInitialsAvatar(creatorUser?.name || 'Lead'),
        role: creatorUser?.role || 'Project Lead'
      },
      membersCount: 1,
      maxMembers: Number(projectData.maxMembers) || 4,
      compatibilityScore: 95,
      deadline: projectData.deadline || 'Ongoing',
      urgency: projectData.urgency || 'Medium',
      lookingFor: projectData.lookingFor || ['Developers', 'Designers'],
      tags: projectData.tags || ['Web', 'Mobile'],
      milestones: [
        { name: 'Initial Project Kickoff', done: true },
        { name: 'Core Feature Implementation', done: false }
      ],
      members: [
        {
          id: creatorUser?.id || 'lead',
          name: creatorUser?.name || 'Lead',
          role: 'Project Lead',
          avatar: creatorUser?.avatar || getInitialsAvatar(creatorUser?.name || 'Lead')
        }
      ],
      createdAt: new Date().toISOString()
    };

    projects.unshift(newProj);
    localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(projects));
    return newProj;
  } catch (e) {
    console.error('Failed to save project:', e);
    return projectData;
  }
}
