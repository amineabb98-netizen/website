'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const API = 'http://localhost:8000';

interface Project {
  id: string;
  name: string;
  description: string | null;
  style_preset: string;
  character_count: number;
  scene_count: number;
  created_at: string;
  updated_at: string;
}

export default function ProjectsPage() {
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [newProject, setNewProject] = useState({ name: '', description: '', style_preset: 'pixar_3d' });

  useEffect(() => {
    fetchProjects();
  }, []);

  async function fetchProjects() {
    try {
      const res = await fetch(`${API}/api/projects`);
      const data = await res.json();
      setProjects(data);
    } catch (err) {
      console.error('Failed to fetch projects:', err);
    } finally {
      setLoading(false);
    }
  }

  async function createProject() {
    if (!newProject.name.trim()) return;
    try {
      const res = await fetch(`${API}/api/projects`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProject),
      });
      const project = await res.json();
      setShowModal(false);
      setNewProject({ name: '', description: '', style_preset: 'pixar_3d' });
      router.push(`/projects/${project.id}`);
    } catch (err) {
      console.error('Failed to create project:', err);
    }
  }

  const styleLabels: Record<string, string> = {
    pixar_3d: 'Pixar 3D',
    anime: 'Anime',
    realistic: 'Realistic',
    clay: 'Claymation',
  };

  return (
    <div className="projects-page container">
      <div className="projects-header animate-fade-up">
        <div>
          <h1>My Projects</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
            Each project is a video production — characters, scenes, and prompts.
          </p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          + New Project
        </button>
      </div>

      {loading ? (
        <div className="empty-state">
          <div className="empty-state-icon">...</div>
          <h3>Loading projects...</h3>
        </div>
      ) : (
        <div className="projects-grid animate-fade-up animate-delay-1">
          {/* New Project Card */}
          <div className="new-project-card" onClick={() => setShowModal(true)}>
            <div className="new-project-icon">+</div>
            <span>Create New Project</span>
          </div>

          {/* Existing Projects */}
          {projects.map((project) => (
            <Link key={project.id} href={`/projects/${project.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="project-card">
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <h3>{project.name}</h3>
                    <span className="scene-badge" style={{ fontSize: '0.65rem' }}>
                      {styleLabels[project.style_preset] || project.style_preset}
                    </span>
                  </div>
                  <p>{project.description || 'No description yet'}</p>
                </div>
                <div className="project-card-stats">
                  <div className="project-stat">
                    <span className="count">{project.character_count}</span> characters
                  </div>
                  <div className="project-stat">
                    <span className="count">{project.scene_count}</span> scenes
                  </div>
                  <div className="project-stat" style={{ marginLeft: 'auto', fontSize: '0.75rem' }}>
                    {new Date(project.updated_at).toLocaleDateString()}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* AutoFlow CTA */}
      <div className="autoflow-cta animate-fade-up animate-delay-2">
        <div className="autoflow-cta-text">
          <h4>Export prompts to AutoFlow</h4>
          <p>Process all your scene prompts on autopilot with AutoFlow for Google Flow.</p>
        </div>
        <a href="https://auto-flow.studio" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          Get AutoFlow
        </a>
      </div>

      {/* Create Project Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>New Project</h2>
            <p>Create a new video production project with characters and scenes.</p>

            <div className="form-group">
              <label className="form-label">Project Name</label>
              <input
                className="form-input"
                placeholder="e.g., Dexter RoboCop Referee"
                value={newProject.name}
                onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
                autoFocus
              />
            </div>

            <div className="form-group">
              <label className="form-label">Description (optional)</label>
              <textarea
                className="form-textarea"
                placeholder="What's this production about?"
                value={newProject.description}
                onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                style={{ minHeight: '80px' }}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Style Preset</label>
              <select
                className="form-select"
                value={newProject.style_preset}
                onChange={(e) => setNewProject({ ...newProject, style_preset: e.target.value })}
              >
                <option value="pixar_3d">Pixar 3D Animation</option>
                <option value="anime">Anime Style</option>
                <option value="realistic">Photorealistic</option>
                <option value="clay">Claymation / Stop-Motion</option>
              </select>
            </div>

            <div className="modal-actions">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
                Cancel
              </button>
              <button className="btn btn-primary" onClick={createProject} disabled={!newProject.name.trim()}>
                Create Project
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
