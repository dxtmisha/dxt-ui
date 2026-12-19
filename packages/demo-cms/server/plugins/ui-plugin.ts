import path from 'node:path'
import process from 'node:process'
import { definePlugin } from 'nitro'
import { CmsFileLocal, CmsStorageLocal } from '@dxtmisha/cms-api'
import { initPluginCms } from '@dxtmisha/cms-nitro'
import { initPluginBasic } from '@dxtmisha/nitro-basic/plugin'

export default definePlugin(async (nitroApp) => {
  initPluginBasic(nitroApp as any)

  const file = new CmsFileLocal({
    directory: process.env.CMS_FILE_DIR?.trim() || path.resolve(process.cwd(), '.cms-files'),
    publicUrl: process.env.CMS_FILE_PUBLIC_URL?.trim() || '/uploads'
  })

  const storage = new CmsStorageLocal({
    directory: process.env.CMS_STORAGE_DIR?.trim() || path.resolve(process.cwd(), '.cms-storage')
  })

  await initPluginCms(nitroApp, {
    connectionString: process.env.DATABASE_URL,
    file: file.toInitOptions(),
    storage: storage.toInitOptions()
  })

  console.log('UI plugin initialized')
})
