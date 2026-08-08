import React, { useState } from 'react';
import { 
  ArrowLeft, 
  MessageSquare, 
  Send, 
  ThumbsUp, 
  MessageCircle, 
  Sparkles, 
  User, 
  LogOut,
  Share2
} from 'lucide-react';

export default function LetsDiscuss({ user, userProfile, onBack, onLogout }) {
  const username = userProfile?.fullName || user?.displayName || 'Job Seeker';

  const [discussions, setDiscussions] = useState([
    {
      id: 1,
      author: 'Alex Chen',
      role: 'Senior AI Engineer',
      avatarBg: '#2563EB',
      topic: 'Interview Prep',
      title: 'How to prepare for System Design & LLM Fine-Tuning interviews in 2026?',
      content: 'I have an upcoming technical round with an enterprise AI team. What are the key architectural topics recruiters assess during LLM system design evaluations?',
      likes: 24,
      replies: 8,
      timeAgo: '2 hours ago',
      isLiked: false
    },
    {
      id: 2,
      author: 'Priya Sharma',
      role: 'Full Stack Tech Lead',
      avatarBg: '#059669',
      topic: 'Resume Strategy',
      title: 'Optimizing ATS pass score to 95%+ using SkilledIn AI parser feedback',
      content: 'Just updated my project bullets with SkilledIn AI recommendations and received 4 direct recruiter interview requests! Highly recommend highlighting quantifiable metrics.',
      likes: 42,
      replies: 15,
      timeAgo: '5 hours ago',
      isLiked: true
    },
    {
      id: 3,
      author: 'Marcus Vance',
      role: 'Cloud Architecture Specialist',
      avatarBg: '#7C3AED',
      topic: 'Salary Insights',
      title: '2026 Global Remote Developer Salary & Compensation Benchmarks',
      content: 'Sharing data on expected compensation ranges for Senior Kubernetes & DevOps experts. What base salary ranges are candidates seeing in live enterprise offers?',
      likes: 56,
      replies: 19,
      timeAgo: '1 day ago',
      isLiked: false
    }
  ]);

  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostTopic, setNewPostTopic] = useState('Interview Prep');

  const handleAddDiscussion = (e) => {
    e.preventDefault();
    if (!newPostTitle.trim() || !newPostContent.trim()) return;

    const newPost = {
      id: Date.now(),
      author: username,
      role: 'Job Seeker',
      avatarBg: '#2563EB',
      topic: newPostTopic,
      title: newPostTitle,
      content: newPostContent,
      likes: 1,
      replies: 0,
      timeAgo: 'Just now',
      isLiked: true
    };

    setDiscussions([newPost, ...discussions]);
    setNewPostTitle('');
    setNewPostContent('');
  };

  const handleToggleLike = (id) => {
    setDiscussions(discussions.map(item => {
      if (item.id === id) {
        return {
          ...item,
          likes: item.isLiked ? item.likes - 1 : item.likes + 1,
          isLiked: !item.isLiked
        };
      }
      return item;
    }));
  };

  return (
    <div style={{ 
      width: '100%', 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      color: '#0F172A', 
      background: "linear-gradient(135deg, rgba(15, 23, 42, 0.45), rgba(30, 58, 138, 0.5)), url('/lets dicuss.jpg.avif') center/cover no-repeat fixed"
    }}>
      {/* Top Header */}
      <header style={{
        width: '100%',
        background: 'linear-gradient(135deg, #0F172A 0%, #1E3A8A 50%, #1E40AF 100%)',
        color: '#FFFFFF',
        padding: '1.25rem 2rem',
        boxShadow: '0 8px 32px rgba(15, 23, 42, 0.3)',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div style={{ maxWidth: '1360px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button
            onClick={onBack}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '0.6rem 1.1rem',
              borderRadius: '12px',
              border: '1px solid rgba(255, 255, 255, 0.25)',
              background: 'rgba(255, 255, 255, 0.1)',
              color: '#FFFFFF',
              fontWeight: '700',
              fontSize: '0.9rem',
              cursor: 'pointer',
              backdropFilter: 'blur(8px)'
            }}
          >
            <ArrowLeft size={18} /> Back to Portal
          </button>

          {/* Centered App Logo, Name & Tagline */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '4px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <img 
                src="/logo.jpeg" 
                alt="SkilledIn Logo" 
                style={{ width: '42px', height: '42px', borderRadius: '12px', objectFit: 'cover', border: '2px solid rgba(255, 255, 255, 0.25)' }}
                onError={(e) => { e.target.src = '/logo.png'; }}
              />
              <h1 style={{ fontSize: '1.75rem', fontWeight: '900', margin: 0, color: '#FFFFFF', letterSpacing: '-0.02em' }}>
                SkilledIn
              </h1>
            </div>
            <p style={{ fontSize: '0.825rem', color: '#93C5FD', margin: 0, fontWeight: '500' }}>
              Where AI Meets Talent • Smart Career & Job Matching Platform
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button
              onClick={onLogout}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '0.55rem 1.1rem',
                borderRadius: '10px',
                border: 'none',
                background: 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)',
                color: '#FFFFFF',
                fontWeight: '600',
                fontSize: '0.875rem',
                cursor: 'pointer'
              }}
            >
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ flex: 1, width: '100%', maxWidth: '1200px', margin: '0 auto', padding: '2.5rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '2rem', boxSizing: 'border-box' }}>
        
        {/* Centered Feature Banner */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.94)',
          backdropFilter: 'blur(12px)',
          borderRadius: '28px',
          padding: '2.5rem',
          textAlign: 'center',
          border: '1px solid rgba(255, 255, 255, 0.8)',
          boxShadow: '0 12px 36px rgba(0, 0, 0, 0.12)'
        }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 16px', background: '#EFF6FF', borderRadius: '30px', color: '#2563EB', fontWeight: '800', fontSize: '0.875rem', marginBottom: '1rem' }}>
            <MessageSquare size={18} /> Community Discussion Hub
          </div>

          <h2 style={{ fontSize: '2.5rem', fontWeight: '900', color: '#0F172A', margin: '0 0 1rem 0' }}>
            Let's Discuss
          </h2>

          <p style={{ fontSize: '1.2rem', color: '#334155', margin: '0 auto', maxWidth: '850px', lineHeight: '1.6', fontWeight: '600' }}>
            This feature enables people to interact with other people. Connect with fellow job seekers, share career advice, ask interview questions, and collaborate with peers worldwide.
          </p>
        </div>

        {/* Post Creation Form */}
        <form onSubmit={handleAddDiscussion} style={{ background: 'rgba(255, 255, 255, 0.94)', backdropFilter: 'blur(12px)', borderRadius: '24px', padding: '1.75rem', border: '1px solid rgba(255, 255, 255, 0.8)', boxShadow: '0 8px 24px rgba(0,0,0,0.08)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div style={{ fontSize: '1.1rem', fontWeight: '800', color: '#0F172A', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Sparkles size={20} style={{ color: '#2563EB' }} /> Start a New Discussion
            </div>
            <select 
              value={newPostTopic}
              onChange={(e) => setNewPostTopic(e.target.value)}
              style={{ padding: '8px 14px', borderRadius: '10px', border: '1px solid #CBD5E1', background: '#FFFFFF', fontSize: '0.9rem', fontWeight: '700', color: '#0F172A' }}
            >
              <option value="Interview Prep">Interview Prep</option>
              <option value="Resume Strategy">Resume Strategy</option>
              <option value="Salary Insights">Salary Insights</option>
              <option value="AI Tools">AI Tools</option>
            </select>
          </div>

          <input 
            type="text"
            placeholder="Topic Title..."
            value={newPostTitle}
            onChange={(e) => setNewPostTitle(e.target.value)}
            style={{ padding: '0.85rem 1rem', borderRadius: '12px', border: '1px solid #CBD5E1', fontSize: '1rem', outline: 'none' }}
          />

          <textarea 
            rows={3}
            placeholder="Share your thoughts, advice, or questions with the candidate community..."
            value={newPostContent}
            onChange={(e) => setNewPostContent(e.target.value)}
            style={{ padding: '0.85rem 1rem', borderRadius: '12px', border: '1px solid #CBD5E1', fontSize: '1rem', outline: 'none', resize: 'vertical' }}
          />

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button 
              type="submit"
              style={{
                background: 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)',
                color: '#FFFFFF',
                fontWeight: '800',
                padding: '0.75rem 1.75rem',
                borderRadius: '12px',
                border: 'none',
                fontSize: '0.95rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <Send size={16} /> Post Discussion
            </button>
          </div>
        </form>

        {/* Discussion List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {discussions.map((item) => (
            <div key={item.id} style={{ background: 'rgba(255, 255, 255, 0.94)', backdropFilter: 'blur(12px)', borderRadius: '20px', padding: '1.75rem', border: '1px solid rgba(255, 255, 255, 0.8)', boxShadow: '0 6px 20px rgba(0,0,0,0.06)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: item.avatarBg, color: '#FFFFFF', fontWeight: '800', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem' }}>
                    {item.author.charAt(0)}
                  </div>
                  <div>
                    <div style={{ fontSize: '1rem', fontWeight: '800', color: '#0F172A' }}>{item.author}</div>
                    <div style={{ fontSize: '0.825rem', color: '#64748B' }}>{item.role} • {item.timeAgo}</div>
                  </div>
                </div>
                <span style={{ fontSize: '0.8rem', fontWeight: '700', color: '#2563EB', background: '#EFF6FF', padding: '4px 12px', borderRadius: '12px', border: '1px solid #DBEAFE' }}>
                  {item.topic}
                </span>
              </div>

              <div>
                <h4 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#0F172A', margin: '0 0 0.5rem 0' }}>{item.title}</h4>
                <p style={{ fontSize: '1rem', color: '#475569', margin: 0, lineHeight: '1.5' }}>{item.content}</p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', paddingTop: '0.85rem', borderTop: '1px solid #E2E8F0' }}>
                <button 
                  onClick={() => handleToggleLike(item.id)}
                  style={{ background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.9rem', fontWeight: '700', color: item.isLiked ? '#2563EB' : '#64748B' }}
                >
                  <ThumbsUp size={18} fill={item.isLiked ? '#2563EB' : 'none'} />
                  <span>{item.likes} Upvotes</span>
                </button>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.9rem', fontWeight: '600', color: '#64748B' }}>
                  <MessageCircle size={18} />
                  <span>{item.replies} Replies</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
