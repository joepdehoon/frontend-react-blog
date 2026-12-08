
import { useParams, Link } from 'react-router-dom'
import posts from '../constants/data.json'
import formatDate from '../helpers/formatDate'

function PostDetail() {

    const { id } = useParams()

    const post = posts.find((post) => post.id === Number(id))

    if (!post) {
        return <h1>Blogpost niet gevonden</h1>
    }

    return (
        <div>

            <h1>
                {post.title} ({post.readTime} minuten)
            </h1>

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
