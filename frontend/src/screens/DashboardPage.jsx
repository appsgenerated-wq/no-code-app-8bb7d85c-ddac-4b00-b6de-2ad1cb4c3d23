import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import projectService from '../services/projectService';
import Button from '../components/Button';
import Card from '../components/Card';
import Input from '../components/Input';
import { PlusIcon } from '@heroicons/react/24/outline';

const DashboardPage = () => {
  const { user, logout } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newProjectName, setNewProjectName] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const userProjects = await projectService.getProjects();
        setProjects(userProjects);
      } catch (err) {
        console.error('Failed to fetch projects', err);
        setError('Could not load your projects.');
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const handleCreateProject = async (e) => {
    e.preventDefault();
    if (!newProjectName.trim()) return;
    try {
      const newProject = await projectService.createProject({ name: newProjectName });
      setProjects([...projects, newProject]);
      setNewProjectName('');
    } catch (err) {
      console.error('Failed to create project', err);
      setError('Could not create the project.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <Button onClick={logout} variant="secondary">Logout</Button>
        </div>
      </header>
      <main>
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Welcome, {user?.name}!</h2>
            
            <Card className="mb-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Create a New Project</h3>
              <form onSubmit={handleCreateProject} className="flex gap-4">
                <Input 
                  label="Project Name" 
                  value={newProjectName}
                  onChange={(e) => setNewProjectName(e.target.value)}
                  placeholder="My Awesome Project"
                  className="flex-grow"
                />
                <Button type="submit" className="self-end">
                  <PlusIcon className="h-5 w-5 mr-2" /> Create
                </Button>
              </form>
            </Card>

            <h3 className="text-lg font-medium text-gray-900 mb-4">Your Projects</h3>
            {error && <p className="text-red-500 mb-4">{error}</p>}
            {loading ? (
              <p>Loading projects...</p>
            ) : projects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project) => (
                  <Card key={project.id} title={project.name}>
                    <p className="text-gray-600 mb-4">{project.description || 'No description provided.'}</p>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${project.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                      {project.status}
                    </span>
                  </Card>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">You don't have any projects yet. Create one above to get started!</p>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;