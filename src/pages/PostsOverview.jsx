
import posts from '../constants/data.json'
import { Link } from 'react-router-dom'

function PostsOverview() {

    return (
        <div>

            <h1>Bekijk alle {posts.length} posts op het platform</h1>

            {posts.map((post) => (
                <div key={post.id}>

                    <h2>
                        <Link to={`/posts/${post.id}`}>
                            {post.title}
                        </Link>
                        {' '}({post.author})
                    </h2>

                    <p>
                        {post.comments} reacties - {post.shares} keer gedeeld
                    </p>

                </div>
            ))}

        </div>
    )
}

export default PostsOverview
