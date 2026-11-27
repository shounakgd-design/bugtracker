
import api from './axios'

// Get all projects
export const getProjects = async () => {
  const response = await api.get('/projects')
  return response.data
}

// Create a project
export const createProject = async (name, description) => {
  const response = await api.post('/projects', {
    name,
    description,
  })
  return response.data
}

// Get one project
export const getProjectById = async (id) => {
  const response = await api.get(`/projects/${id}`)
  return response.data
}

// Update a project
export const updateProject = async (id, name, description) => {
  const response = await api.put(`/projects/${id}`, {
    name,
    description,
  })
  return response.data
}

// Delete a project
export const deleteProject = async (id) => {
  const response = await api.delete(`/projects/${id}`)
  return response.data
}
