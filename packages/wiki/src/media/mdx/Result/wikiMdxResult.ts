import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import resultEn from './result.en.mdx'
import resultRu from './result.ru.mdx'
import resultStatusesEn from './statuses.en.mdx'
import resultStatusesRu from './statuses.ru.mdx'
import resultMediaAndExtraEn from './mediaAndExtra.en.mdx'
import resultMediaAndExtraRu from './mediaAndExtra.ru.mdx'

/**
 * MDX files for Result component
 *
 * MDX файлы для компонента Result
 */
export const wikiMdxResult: StorybookComponentsMdxItem = {
  name: 'Result',
  descriptions: {
    result: {
      en: resultEn,
      ru: resultRu
    },
    statuses: {
      en: resultStatusesEn,
      ru: resultStatusesRu
    },
    mediaAndExtra: {
      en: resultMediaAndExtraEn,
      ru: resultMediaAndExtraRu
    }
  }
}
