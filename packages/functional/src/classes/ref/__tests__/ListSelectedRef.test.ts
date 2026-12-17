import { describe, expect, it } from 'vitest'
import { ref } from 'vue'
import { isSelected } from '@dxtmisha/functional-basic'
import { ListSelectedRef } from '../ListSelectedRef'
import { ListDataRef } from '../ListDataRef'
import type { ListSelectedList } from '../../../types/listTypes'

describe('ListSelectedRef', () => {
  it('matches isSelected for scalar and multiple selections', () => {
    const values = [0, false, true, 'false', '', ' ', '01', '1', 1, ' 1 ', '+1.00', -2, '-2', 'a', 'A', 'Việt', NaN, Infinity]
    const source = ref<ListSelectedList>()
    const selection = new ListSelectedRef(source)

    for (const selected of [undefined, [], ...values, ...values.map(value => [value, value])]) {
      source.value = selected
      for (const value of values) {
        expect(selection.has(value)).toBe(isSelected(value, selected))
      }
    }
  })

  it('tracks in-place changes, replacement and independent instances', () => {
    const source = ref(['1'])
    const selection = new ListSelectedRef(() => source.value)
    const other = new ListSelectedRef(['1'])

    expect(selection.has('01')).toBe(true)
    source.value.splice(0, 1, '2')
    expect(selection.has(1)).toBe(false)
    expect(selection.has(2)).toBe(true)
    expect(other.has(1)).toBe(true)
    source.value = []
    expect(selection.has(2)).toBe(false)
  })

  it('updates all list views after changing selection', () => {
    const selected = ref(['01'])
    const list = new ListDataRef([{ value: '1' }, { value: '2' }], undefined, undefined, undefined, undefined, selected)

    expect(list.fullData.value.map(item => item.selected)).toEqual([true, false])
    selected.value[0] = '2'
    expect(list.fullData.value.map(item => item.selected)).toEqual([false, true])
    expect(list.selectedList.value.map(item => item.index)).toEqual(['2'])
    expect(list.selectedListInGroup.value.map(item => item.index)).toEqual(['2'])
    selected.value.pop()
    expect(list.isSelected.value).toBe(false)
  })
})
