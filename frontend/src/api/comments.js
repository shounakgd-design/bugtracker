
import api from './axios'

// Get comments for a bug
export const getComments = async (bugId) => {
  const response = await api.get(`/bugs/${bugId}/comments`)
  return response.data
}

// Add a comment to a bug
export const addComment = async (bugId, content) => {
  const response = await api.post(`/bugs/${bugId}/comments`, {
    content,
  })
  return response.data
}
