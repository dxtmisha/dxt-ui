// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { Snippet, type SnippetConstructors } from '../Snippet'
import { defaultsSnippet, type SnippetProps } from '../props'

/** Active scope cleanups / Очистки активных областей */
const scopes: Array<() => void> = []

/**
 * Inspectable subclass of Snippet exposing the instances.
 *
 * Проверяемый подкласс Snippet, открывающий экземпляры.
 */
class InspectableSnippet extends Snippet {
  /** Checks a created instance / Проверяет созданный экземпляр */
  isCreated(name: keyof SnippetConstructors): boolean {
    return this.hasInstance(name)
  }

  /** Returns a dependency / Возвращает зависимость */
  dependency<Name extends keyof SnippetConstructors>(name: Name) {
    return this.i(name)
  }
}

/** Creates the orchestrator in an effect scope / Создаёт оркестратор в области эффектов */
function createSnippet(initialProps: SnippetProps = {}): InspectableSnippet {
  const scope = effectScope()
  const props = reactive<SnippetProps>({ ...defaultsSnippet, ...initialProps })
  const snippet = scope.run(() => new InspectableSnippet(
    props,
    ref<HTMLDivElement>(),
    new DesignName('d1.snippet')
  ))!

  scopes.push(() => scope.stop())

  return snippet
}

describe('Snippet (unit)', () => {
  afterEach(() => {
    scopes.splice(0).forEach(stop => stop())
  })

  it('should not instantiate dependencies before they are needed', () => {
    const snippet = createSnippet({ value: 'text' })

    for (const name of ['button', 'content', 'event', 'skeleton', 'skeletonBackground', 'status', 'text'] as const) {
      expect(snippet.isCreated(name)).toBe(false)
    }
  })

  it('should create each dependency on demand', () => {
    const snippet = createSnippet({ value: 'text', isSkeleton: true })

    for (const name of ['button', 'content', 'event', 'skeleton', 'skeletonBackground', 'status', 'text'] as const) {
      expect(snippet.dependency(name)).toBeDefined()
      expect(snippet.isCreated(name)).toBe(true)
    }
  })
})
