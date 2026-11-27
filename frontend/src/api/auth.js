
import api from './axios'

// Login user
export const loginUser = async (email, password) => {
  const response = await api.post('/auth/login', {
    email,
    password,
  })

  const user = response.data

  localStorage.setItem('token', user.token)
  localStorage.setItem('user', JSON.stringify({
    name: user.name,
    email: user.email,
    role: user.role,
  }))

  return user
}

// Register user
export const registerUser = async (name, email, password, role) => {
  const response = await api.post('/auth/register', {
    name,
    email,
    password,
    role,
  })

  return response.data
}

// Logout user
export const logoutUser = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
}