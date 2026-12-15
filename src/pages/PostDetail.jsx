
import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import formatDate from '../helpers/formatDate'

const API_URL = 'https://novi-backend-api-wgsgz.ondigitalocean.app/api/blogposts'
const PROJECT_ID = '0249ff0d-9a1e-4fec-a7bd-e77a411c81c8'

function PostDetail() {
    const { id } = useParams()

    const [post, setPost] = useState(null)
    const [error, setError] = useState('')

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const response = await fetch(`${API_URL}/${id}`, {
                    method: 'GET',
                    headers: {
                        'novi-education-project-id': "0249ff0d-9a1e-4fec-a7bd-e77a411c81c8"
                    }
                })

                if (!response.ok) {
                    throw new Error('Ophalen van blogpost mislukt.')
                }

                const data = await response.json()

                console.log(data)
                setPost(data)

            } catch (error) {
                console.error(error)
                setError('Het ophalen van de blogpost is mislukt.')
            }
        }

        fetchPost()
    }, [id])

    if (error) {
        return <p className="error">{error}</p>
    }

    if (!post) {
        return <p>Blogpost wordt geladen...</p>
    }

    return (
        <div>
            <h1>{post.title} ({post.readTime} minuten)</h1>
            <h3>{post.subtitle}</h3>

            <p>
                Geschreven door {post.author} op {formatDate(post.created)}
            </p>

            <p>{post.content}</p>

            <p>
                {post.comments} reacties - {post.shares} keer gedeeld
            </p>

            <Link to="/posts">
                Terug naar de overzichtspagina
            </Link>
        </div>
    )
}

export default PostDetail
