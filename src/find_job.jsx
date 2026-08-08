import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Search, 
  Briefcase, 
  MapPin, 
  Building2, 
  DollarSign, 
  CheckCircle2, 
  Filter, 
  LogOut,
  Sparkles
} from 'lucide-react';

export default function FindJob({ user, userProfile, onBack, onLogout }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [appliedJobs, setAppliedJobs] = useState([]);

  const jobsList = [
    {
      id: 1,
      title: 'Senior AI / LLM Engineer',
      company: 'Innovate AI Labs',
      location: 'San Francisco, CA (Remote)',
      salary: '$160,000 - $210,000 / yr',
      category: 'Software & AI',
      tags: ['Python', 'PyTorch', 'LangChain', 'FastAPI'],
      matchScore: '98% Match',
      type: 'Full-time'
    },
    {
      id: 2,
      title: 'Full Stack React Developer',
      company: 'TechCorp Solutions',
      location: 'New York, NY (Hybrid)',
      salary: '$135,000 - $170,000 / yr',
      category: 'Frontend',
      tags: ['React 19', 'Next.js', 'TypeScript', 'Node.js'],
      matchScore: '95% Match',
      type: 'Full-time'
    },
    {
      id: 3,
      title: 'Cloud DevOps Architect',
      company: 'Global Nexus',
      location: 'Austin, TX (Remote)',
      salary: '$150,000 - $190,000 / yr',
      category: 'Cloud & DevOps',
      tags: ['Kubernetes', 'AWS', 'Terraform', 'Docker'],
      matchScore: '92% Match',
      type: 'Full-time'
    },
    {
      id: 4,
      title: 'Data Science & Analytics Lead',
      company: 'DataPulse Cloud',
      location: 'Seattle, WA (Remote)',
      salary: '$140,000 - $180,000 / yr',
      category: 'Data & Analytics',
      tags: ['SQL', 'Python', 'Snowflake', 'Tableau'],
      matchScore: '90% Match',
      type: 'Full-time'
    }
  ];

  const handleApply = (jobId, jobTitle) => {
    if (!appliedJobs.includes(jobId)) {
      setAppliedJobs([...appliedJobs, jobId]);
    }
  };

  const filteredJobs = jobsList.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          job.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || job.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div style={{ 
      width: '100%', 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column', 
      color: '#0F172A', 
      background: "linear-gradient(135deg, rgba(15, 23, 42, 0.45), rgba(30, 58, 138, 0.5)), url('/find job.jpg') center/cover no-repeat fixed"
    }}>
      {/* Header */}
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

      {/* Main Container */}
      <main style={{ flex: 1, width: '100%', maxWidth: '1200px', margin: '0 auto', padding: '2.5rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '2rem', boxSizing: 'border-box' }}>
        
        {/* Centered Feature Description */}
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
            <Search size={18} /> Job Search Engine
          </div>

          <h2 style={{ fontSize: '2.5rem', fontWeight: '900', color: '#0F172A', margin: '0 0 1rem 0' }}>
            Find Your Job
          </h2>

          <p style={{ fontSize: '1.2rem', color: '#334155', margin: '0 auto', maxWidth: '850px', lineHeight: '1.6', fontWeight: '600' }}>
            This feature enables job seekers to search and find and apply for their jobs. Explore verified enterprise openings tailored to your AI resume match score.
          </p>
        </div>

        {/* Search Bar & Filter Controls */}
        <div style={{ background: 'rgba(255, 255, 255, 0.94)', backdropFilter: 'blur(12px)', borderRadius: '22px', padding: '1.5rem', border: '1px solid rgba(255, 255, 255, 0.8)', boxShadow: '0 8px 24px rgba(0,0,0,0.08)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '10px', background: '#FFFFFF', padding: '0.85rem 1.25rem', borderRadius: '14px', border: '1px solid #CBD5E1' }}>
              <Search size={20} style={{ color: '#2563EB' }} />
              <input 
                type="text"
                placeholder="Search job title, skill (e.g. React, Python), or company..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ width: '100%', border: 'none', outline: 'none', fontSize: '1rem', background: 'transparent' }}
              />
            </div>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              style={{ padding: '0.85rem 1.25rem', borderRadius: '14px', border: '1px solid #CBD5E1', background: '#FFFFFF', fontSize: '0.95rem', fontWeight: '700', color: '#0F172A', cursor: 'pointer' }}
            >
              <option value="All">All Categories</option>
              <option value="Software & AI">Software & AI</option>
              <option value="Frontend">Frontend</option>
              <option value="Cloud & DevOps">Cloud & DevOps</option>
              <option value="Data & Analytics">Data & Analytics</option>
            </select>
          </div>
        </div>

        {/* Jobs Results List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {filteredJobs.map(job => (
            <div key={job.id} style={{ background: 'rgba(255, 255, 255, 0.94)', backdropFilter: 'blur(12px)', borderRadius: '22px', padding: '1.75rem', border: '1px solid rgba(255, 255, 255, 0.8)', boxShadow: '0 8px 24px rgba(0,0,0,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1, minWidth: '280px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: '800', color: '#0F172A', margin: 0 }}>{job.title}</h3>
                  <span style={{ fontSize: '0.8rem', fontWeight: '800', color: '#16A34A', background: '#DCFCE7', padding: '4px 10px', borderRadius: '8px' }}>
                    {job.matchScore}
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', fontSize: '0.9rem', color: '#64748B', flexWrap: 'wrap' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontWeight: '700', color: '#1E293B' }}>
                    <Building2 size={16} style={{ color: '#2563EB' }} /> {job.company}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <MapPin size={16} /> {job.location}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontWeight: '700', color: '#059669' }}>
                    <DollarSign size={16} /> {job.salary}
                  </span>
                </div>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '0.5rem' }}>
                  {job.tags.map((tag, idx) => (
                    <span key={idx} style={{ fontSize: '0.8rem', fontWeight: '600', color: '#2563EB', background: '#EFF6FF', padding: '3px 10px', borderRadius: '6px', border: '1px solid #DBEAFE' }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <button
                  onClick={() => handleApply(job.id, job.title)}
                  disabled={appliedJobs.includes(job.id)}
                  style={{
                    background: appliedJobs.includes(job.id) ? '#16A34A' : 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)',
                    color: '#FFFFFF',
                    fontWeight: '800',
                    padding: '0.85rem 1.75rem',
                    borderRadius: '14px',
                    border: 'none',
                    fontSize: '0.95rem',
                    cursor: appliedJobs.includes(job.id) ? 'default' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    boxShadow: '0 4px 14px rgba(37, 99, 235, 0.3)'
                  }}
                >
                  {appliedJobs.includes(job.id) ? (
                    <> <CheckCircle2 size={18} /> Applied </>
                  ) : (
                    <> <Briefcase size={18} /> One-Click Apply </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
