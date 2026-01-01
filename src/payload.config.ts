import { gcsStorage } from '@payloadcms/storage-gcs'
import { postgresAdapter } from '@payloadcms/db-postgres'

import sharp from 'sharp' // sharp-import
import path from 'path'
import { buildConfig, PayloadRequest } from 'payload'
import { fileURLToPath } from 'url'

import { Pages } from './collections/Pages'
import { Media } from './collections/Media'
import { Users } from './collections/Users'
import { plugins } from './plugins'
import { defaultLexical } from '@/admin/fields/defaultLexical'
import { getServerSideURL } from './utilities/getURL'

import { en } from '@payloadcms/translations/languages/en'
import { zhTw } from '@payloadcms/translations/languages/zhTw'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

// Load GCS credentials from environment variables
// Only used when STORAGE_ADAPTER is set to 'gcs'
const getGcsCredentials = () => {
  // Check if all required env vars are present
  if (
    !process.env.GCS_TYPE ||
    !process.env.GCS_PROJECT_ID ||
    !process.env.GCS_PRIVATE_KEY_ID ||
    !process.env.GCS_PRIVATE_KEY ||
    !process.env.GCS_CLIENT_EMAIL ||
    !process.env.GCS_CLIENT_ID
  ) {
    throw new Error(
      'GCS credentials not found in environment variables. Please set GCS_TYPE, GCS_PROJECT_ID, GCS_PRIVATE_KEY_ID, GCS_PRIVATE_KEY, GCS_CLIENT_EMAIL, and GCS_CLIENT_ID in your .env file.',
    )
  }

  return {
    type: process.env.GCS_TYPE,
    project_id: process.env.GCS_PROJECT_ID,
    private_key_id: process.env.GCS_PRIVATE_KEY_ID,
    // Replace \\n with actual newlines for private key
    private_key: process.env.GCS_PRIVATE_KEY.replace(/\\n/g, '\n'),
    client_email: process.env.GCS_CLIENT_EMAIL,
    client_id: process.env.GCS_CLIENT_ID,
    auth_uri: process.env.GCS_AUTH_URI || 'https://accounts.google.com/o/oauth2/auth',
    token_uri: process.env.GCS_TOKEN_URI || 'https://oauth2.googleapis.com/token',
    auth_provider_x509_cert_url:
      process.env.GCS_AUTH_PROVIDER_X509_CERT_URL || 'https://www.googleapis.com/oauth2/v1/certs',
    client_x509_cert_url:
      process.env.GCS_CLIENT_X509_CERT_URL ||
      `https://www.googleapis.com/robot/v1/metadata/x509/${encodeURIComponent(process.env.GCS_CLIENT_EMAIL)}`,
    universe_domain: process.env.GCS_UNIVERSE_DOMAIN || 'googleapis.com',
  }
}

// Determine storage adapter mode
const useGcsStorage = process.env.STORAGE_ADAPTER === 'gcs' || process.env.STORAGE_ADAPTER === 'GCS'

export default buildConfig({
  localization: {
    locales: [
      {
        code: 'en',
        label: 'English',
      },
      {
        code: 'zh-TW',
        label: 'Chinese (Traditional)',
      },
    ],
    defaultLocale: 'en',
    fallback: true,
  },
  i18n: {
    supportedLanguages: {
      en,
      'zh-TW': zhTw,
    },
    fallbackLanguage: 'en',
  },
  admin: {
    components: {
      // The `BeforeLogin` component renders a message that you see while logging into your admin panel.
      // Feel free to delete this at any time. Simply remove the line below.
      beforeLogin: ['@/admin/components/BeforeLogin'],
      // The `BeforeDashboard` component renders the 'welcome' block that you see after logging into your admin panel.
      // Feel free to delete this at any time. Simply remove the line below.
      beforeDashboard: ['@/admin/components/BeforeDashboard'],
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
    user: Users.slug,
  },
  // This config helps us configure global or default features that the other editors can inherit
  editor: defaultLexical,
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || '',
    },
  }),
  collections: [Pages, Media, Users],
  cors: [getServerSideURL()].filter(Boolean),
  plugins: [
    ...plugins,
    // Conditionally use GCS storage or filesystem based on STORAGE_ADAPTER env var
    // Set STORAGE_ADAPTER=gcs to use Google Cloud Storage
    // Omit or set to anything else to use local filesystem
    ...(useGcsStorage
      ? [
          gcsStorage({
            collections: {
              [Media.slug]: true,
            },
            bucket: process.env.GCS_BUCKET_NAME || '',
            options: {
              credentials: getGcsCredentials(),
            },
          }),
        ]
      : []),
  ],
  secret: process.env.PAYLOAD_SECRET,
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  jobs: {
    access: {
      run: ({ req }: { req: PayloadRequest }): boolean => {
        // Allow logged in users to execute this endpoint (default)
        if (req.user) return true

        // If there is no logged in user, then check
        // for the Vercel Cron secret to be present as an
        // Authorization header:
        const authHeader = req.headers.get('authorization')
        return authHeader === `Bearer ${process.env.CRON_SECRET}`
      },
    },
    tasks: [],
  },
})
