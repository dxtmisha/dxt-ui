// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'

import { cleanups, mountSnippet } from './snippetTestHost'

describe('SnippetDesign', () => {
  afterEach(() => {
    cleanups.splice(0).reverse().forEach(cleanup => cleanup())
  })

  it('should bind the root element, merge external attributes and keep the element order', () => {
    const { root, exposed } = mountSnippet(
      { value: 'text' },
      {},
      { 'class': 'external', 'data-test': 'root' }
    )

    expect(exposed.elementHtml).toBeDefined()
    expect(root().classList.contains('external')).toBe(true)
    expect(root().getAttribute('data-test')).toBe('root')
    expect([...root().children].map(element => element.tagName)).toEqual(['DIV', 'BUTTON', 'SPAN'])
  })
})
