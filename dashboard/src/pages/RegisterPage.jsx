import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { coreApi } from '../services/api'

function RegisterPage() {

  const navigate = useNavigate()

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

      await coreApi.post(
        '/Auth/register',
        form
      )

      navigate('/login')

    } catch (error) {
      alert('Registration failed')
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center text-white">

      <form
        onSubmit={handleSubmit}
        className="bg-gray-900 p-8 rounded-xl w-96 space-y-4"
      >

        <h1 className="text-3xl font-bold">
          Register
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
          className="w-full bg-blue-500 p-3 rounded font-bold"
        >
          Register
        </button>

      </form>

    </div>
  )
}

export default RegisterPage