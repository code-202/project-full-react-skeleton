import path from 'node:path'
import { config } from 'dotenv'

/**
 * Mode de rendu, partagé par webpack.config.js et webpack.server.js.
 *
 * Ordre de résolution (dotenv ne remplace pas une variable déjà définie) :
 *   1. variable d'environnement SSR (ex. : SSR=true yarn build)
 *   2. clé SSR du fichier .env (ignoré par git)
 *   3. false par défaut
 *
 * Valeurs acceptées pour true : true, 1, yes, on (insensible à la casse).
 */
config({ path: path.resolve(import.meta.dirname, '.env'), quiet: true })

const TRUE_VALUES = ['true', '1', 'yes', 'on']

const ssr = TRUE_VALUES.includes(String(process.env.SSR ?? 'false').trim().toLowerCase())

export default ssr
