import { Agent } from '@code-202/agent'
import { Container, Environment, Kernel, Manifest, setKernel } from '@code-202/kernel'
import { Manager } from '@code-202/loader'
import { buildDefaultSerializer } from '@code-202/serializer'
import cors from 'cors'
import { config } from 'dotenv'
import { expand } from 'dotenv-expand'
import express from 'express'
import * as fs from 'fs'
import { encode } from 'js-base64'
import * as path from 'path'
import * as ReactDOMServer from 'react-dom/server'
import { Helmet } from 'react-helmet'
import { StaticRouter } from 'react-router'
import type { ReactElement } from 'react'
import { Writable } from 'stream'
import cookiesMiddleware from 'universal-cookie-express'
import Bootstrap from './bootstrap'
import { buildContainer } from './container'

const PORT = 3006

Manager.Manager.contentStrategy = 'wait'

const renderToHtml = (node: ReactElement): Promise<string> => {
    return new Promise((resolve, reject) => {
        const chunks: Buffer[] = []

        const sink = new Writable({
            write(chunk, _encoding, callback) {
                chunks.push(Buffer.from(chunk))
                callback()
            },
            final(callback) {
                resolve(Buffer.concat(chunks).toString('utf8'))
                callback()
            },
        })

        const { pipe } = ReactDOMServer.renderToPipeableStream(node, {
            onAllReady() {
                pipe(sink)
            },
            onShellError(error) {
                reject(error)
            },
            onError(error) {
                console.error(error)
            },
        })
    })
}

const renderBootstrap = async (req: any, maxRendition: number = 5): Promise<string> => {
    const html = await renderToHtml(
        <StaticRouter
            location={req.url}
        >
            <Bootstrap />
        </StaticRouter>
    )

    const nbRequests: number = await Agent.waitForAll()

    if (maxRendition === 0 || nbRequests === 0) {
        return html
    }

    return renderBootstrap(req, maxRendition - 1)
}

const environment = new Environment<'ENDPOINT' | 'CORS'>({}, expand(config()).parsed as Record<string, string>)

const manifestFile = process.env.MANIFEST as string
const manifestData = JSON.parse(fs.readFileSync(manifestFile, 'utf8'))
const manifest = new Manifest(manifestData, environment.get('ENDPOINT') + '')


const app = express()

app.use(cookiesMiddleware())

const envCors = environment.get('CORS')
app.use(cors({
    origin: envCors ? envCors.split(',') : '*'
}))

const serializer = buildDefaultSerializer()

const renderIndex = (req: any, res: any) => {

    const container = new Container()
    const kernel = new Kernel(container, environment, manifest)

    setKernel(kernel, true)

    buildContainer({ cookies: req.headers.cookie })
    container.init()

    if (req.universalCookies.get('api-token')) {
        container.get('security').loadTokenFromString(req.universalCookies.get('api-token'))
    }

    renderBootstrap(req).then((html) => {

        const helmet = Helmet.renderStatic()

        const serializedContainer = serializer.serialize(kernel.container, 'json')
        const serializedManifest = serializer.serialize(kernel.manifest, 'json', { endpoint: environment.get('ENDPOINT', 'browser') })
        const serializedEnvironment = serializer.serialize(kernel.environment, 'json', { browser: true })

        const indexFile = path.resolve('./public/index.html')

        fs.readFile(indexFile, 'utf8', (err, data) => {
            if (err) {
                console.error('Something went wrong:', err)
                return res.status(500).send('Oops, better luck next time!')
            }

            const datas = `<script>window.__INITIAL_MANIFEST__ = '${encode(serializedManifest)}'</script>\n`
                + `<script>window.__INITIAL_ENVIRONMENT__ = '${encode(serializedEnvironment)}'</script>\n`
                + `<script>window.__INITIAL_CONTAINER__ = '${encode(serializedContainer)}'</script>`

            const styleTags = `<link href="${manifestData['app.css']}" rel="stylesheet">`
            const scriptTags = `<script defer src="${manifestData['app.js']}"></script>`

            data = data.replace('<div id="app"></div>', `<div id="app">${html}</div>`)
            data = data.replace('<title></title>', helmet.title.toString())
            data = data.replace('<metas/>', helmet.meta.toString())
            data = data.replace('<links/>', helmet.link.toString() + styleTags)
            data = data.replace('<scripts/>', scriptTags)
            data = data.replace('<datas/>', datas)
            data = data.replace('%theme%', container.get('layout').mode)

            return res.send(
                data
            )
        })
    })
}

app.get('/', renderIndex);

app.use('/static', express.static('./public', { fallthrough: false }))

app.get(/.*/, renderIndex);

app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`)
})
