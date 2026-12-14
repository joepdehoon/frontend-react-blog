import { useState } from 'react'


function NewPost() {

    const [title, setTitle] = useState('')
    const [subtitle, setSubtitle] = useState('')
    const [author, setAuthor] = useState('')
    const [content, setContent] = useState('')
    return (
        <div>
            <h1>Nieuwe post</h1>
            <form>
                <div className="form-group">
                    <label htmlFor="title">Titel</label>
                    <input
                        type="text"
                        id="title"
                        value={title}
                        onChange={(event) => setTitle(event.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="subtitle">Subtitel</label>
                    <input
                        type="text"
                        id="subtitle"
                        value={subtitle}
                        onChange={(event) => setSubtitle(event.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="author">Naam en achternaam</label>
                    <input
                        type="text"
                        id="author"
                        value={author}
                        onChange={(event) => setAuthor(event.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="content">Blogpost</label>
                    <textarea
                        id="content"
                        value={content}
                        onChange={(event) => setContent(event.target.value)}
                        minLength={300}
                        maxLength={2000}
                        required
                    />
                </div>

                <button type="submit">Toevoegen</button>
            </form>

        </div>
    )
}

export default NewPost