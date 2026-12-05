import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Bell, 
  CheckCircle2, 
  Trash2, 
  Filter, 
  Sparkles, 
  Clock, 
  MailCheck, 
  UserPlus 
} from 'lucide-react';

export default function NotificationsPage() {
  const { 
    notifications, 
    markAllNotificationsAsRead, 
    handleInviteAction, 
    showToast 
  } = useApp();

  const [activeTab, setActiveTab] = useState('all');

  const filtered = notifications.filter(n => {
    if (activeTab === 'invites') return n.type === 'invite';
    if (activeTab === 'matches') return n.type === 'match';
    return true;
  });

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full mb-1">
            <Bell className="w-3.5 h-3.5" />
            <span>Activity Center</span>
          </div>
          <h1 className="text-2xl font-extrabold text-navy-900">Notifications & Requests</h1>
          <p className="text-xs text-navy-500">
            Track team invitations, synergy alerts, and project status updates.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={markAllNotificationsAsRead}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-navy-800 text-xs font-semibold rounded-xl transition-colors flex items-center gap-1.5"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Mark All Read</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
        <button
          onClick={() => setActiveTab('all')}
          className={`px-3.5 py-1.5 text-xs font-semibold rounded-xl transition-all ${
            activeTab === 'all'
              ? 'bg-purple-600 text-white shadow-xs'
              : 'text-navy-600 hover:bg-slate-100'
          }`}
        >
          All Activity ({notifications.length})
        </button>
        <button
          onClick={() => setActiveTab('invites')}
          className={`px-3.5 py-1.5 text-xs font-semibold rounded-xl transition-all ${
            activeTab === 'invites'
              ? 'bg-purple-600 text-white shadow-xs'
              : 'text-navy-600 hover:bg-slate-100'
          }`}
        >
          Invitations
        </button>
        <button
          onClick={() => setActiveTab('matches')}
          className={`px-3.5 py-1.5 text-xs font-semibold rounded-xl transition-all ${
            activeTab === 'matches'
              ? 'bg-purple-600 text-white shadow-xs'
              : 'text-navy-600 hover:bg-slate-100'
          }`}
        >
          AI Match Alerts
        </button>
      </div>

      {/* Notifications List */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-card divide-y divide-slate-100 overflow-hidden">
        {filtered.length > 0 ? (
          filtered.map((notif) => (
            <div
              key={notif.id}
              className={`p-5 flex items-start gap-4 transition-colors ${
                !notif.read ? 'bg-purple-50/30' : 'hover:bg-slate-50'
              }`}
            >
              {notif.avatar ? (
                <img
                  src={notif.avatar}
                  alt=""
                  className="w-12 h-12 rounded-xl object-cover ring-2 ring-purple-100 shrink-0"
                />
              ) : (
                <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-700 font-extrabold text-sm flex items-center justify-center shrink-0">
                  MYT
                </div>
              )}

              <div className="flex-1">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <h4 className="text-sm font-bold text-navy-900">{notif.title}</h4>
                  <span className="text-[11px] text-navy-400 whitespace-nowrap">{notif.time}</span>
                </div>
                <p className="text-xs text-navy-600 leading-relaxed mb-3">
                  {notif.description}
                </p>

                {notif.actions && (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleInviteAction(notif.id, 'accept')}
                      className="px-4 py-1.5 text-xs font-semibold bg-purple-600 hover:bg-purple-700 text-white rounded-lg shadow-xs transition-colors"
                    >
                      Accept Invitation
                    </button>
                    <button
                      onClick={() => handleInviteAction(notif.id, 'decline')}
                      className="px-4 py-1.5 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-navy-700 rounded-lg transition-colors"
                    >
                      Decline
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="p-8 text-center text-xs text-navy-400">
            No notifications in this category.
          </div>
        )}
      </div>

    </div>
  );
}

