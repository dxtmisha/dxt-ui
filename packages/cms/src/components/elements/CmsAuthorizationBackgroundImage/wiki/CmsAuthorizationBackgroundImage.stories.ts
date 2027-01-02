// export:none

import { ComponentStorage } from '@dxtmisha/functional'
import { Geo, GlobalServer, type GeoTimeOfDay } from '@dxtmisha/functional-basic'
import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { expect, spyOn, waitFor } from 'storybook/test'

import { cmsComponentList } from '../../../../media/components/cmsComponentList'

import CmsAuthorizationBackgroundImage from './../CmsAuthorizationBackgroundImage.vue'

import type { CmsAuthorizationBackground } from '../../../../types/cmsInitTypes'

ComponentStorage.addList(cmsComponentList)

/** Static picture used by the test stories / Статичная картинка для тестовых историй */
const testImage = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="16" height="9"%3E%3Crect width="16" height="9" fill="%2364748b"/%3E%3C/svg%3E'

const meta = {
  title: '@dxtmisha (components)/cms/CmsAuthorizationBackgroundImage - authorization page background',
  component: CmsAuthorizationBackgroundImage
} satisfies Meta<typeof CmsAuthorizationBackgroundImage>

export default meta

type Story = StoryObj<typeof meta>

const renderBackground: Story['render'] = () => ({
  components: { CmsAuthorizationBackgroundImage },
  template: `<div class="wiki-storybook-item wiki-storybook-item--rectangle" style="isolation: isolate">
    <CmsAuthorizationBackgroundImage />
  </div>`
})

/**
 * Finds the rendered background image.
 *
 * Находит отрисованное фоновое изображение.
 * @param canvasElement Story root element / Корневой элемент истории
 * @returns Background element or `null` / Элемент фона или `null`
 */
const findBackground = (canvasElement: HTMLElement): HTMLElement | null => (
  canvasElement.querySelector<HTMLElement>('.cms-authorization-background-image')
)

/**
 * Replaces the configured background and the time of day for one story.
 *
 * Подменяет настроенный фон и время суток для одной истории.
 * @param background Configured background value / Настроенное значение фона
 * @param timeOfDay Time of day / Время суток
 * @returns Cleanup restoring the originals / Очистка, возвращающая оригиналы
 */
const mockBackground = (
  background: CmsAuthorizationBackground,
  timeOfDay: GeoTimeOfDay = 'day'
): (() => void) => {
  const globalSpy = spyOn(GlobalServer, 'get').mockImplementation(() => background as never)
  const timeSpy = spyOn(Geo, 'getTimeOfDay').mockReturnValue(timeOfDay)

  return () => {
    globalSpy.mockRestore()
    timeSpy.mockRestore()
  }
}

/**
 * Builds a test story for one time of day.
 *
 * Создаёт тестовую историю для одного времени суток.
 * @param timeOfDay Time of day / Время суток
 * @returns Story definition / Описание истории
 */
const createTimeOfDayStory = (timeOfDay: GeoTimeOfDay): Story => ({
  render: renderBackground,
  beforeEach: () => mockBackground(testImage, timeOfDay),
  play: async ({ canvasElement }) => {
    await waitFor(async () => {
      await expect(findBackground(canvasElement)).toHaveClass(`cms-authorization-background-image--${timeOfDay}`)
    })
  }
})

export const Component: Story = {
  render: renderBackground,
  play: async ({ canvasElement }) => {
    await waitFor(async () => {
      await expect(findBackground(canvasElement)).toHaveAttribute('aria-hidden', 'true')
    })
  }
}

export const TestStaticImage: Story = {
  name: 'Test: Static image URL',
  render: renderBackground,
  beforeEach: () => mockBackground(testImage),
  play: async ({ canvasElement }) => {
    await waitFor(async () => {
      const background = findBackground(canvasElement)

      await expect(background).toHaveAttribute('aria-hidden', 'true')
      await expect(background?.style.backgroundImage).toContain('data:image/svg+xml')
    })
  }
}

export const TestAsyncResolver: Story = {
  name: 'Test: Asynchronous resolver',
  render: renderBackground,
  beforeEach: () => mockBackground(() => Promise.resolve(testImage)),
  play: TestStaticImage.play
}

export const TestEmptyImage: Story = {
  name: 'Test: Nothing is rendered without an image',
  render: renderBackground,
  beforeEach: () => mockBackground(''),
  play: async ({ canvasElement }) => {
    await expect(findBackground(canvasElement)).toBeNull()
  }
}

export const TestMorning: Story = {
  name: 'Test: Morning tint',
  ...createTimeOfDayStory('morning')
}

export const TestDay: Story = {
  name: 'Test: Day tint',
  ...createTimeOfDayStory('day')
}

export const TestEvening: Story = {
  name: 'Test: Evening tint',
  ...createTimeOfDayStory('evening')
}

export const TestNight: Story = {
  name: 'Test: Night tint',
  ...createTimeOfDayStory('night')
}
