
import './App.css'

import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'

import Home from './pages/Home'
import PostsOverview from './pages/PostsOverview'
import NewPost from './pages/NewPost'
import PostDetail from './pages/PostDetail'
import NotFound from './pages/NotFound'

function App() {
    return (
        <div className="page-container">

            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />

                <Route path="/posts" element={<PostsOverview />} />

                <Route path="/posts/new" element={<NewPost />} />

                <Route path="/posts/:id" element={<PostDetail />} />

                <Route path="*" element={<NotFound />} />
            </Routes>

        </div>
    )
}

export default App
