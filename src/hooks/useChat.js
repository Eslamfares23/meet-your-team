// src/hooks/useChat.js
// Real-time team chat via Supabase Realtime

import { useState, useEffect, useCallback } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

const MOCK_MESSAGES = [
  { id: '1', user_id: 'usr_01', content: 'Hey team! Just pushed the new auth flow 🚀', created_at: new Date(Date.now() - 3600000).toISOString(), profiles: { name: 'Alex Rivera', avatar_url: null } },
  { id: '2', user_id: 'usr_02', content: 'Looks great! I\'ll review the PR in 30 mins', created_at: new Date(Date.now() - 1800000).toISOString(), profiles: { name: 'Elena Rostova', avatar_url: null } },
  { id: '3', user_id: 'usr_03', content: 'Backend endpoints are ready, let me know when frontend is done 💪', created_at: new Date(Date.now() - 600000).toISOString(), profiles: { name: 'Marcus Vance', avatar_url: null } },
];

export function useChat(teamId) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading]   = useState(true);

  const fetchMessages = useCallback(async () => {
    if (!isSupabaseConfigured || !teamId) {
      setMessages(MOCK_MESSAGES);
      setLoading(false);
      return;
    }
    const { data } = await supabase
      .from('messages')
      .select('*, profiles(name, avatar_url)')
      .eq('team_id', teamId)
      .order('created_at', { ascending: true })
      .limit(100);
    if (data) setMessages(data);
    setLoading(false);
  }, [teamId]);

  useEffect(() => {
    fetchMessages();
    if (!isSupabaseConfigured || !teamId) return;

    const channel = supabase
      .channel(`chat:${teamId}`)
      .on('postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'messages', filter: `team_id=eq.${teamId}` },
        async (payload) => {
          // Fetch sender profile
          const { data: profile } = await supabase
            .from('profiles')
            .select('name, avatar_url')
            .eq('id', payload.new.user_id)
            .single();
          setMessages(prev => [...prev, { ...payload.new, profiles: profile }]);
        }
      )
      .subscribe();

    return () => supabase.removeChannel(channel);
  }, [teamId, fetchMessages]);

  const sendMessage = async (content, userId) => {
    if (!content.trim()) return;

    if (!isSupabaseConfigured) {
      const mockMsg = {
        id: `msg_${Date.now()}`,
        user_id: userId || 'usr_01',
        content,
        created_at: new Date().toISOString(),
        profiles: { name: 'Alex Rivera', avatar_url: null }
      };
      setMessages(prev => [...prev, mockMsg]);
      return;
    }

    await supabase.from('messages').insert({ team_id: teamId, user_id: userId, content });
  };

  return { messages, loading, sendMessage };
}

