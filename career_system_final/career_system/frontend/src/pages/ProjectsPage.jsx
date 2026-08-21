import React, { useState, useEffect } from 'react';

const ProjectsPage = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [technologies, setTechnologies] = useState('');
  const [githubLink, setGithubLink] = useState('');
  const [adding, setAdding] = useState(false);

  const fetchProjects = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/get-projects', { credentials: 'include' });
      const data = await res.json();
      if (res.ok) {
        setProjects(data.projects || []);
      }
    } catch (err) {
      console.error('Error fetching projects', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleAddProject = async (e) => {
    e.preventDefault();
    setAdding(true);
    try {
      const res = await fetch('http://localhost:5000/api/add-project', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description, technologies, github_link: githubLink }),
        credentials: 'include'
      });
      if (res.ok) {
        setTitle('');
        setDescription('');
        setTechnologies('');
        setGithubLink('');
        fetchProjects(); // refresh list
      }
    } catch (err) {
      console.error('Error adding project', err);
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="dashboard-header" style={{ textAlign: 'left', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>My Projects</h1>
        <p style={{ fontSize: '1.1rem' }}>Add your projects to let our AI extract your skills automatically.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
        
        {/* Add Project Form */}
        <div className="glass-card" style={{ padding: '2rem', height: 'fit-content' }}>
          <h3 style={{ marginBottom: '1.5rem' }}><i className="fa-solid fa-plus-circle" style={{ color: 'var(--accent-primary)' }}></i> Add New Project</h3>
          <form onSubmit={handleAddProject}>
            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <label>Project Title *</label>
              <input type="text" required value={title} onChange={e => setTitle(e.target.value)} />
            </div>
            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <label>Description * (What did you build?)</label>
              <textarea 
                required 
                value={description} 
                onChange={e => setDescription(e.target.value)} 
                rows="4" 
                style={{ width: '100%', padding: '0.8rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--card-border)', borderRadius: '8px', color: 'white', resize: 'vertical' }}
              ></textarea>
            </div>
            <div className="form-group" style={{ marginBottom: '1rem' }}>
              <label>Technologies Used (Optional)</label>
              <input type="text" placeholder="e.g., React, Node.js, Python" value={technologies} onChange={e => setTechnologies(e.target.value)} />
            </div>
            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
              <label>GitHub/Link (Optional)</label>
              <input type="text" placeholder="https://github.com/..." value={githubLink} onChange={e => setGithubLink(e.target.value)} />
            </div>
            <button type="submit" className="btn-primary full-width" disabled={adding}>
              {adding ? 'Analyzing & Adding...' : 'Add Project'}
            </button>
          </form>
        </div>

        {/* Projects List */}
        <div>
          {loading ? (
             <div className="layout-loading"><div className="spinner"></div></div>
          ) : projects.length === 0 ? (
            <div className="glass-card empty-state" style={{ padding: '3rem' }}>
              <i className="fa-solid fa-folder-open"></i>
              <p>No projects added yet. Start by adding one!</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {projects.map((proj) => (
                <div key={proj._id} className="glass-card" style={{ padding: '1.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <h3 style={{ margin: 0, color: 'var(--accent-primary)' }}>{proj.title}</h3>
                    <span className="text-secondary" style={{ fontSize: '0.85rem' }}>
                      {new Date(proj.timestamp).toLocaleDateString()}
                    </span>
                  </div>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', whiteSpace: 'pre-wrap' }}>{proj.description}</p>
                  
                  {proj.github_link && (
                    <a href={proj.github_link} target="_blank" rel="noreferrer" style={{ display: 'inline-block', marginBottom: '1rem', fontSize: '0.9rem' }}>
                      <i className="fa-brands fa-github"></i> View Repository
                    </a>
                  )}

                  <div style={{ borderTop: '1px solid var(--card-border)', paddingTop: '1rem' }}>
                    <p style={{ fontSize: '0.9rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                      <i className="fa-solid fa-wand-magic-sparkles" style={{ color: 'var(--accent-primary)' }}></i> AI Extracted Skills:
                    </p>
                    {proj.extracted_skills && proj.extracted_skills.length > 0 ? (
                      <div className="skill-tags">
                        {proj.extracted_skills.map((skill, idx) => (
                           <span key={idx} className="tag tag-blue">{skill}</span>
                        ))}
                      </div>
                    ) : (
                      <span className="text-secondary" style={{ fontSize: '0.85rem' }}>No recognized skills found.</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;
