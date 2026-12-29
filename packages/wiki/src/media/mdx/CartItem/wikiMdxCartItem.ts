import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import cartItemEn from './cartItem.en.mdx'
import cartItemRu from './cartItem.ru.mdx'
import eventFavoriteEn from './event.favorite.en.mdx'
import eventFavoriteRu from './event.favorite.ru.mdx'
import eventQuantityChangeEn from './event.quantityChange.en.mdx'
import eventQuantityChangeRu from './event.quantityChange.ru.mdx'
import eventRemoveEn from './event.remove.en.mdx'
import eventRemoveRu from './event.remove.ru.mdx'
import eventSelectEn from './event.select.en.mdx'
import eventSelectRu from './event.select.ru.mdx'
import selectableEn from './selectable.en.mdx'
import selectableRu from './selectable.ru.mdx'
import slotsEn from './slots.en.mdx'
import slotsRu from './slots.ru.mdx'
import statesEn from './states.en.mdx'
import statesRu from './states.ru.mdx'

/**
 * MDX files for CartItem component
 *
 * MDX файлы для компонента CartItem
 */
export const wikiMdxCartItem: StorybookComponentsMdxItem = {
  name: 'CartItem',
  descriptions: {
    'cartItem': {
      en: cartItemEn,
      ru: cartItemRu
    },
    'selectable': {
      en: selectableEn,
      ru: selectableRu
    },
    'states': {
      en: statesEn,
      ru: statesRu
    },
    'slots': {
      en: slotsEn,
      ru: slotsRu
    },
    'event.favorite': {
      en: eventFavoriteEn,
      ru: eventFavoriteRu
    },
    'event.quantityChange': {
      en: eventQuantityChangeEn,
      ru: eventQuantityChangeRu
    },
    'event.remove': {
      en: eventRemoveEn,
      ru: eventRemoveRu
    },
    'event.select': {
      en: eventSelectEn,
      ru: eventSelectRu
    }
  }
}
