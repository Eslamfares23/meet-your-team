// src/hooks/useKanban.js
// Real-time Kanban with Supabase subscriptions — falls back to in-memory state

import { useState, useEffect, useCallback } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { WORKSPACE_DATA } from '../data/mockData';

export function useKanban(teamId) {
  const [columns, setColumns] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchKanban = useCallback(async () => {
    if (!isSupabaseConfigured || !teamId) {
      setColumns(WORKSPACE_DATA.kanbanColumns);
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from('kanban_columns')
      .select(`
        *,
        tasks(*, assignee:profiles(id, name, avatar_url))
      `)
      .eq('team_id', teamId)
      .order('sort_order');

    if (!error && data) setColumns(data);
    setLoading(false);
  }, [teamId]);

  // Real-time subscription
  useEffect(() => {
    fetchKanban();
    if (!isSupabaseConfigured || !teamId) return;

    const channel = supabase
      .channel(`kanban:${teamId}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'tasks', filter: `team_id=eq.${teamId}` },
        () => fetchKanban()
      )
      .subscribe();

    return () => supabase.removeChannel(channel);
  }, [teamId, fetchKanban]);

  // Move task between columns
  const moveTask = async (taskId, targetColumnId) => {
    // Optimistic UI update
    setColumns(prev => {
      let movedTask = null;
      const updated = prev.map(col => {
        const found = col.tasks?.find(t => t.id === taskId);
        if (found) {
          movedTask = { ...found };
          return { ...col, tasks: col.tasks.filter(t => t.id !== taskId) };
        }
        return col;
      });
      return updated.map(col =>
        col.id === targetColumnId
          ? { ...col, tasks: [...(col.tasks || []), movedTask] }
          : col
      );
    });

    if (!isSupabaseConfigured) return;
    await supabase.from('tasks').update({ column_id: targetColumnId }).eq('id', taskId);
  };

  // Add new task
  const addTask = async (columnId, taskData, userId) => {
    const newTask = {
      id: `task_${Date.now()}`,
      title: taskData.title,
      tag: taskData.tag || 'Feature',
      priority: taskData.priority || 'Medium',
      assignee: { name: taskData.assignee || 'You', avatar_url: null },
      comments: 0,
    };

    // Optimistic UI
    setColumns(prev =>
      prev.map(col =>
        col.id === columnId ? { ...col, tasks: [newTask, ...(col.tasks || [])] } : col
      )
    );

    if (!isSupabaseConfigured) return { error: null };
    const { error } = await supabase.from('tasks').insert({
      column_id: columnId,
      team_id: teamId,
      title: taskData.title,
      tag: taskData.tag || 'Feature',
      priority: taskData.priority || 'Medium',
      assignee_id: userId || null,
    });
    return { error };
  };

  return { columns, loading, moveTask, addTask };
}

