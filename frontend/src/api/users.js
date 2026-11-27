
import api from './axios'

// Get all users (Admin only)
export const getAllUsers = async () => {
  const response = await api.get('/admin/users')
  return response.data
}

// Create a new user (Admin only)
export const createUser = async (name, email, password, role) => {
  const response = await api.post('/admin/users', {
    name,
    email,
    password,
    role,
  })

  return response.data
}

// Reset a user's password (Admin only)
export const resetUserPassword = async (email, newPassword) => {
  const response = await api.put('/admin/users/reset-password', {
    email,
    newPassword,
  })

  return response.data
}
