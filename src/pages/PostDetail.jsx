
import { useParams } from 'react-router-dom'

function PostDetail() {

    const { id } = useParams()

    return (
        <div>
            <h1>Blogpost detailpagina</h1>

            <p>Blogpost ID: {id}</p>
        </div>
    )
}

export default PostDetail
