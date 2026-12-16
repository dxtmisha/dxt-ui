// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { MotionTransformClassesInclude } from '../MotionTransformClassesInclude'

describe('MotionTransformClassesInclude', () => {
  describe('Standard functional requirements', () => {
    it('should resolve all MotionTransform BEM classes for a given design prefix', () => {
      const classes = new MotionTransformClassesInclude('d1')

      expect(classes.get()).toEqual({
        show: 'd1-motionTransform--show',
        open: 'd1-motionTransform--open',
        window: 'd1-motionTransform--window',
        click: 'd1-motionTransform--click',
        close: 'd1-motionTransform--close',
        none: 'd1-motionTransform--none',
        noneGlobal: 'd1-motionTransform--noneGlobal'
      })
    })

    it('should return wrapped classes object under classesMotionTransform key', () => {
      const classes = new MotionTransformClassesInclude('base-class')

      expect(classes.getObject()).toEqual({
        classesMotionTransform: classes.get()
      })
    })
  })

  describe('Instance isolation & design variations', () => {
    it('should isolate class lists across distinct design instances', () => {
      const designAlpha = new MotionTransformClassesInclude('alpha')
      const designBeta = new MotionTransformClassesInclude('beta')

      expect(designAlpha.get().open).toBe('alpha-motionTransform--open')
      expect(designBeta.get().open).toBe('beta-motionTransform--open')
      expect(designAlpha.get()).not.toEqual(designBeta.get())
    })
  })
})
