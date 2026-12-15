
import { useState } from 'react'
import { Link } from 'react-router-dom'

const API_URL = 'https://novi-backend-api-wgsgz.ondigitalocean.app/api/blogposts'
const PROJECT_ID = '0249ff0d-9a1e-4fec-a7bd-e77a411c81c8'

function NewPost() {

    // State voor de formuliergegevens
    const [title, setTitle] = useState('')
    const [subtitle, setSubtitle] = useState('')
    const [author, setAuthor] = useState('')
    const [content, setContent] = useState('')

    // State voor de status van het formulier
    const [success, setSuccess] = useState(false)
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    // Functie die wordt uitgevoerd wanneer het formulier wordt verstuurd
    const handleSubmit = async (event) => {
        event.preventDefault()

        setError('')
        setLoading(true)

        // Verzamel alle formuliergegevens
        const newPost = {
            title: title,
            subtitle: subtitle,
            author: author,
            content: content,
            created: new Date().toISOString(),
            readTime: 5,
            comments: 0,
            shares: 0
        }

        try {
            // Verstuur de nieuwe blogpost naar de API
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'novi-education-project-id': '0249ff0d-9a1e-4fec-a7bd-e77a411c81c8'
                },
                body: JSON.stringify(newPost)
            })

            if (!response.ok) {
                const errorText = await response.text()
                console.error('API foutmelding:', errorText)
                throw new Error('Aanmaken van blogpost mislukt.')
            }

            const data = await response.json()

            console.log('Nieuwe blogpost aangemaakt:', data)

            // Toon de succesmelding
            setSuccess(true)

        } catch (error) {
            console.error(error)
            setError('Er is iets misgegaan bij het aanmaken van de blogpost.')

        } finally {
            setLoading(false)
        }
    }

    // Toon een succesmelding als de blogpost is aangemaakt
    if (success) {
        return (
            <div className="success-message">
                <h1>Blogpost succesvol aangemaakt!</h1>
                <p>Je nieuwe blogpost is opgeslagen.</p>

                <Link to="/posts">
                    Bekijk alle blogposts
                </Link>
            </div>
        )
    }
    // Toon het formulier
    return (
        <div>
            <h1>Nieuwe blogpost</h1>

            <form onSubmit={handleSubmit}>

                <div className="form-group">
                    <label htmlFor="title">Titel</label>
                    <input
                        id="title"
                        type="text"
                        value={title}
                        onChange={(event) => setTitle(event.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="subtitle">Subtitel</label>
                    <input
                        id="subtitle"
                        type="text"
                        value={subtitle}
                        onChange={(event) => setSubtitle(event.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="author">Auteur</label>
                    <input
                        id="author"
                        type="text"
                        value={author}
                        onChange={(event) => setAuthor(event.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="content">Inhoud</label>
                    <textarea
                        id="content"
                        value={content}
                        onChange={(event) => setContent(event.target.value)}
                        rows="8"
                        required
                    />
                </div>

                {error && (
                    <p className="error">{error}</p>
                )}

                <button type="submit" disabled={loading}>
                    {loading ? 'Bezig met opslaan...' : 'Blogpost aanmaken'}
                </button>

            </form>
        </div>
    )
}

export default NewPost
