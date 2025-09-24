import apiService from './apiService';

/**
 * @returns {Promise<import('./types').Project[]>}
 */
const getProjects = () => {
  return apiService.get('/projects');
};

/**
 * @param {Partial<import('./types').Project>} projectData
 * @returns {Promise<import('./types').Project>}
 */
const createProject = (projectData) => {
  return apiService.post('/projects', projectData);
};

const projectService = {
  getProjects,
  createProject,
};

export default projectService;