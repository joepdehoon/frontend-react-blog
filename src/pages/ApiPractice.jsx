
const API_URL = 'https://novi-backend-api-wgsgz.ondigitalocean.app/api/blogposts'
const PROJECT_ID = 'VUL_HIER_JE_PROJECT_ID_IN'

function ApiPractice() {

    // 1. Alle blogposts ophalen (GET)
    const getAllPosts = async () => {
        try {
            const response = await fetch(API_URL, {
                method: 'GET',
                headers: {
                    'novi-education-project-id': '0249ff0d-9a1e-4fec-a7bd-e77a411c81c8'
                }
            })

            if (!response.ok) {
                throw new Error(`HTTP-fout: ${response.status}`)
            }

            const data = await response.json()

            console.log('Alle blogposts:', data)

        } catch (error) {
            console.error('Blogposts ophalen mislukt:', error)
        }
    }


    // 2. Eén specifieke blogpost ophalen (GET)
    const getPostById = async () => {
        try {
            const response = await fetch(`${API_URL}/6`, {
                method: 'GET',
                headers: {
                    'novi-education-project-id': PROJECT_ID
                }
            })

            if (!response.ok) {
                throw new Error(`HTTP-fout: ${response.status}`)
            }

            const data = await response.json()

            console.log('Blogpost met ID 6:', data)

        } catch (error) {
            console.error('Blogpost ophalen mislukt:', error)
        }
    }


    // 3. Nieuwe blogpost toevoegen (POST)
    const addPost = async () => {

        const newPost = {
            title: 'Mijn eerste API-blogpost',
            subtitle: 'Een testbericht vanuit React',
            content: 'Dit is een testbericht dat ik met een POST-request naar de NOVI API verstuur.',
            author: 'Joep',
            created: new Date().toISOString(),
            readTime: 1,
            comments: 0,
            shares: 0
        }

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'novi-education-project-id': '0249ff0d-9a1e-4fec-a7bd-e77a411c81c8'
                },
                body: JSON.stringify(newPost)
            })

            if (!response.ok) {
                throw new Error(`HTTP-fout: ${response.status}`)
            }

            const data = await response.json()

            console.log('Blogpost succesvol toegevoegd:', data)

        } catch (error) {
            console.error('Blogpost toevoegen mislukt:', error)
        }
    }


    // 4. Blogpost verwijderen (DELETE)
    const deletePost = async () => {

        // Vervang dit door een bestaande ID uit getAllPosts
        const postId = 18

        try {
            const response = await fetch(`${API_URL}/${postId}`, {
                method: 'DELETE',
                headers: {
                    'novi-education-project-id': PROJECT_ID
                }
            })

            if (!response.ok) {
                throw new Error(`HTTP-fout: ${response.status}`)
            }

            console.log(`Blogpost met ID ${postId} succesvol verwijderd!`)

        } catch (error) {
            console.error('Blogpost verwijderen mislukt:', error)
        }
    }


    // 5. Eerste blogpost aanpassen (PUT)
    const updatePost = async () => {

        try {
            // Haal eerst alle blogposts op
            const getResponse = await fetch(API_URL, {
                method: 'GET',
                headers: {
                    'novi-education-project-id': PROJECT_ID
                }
            })

            if (!getResponse.ok) {
                throw new Error(`HTTP-fout: ${getResponse.status}`)
            }

            const posts = await getResponse.json()

            if (posts.length === 0) {
                throw new Error('Er zijn geen blogposts gevonden.')
            }

            // Selecteer de eerste blogpost
            const firstPost = posts[0]

            // Kopieer alle gegevens en wijzig alleen de subtitel
            const updatedPost = {
                ...firstPost,
                subtitle: 'Deze subtitel is aangepast met PUT'
            }

            // Verstuur de volledige aangepaste blogpost
            const putResponse = await fetch(`${API_URL}/${firstPost.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'novi-education-project-id': '0249ff0d-9a1e-4fec-a7bd-e77a411c81c8'
                },
                body: JSON.stringify(updatedPost)
            })

            if (!putResponse.ok) {
                throw new Error(`HTTP-fout: ${putResponse.status}`)
            }

            console.log('Blogpost succesvol aangepast!')
            console.log('Nieuwe blogpost:', updatedPost)

        } catch (error) {
            console.error('Blogpost aanpassen mislukt:', error)
        }
    }


    // Knoppen op de pagina
    return (
        <div>
            <h1>API oefenen</h1>

            <button onClick={getAllPosts}>
                Haal alle posts op
            </button>

            <button onClick={getPostById}>
                Haal post 6 op
            </button>

            <button onClick={addPost}>
                Voeg nieuwe post toe
            </button>

            <button onClick={deletePost}>
                Verwijder blogpost
            </button>

            <button onClick={updatePost}>
                Pas eerste blogpost aan
            </button>
        </div>
    )
}

export default ApiPractice
