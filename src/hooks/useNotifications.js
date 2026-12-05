// src/hooks/useNotifications.js
// Real-time notifications — Supabase realtime or mock fallback

import { useState, useEffect, useCallback } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { NOTIFICATIONS_DATA } from '../data/mockData';

export function useNotifications(userId) {
  const [notifications, setNotifications] = useState([]);

  const fetch = useCallback(async () => {
    if (!isSupabaseConfigured || !userId) {
      setNotifications(NOTIFICATIONS_DATA);
      return;
    }
    const { data } = await supabase
      .from('notifications')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(50);
    if (data) setNotifications(data);
  }, [userId]);

  useEffect(() => {
    fetch();
    if (!isSupabaseConfigured || !userId) return;

    const channel = supabase
      .channel(`notif:${userId}`)
      .on('postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'notifications', filter: `user_id=eq.${userId}` },
        payload => setNotifications(prev => [payload.new, ...prev])
      )
      .subscribe();

    return () => supabase.removeChannel(channel);
  }, [userId, fetch]);

  const markAllRead = async () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    if (!isSupabaseConfigured || !userId) return;
    await supabase.from('notifications').update({ read: true }).eq('user_id', userId).eq('read', false);
  };

  const handleInviteAction = async (notifId, action) => {
    setNotifications(prev => prev.filter(n => n.id !== notifId));
    if (!isSupabaseConfigured) return;
    await supabase.from('notifications').delete().eq('id', notifId);
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return { notifications, unreadCount, markAllRead, handleInviteAction };
}

