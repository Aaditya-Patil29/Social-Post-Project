import React from 'react'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import CreatePost from './pages/createPost'
import Feed from './pages/Feed.jsx'

const App = () => {
  return (
    <Router>
        <Routes>
          <Route path='/' element={<Feed />} />
          <Route path='/create-post' element={<CreatePost />} />
          <Route path='/Feed' element={<Feed />} />
        </Routes>
    </Router>
  )
}

export default App 