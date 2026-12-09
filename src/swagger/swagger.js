import swaggerJsdoc from 'swagger-jsdoc'
import "dotenv/config"

const PORT = process.env.PORT || 3000

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'API de Spotify',
            version: '1.0.0',
            description: 'API de canciones de Spotify, usuarios y perfiles',
            contact: {
                name: 'Sergio Gutiérrez'
            },
            servers: [
                {
                    url: `http://localhost:${PORT}`,
                    description: 'Local server'
                }
            ]
        }
    },
    apis: ['./src/routes/*js']
}

const specs = swaggerJsdoc(options)
export default specs