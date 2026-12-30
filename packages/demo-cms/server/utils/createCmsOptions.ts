import path from 'node:path'
import process from 'node:process'
import { CmsFileLocal, CmsStorageLocal } from '@dxtmisha/cms-api'
import type { CmsNitroOptions } from '@dxtmisha/cms-nitro'

import {
  createEmailMarkdownSender,
  createSmsMarkdownSender
} from './saveNotificationMarkdown'

/**
 * Builds local demo CMS Nitro initialization options (files, KV storage, email/SMS markdown senders, DB, and baseUrl).
 *
 * Формирует локальные опции инициализации CMS Nitro для демо-проекта (файлы, KV-хранилище, email/SMS в markdown, БД и baseUrl).
 * @returns Configured `CmsNitroOptions` object / Сформированный объект `CmsNitroOptions`
 */
export function createCmsOptions(): CmsNitroOptions {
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

  return {
    baseUrl: process.env.CMS_BASE_URL?.trim() || 'http://localhost:5173',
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
  }
}
