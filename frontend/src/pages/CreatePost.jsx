import React from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const createPost = () => {
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)

    try {
      const response = await axios.post(
        'http://localhost:3000/create-post',
        formData,
        // ✅ NO Content-Type header — let axios set it automatically
        { withCredentials: true }
      )
      console.log(response)
      navigate('/')
    } catch (error) {
      console.log(error)
      alert('Error creating post')
    }
  }

  return (
    <section className='create-post-section'>
      <h1>Create Post</h1>
      <form onSubmit={handleSubmit}>
        <input type="file" name="image" accept="image/*" />
        <input type="text" name="caption" placeholder="enter caption" required />
        <button type="submit">Submit</button>
      </form>
    </section>
  )
}

export default createPost