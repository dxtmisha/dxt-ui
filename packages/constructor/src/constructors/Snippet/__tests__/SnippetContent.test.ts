// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it } from 'vitest'
import { h, render } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { SnippetContent } from '../SnippetContent'
import { TextInclude } from '../../../classes/TextInclude'
import type { SnippetProps } from '../props'

/** Renders the content class into a host / Рендерит класс содержимого в контейнер */
function renderContent(props: SnippetProps): HTMLElement {
  const host = document.createElement('div')
  const content = new SnippetContent(
    props,
    new DesignName('d1.snippet'),
    () => undefined,
    () => new TextInclude(props)
  )

  render(h('div', content.render()), host)

  return host.firstElementChild?.firstElementChild as HTMLElement
}

describe('SnippetContent', () => {
  it.each([
    ['text', false, 'DIV'],
    ['code', true, 'PRE']
  ])('should use the %s element', (_name, code, tag) => {
    const element = renderContent({ value: 'value', code })

    expect(element.tagName).toBe(tag)
    expect(element.className).toBe('d1-snippet__content')
  })

  it.each([
    ['auto', false],
    ['ltr', true]
  ])('should set the %s text direction', (direction, code) => {
    expect(renderContent({ value: 'value', code }).getAttribute('dir')).toBe(direction)
  })

  it.each([
    ['Code sample', undefined],
    ['Terminal command', 'Terminal command']
  ])('should name the focusable code block "%s"', (label, textCodeSample) => {
    const element = renderContent({ value: 'value', code: true, textCodeSample })

    expect(element.getAttribute('role')).toBe('group')
    expect(element.getAttribute('aria-label')).toBe(label)
    expect(element.getAttribute('tabindex')).toBe('0')
  })

  it('should not name or focus the plain text', () => {
    const element = renderContent({ value: 'value' })

    expect(element.hasAttribute('role')).toBe(false)
    expect(element.hasAttribute('aria-label')).toBe(false)
    expect(element.hasAttribute('tabindex')).toBe(false)
  })

  it('should escape markup in the value', () => {
    const element = renderContent({ value: '<img src=x onerror=alert(1)>', code: true })

    expect(element.querySelector('img')).toBeNull()
    expect(element.textContent).toBe('<img src=x onerror=alert(1)>')
  })

  it.each([undefined, ''])('should render no text for %j', (value) => {
    expect(renderContent({ value }).textContent).toBe('')
  })
})
