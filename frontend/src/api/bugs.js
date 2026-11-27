
import api from './axios'

// Get all bugs
export const getBugs = async () => {
  const response = await api.get('/bugs')
  return response.data
}

// Get a single bug
export const getBugById = async (id) => {
  const response = await api.get(`/bugs/${id}`)
  return response.data
}

// Create a bug under a project
export const createBug = async (projectId, title, description, priority) => {
  const response = await api.post(`/bugs/project/${projectId}`, {
    title,
    description,
    priority,
  })
  return response.data
}

// Update bug details
export const updateBug = async (id, title, description, status, priority) => {
  const response = await api.put(`/bugs/${id}`, {
    title,
    description,
    status,
    priority,
  })
  return response.data
}

// Delete a bug
export const deleteBug = async (id) => {
  const response = await api.delete(`/bugs/${id}`)
  return response.data
}

// Assign bug to a developer
export const assignBug = async (bugId, developerEmail) => {
  const response = await api.put(`/bugs/${bugId}/assign`, null, {
    params: { developerEmail },
  })
  return response.data
}

// Update bug status (Developer)
export const updateBugStatus = async (id, status) => {
  const response = await api.patch(`/bugs/${id}/status`, null, {
    params: { status },
  })
  return response.data
}
