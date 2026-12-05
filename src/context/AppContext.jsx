// src/context/AppContext.jsx
// Central app state — now powered by real auth + hooks with mock fallback

import React, { createContext, useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useProjects } from '../hooks/useProjects';
import { useNotifications } from '../hooks/useNotifications';
import {
  COMPATIBILITY_DATA,
  WORKSPACE_DATA,
  ADMIN_DATA,
  CURRENT_USER,
} from '../data/mockData';
import { rankStudents } from '../lib/matchingAlgorithm';
import { getRealUsers, getRealProjects, saveRealProject } from '../lib/realDataStore';
import { getInitialsAvatar } from '../lib/avatar';

const AppContext = createContext();

export function AppProvider({ children }) {
  const navigate = useNavigate();

  // ── Real Auth ─────────────────────────────────────────────
  const {
    session, profile, loading, isAuthenticated, isAdmin,
    signUp, signIn, loginAsDemo, signInWithGoogle, signOut, updateProfile,
    isSupabaseConfigured
  } = useAuth();

  // ── Real Projects ─────────────────────────────────────────
  const {
    projects, loading: projLoading, createProject: createProjectDB,
    sendInvitation: sendInvitationDB
  } = useProjects();

  // ── Real Notifications ────────────────────────────────────
  const {
    notifications, unreadCount: unreadNotifCount,
    markAllRead: markAllNotificationsAsRead,
    handleInviteAction
  } = useNotifications(session?.user?.id);

  // ── Real UI State (Real registered users & projects) ──────
  const [realUsers, setRealUsers]     = useState(() => getRealUsers());
  const [realProjects, setRealProjects] = useState(() => {
    const saved = getRealProjects();
    return saved.length > 0 ? saved : projects;
  });
  const [workspace, setWorkspace]     = useState(WORKSPACE_DATA);
  const [invitedStudents, setInvitedStudents] = useState([]);
  const [toast, setToast]             = useState(null);
  const [activeModal, setActiveModal] = useState(null);
  const [modalData, setModalData]     = useState(null);

  // ── Computed ──────────────────────────────────────────────
  const user = {
    ...CURRENT_USER,
    ...(profile || {}),
    name: profile?.name || session?.user?.user_metadata?.full_name || (session?.user?.email ? session.user.email.split('@')[0] : CURRENT_USER.name),
    email: profile?.email || session?.user?.email || CURRENT_USER.email,
    avatar: profile?.avatar || getInitialsAvatar(profile?.name || session?.user?.user_metadata?.full_name || 'User'),
    role: profile?.role || (isAdmin ? 'admin' : CURRENT_USER.role),
    university: profile?.university || CURRENT_USER.university,
    major: profile?.major || CURRENT_USER.major,
    year: profile?.year || CURRENT_USER.year,
    bio: profile?.bio || CURRENT_USER.bio,
    hoursPerWeek: profile?.hoursPerWeek || CURRENT_USER.hoursPerWeek,
    workingPreference: profile?.workingPreference || CURRENT_USER.workingPreference,
    links: {
      ...CURRENT_USER.links,
      ...(profile?.links || {})
    },
    skills: Array.isArray(profile?.skills) && profile.skills.length > 0
      ? profile.skills.map(s => typeof s === 'string' ? { name: s, level: 'Intermediate', category: 'Frontend', verified: false } : s)
      : CURRENT_USER.skills,
    interests: Array.isArray(profile?.interests) && profile.interests.length > 0
      ? profile.interests
      : CURRENT_USER.interests,
    preferredRoles: Array.isArray(profile?.preferredRoles) && profile.preferredRoles.length > 0
      ? profile.preferredRoles
      : CURRENT_USER.preferredRoles,
  };

  // Real directory of students (excluding self)
  const studentsList = realUsers.filter(u => u.email?.toLowerCase() !== user.email?.toLowerCase());
  const rankedStudents = rankStudents(user, studentsList.length > 0 ? studentsList : realUsers);

  // Dynamic Admin Directory based on real registered users
  const adminData = {
    ...ADMIN_DATA,
    totalUsers: realUsers.length,
    users: realUsers.map(u => ({
      id: u.id,
      name: u.name,
      email: u.email,
      university: u.university || 'Registered Campus Student',
      major: u.major || 'Computer Science',
      role: u.role === 'admin' ? 'System Administrator' : (u.preferredRole || 'Student Member'),
      status: u.status || 'Active',
      projectsCount: 1,
      joinedDate: 'Recently',
      avatar: u.avatar || getInitialsAvatar(u.name)
    }))
  };

  // ── Helpers ───────────────────────────────────────────────
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  // ── Navigation (React Router) ─────────────────────────────
  const navigateTo = (view, params = {}) => {
    const routes = {
      landing:          '/',
      login:            '/login',
      register:         '/register',
      dashboard:        '/dashboard',
      profile:          '/profile',
      skills:           '/skills',
      explore_projects: '/projects',
      create_project:   '/projects/new',
      project_details:  params.projectId ? `/projects/${params.projectId}` : '/projects',
      find_teammates:   '/teammates',
      matching_results: '/teammates/matches',
      compatibility:    '/teammates/compatibility',
      my_teams:         '/teams',
      workspace:        '/teams/workspace',
      kanban:           '/teams/kanban',
      notifications:    '/notifications',
      settings:         '/settings',
      admin_overview:   '/admin',
      admin_users:      '/admin/users',
      admin_projects:   '/admin/projects',
    };
    navigate(routes[view] || '/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ── Actions ───────────────────────────────────────────────
  const sendInvitation = async (student) => {
    if (invitedStudents.includes(student.id)) {
      showToast(`Already invited ${student.name}`, 'info');
      return;
    }
    setInvitedStudents(prev => [...prev, student.id]);
    showToast(`Invitation sent to ${student.name}!`, 'success');
    if (session?.user?.id) {
      await sendInvitationDB(session.user.id, student.id, null);
    }
  };

  const createProject = async (projectData) => {
    const saved = saveRealProject(projectData, user);
    setRealProjects(prev => [saved, ...prev]);
    showToast(`Project "${projectData.title}" published!`, 'success');
    navigateTo('project_details', { projectId: saved.id });
    if (session?.user?.id && createProjectDB) {
      await createProjectDB(projectData, session.user.id).catch(() => {});
    }
  };

  // Kanban (local state — real DB handled inside TeamWorkspace via useKanban hook)
  const moveTask = (taskId, targetColumnId) => {
    setWorkspace(prev => {
      let movedTask = null;
      const updated = prev.kanbanColumns.map(col => {
        const found = col.tasks.find(t => t.id === taskId);
        if (found) { movedTask = { ...found }; return { ...col, tasks: col.tasks.filter(t => t.id !== taskId) }; }
        return col;
      });
      if (!movedTask) return prev;
      return {
        ...prev,
        kanbanColumns: updated.map(col =>
          col.id === targetColumnId ? { ...col, tasks: [...col.tasks, movedTask] } : col
        )
      };
    });
    showToast('Task moved!', 'info');
  };

  const addTask = (columnId, taskData) => {
    const newTask = {
      id: `task_${Date.now()}`,
      title: taskData.title,
      tag: taskData.tag || 'Feature',
      priority: taskData.priority || 'Medium',
      assignee: taskData.assignee || user.name,
      avatar: user.avatar,
      comments: 0,
    };
    setWorkspace(prev => ({
      ...prev,
      kanbanColumns: prev.kanbanColumns.map(col =>
        col.id === columnId ? { ...col, tasks: [newTask, ...col.tasks] } : col
      )
    }));
    showToast(`Task "${taskData.title}" created!`, 'success');
    closeModal();
  };

  const openModal  = (type, data = null) => { setActiveModal(type); setModalData(data); };
  const closeModal = ()                   => { setActiveModal(null); setModalData(null); };

  const userRole = isAdmin ? 'admin' : 'student';

  return (
    <AppContext.Provider value={{
      // Auth
      session, user, loading, isAuthenticated, isAdmin, userRole,
      isSupabaseConfigured, signUp, signIn, loginAsDemo, signInWithGoogle, signOut, updateProfile,
      // Legacy compat
      setUserRole: () => {},
      setUser: updateProfile,
      // Data
      students: rankedStudents,
      projects: realProjects.length > 0 ? realProjects : projects,
      workspace,
      compatibilityData: COMPATIBILITY_DATA,
      notifications,
      unreadNotifCount,
      adminData,
      invitedStudents,
      // Actions
      sendInvitation,
      moveTask,
      addTask,
      createProject,
      markAllNotificationsAsRead,
      handleInviteAction,
      // Navigation
      navigateTo,
      currentView: '', // kept for legacy components that read it
      viewParams: {},
      // UI
      toast, showToast,
      activeModal, modalData, openModal, closeModal,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
}
