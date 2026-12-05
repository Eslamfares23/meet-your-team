// src/hooks/useProjects.js
// Real-time projects hook — Supabase when configured, mock data as fallback

import { useState, useEffect, useCallback } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { MOCK_PROJECTS } from '../data/mockData';

export function useProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading]   = useState(true);

  const fetchProjects = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setProjects(MOCK_PROJECTS);
      setLoading(false);
      return;
    }
    const { data, error } = await supabase
      .from('projects')
      .select(`
        *,
        team_lead:profiles(id, name, avatar_url, role),
        project_milestones(*),
        team_members(count)
      `)
      .order('created_at', { ascending: false });

    if (!error && data) setProjects(data);
    setLoading(false);
  }, []);

  useEffect(() => { fetchProjects(); }, [fetchProjects]);

  const createProject = async (projectData, userId) => {
    if (!isSupabaseConfigured) {
      const newProj = {
        id: `proj_${Date.now()}`,
        ...projectData,
        status: 'Active Recruitment',
        membersCount: 1,
        compatibilityScore: 92,
        members: [],
      };
      setProjects(prev => [newProj, ...prev]);
      return { data: newProj, error: null };
    }

    const { data: proj, error } = await supabase
      .from('projects')
      .insert({ ...projectData, team_lead_id: userId })
      .select()
      .single();

    if (error) return { data: null, error };

    // Create default kanban columns for the new project's team
    const { data: team } = await supabase
      .from('teams')
      .insert({ project_id: proj.id, name: projectData.title })
      .select()
      .single();

    if (team) {
      await supabase.from('kanban_columns').insert([
        { team_id: team.id, title: 'To Do',       color: '#6366f1', sort_order: 0 },
        { team_id: team.id, title: 'In Progress',  color: '#f59e0b', sort_order: 1 },
        { team_id: team.id, title: 'In Review',    color: '#8b5cf6', sort_order: 2 },
        { team_id: team.id, title: 'Done',         color: '#10b981', sort_order: 3 },
      ]);
    }

    await fetchProjects();
    return { data: proj, error: null };
  };

  const sendInvitation = async (fromUserId, toStudentId, projectId) => {
    if (!isSupabaseConfigured) return { error: null };
    const { error } = await supabase
      .from('invitations')
      .insert({ from_user: fromUserId, to_user: toStudentId, project_id: projectId });

    if (!error) {
      // Create notification for recipient
      await supabase.from('notifications').insert({
        user_id: toStudentId,
        type: 'invite',
        title: 'New Team Invitation',
        message: 'You have been invited to join a project team.',
      });
    }
    return { error };
  };

  return { projects, loading, createProject, sendInvitation, refetch: fetchProjects };
}

