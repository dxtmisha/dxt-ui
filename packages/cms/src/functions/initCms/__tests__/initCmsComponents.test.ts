import { defineComponent, h } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ComponentStorage } from '@dxtmisha/functional'

import { cmsComponentList } from '../../../media/components/cmsComponentList'
import { initCmsComponents } from '../initCmsComponents'

describe('initCmsComponents', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('registers default cmsComponentList in ComponentStorage', () => {
    const addListSpy = vi.spyOn(ComponentStorage, 'addList')

    initCmsComponents()

    expect(addListSpy).toHaveBeenCalledTimes(1)
    expect(addListSpy).toHaveBeenCalledWith(cmsComponentList)
  })

  it('registers optional custom components after default cmsComponentList', () => {
    const addListSpy = vi.spyOn(ComponentStorage, 'addList')
    const CustomButton = defineComponent({
      name: 'CustomButton',
      setup() {
        return () => h('button')
      }
    })
    const customComponents = [
      {
        name: 'button',
        component: CustomButton
      }
    ]

    initCmsComponents(customComponents)

    expect(addListSpy).toHaveBeenCalledTimes(2)
    expect(addListSpy).toHaveBeenNthCalledWith(1, cmsComponentList)
    expect(addListSpy).toHaveBeenNthCalledWith(2, customComponents)
    expect(ComponentStorage.get('button')?.component).toBe(CustomButton)
    expect(ComponentStorage.get('button-outline')).toEqual({
      component: CustomButton,
      props: { outline: true }
    })
  })
})
