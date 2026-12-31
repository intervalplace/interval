// §0: the practice island, built on a thread of its own. See world-http.mjs.
import fs from 'node:fs'
import { workerData } from 'node:worker_threads'
import E from './engine.js'
import { buildWorld } from './worldgen-any.mjs'

const { genesis, cachePath } = workerData
fs.writeFileSync(cachePath + '.tmp', JSON.stringify(E.markNoughtWorld(buildWorld(E.noughtGenesisOf(genesis)))))
fs.renameSync(cachePath + '.tmp', cachePath)   // atomic: a torn file must never be read as a world
