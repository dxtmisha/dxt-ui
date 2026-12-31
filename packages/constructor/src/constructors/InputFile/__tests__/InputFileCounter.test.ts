import { describe, expect, it } from 'vitest'

import type { TextInclude } from '../../../classes/TextInclude'

import { InputFileCounter } from '../InputFileCounter'
import type { InputFileFiles } from '../InputFileFiles'
import type { InputFileProps } from '../props'

const createCounter = (props: InputFileProps, count: number = 0) => new InputFileCounter(
  props,
  () => ({ list: Array.from({ length: count }, (_, index) => ({ id: index })) }) as unknown as InputFileFiles,
  () => ({ fileLimit: 'File limit reached', fileWords: 'file|files' }) as unknown as TextInclude
)

describe('InputFileCounter', () => {
  it('returns the passed properties untouched while the counter is hidden', () => {
    const props: InputFileProps = { maxlength: 5 }

    expect(createCounter(props, 2).getMessageProps()).toBe(props)
  })

  it.each([0, 3])('adds %i selected files as the counter', (count) => {
    expect(createCounter({ counterShow: true }, count).getMessageProps().counter).toBe(count)
  })

  it('gives priority to a passed counter, including zero', () => {
    expect(createCounter({ counterShow: true, counter: 0 }, 3).getMessageProps().counter).toBe(0)
  })

  it('replaces the character texts with file texts and keeps the passed attributes', () => {
    const { fieldCounterAttrs } = createCounter({
      counterShow: true,
      fieldCounterAttrs: { textCharacterLimit: 'No more files', maxlengthOnce: 2 }
    }).getMessageProps()

    expect(fieldCounterAttrs).toEqual({
      textCharacterLimit: 'No more files',
      textCharacterWords: 'file|files',
      maxlengthOnce: 2
    })
  })
})
