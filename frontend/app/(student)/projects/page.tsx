'use client';

import { useEffect, useState } from 'react';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { projectsAPI } from '@/lib/api';
import { Project } from '@/types';
import Link from 'next/link';

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showNewProject, setShowNewProject] = useState(false);

  useEffect(() => {
    const loadProjects = async () => {
      try {
        setLoading(true);
        const response = await projectsAPI.getAll();
        setProjects(response.data.data.projects);
      } catch (err) {
        setError('Failed to load projects');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadProjects();
  }, []);

  const handleNewProject = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);

    try {
      const response = await projectsAPI.create({
        title: formData.get('title') as string,
        projectType: formData.get('projectType') as string,
        code: '',
        description: formData.get('description') as string,
      });

      setProjects([response.data.data.project, ...projects]);
      setShowNewProject(false);
      (e.target as HTMLFormElement).reset();
    } catch (err) {
      console.error('Failed to create project:', err);
    }
  };

  return (
    <ProtectedRoute requiredRole="student">
      <div className="p-6 space-y-8">
        <div>
          <h1 className="text-4xl font-bold mb-2">📁 My Projects</h1>
          <p className="text-gray-600">
            Create, edit, and manage your coding projects
          </p>
        </div>

        {/* New Project Button */}
        <button
          onClick={() => setShowNewProject(!showNewProject)}
          className="bg-primary-500 text-white px-6 py-3 rounded-lg font-bold hover:bg-primary-600 transition"
        >
          {showNewProject ? '✕ Cancel' : '+ New Project'}
        </button>

        {/* New Project Form */}
        {showNewProject && (
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-primary-500">
            <h2 className="text-2xl font-bold mb-4">Create New Project</h2>
            <form onSubmit={handleNewProject} className="space-y-4">
              <div>
                <label className="block text-sm font-bold mb-2">Project Name</label>
                <input
                  type="text"
                  name="title"
                  required
                  placeholder="My Awesome Project"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">Project Type</label>
                <select
                  name="projectType"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                >
                  <option value="">Select a type...</option>
                  <option value="blockly">Block Code (Blockly)</option>
                  <option value="python">Python</option>
                  <option value="web">Web (HTML/CSS/JS)</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">Description</label>
                <textarea
                  name="description"
                  placeholder="What is your project about?"
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                />
              </div>

              <button
                type="submit"
                className="bg-success text-white px-6 py-2 rounded-lg font-bold hover:bg-green-600 transition"
              >
                Create Project
              </button>
            </form>
          </div>
        )}

        {/* Projects Grid */}
        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-gray-200 rounded-lg h-40 animate-pulse" />
            ))}
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg">
            {error}
          </div>
        ) : projects.length === 0 ? (
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-12 text-center">
            <p className="text-gray-600 text-lg">No projects yet</p>
            <p className="text-gray-500">Create your first project to get started!</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="group bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition border-l-4 border-primary-500"
              >
                <div className="flex items-start justify-between mb-3">
                  <span className="text-xs font-bold text-primary-600 bg-primary-50 px-2 py-1 rounded">
                    {project.project_type}
                  </span>
                  {project.is_public && (
                    <span className="text-xs font-bold text-accent-green bg-green-50 px-2 py-1 rounded">
                      🌍 Public
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary-600 mb-2">
                  {project.title}
                </h3>

                {project.description && (
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {project.description}
                  </p>
                )}

                <div className="text-xs text-gray-500">
                  Created {new Date(project.created_at).toLocaleDateString()}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}
