
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import formatDate from '../helpers/formatDate'
const API_URL = 'https://novi-backend-api-wgsgz.ondigitalocean.app/api/blogposts'
const PROJECT_ID = '0249ff0d-9a1e-4fec-a7bd-e77a411c81c8'

function PostsOverview() {

    const [posts, setPosts] = useState([])
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchPosts = async () => {
            try {const response = await fetch(API_URL, {
                method: 'GET',
                headers: {
                    'novi-education-project-id': PROJECT_ID
                }
            })

                if (!response.ok) {
                    throw new Error('Ophalen van blogposts mislukt.')
                }

                const data = await response.json()

                console.log(data)
                setPosts(data)

            } catch (error) {
                console.error(error)
                setError('Het ophalen van de blogposts is mislukt.')
            }
        }

        fetchPosts()
    }, [])

    return (
        <div>
            <h1>Blogposts</h1>

            {error && <p className="error">{error}</p>}

            {posts.length > 0 && posts.map((post) => (
                <div key={post.id}>
                    <h2>{post.title}</h2>
                    <h3>{post.subtitle}</h3>

                    <p>
                        Geschreven door {post.author} op {formatDate(post.created)}
                    </p>

                    <p>{post.content}</p>

                    <Link to={`/posts/${post.id}`}>
                        Lees meer
                    </Link>
                </div>
            ))}
        </div>
    )
}

export default PostsOverview