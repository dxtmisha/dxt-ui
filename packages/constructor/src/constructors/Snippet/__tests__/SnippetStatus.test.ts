// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { h, render } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { TextInclude } from '../../../classes/TextInclude'
import { SnippetEvent } from '../SnippetEvent'
import { SnippetStatus } from '../SnippetStatus'

describe('SnippetStatus', () => {
  it('should keep a polite live region and fill it only in the copied state', () => {
    const event = new SnippetEvent({ value: 'text' })
    const text = new TextInclude({})
    const status = new SnippetStatus(new DesignName('d1.snippet'), () => event, () => text)
    const host = document.createElement('div')

    render(h('div', status.render()), host)
    const region = host.querySelector('[role="status"]')

    expect(region?.getAttribute('aria-live')).toBe('polite')
    expect(region?.getAttribute('aria-atomic')).toBe('true')
    expect(region?.textContent).toBe('')

    event.copied.value = 'text'
    event.count.value = 1
    render(h('div', status.render()), host)

    const message = host.querySelector('[role="status"] > span')

    expect(message?.textContent).toBe('Copied to the clipboard')

    event.count.value = 2
    render(h('div', status.render()), host)

    expect(host.querySelector('[role="status"] > span')).not.toBe(message)
    expect(host.querySelector('[role="status"]')?.textContent).toBe('Copied to the clipboard')
  })
})
