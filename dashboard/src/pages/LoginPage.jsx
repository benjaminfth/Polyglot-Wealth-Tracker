import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { coreApi } from '../services/api'
import { useAuth } from '../context/AuthContext'

function LoginPage() {

  const navigate = useNavigate()

  const { login } = useAuth()

  const [form, setForm] = useState({
    username: '',
    password: '',
  })

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {

      const response = await coreApi.post(
        '/Auth/login',
        form
      )

      login(response.data.token)

      navigate('/dashboard')

    } catch (error) {
      alert('Invalid credentials')
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center text-white">

      <form
        onSubmit={handleSubmit}
        className="bg-gray-900 p-8 rounded-xl w-96 space-y-4"
      >

        <h1 className="text-3xl font-bold">
          Login
        </h1>

        <input
          type="text"
          name="username"
          placeholder="Username"
          className="w-full p-3 rounded bg-gray-800"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="w-full p-3 rounded bg-gray-800"
          onChange={handleChange}
        />

        <button
          className="w-full bg-green-500 p-3 rounded font-bold"
        >
          Login
        </button>

      </form>

    </div>
  )
}

export default LoginPage