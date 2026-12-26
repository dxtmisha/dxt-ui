// @vitest-environment jsdom
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it, onTestFinished, vi } from 'vitest'
import { effectScope, nextTick, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { TableStickyRows } from '../TableStickyRows'
import { TableStickyRowsHolder } from '../TableStickyRowsHolder'
import { TableStickyRowsLayout } from '../TableStickyRowsLayout'

import type { TableProps } from '../props'

/** Gives an element the layout that jsdom does not calculate / Задаёт элементу раскладку, которую jsdom не считает */
const setLayout = (element: HTMLElement, top: number, height: number): void => {
  Object.defineProperty(element, 'offsetTop', { configurable: true, get: () => top })
  Object.defineProperty(element, 'offsetHeight', { configurable: true, get: () => height })
  Object.defineProperty(element, 'offsetParent', { configurable: true, get: () => null })
}

/** Sets how much content the element holds / Задаёт, сколько содержимого помещается в элемент */
const setScroll = (element: HTMLElement, scrollHeight: number, clientHeight: number): void => {
  Object.defineProperty(element, 'scrollHeight', { configurable: true, get: () => scrollHeight })
  Object.defineProperty(element, 'clientHeight', { configurable: true, get: () => clientHeight })
}

const createElement = (role?: string, parent: HTMLElement = document.body): HTMLElement => {
  const element = document.createElement('div')

  if (role) {
    element.setAttribute('role', role)
  }

  parent.appendChild(element)

  return element
}

describe('TableStickyRows', () => {
  let root: HTMLElement
  let context: HTMLElement
  let table: HTMLElement
  let header: HTMLElement
  let row: HTMLElement
  let cell: HTMLElement
  const unmountCallbacks: (() => void)[] = []

  const mount = (props: TableProps = { stickyScrollBottom: true }) => {
    const scope = effectScope()
    const reactiveProps = reactive(props) as TableProps
    const element = ref<HTMLElement | undefined>(table)
    const headerElement = ref<HTMLElement | undefined>(header)
    let rows!: TableStickyRows
    let holder!: TableStickyRowsHolder
    let layout!: TableStickyRowsLayout

    scope.run(() => {
      const naming = new DesignName('dxt.table')
      layout = new TableStickyRowsLayout(reactiveProps, headerElement)
      holder = new TableStickyRowsHolder(naming, () => layout, headerElement)
      rows = new TableStickyRows(reactiveProps, element, () => holder, () => layout, headerElement)
      rows.onMounted()
    })

    const unmount = (): void => {
      rows.onUnmounted()
      holder.onUnmounted()
      scope.stop()
    }

    unmountCallbacks.push(unmount)

    return { rows, props: reactiveProps, headerElement, unmount }
  }

  /** Waits for the mutation observer and the animation frame / Дожидается наблюдателя мутаций и кадра анимации */
  const nextFrame = async (): Promise<void> => {
    await Promise.resolve()
    vi.advanceTimersByTime(32)
  }

  const getVariable = (name: string): string => row.style.getPropertyValue(new DesignName('dxt.table').getStyle(`sticky-row-${name}`))

  beforeEach(() => {
    vi.useFakeTimers()
    vi.stubGlobal('CSS', { supports: () => true })

    // the same structure as ScrollSticky: root > horizontal scroll context > table
    root = createElement()
    context = createElement(undefined, root)
    context.style.overflowY = 'hidden'
    table = createElement('table', context)
    header = createElement('rowgroup', table)
    const body = createElement('rowgroup', table)
    row = createElement('row', body)
    cell = createElement('cell', row)
    cell.dataset.stickyTop = 'active'

    setLayout(root, 100, 1020)
    setLayout(table, 100, 1000)
    setLayout(header, 100, 0)
    setLayout(row, 160, 40)
    setScroll(context, 1000, 1000)
  })

  afterEach(() => {
    while (unmountCallbacks.length > 0) {
      unmountCallbacks.pop()?.()
    }

    document.body.innerHTML = ''
    document.body.removeAttribute('style')
    document.documentElement.removeAttribute('style')
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  it.each([
    [{}, false],
    [{ stickyScrollBottom: false, headerTop: false }, false],
    [{ stickyScrollBottom: true }, true],
    [{ headerTop: true }, true]
  ])('should tell by %o whether rows can need help: %s', (props, expected) => {
    expect(TableStickyRows.is(props as TableProps)).toBe(expected)
  })

  describe('When the horizontal scroll container captures sticky positioning', () => {
    it('should hold the row by the scroll-driven animation measured from the outer element', () => {
      mount()

      expect(row.dataset.stickyRow).toBe('timeline')
      expect(root.dataset.stickyRows).toBe('active')
      // tied to the height of the window, so that Safari recalculates it with its toolbar
      expect(getVariable('start')).toBe('cover calc(100dvh + 60px)')
      expect(getVariable('end')).toBe('cover calc(100dvh + 960px)')
      expect(getVariable('distance')).toBe('900px')
    })

    it('should count the range from the outer element where it scrolls itself', () => {
      const wrapper = createElement()
      wrapper.style.overflowY = 'auto'
      setScroll(wrapper, 2000, 500)
      wrapper.appendChild(root)
      mount()

      expect(row.dataset.stickyRow).toBe('timeline')
      expect(getVariable('start')).toBe('exit-crossing 60px')
      expect(getVariable('end')).toBe('exit-crossing 960px')
    })

    it('should not use the height of the window on a page with a horizontal scrollbar', () => {
      Object.defineProperty(document.documentElement, 'scrollWidth', { configurable: true, get: () => 1200 })
      onTestFinished(() => {
        Reflect.deleteProperty(document.documentElement, 'scrollWidth')
      })
      mount()

      expect(getVariable('start')).toBe('exit-crossing 60px')
    })

    it('should leave the rows to CSS sticky when the context scrolls vertically itself', () => {
      setScroll(context, 1000, 300)
      mount()

      expect(row.dataset.stickyRow).toBeUndefined()
      expect(root.dataset.stickyRows).toBeUndefined()
    })

    it('should leave the rows to CSS sticky without the bottom scrollbar', () => {
      mount({ stickyScrollBottom: false, headerTop: true })

      expect(row.dataset.stickyRow).toBeUndefined()
    })
  })

  describe('Sticky header', () => {
    beforeEach(() => {
      header.style.position = 'sticky'
      header.style.top = '10px'
      header.style.scrollMarginTop = '10px'
      setLayout(header, 100, 30)
    })

    it('should stop the row under the header', () => {
      mount()

      expect(getVariable('start')).toBe('cover calc(100dvh + 20px)')
      expect(getVariable('distance')).toBe('900px')
    })

    it('should hold the header together with the rows where CSS sticky cannot work', () => {
      mount()

      expect(header.dataset.stickyHeader).toBe('timeline')
      expect(header.style.getPropertyValue(new DesignName('dxt.table').getStyle('sticky-row-start'))).toBe('cover calc(100dvh + -10px)')
      expect(header.style.getPropertyValue(new DesignName('dxt.table').getStyle('sticky-row-distance'))).toBe('970px')
    })

    it('should keep holding the header after the table is measured again', () => {
      const { rows } = mount()

      // the class of the held header makes it relative
      header.style.position = 'relative'
      header.style.top = 'auto'
      const removeAttribute = vi.spyOn(header.style, 'removeProperty')
      rows.update()

      expect(header.dataset.stickyHeader).toBe('timeline')
      expect(getVariable('start')).toBe('cover calc(100dvh + 20px)')
      // the running animation of the header is not restarted
      expect(removeAttribute).not.toHaveBeenCalled()
    })

    it('should move the header and the rows by the script together', () => {
      vi.stubGlobal('CSS', { supports: () => false })
      mount()

      vi.spyOn(root, 'getBoundingClientRect').mockReturnValue({ top: -200 } as DOMRect)
      window.dispatchEvent(new Event('scroll'))

      expect(header.dataset.stickyHeader).toBe('script')
      expect(header.style.getPropertyValue(new DesignName('dxt.table').getStyle('sticky-row-shift'))).toBe('210px')
      expect(getVariable('shift')).toBe('180px')
    })

    it('should return the header when there are no sticky rows left', async () => {
      mount()
      delete cell.dataset.stickyTop
      await nextFrame()

      expect(header.dataset.stickyHeader).toBeUndefined()
      expect(header.style.getPropertyValue(new DesignName('dxt.table').getStyle('sticky-row-start'))).toBe('')
    })

    it('should leave the row to CSS sticky below the header where the browser can hold it', () => {
      context.style.overflowY = 'visible'
      mount()

      expect(row.dataset.stickyRow).toBe('native')
      expect(getVariable('top')).toBe('40px')
      expect(getVariable('start')).toBe('')
      expect(table.dataset.stickyRows).toBeUndefined()
      expect(root.dataset.stickyRows).toBeUndefined()
    })

    it('should not move the row by the script where CSS sticky works, even in Quirks Mode', () => {
      vi.stubGlobal('CSS', { supports: () => false })
      context.style.overflowY = 'visible'
      mount()
      window.dispatchEvent(new Event('scroll'))

      expect(row.dataset.stickyRow).toBe('native')
      expect(getVariable('shift')).toBe('')
    })

    it('should return the row from CSS sticky on unmount', () => {
      context.style.overflowY = 'visible'
      const { unmount } = mount()

      unmount()

      expect(row.dataset.stickyRow).toBeUndefined()
      expect(row.getAttribute('style') ?? '').toBe('')
    })

    it('should clean stale top variable when switching from native to timeline mode', () => {
      context.style.overflowY = 'visible'
      const { rows } = mount()

      expect(row.dataset.stickyRow).toBe('native')
      expect(getVariable('top')).toBe('40px')

      context.style.overflowY = 'hidden'
      rows.update()

      expect(row.dataset.stickyRow).toBe('timeline')
      expect(getVariable('top')).toBe('')
    })

    it('should clean stale shift variable on row and header when switching from script to timeline mode', () => {
      vi.stubGlobal('CSS', { supports: () => false })
      const { rows } = mount()

      vi.spyOn(root, 'getBoundingClientRect').mockReturnValue({ top: -200 } as DOMRect)
      window.dispatchEvent(new Event('scroll'))
      expect(getVariable('shift')).toBe('180px')
      expect(header.style.getPropertyValue(new DesignName('dxt.table').getStyle('sticky-row-shift'))).toBe('210px')

      vi.stubGlobal('CSS', { supports: () => true })
      rows.update()

      expect(row.dataset.stickyRow).toBe('timeline')
      expect(header.dataset.stickyHeader).toBe('timeline')
      expect(getVariable('shift')).toBe('')
      expect(header.style.getPropertyValue(new DesignName('dxt.table').getStyle('sticky-row-shift'))).toBe('')
    })

    it('should release previous header element when headerElement ref changes before direct update()', () => {
      const { rows, headerElement } = mount()
      expect(header.dataset.stickyHeader).toBe('timeline')

      const nextHeader = createElement('rowgroup', table)
      nextHeader.style.position = 'sticky'
      nextHeader.style.top = '10px'
      nextHeader.style.scrollMarginTop = '10px'
      setLayout(nextHeader, 100, 30)

      headerElement.value = nextHeader
      rows.update()

      expect(header.dataset.stickyHeader).toBeUndefined()
      expect(header.style.getPropertyValue(new DesignName('dxt.table').getStyle('sticky-row-start'))).toBe('')
      expect(nextHeader.dataset.stickyHeader).toBe('timeline')
    })
  })

  it('should not touch the rows where the browser holds them and there is no sticky header', () => {
    context.style.overflowY = 'visible'
    mount()

    expect(row.dataset.stickyRow).toBeUndefined()
    expect(table.dataset.stickyRows).toBeUndefined()
  })

  describe('Script mode', () => {
    const scrollTo = (top: number): void => {
      vi.spyOn(root, 'getBoundingClientRect').mockReturnValue({ top: -top } as DOMRect)
      window.dispatchEvent(new Event('scroll'))
    }

    it('should move the row by the script and keep it inside the table without animation support', () => {
      vi.stubGlobal('CSS', { supports: () => false })
      mount()

      expect(row.dataset.stickyRow).toBe('script')

      scrollTo(200)
      expect(getVariable('shift')).toBe('140px')

      scrollTo(5000)
      expect(getVariable('shift')).toBe('900px')

      scrollTo(0)
      expect(getVariable('shift')).toBe('0px')
    })

    it('should use the script in Quirks Mode', () => {
      Object.defineProperty(document, 'compatMode', { configurable: true, get: () => 'BackCompat' })
      mount()

      expect(row.dataset.stickyRow).toBe('script')
      Reflect.deleteProperty(document, 'compatMode')
    })

    it('should use the script when the body became a container that does not scroll', () => {
      document.documentElement.style.overflowY = 'auto'
      document.body.style.overflowY = 'auto'
      mount()

      expect(row.dataset.stickyRow).toBe('script')
    })

    it('should use the script when the outer container does not scroll', () => {
      const wrapper = createElement()
      wrapper.style.overflowY = 'hidden'
      wrapper.appendChild(root)
      mount()

      expect(row.dataset.stickyRow).toBe('script')
    })

    it('should stop following the scroll after unmount', () => {
      vi.stubGlobal('CSS', { supports: () => false })
      const { unmount } = mount()

      unmount()
      scrollTo(200)

      expect(getVariable('shift')).toBe('')
    })
  })

  describe('Changes of the table', () => {
    it('should hold a row that got its sticky cells later, as a lazy row does', async () => {
      cell.remove()
      mount()
      expect(row.dataset.stickyRow).toBeUndefined()

      row.appendChild(cell)
      await nextFrame()

      expect(row.dataset.stickyRow).toBe('timeline')
    })

    it('should return the row when its cells are no longer stickyTop', async () => {
      mount()
      delete cell.dataset.stickyTop
      await nextFrame()

      expect(row.dataset.stickyRow).toBeUndefined()
      expect(root.dataset.stickyRows).toBeUndefined()
      expect(getVariable('start')).toBe('')
    })

    it('should skip the rows of a nested table', () => {
      const nested = createElement('table', cell)
      const nestedRow = createElement('row', nested)
      createElement('cell', nestedRow).dataset.stickyTop = 'active'
      setLayout(nestedRow, 170, 20)
      mount()

      expect(row.dataset.stickyRow).toBe('timeline')
      expect(nestedRow.dataset.stickyRow).toBeUndefined()
    })

    it('should return the rows when both sticky features are switched off', async () => {
      const { props } = mount()

      props.stickyScrollBottom = false
      await nextTick()

      expect(row.dataset.stickyRow).toBeUndefined()
      expect(root.dataset.stickyRows).toBeUndefined()
    })

    it('should clean the element and the rows on unmount', () => {
      const { unmount } = mount()

      unmount()

      expect(row.dataset.stickyRow).toBeUndefined()
      expect(root.dataset.stickyRows).toBeUndefined()
      expect(row.getAttribute('style') ?? '').toBe('')
    })
  })
})
