import path from 'node:path'
import process from 'node:process'
import { definePlugin } from 'nitro'
import { CmsFileLocal, CmsStorageLocal } from '@dxtmisha/cms-api'
import { initPluginCms } from '@dxtmisha/cms-nitro'
import { initPluginBasic } from '@dxtmisha/nitro-basic/plugin'

import {
  createEmailMarkdownSender,
  createSmsMarkdownSender
} from '../utils/saveNotificationMarkdown'

export default definePlugin(async (nitroApp) => {
  initPluginBasic(nitroApp as any)

  const cmsDirectory = path.resolve(process.cwd(), '.cms')

  const file = new CmsFileLocal({
    directory: process.env.CMS_FILE_DIR?.trim() || path.join(cmsDirectory, 'files'),
    publicUrl: process.env.CMS_FILE_PUBLIC_URL?.trim() || '/uploads'
  })

  const storage = new CmsStorageLocal({
    directory: process.env.CMS_STORAGE_DIR?.trim() || path.join(cmsDirectory, 'storage')
  })

  const emailDirectory = process.env.CMS_EMAIL_DIR?.trim() || path.join(cmsDirectory, 'emails')
  const smsDirectory = process.env.CMS_SMS_DIR?.trim() || path.join(cmsDirectory, 'sms')

  await initPluginCms(nitroApp, {
    connectionString: process.env.DATABASE_URL,
    file: file.toInitOptions(),
    storage: storage.toInitOptions(),
    email: {
      send: createEmailMarkdownSender(emailDirectory),
      defaultFrom: process.env.CMS_EMAIL_FROM?.trim() || 'noreply@demo.local'
    },
    sms: {
      send: createSmsMarkdownSender(smsDirectory),
      defaultFrom: process.env.CMS_SMS_FROM?.trim() || 'DEMO-CMS'
    }
  })

  console.log('UI plugin initialized')
})
