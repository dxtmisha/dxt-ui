import { afterEach, describe, expect, it, vi } from 'vitest'
import { DesignComponent } from '../DesignComponent'
import { FileSystem } from '@dxtmisha/config'
import { PropertiesConfig } from '@dxtmisha/config'

describe('DesignComponent', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('initializes DesignComponent with command name and options', () => {
    vi.spyOn(FileSystem, 'getRoot').mockReturnValue('.')
    vi.spyOn(PropertiesConfig, 'getDesignName').mockReturnValue('dxt')
    vi.spyOn(PropertiesConfig, 'getProjectName').mockReturnValue('dxt-ui')

    const component = new DesignComponent('Badge', { size: 'small' })
    expect(component).toBeDefined()
  })

  it('declares only the slot properties used by the AI example', () => {
    vi.spyOn(FileSystem, 'getRoot').mockReturnValue('.')
    vi.spyOn(PropertiesConfig, 'getDesignName').mockReturnValue('dxt')
    vi.spyOn(PropertiesConfig, 'getProjectName').mockReturnValue('dxt-ui')

    class AiRenderTag extends DesignComponent {
      getTag(render: string): string {
        return this.getAiRenderTag(render)
      }
    }

    const component = new AiRenderTag('Badge')

    expect(component.getTag('<div :class="classDemo.item"><Badge v-bind="args" /></div>'))
      .toBe('<template #render="{ args, classDemo }">')
    expect(component.getTag('<div :class="classDemo.item"><Badge /></div>'))
      .toBe('<template #render="{ classDemo }">')
    expect(component.getTag('<Badge />')).toBe('<template #render>')
  })
})
