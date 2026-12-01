
import 'dotenv/config'
import app from './app.js'
import prisma from './config/prisma.js'

const port = Number(process.env.PORT) || 3000

try {
  await prisma.$connect()
  console.log('Connexion à PostgreSQL réussie !')

  const server = app.listen(port, () => {
    console.log(`StephShop API disponible sur http://localhost:${port}`)
  })

  const shutdown = async () => {
    console.log('Arrêt du serveur en cours...')

    server.close(async () => {
      try {
        await prisma.$disconnect()
        console.log('Connexion Prisma fermée.')
      } finally {
        process.exit(0)
      }
    })
  }

  process.on('SIGINT', shutdown)
  process.on('SIGTERM', shutdown)

} catch (error) {
  console.error('Erreur de connexion à PostgreSQL :', error)
  process.exit(1)
}
