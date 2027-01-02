// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import './testWarnings'
import { Hero } from '../Hero'
import type { HeroProps } from '../props'

/** Creates Hero in its own effect scope / Создаёт Hero в собственном effect scope */
const createHero = (props: HeroProps) => {
  const scope = effectScope()
  const hero = scope.run(() => new Hero(props, ref(), new DesignName('d1.hero')))!

  return { hero, scope }
}

describe('Hero (class)', () => {
  it('creates no optional dependency when there is no content', () => {
    const { hero, scope } = createHero({})

    expect(hero.aria).toEqual({})
    expect(hero.classes).toEqual({ 'd1-hero--media': false })

    for (const name of ['actions', 'description', 'image', 'label', 'skeleton'] as const) {
      expect(hero.hasInstance(name)).toBe(false)
    }

    scope.stop()
  })

  it('resolves the root tag with a section fallback', () => {
    const props = reactive<HeroProps>({})
    const { hero, scope } = createHero(props)

    expect(hero.tag).toBe('section')

    props.tag = ' div '
    expect(hero.tag).toBe('div')

    props.tag = '   '
    expect(hero.tag).toBe('section')
    scope.stop()
  })

  it('links the section to its title and description', () => {
    const { hero, scope } = createHero({
      label: 'Title',
      labelId: 'title-id',
      description: 'Text',
      descriptionId: 'text-id'
    })

    expect(hero.binds).toEqual({
      'aria-labelledby': 'title-id',
      'aria-describedby': 'text-id'
    })
    scope.stop()
  })

  it.each([
    ['a headline of zero', { headline: 0 }, true],
    ['an empty headline', { headline: '' }, false],
    ['no headline', {}, false]
  ])('detects %s', (_name, props, expected) => {
    const { hero, scope } = createHero(props)

    expect(hero.isHeadline()).toBe(expected)
    scope.stop()
  })

  it('flags the list items, leaving the shared button attributes to the design component', () => {
    class TestHero extends Hero {
      get actionsProps() {
        return this.getActionsProps()
      }
    }

    const scope = effectScope()
    const hero = scope.run(() => new TestHero(
      { isSkeleton: true, actionsSecondary: [{ label: 'Later' }] },
      ref(),
      new DesignName('d1.hero')
    ))!

    expect(hero.actionsProps.actionsSecondary).toEqual([{ label: 'Later', isSkeleton: true }])
    expect(hero.actionsProps.actionsList).toBeUndefined()
    expect(hero.actionsProps.actionsAttrs?.buttonSecondaryAttrs).toBeUndefined()
    scope.stop()
  })

  it('marks the media state only when an image is set', () => {
    const props = reactive<HeroProps>({})
    const { hero, scope } = createHero(props)

    props.image = '/photo.jpg'
    expect(hero.hasMedia()).toBe(true)
    expect(hero.classes).toEqual({ 'd1-hero--media': true })

    props.image = ''
    expect(hero.hasMedia()).toBe(false)
    scope.stop()
  })
})
