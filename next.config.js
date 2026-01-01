import path from 'path'

import { withPayload } from '@payloadcms/next/withPayload'

import redirects from './redirects.js'

const NEXT_PUBLIC_SERVER_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : undefined || process.env.__NEXT_PRIVATE_ORIGIN || 'http://localhost:3000'

/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  images: {
    remotePatterns: [
      ...[NEXT_PUBLIC_SERVER_URL /* 'https://example.com' */].map((item) => {
        const url = new URL(item)

        return {
          hostname: url.hostname,
          protocol: url.protocol.replace(':', ''),
        }
      }),
    ],
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    // Exclude server-side modules from client-side bundle
    webpackConfig.resolve.fallback = {
      ...webpackConfig.resolve.fallback,
      fs: false,
      net: false,
      tls: false,
      crypto: false,
      dns: false,
      child_process: false,
      worker_threads: false,
      os: false,
      path: false,
      stream: false,
      util: false,
      url: false,
      querystring: false,
      http: false,
      https: false,
      zlib: false,
      assert: false,
      buffer: false,
      events: false,
      punycode: false,
      string_decoder: false,
      timers: false,
      console: false,
      vm: false,
      constants: false,
      domain: false,
      process: false,
      readline: false,
    }

    return webpackConfig
  },
  reactStrictMode: false,
  redirects,
  sassOptions: {
    includePaths: [path.resolve(process.cwd()), path.resolve(process.cwd(), 'src')],
    prependData: `@use "src/styles/fonts" as *; @use "src/styles/colors" as *; @use "src/styles/animation" as *; @use "src/styles/functions" as *;`,
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
