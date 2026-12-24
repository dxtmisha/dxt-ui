import { afterEach, describe, expect, it, vi } from 'vitest'
import { DesignReplace } from '../DesignReplace'
import { DesignStructure } from '../DesignStructure'
import { PropertiesConfig } from '@dxtmisha/config'

describe('DesignReplace', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('replaces tokens in template strings with component metadata', () => {
    vi.spyOn(PropertiesConfig, 'getDesignName').mockReturnValue('dxt')
    vi.spyOn(PropertiesConfig, 'getProjectName').mockReturnValue('ui-core')

    const structure = new DesignStructure('button')
    const sample = 'Project: [project], Design: [Design], Component: [component], File: DesignComponent'
    const replace = new DesignReplace(structure, 'Button', sample)

    const result = replace.getNameFile(sample)

    expect(result).toBe('Project: ui-core, Design: Dxt, Component: button, File: DxtButton')
  })

  it('does not duplicate suffix when component name starts with the replacement mark (e.g. ComponentOutlet)', () => {
    vi.spyOn(PropertiesConfig, 'getDesignName').mockReturnValue('d1')
    vi.spyOn(PropertiesConfig, 'getProjectName').mockReturnValue('Ui')

    const structure = new DesignStructure('componentOutlet')
    const sample = 'import DesignComponent from "./DesignComponent.vue"; new ComponentDesign()'
    const replace = new DesignReplace(structure, 'component', sample)

    expect(replace.getNameFile('DesignComponent.vue')).toBe('D1ComponentOutlet.vue')
    expect(replace.getNameFile(sample)).toBe('import D1ComponentOutlet from "./D1ComponentOutlet.vue"; new ComponentOutletDesign()')
  })

  it('replaces relative paths and updates internal sample string', () => {
    const structure = new DesignStructure('badge')
    const sample = 'import { x } from "../../../core"'
    const replace = new DesignReplace(structure, 'Badge', sample)

    replace.replacePath()
    expect(replace.get()).toContain('../../core')
  })

  it('keeps enum props and defaults when the constructor manages the modifier class', () => {
    vi.spyOn(PropertiesConfig, 'getDesignName').mockReturnValue('d1')
    const structure = new DesignStructure('motionAxis')
    vi.spyOn(structure, 'get').mockReturnValue({
      axis: {
        name: 'axis',
        index: 'axis',
        type: 'property',
        classBinding: false,
        value: ['x', 'y', 'z'],
        valueAll: ['x', 'y', 'z'],
        default: 'x',
        state: []
      },
      visible: {
        name: 'visible',
        index: 'visible',
        type: 'property',
        value: [true],
        valueAll: [true],
        state: []
      }
    })
    const sample = ['type', 'default', 'values', 'classes-values']
      .map(mark => `  // :${mark} [!]\n  // :${mark} [!]`)
      .join('\n')
    const result = new DesignReplace(structure, 'component', sample)
      .replaceType()
      .replaceDefault()
      .replacePropsValues()
      .replaceClassesValues()
      .get()

    expect(result).toContain('axis?: \'x\' | \'y\' | \'z\'')
    expect(result).toContain('axis: \'x\'')
    expect(result).toContain('axis: [\'x\', \'y\', \'z\']')
    expect(result).toContain('\'d1-motionAxis--visible\': props.visible')
    expect(result).not.toContain('d1-motionAxis--axis')
  })

  it('returns raw template when calling get()', () => {
    const structure = new DesignStructure('card')
    const replace = new DesignReplace(structure, 'Card', '<div>Hello</div>')
    expect(replace.get()).toBe('<div>Hello</div>')
  })

  it('does not add trailing indentation spaces to empty lines in replaceMark', () => {
    const structure = new DesignStructure('icon')
    const sample = 'export const Story = {\n  // :story-main [!]\n  old\n  // :story-main [!]\n}'
    const replace = new DesignReplace(structure, 'Icon', sample)

    replace.replaceMark('story-main', ['line1', '', 'line2'])
    expect(replace.get()).toBe('export const Story = {\n  // :story-main [!]\n  line1\n\n  line2\n  // :story-main [!]\n}')
  })
})
