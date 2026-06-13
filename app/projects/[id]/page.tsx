'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';

const API = 'http://localhost:8000';

interface Character { id: string; name: string; description: string; ref_image_url: string | null; created_at: string; }
interface Scene { id: string; scene_number: number; title: string | null; camera: string | null; action: string | null; dialogue: string | null; emotion: string | null; environment: string | null; sound: string | null; duration: number; full_prompt: string | null; prompt_type: string; }
interface Project { id: string; name: string; description: string | null; style_preset: string; character_count: number; scene_count: number; }

export default function ProjectWorkspace({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [project, setProject] = useState<Project | null>(null);
  const [characters, setCharacters] = useState<Character[]>([]);
  const [scenes, setScenes] = useState<Scene[]>([]);
  const [activeTab, setActiveTab] = useState<'characters' | 'scenes' | 'export'>('characters');
  const [loading, setLoading] = useState(true);

  // Character form
  const [showCharForm, setShowCharForm] = useState(false);
  const [newChar, setNewChar] = useState({ name: '', description: '' });

  // Scene form
  const [showSceneForm, setShowSceneForm] = useState(false);
  const [newScene, setNewScene] = useState({ scene_number: 1, title: '', camera: '', action: '', dialogue: '', emotion: '', environment: '', sound: '', duration: 5, prompt_type: 'video' });

  // Export
  const [exportContent, setExportContent] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => { loadAll(); }, [id]);

  async function loadAll() {
    try {
      const [pRes, cRes, sRes] = await Promise.all([
        fetch(`${API}/api/projects/${id}`),
        fetch(`${API}/api/projects/${id}/characters`),
        fetch(`${API}/api/projects/${id}/scenes`),
      ]);
      setProject(await pRes.json());
      setCharacters(await cRes.json());
      setScenes(await sRes.json());
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  }

  async function addCharacter() {
    if (!newChar.name.trim() || !newChar.description.trim()) return;
    const res = await fetch(`${API}/api/projects/${id}/characters`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newChar),
    });
    const char = await res.json();
    setCharacters([...characters, char]);
    setNewChar({ name: '', description: '' });
    setShowCharForm(false);
  }

  async function deleteCharacter(charId: string) {
    await fetch(`${API}/api/projects/${id}/characters/${charId}`, { method: 'DELETE' });
    setCharacters(characters.filter(c => c.id !== charId));
  }

  async function addScene() {
    if (!newScene.camera.trim()) return;
    const sceneNum = scenes.length + 1;
    const res = await fetch(`${API}/api/projects/${id}/scenes`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...newScene, scene_number: sceneNum }),
    });
    const scene = await res.json();
    setScenes([...scenes, scene]);
    setNewScene({ scene_number: sceneNum + 1, title: '', camera: '', action: '', dialogue: '', emotion: '', environment: '', sound: '', duration: 5, prompt_type: 'video' });
    setShowSceneForm(false);
  }

  async function generatePrompt(sceneId: string) {
    const charIds = characters.map(c => c.id);
    const res = await fetch(`${API}/api/prompts/generate`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ scene_id: sceneId, character_ids: charIds }),
    });
    const result = await res.json();
    setScenes(scenes.map(s => s.id === sceneId ? { ...s, full_prompt: result.full_prompt } : s));
  }

  async function generateAllPrompts() {
    for (const scene of scenes) {
      await generatePrompt(scene.id);
    }
  }

  async function exportForAutoFlow() {
    const res = await fetch(`${API}/api/export`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ project_id: id, format: 'autoflow' }),
    });
    const result = await res.json();
    setExportContent(result.content);
    setActiveTab('export');
  }

  function copyToClipboard(text: string) {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function qualityClass(score: number) {
    if (score >= 80) return 'high';
    if (score >= 50) return 'medium';
    return 'low';
  }

  if (loading) return <div className="workspace container"><div className="empty-state"><h3>Loading project...</h3></div></div>;
  if (!project) return <div className="workspace container"><div className="empty-state"><h3>Project not found</h3></div></div>;

  return (
    <div className="workspace container">
      {/* Header */}
      <div className="workspace-header animate-fade-up">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button className="btn btn-secondary" onClick={() => router.push('/projects')} style={{ padding: '8px 14px', fontSize: '0.8rem' }}>
            Back
          </button>
          <div>
            <h1>{project.name}</h1>
            <p>{project.description || 'No description'}</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="workspace-tabs animate-fade-up animate-delay-1">
        <button className={`workspace-tab ${activeTab === 'characters' ? 'active' : ''}`} onClick={() => setActiveTab('characters')}>
          Characters ({characters.length})
        </button>
        <button className={`workspace-tab ${activeTab === 'scenes' ? 'active' : ''}`} onClick={() => setActiveTab('scenes')}>
          Scenes ({scenes.length})
        </button>
        <button className={`workspace-tab ${activeTab === 'export' ? 'active' : ''}`} onClick={() => setActiveTab('export')}>
          Export
        </button>
      </div>

      {/* Characters Tab */}
      {activeTab === 'characters' && (
        <div className="animate-fade-up animate-delay-2">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2 style={{ fontSize: '1.25rem' }}>Cast</h2>
            <button className="btn btn-primary" onClick={() => setShowCharForm(true)} style={{ fontSize: '0.8rem', padding: '8px 18px' }}>
              + Add Character
            </button>
          </div>

          {characters.length === 0 && !showCharForm ? (
            <div className="empty-state">
              <div className="empty-state-icon">&#x1F3AD;</div>
              <h3>No characters yet</h3>
              <p>Add your cast — describe each character fully so the prompt engine can include them automatically.</p>
              <button className="btn btn-primary" onClick={() => setShowCharForm(true)}>Add First Character</button>
            </div>
          ) : (
            <div className="character-grid">
              {characters.map((char) => (
                <div key={char.id} className="character-card">
                  <div className="character-card-header">
                    <span className="character-name">{char.name}</span>
                    <button className="copy-btn" onClick={() => deleteCharacter(char.id)} style={{ color: 'var(--error)' }}>Remove</button>
                  </div>
                  <p className="character-desc">{char.description}</p>
                </div>
              ))}
            </div>
          )}

          {/* Add Character Form */}
          {showCharForm && (
            <div style={{ marginTop: '20px', background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '24px' }}>
              <h3 style={{ fontSize: '1rem', marginBottom: '16px' }}>New Character</h3>
              <div className="form-group">
                <label className="form-label">Character Name</label>
                <input className="form-input" placeholder="e.g., Dexter" value={newChar.name} onChange={(e) => setNewChar({ ...newChar, name: e.target.value })} autoFocus />
              </div>
              <div className="form-group">
                <label className="form-label">Full Appearance Description</label>
                <textarea className="form-textarea" placeholder="Describe head shape, hair, eyes, skin, outfit layers, accessories... Include EVERYTHING the AI needs to draw this character consistently." value={newChar.description} onChange={(e) => setNewChar({ ...newChar, description: e.target.value })} />
              </div>
              <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                <button className="btn btn-secondary" onClick={() => setShowCharForm(false)}>Cancel</button>
                <button className="btn btn-primary" onClick={addCharacter} disabled={!newChar.name.trim() || !newChar.description.trim()}>Save Character</button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Scenes Tab */}
      {activeTab === 'scenes' && (
        <div className="animate-fade-up animate-delay-2">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2 style={{ fontSize: '1.25rem' }}>Scenes</h2>
            <div style={{ display: 'flex', gap: '8px' }}>
              {scenes.length > 0 && (
                <button className="btn btn-secondary" onClick={generateAllPrompts} style={{ fontSize: '0.8rem', padding: '8px 18px' }}>
                  Generate All Prompts
                </button>
              )}
              <button className="btn btn-primary" onClick={() => setShowSceneForm(true)} style={{ fontSize: '0.8rem', padding: '8px 18px' }}>
                + Add Scene
              </button>
            </div>
          </div>

          {scenes.length === 0 && !showSceneForm ? (
            <div className="empty-state">
              <div className="empty-state-icon">&#x1F3AC;</div>
              <h3>No scenes yet</h3>
              <p>Add scenes with camera, action, dialogue, and environment. The engine assembles them into production-ready prompts.</p>
              <button className="btn btn-primary" onClick={() => setShowSceneForm(true)}>Add First Scene</button>
            </div>
          ) : (
            <div className="scene-list">
              {scenes.map((scene) => (
                <div key={scene.id} className="scene-card">
                  <div className="scene-card-header">
                    <span className="scene-badge">Scene {scene.scene_number} {scene.title ? `- ${scene.title}` : ''}</span>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {!scene.full_prompt && (
                        <button className="btn btn-primary" onClick={() => generatePrompt(scene.id)} style={{ fontSize: '0.75rem', padding: '6px 14px' }}>
                          Generate Prompt
                        </button>
                      )}
                      {scene.full_prompt && (
                        <button className="copy-btn" onClick={() => copyToClipboard(scene.full_prompt!)}>
                          {copied ? 'Copied!' : 'Copy'}
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="scene-meta">
                    {scene.camera && <div className="scene-meta-item"><span className="scene-meta-label">Camera</span><span className="scene-meta-value">{scene.camera}</span></div>}
                    {scene.action && <div className="scene-meta-item"><span className="scene-meta-label">Action</span><span className="scene-meta-value">{scene.action}</span></div>}
                    {scene.dialogue && <div className="scene-meta-item"><span className="scene-meta-label">Dialogue</span><span className="scene-meta-value">"{scene.dialogue}"</span></div>}
                    {scene.environment && <div className="scene-meta-item"><span className="scene-meta-label">Environment</span><span className="scene-meta-value">{scene.environment}</span></div>}
                  </div>

                  {scene.full_prompt && (
                    <div className="prompt-display">
                      <div className="prompt-header">
                        <span>Flow Omni format</span>
                        <button className="copy-btn" onClick={() => copyToClipboard(scene.full_prompt!)}>Copy</button>
                      </div>
                      <div className="prompt-body">{scene.full_prompt}</div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Add Scene Form */}
          {showSceneForm && (
            <div style={{ marginTop: '20px', background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '24px' }}>
              <h3 style={{ fontSize: '1rem', marginBottom: '16px' }}>New Scene (#{scenes.length + 1})</h3>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                  <label className="form-label">Scene Title</label>
                  <input className="form-input" placeholder="e.g., THE MEME" value={newScene.title} onChange={(e) => setNewScene({ ...newScene, title: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Duration (seconds)</label>
                  <input className="form-input" type="number" min={1} max={15} value={newScene.duration} onChange={(e) => setNewScene({ ...newScene, duration: parseInt(e.target.value) || 5 })} />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Camera Direction</label>
                <input className="form-input" placeholder="e.g., Tight close-up with subtle handheld shake, low angle looking up at face" value={newScene.camera} onChange={(e) => setNewScene({ ...newScene, camera: e.target.value })} />
              </div>

              <div className="form-group">
                <label className="form-label">Action + Body Language</label>
                <textarea className="form-textarea" placeholder="What the character does with their body — not just 'walks' but specific movements, transitions, expressions" value={newScene.action} onChange={(e) => setNewScene({ ...newScene, action: e.target.value })} style={{ minHeight: '80px' }} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '16px' }}>
                <div className="form-group">
                  <label className="form-label">Dialogue</label>
                  <input className="form-input" placeholder='e.g., HAHAHA look at this goofy ass referee!' value={newScene.dialogue} onChange={(e) => setNewScene({ ...newScene, dialogue: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Emotion Tag</label>
                  <input className="form-input" placeholder="e.g., with growing excitement" value={newScene.emotion} onChange={(e) => setNewScene({ ...newScene, emotion: e.target.value })} />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Environment</label>
                <textarea className="form-textarea" placeholder="Where it happens — include props, lighting, background activity, crowd details" value={newScene.environment} onChange={(e) => setNewScene({ ...newScene, environment: e.target.value })} style={{ minHeight: '80px' }} />
              </div>

              <div className="form-group">
                <label className="form-label">Sound Design</label>
                <input className="form-input" placeholder="Layer 3+ sounds: character sounds + environment + dramatic cues" value={newScene.sound} onChange={(e) => setNewScene({ ...newScene, sound: e.target.value })} />
              </div>

              <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                <button className="btn btn-secondary" onClick={() => setShowSceneForm(false)}>Cancel</button>
                <button className="btn btn-primary" onClick={addScene} disabled={!newScene.camera.trim()}>Save Scene</button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Export Tab */}
      {activeTab === 'export' && (
        <div className="animate-fade-up animate-delay-2">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2 style={{ fontSize: '1.25rem' }}>Export Prompts</h2>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button className="btn btn-secondary" onClick={exportForAutoFlow} style={{ fontSize: '0.8rem', padding: '8px 18px' }}>
                AutoFlow Format
              </button>
              <button className="btn btn-primary" onClick={() => exportContent && copyToClipboard(exportContent)} style={{ fontSize: '0.8rem', padding: '8px 18px' }}>
                {copied ? 'Copied!' : 'Copy All'}
              </button>
            </div>
          </div>

          {!exportContent ? (
            <div className="empty-state">
              <div className="empty-state-icon">&#x1F4E4;</div>
              <h3>Ready to export</h3>
              <p>Generate prompts for your scenes first, then click "AutoFlow Format" to get copy-ready output.</p>
              <button className="btn btn-primary" onClick={exportForAutoFlow}>Export for AutoFlow</button>
            </div>
          ) : (
            <div className="prompt-display">
              <div className="prompt-header">
                <span>AutoFlow Format — Ready to paste</span>
                <button className="copy-btn" onClick={() => copyToClipboard(exportContent)}>{copied ? 'Copied!' : 'Copy All'}</button>
              </div>
              <div className="prompt-body">{exportContent}</div>
            </div>
          )}

          {/* AutoFlow CTA */}
          <div className="autoflow-cta">
            <div className="autoflow-cta-text">
              <h4>Process these prompts automatically</h4>
              <p>Paste them into AutoFlow and it handles the clicking, waiting, retrying, and downloading for you.</p>
            </div>
            <a href="https://auto-flow.studio" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Install AutoFlow Free
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
