import Fastify from 'fastify'
import { serializerCompiler, validatorCompiler } from 'fastify-type-provider-zod'
import { corsPlugin } from '@infra/http/plugins/cors.js'
import { sensiblePlugin } from '@infra/http/plugins/sensible.js'
import { documentRoutes } from '@infra/http/routes/document.routes.js'
import { errorHandler } from '@shared/errors/error-handler.js'

const app = Fastify({ logger: true })

app.setValidatorCompiler(validatorCompiler)
app.setSerializerCompiler(serializerCompiler)

await app.register(corsPlugin)
await app.register(sensiblePlugin)
await app.register(documentRoutes, { prefix: '/api' })

app.setErrorHandler(errorHandler)

const host = process.env.API_HOST ?? '0.0.0.0'
const port = Number(process.env.API_PORT ?? 3333)

try {
  await app.listen({ host, port })
} catch (err) {
  app.log.error(err)
  process.exit(1)
}