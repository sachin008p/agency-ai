import React, { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { BarChart3, MessageSquare, Mail, Edit3, Trash2, CheckCircle, Circle, RefreshCw, Users, Eye, TrendingUp } from 'lucide-react'
import { toast } from 'react-hot-toast'

const Admin = () => {
  const [activeTab, setActiveTab] = useState("analytics")
  const [messages, setMessages] = useState([])
  const [subscribers, setSubscribers] = useState([])

  // Load data from localStorage
  const loadData = () => {
    const storedMessages = JSON.parse(localStorage.getItem('agency_messages') || '[]')
    const storedSubscribers = JSON.parse(localStorage.getItem('agency_subscribers') || '[]')
    setMessages(storedMessages)
    setSubscribers(storedSubscribers)
  }

  useEffect(() => {
    loadData()
  }, [])

  // Sync state with localStorage
  const saveMessages = (newMsgs) => {
    setMessages(newMsgs)
    localStorage.setItem('agency_messages', JSON.stringify(newMsgs))
  }

  const saveSubscribers = (newSubs) => {
    setSubscribers(newSubs)
    localStorage.setItem('agency_subscribers', JSON.stringify(newSubs))
  }

  // Toggle Read/Unread
  const toggleMessageStatus = (id) => {
    const updated = messages.map(msg => {
      if (msg.id === id) {
        const nextStatus = msg.status === 'read' ? 'unread' : 'read'
        toast.success(`Message marked as ${nextStatus}`)
        return { ...msg, status: nextStatus }
      }
      return msg
    })
    saveMessages(updated)
  }

  // Delete message
  const deleteMessage = (id) => {
    if (window.confirm("Are you sure you want to delete this message?")) {
      const filtered = messages.filter(msg => msg.id !== id)
      saveMessages(filtered)
      toast.success("Message deleted successfully")
    }
  }

  // Delete subscriber
  const deleteSubscriber = (id) => {
    if (window.confirm("Are you sure you want to remove this subscriber?")) {
      const filtered = subscribers.filter(sub => sub.id !== id)
      saveSubscribers(filtered)
      toast.success("Subscriber removed")
    }
  }

  // Handle draft post
  const handleDraftPost = (e) => {
    e.preventDefault()
    toast.success("Article draft successfully generated! Ready to deploy to API engine.")
    e.target.reset()
  }

  return (
    <div className="w-full py-12 px-4 sm:px-12 lg:px-24 xl:px-40">
      
      {/* Header */}
      <section className="mb-12 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
        <div>
          <span className="text-sm font-bold text-indigo-500 tracking-wider uppercase mb-1 block">Studio Controls</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
            Admin Management
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
            Review user-submitted entries, website metrics, and blog contents.
          </p>
        </div>

        <button
          onClick={() => {
            loadData()
            toast.success("Database refreshed")
          }}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-800 text-xs font-bold hover:bg-gray-50 dark:hover:bg-gray-900/50 cursor-pointer text-gray-700 dark:text-gray-300 transition-colors"
        >
          <RefreshCw className="w-4 h-4" /> Sync Database
        </button>
      </section>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Sidebar Tabs Selector */}
        <div className="lg:col-span-3 flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 select-none">
          <button
            onClick={() => setActiveTab("analytics")}
            className={`flex items-center gap-3 px-5 py-3.5 rounded-xl font-bold text-xs sm:text-sm shrink-0 lg:w-full transition-all cursor-pointer ${
              activeTab === "analytics"
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                : 'bg-transparent text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-900/50'
            }`}
          >
            <BarChart3 className="w-5 h-5" /> Analytics Panel
          </button>
          <button
            onClick={() => setActiveTab("messages")}
            className={`flex items-center justify-between px-5 py-3.5 rounded-xl font-bold text-xs sm:text-sm shrink-0 lg:w-full transition-all cursor-pointer ${
              activeTab === "messages"
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                : 'bg-transparent text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-900/50'
            }`}
          >
            <span className="flex items-center gap-3">
              <MessageSquare className="w-5 h-5" /> Messages
            </span>
            {messages.filter(m => m.status === 'unread').length > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-extrabold">
                {messages.filter(m => m.status === 'unread').length}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab("subscribers")}
            className={`flex items-center justify-between px-5 py-3.5 rounded-xl font-bold text-xs sm:text-sm shrink-0 lg:w-full transition-all cursor-pointer ${
              activeTab === "subscribers"
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                : 'bg-transparent text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-900/50'
            }`}
          >
            <span className="flex items-center gap-3">
              <Mail className="w-5 h-5" /> Newsletter
            </span>
            {subscribers.length > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-indigo-500 text-white text-[10px] font-extrabold">
                {subscribers.length}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab("editor")}
            className={`flex items-center gap-3 px-5 py-3.5 rounded-xl font-bold text-xs sm:text-sm shrink-0 lg:w-full transition-all cursor-pointer ${
              activeTab === "editor"
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                : 'bg-transparent text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-900/50'
            }`}
          >
            <Edit3 className="w-5 h-5" /> Draft Article
          </button>
        </div>

        {/* Dashboard Panels */}
        <div className="lg:col-span-9 p-6 sm:p-8 rounded-3xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 shadow-md min-h-[500px]">
          
          {/* 1. ANALYTICS PANEL */}
          {activeTab === "analytics" && (
            <div className="space-y-8">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Real-Time Performance Indices</h2>
              
              {/* Analytics grid widgets */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="p-6 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 flex items-center gap-4">
                  <div className="p-3 bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 rounded-xl shrink-0">
                    <Eye className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Monthly Visits</span>
                    <span className="text-2xl font-extrabold text-gray-900 dark:text-white mt-1 block">42,890</span>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 flex items-center gap-4">
                  <div className="p-3 bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 rounded-xl shrink-0">
                    <TrendingUp className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Conversion Lift</span>
                    <span className="text-2xl font-extrabold text-gray-900 dark:text-white mt-1 block">4.82%</span>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 flex items-center gap-4">
                  <div className="p-3 bg-cyan-100 dark:bg-cyan-950 text-cyan-600 dark:text-cyan-400 rounded-xl shrink-0">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Core Engagements</span>
                    <span className="text-2xl font-extrabold text-gray-900 dark:text-white mt-1 block">99.8%</span>
                  </div>
                </div>
              </div>

              {/* Chart simulation visual bar graphs */}
              <div className="p-6 rounded-2xl border border-gray-150 dark:border-gray-800 bg-transparent space-y-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400">Weekly Traffic Statistics</h3>
                <div className="flex items-end justify-between h-40 gap-3 pt-6 border-b border-gray-200 dark:border-gray-800">
                  <div className="w-full flex flex-col items-center gap-2">
                    <div className="w-full bg-indigo-500/20 hover:bg-indigo-500 dark:bg-indigo-900/30 dark:hover:bg-indigo-600 h-16 rounded-t transition-colors"></div>
                    <span className="text-[10px] font-semibold text-gray-400">Mon</span>
                  </div>
                  <div className="w-full flex flex-col items-center gap-2">
                    <div className="w-full bg-indigo-500/20 hover:bg-indigo-500 dark:bg-indigo-900/30 dark:hover:bg-indigo-600 h-28 rounded-t transition-colors"></div>
                    <span className="text-[10px] font-semibold text-gray-400">Tue</span>
                  </div>
                  <div className="w-full flex flex-col items-center gap-2">
                    <div className="w-full bg-indigo-500/20 hover:bg-indigo-500 dark:bg-indigo-900/30 dark:hover:bg-indigo-600 h-36 rounded-t transition-colors"></div>
                    <span className="text-[10px] font-semibold text-gray-400">Wed</span>
                  </div>
                  <div className="w-full flex flex-col items-center gap-2">
                    <div className="w-full bg-indigo-600 hover:bg-indigo-700 text-white h-40 rounded-t shadow-lg shadow-indigo-500/10"></div>
                    <span className="text-[10px] font-bold text-indigo-500">Thu</span>
                  </div>
                  <div className="w-full flex flex-col items-center gap-2">
                    <div className="w-full bg-indigo-500/20 hover:bg-indigo-500 dark:bg-indigo-900/30 dark:hover:bg-indigo-600 h-24 rounded-t transition-colors"></div>
                    <span className="text-[10px] font-semibold text-gray-400">Fri</span>
                  </div>
                  <div className="w-full flex flex-col items-center gap-2">
                    <div className="w-full bg-indigo-500/20 hover:bg-indigo-500 dark:bg-indigo-900/30 dark:hover:bg-indigo-600 h-12 rounded-t transition-colors"></div>
                    <span className="text-[10px] font-semibold text-gray-400">Sat</span>
                  </div>
                  <div className="w-full flex flex-col items-center gap-2">
                    <div className="w-full bg-indigo-500/20 hover:bg-indigo-500 dark:bg-indigo-900/30 dark:hover:bg-indigo-600 h-8 rounded-t transition-colors"></div>
                    <span className="text-[10px] font-semibold text-gray-400">Sun</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. MESSAGES PANEL */}
          {activeTab === "messages" && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">User Submissions Database</h2>
              
              {messages.length > 0 ? (
                <div className="space-y-4">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`p-6 rounded-2xl border transition-all ${
                        msg.status === 'unread'
                          ? 'border-indigo-400 bg-indigo-50/10 dark:bg-indigo-950/5'
                          : 'border-gray-200 dark:border-gray-900 bg-transparent'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div>
                          <div className="flex items-center gap-2.5">
                            <h4 className="font-bold text-gray-900 dark:text-white">{msg.name}</h4>
                            <span className="text-xs text-gray-400">({msg.email})</span>
                          </div>
                          <span className="text-[10px] text-gray-400 font-semibold block mt-1">{msg.date}</span>
                        </div>

                        <div className="flex gap-2">
                          <button
                            onClick={() => toggleMessageStatus(msg.id)}
                            className="p-2 border border-gray-200 dark:border-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-900 text-gray-600 dark:text-gray-400 cursor-pointer transition-colors"
                            title={msg.status === 'unread' ? "Mark as read" : "Mark as unread"}
                          >
                            {msg.status === 'unread' ? <CheckCircle className="w-4 h-4 text-emerald-500" /> : <Circle className="w-4 h-4" />}
                          </button>
                          <button
                            onClick={() => deleteMessage(msg.id)}
                            className="p-2 border border-gray-200 dark:border-gray-800 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/20 text-red-500 cursor-pointer transition-colors"
                            title="Delete message"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="mt-4 border-t border-gray-100 dark:border-gray-900/50 pt-4">
                        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed font-sans font-normal">
                          {msg.message}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-12 text-center rounded-2xl border border-dashed border-gray-300 dark:border-gray-800 flex flex-col items-center justify-center gap-3">
                  <MessageSquare className="w-10 h-10 text-gray-400" />
                  <h3 className="font-bold text-gray-900 dark:text-white text-base">No messages recorded</h3>
                  <p className="text-xs text-gray-400 max-w-xs leading-relaxed">
                    Test the submission engine by visiting the home/contact pages, submitting a form, and syncing the database here.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* 3. SUBSCRIBERS PANEL */}
          {activeTab === "subscribers" && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Newsletter Subscription List</h2>
              
              {subscribers.length > 0 ? (
                <div className="overflow-x-auto rounded-2xl border border-gray-250 dark:border-gray-800">
                  <table className="w-full text-left border-collapse min-w-[500px]">
                    <thead>
                      <tr className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
                        <th className="p-4 text-xs font-bold uppercase tracking-wider text-gray-400">Email Address</th>
                        <th className="p-4 text-xs font-bold uppercase tracking-wider text-gray-400">Registration Date</th>
                        <th className="p-4 text-xs font-bold uppercase tracking-wider text-gray-400 text-center">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {subscribers.map((sub) => (
                        <tr key={sub.id} className="border-b border-gray-100 dark:border-gray-900 hover:bg-gray-50/50 dark:hover:bg-gray-950/20 transition-colors">
                          <td className="p-4 text-xs sm:text-sm font-bold text-gray-900 dark:text-white">{sub.email}</td>
                          <td className="p-4 text-xs sm:text-sm text-gray-500 dark:text-gray-400">{sub.date}</td>
                          <td className="p-4 text-center">
                            <button
                              onClick={() => deleteSubscriber(sub.id)}
                              className="p-2 border border-gray-200 dark:border-gray-800 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-950/10 transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-12 text-center rounded-2xl border border-dashed border-gray-300 dark:border-gray-800 flex flex-col items-center justify-center gap-3">
                  <Mail className="w-10 h-10 text-gray-400" />
                  <h3 className="font-bold text-gray-900 dark:text-white text-base">No newsletter subscribers</h3>
                  <p className="text-xs text-gray-400 max-w-xs leading-relaxed">
                    Test the newsletter block in the footer or blog page, subscribe an email, and sync here.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* 4. BLOG DRAFT EDITOR PANEL */}
          {activeTab === "editor" && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Draft New Blog Article</h2>
              
              <form onSubmit={handleDraftPost} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Headline</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Architecting Custom Mesh Gradients"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-800 bg-transparent text-sm text-gray-900 dark:text-white focus:border-indigo-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Category</label>
                    <select
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-800 bg-transparent dark:bg-gray-900 text-sm text-gray-900 dark:text-white focus:border-indigo-500 outline-none"
                    >
                      <option value="Tech">Technology</option>
                      <option value="Design">Design</option>
                      <option value="Marketing">Marketing</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Cover Image URL</label>
                  <input
                    required
                    type="url"
                    placeholder="https://images.unsplash.com/photo-..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-800 bg-transparent text-sm text-gray-900 dark:text-white focus:border-indigo-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Article Body Content</label>
                  <textarea
                    required
                    rows="8"
                    placeholder="Write your article copy here..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-800 bg-transparent text-sm text-gray-900 dark:text-white focus:border-indigo-500 outline-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs sm:text-sm hover:scale-105 active:scale-95 transition-all shadow-lg shadow-indigo-500/25 flex items-center gap-2 cursor-pointer"
                >
                  Generate Article Draft <Edit3 className="w-4 h-4" />
                </button>
              </form>
            </div>
          )}

        </div>
      </div>

    </div>
  )
}

export default Admin
