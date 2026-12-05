import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  KanbanSquare, 
  Plus, 
  Filter, 
  Search, 
  MessageSquare, 
  ArrowRight,
  Briefcase
} from 'lucide-react';

export default function TaskManagement() {
  const { workspace, moveTask, openModal, navigateTo } = useApp();
  const [filterPriority, setFilterPriority] = useState('All');
  const [search, setSearch] = useState('');

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full mb-1">
            <KanbanSquare className="w-3.5 h-3.5" />
            <span>Sprint Board</span>
          </div>
          <h1 className="text-2xl font-extrabold text-navy-900">Task Management & Agile Kanban</h1>
          <p className="text-xs text-navy-500">
            Project: <strong className="text-navy-800">{workspace.projectTitle}</strong> • Drag & click cards to transition workflow states.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => navigateTo('workspace')}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-navy-800 text-xs font-semibold rounded-xl transition-colors flex items-center gap-1.5"
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>Room Overview</span>
          </button>
          <button
            onClick={() => openModal('add_task', { columnId: 'todo' })}
            className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold rounded-xl shadow-sm transition-colors flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Create Task</span>
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-3.5 rounded-2xl border border-slate-200/90 shadow-subtle flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-navy-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter tasks by name or tag..."
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-navy-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500/20"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="text-xs font-medium text-navy-500">Priority:</span>
          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="text-xs py-1.5 px-3 bg-slate-50 border border-slate-200 rounded-xl text-navy-900 focus:outline-none"
          >
            <option value="All">All Priorities</option>
            <option value="Urgent">Urgent</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>
      </div>

      {/* Kanban 5 Columns */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 overflow-x-auto pb-4">
        {workspace.kanbanColumns.map((col) => {
          const colTasks = col.tasks.filter((t) => {
            const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase()) || t.tag.toLowerCase().includes(search.toLowerCase());
            const matchesPriority = filterPriority === 'All' || t.priority === filterPriority;
            return matchesSearch && matchesPriority;
          });

          return (
            <div key={col.id} className="bg-slate-100/70 rounded-2xl p-3.5 flex flex-col justify-between min-w-[220px]">
              <div>
                <div className="flex items-center justify-between pb-2 mb-3 border-b border-slate-200">
                  <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${col.color}`}>
                    {col.title}
                  </span>
                  <span className="text-xs font-bold text-navy-400">
                    {colTasks.length}
                  </span>
                </div>

                <div className="space-y-3">
                  {colTasks.map((task) => (
                    <div
                      key={task.id}
                      className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-card hover:shadow-elevated transition-all"
                    >
                      <div className="flex items-start justify-between gap-1 mb-2">
                        <span className="text-[10px] font-bold bg-purple-50 text-purple-700 px-2 py-0.5 rounded">
                          {task.tag}
                        </span>
                        <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${
                          task.priority === 'Urgent' ? 'bg-rose-50 text-rose-600' :
                          task.priority === 'High' ? 'bg-amber-50 text-amber-600' :
                          'bg-slate-100 text-slate-600'
                        }`}>
                          {task.priority}
                        </span>
                      </div>

                      <h4 className="text-xs font-bold text-navy-900 leading-snug mb-3">
                        {task.title}
                      </h4>

                      <div className="flex items-center justify-between text-[11px] text-navy-400 pt-2 border-t border-slate-100">
                        <div className="flex items-center gap-1.5">
                          <img src={task.avatar} alt="" className="w-5 h-5 rounded-full object-cover" />
                          <span className="text-navy-800 font-semibold">{task.assignee.split(' ')[0]}</span>
                        </div>
                        <div className="flex items-center gap-1 text-navy-500">
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>{task.comments}</span>
                        </div>
                      </div>

                      {/* State Shift Buttons */}
                      <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-[10px] text-navy-400">Status:</span>
                        <div className="flex gap-1">
                          {col.id !== 'backlog' && (
                            <button
                              onClick={() => moveTask(task.id, 'backlog')}
                              className="px-2 py-0.5 text-[10px] bg-slate-100 hover:bg-slate-200 rounded text-navy-700"
                            >
                              ←
                            </button>
                          )}
                          {col.id !== 'done' && (
                            <button
                              onClick={() => {
                                const nextCol = col.id === 'backlog' ? 'todo' :
                                                 col.id === 'todo' ? 'inprogress' :
                                                 col.id === 'inprogress' ? 'review' : 'done';
                                moveTask(task.id, nextCol);
                              }}
                              className="px-2 py-0.5 text-[10px] bg-purple-600 hover:bg-purple-700 text-white rounded font-bold"
                            >
                              Advance →
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => openModal('add_task', { columnId: col.id })}
                className="mt-3 w-full py-2 text-xs text-navy-500 hover:text-purple-700 hover:bg-white rounded-xl border border-dashed border-slate-300 transition-colors flex items-center justify-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Task</span>
              </button>
            </div>
          );
        })}
      </div>

    </div>
  );
}

