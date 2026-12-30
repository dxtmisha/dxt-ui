import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import mapControlsEn from './mapControls.en.mdx'
import mapControlsRu from './mapControls.ru.mdx'
import customCompositionEn from './customComposition.en.mdx'
import customCompositionRu from './customComposition.ru.mdx'
import eventFitMarkersEn from './event.fitMarkers.en.mdx'
import eventFitMarkersRu from './event.fitMarkers.ru.mdx'
import eventFullscreenToggleEn from './event.fullscreenToggle.en.mdx'
import eventFullscreenToggleRu from './event.fullscreenToggle.ru.mdx'
import positionsAndDirectionEn from './positionsAndDirection.en.mdx'
import positionsAndDirectionRu from './positionsAndDirection.ru.mdx'

/**
 * MDX files for MapControls component.
 *
 * MDX файлы для компонента MapControls.
 */
export const wikiMdxMapControls: StorybookComponentsMdxItem = {
  name: 'MapControls',
  descriptions: {
    'mapControls': {
      en: mapControlsEn,
      ru: mapControlsRu
    },
    'customComposition': {
      en: customCompositionEn,
      ru: customCompositionRu
    },
    'event.fitMarkers': {
      en: eventFitMarkersEn,
      ru: eventFitMarkersRu
    },
    'event.fullscreenToggle': {
      en: eventFullscreenToggleEn,
      ru: eventFullscreenToggleRu
    },
    'positionsAndDirection': {
      en: positionsAndDirectionEn,
      ru: positionsAndDirectionRu
    }
  }
}
