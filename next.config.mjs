import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js"
import { adminHeaders, adminRewrites } from './lib/admin-routing.mjs'

let userConfig = undefined
try {
  userConfig = await import('./v0-user-next.config')
} catch (e) {
  // ignore error
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  images: {
    unoptimized: true,
  },
  experimental: {
    webpackBuildWorker: true,
    parallelServerBuildTraces: true,
    parallelServerCompiles: true,
  },
}

mergeConfig(nextConfig, userConfig)

const existingRewrites = nextConfig.rewrites
nextConfig.rewrites = async () => {
  const existing = existingRewrites ? await existingRewrites() : []
  if (Array.isArray(existing)) {
    return { beforeFiles: adminRewrites(), afterFiles: existing, fallback: [] }
  }
  return { ...existing, beforeFiles: [...adminRewrites(), ...(existing.beforeFiles || [])] }
}
const existingHeaders = nextConfig.headers
nextConfig.headers = async () => [...(existingHeaders ? await existingHeaders() : []), ...adminHeaders()]

function mergeConfig(nextConfig, userConfig) {
  if (!userConfig) {
    return
  }

  for (const key in userConfig) {
    if (
      typeof nextConfig[key] === 'object' &&
      !Array.isArray(nextConfig[key])
    ) {
      nextConfig[key] = {
        ...nextConfig[key],
        ...userConfig[key],
      }
    } else {
      nextConfig[key] = userConfig[key]
    }
  }
}

export default (phase) => ({
  ...nextConfig,
  // Keep production builds from replacing files used by a running dev server.
  distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
})
