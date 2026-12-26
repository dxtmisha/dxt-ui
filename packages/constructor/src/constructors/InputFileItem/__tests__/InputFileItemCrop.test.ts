// @vitest-environment jsdom
import './testWarnings'
import { describe, it, expect } from 'vitest'

import { TextInclude } from '../../../classes/TextInclude'
import { InputFileItemCrop } from '../InputFileItemCrop'
import type { CropAreaCoordinator, CropAreaEventParameters } from '../../CropArea'
import type { InputFileItemPropsBasic } from '../props'

class TestInputFileItemCrop extends InputFileItemCrop {
  public get currentRef() {
    return this.current
  }

  public get valueRef() {
    return this.value
  }

  public override updateCoordinator(crop?: CropAreaCoordinator): this {
    return super.updateCoordinator(crop)
  }

  public callReset(): void {
    this.reset()
  }

  public callOnSave(): void {
    this.onSave()
  }
}

describe('InputFileItemCrop', () => {
  const createHelper = (props: Partial<InputFileItemPropsBasic> = {}) => {
    const fullProps = props as InputFileItemPropsBasic
    const text = new TextInclude(fullProps)
    const cropHelper = new TestInputFileItemCrop(fullProps, () => text)

    return { cropHelper, text }
  }

  describe('is', () => {
    it('returns true when crop is enabled', () => {
      const { cropHelper } = createHelper({ crop: true })

      expect(cropHelper.is()).toBe(true)
    })

    it('returns false when crop is false', () => {
      const { cropHelper } = createHelper({ crop: false })

      expect(cropHelper.is()).toBe(false)
    })
  })

  describe('coordinator', () => {
    it('returns undefined if no crop coordinates are set', () => {
      const { cropHelper } = createHelper()

      expect(cropHelper.coordinator).toBeUndefined()
    })

    it('returns initial crop coordinates from props.value', () => {
      const initialCrop: CropAreaCoordinator = [10, 20, 30, 40]
      const { cropHelper } = createHelper({
        value: {
          id: '1',
          name: 'photo.png',
          crop: initialCrop
        }
      })

      expect(cropHelper.coordinator).toEqual(initialCrop)
    })
  })

  describe('updateCoordinator', () => {
    it('sets coordinates to both value and current', () => {
      const { cropHelper } = createHelper()
      const newCrop: CropAreaCoordinator = [12, 24, 36, 48]

      cropHelper.updateCoordinator(newCrop)

      expect(cropHelper.valueRef.value).toEqual(newCrop)
      expect(cropHelper.currentRef.value).toEqual(newCrop)
    })

    it('defaults to props.value.crop when called without arguments', () => {
      const initialCrop: CropAreaCoordinator = [1, 2, 3, 4]
      const { cropHelper } = createHelper({
        value: {
          id: '1',
          name: 'photo.png',
          crop: initialCrop
        }
      })

      cropHelper.updateCoordinator([10, 20, 30, 40])
      cropHelper.updateCoordinator()

      expect(cropHelper.valueRef.value).toEqual(initialCrop)
      expect(cropHelper.currentRef.value).toEqual(initialCrop)
    })
  })

  describe('onResize and reset', () => {
    it('updates current coordinates on onResize', () => {
      const initialCrop: CropAreaCoordinator = [0, 10, 20, 30]
      const { cropHelper } = createHelper({
        value: {
          id: '1',
          name: 'photo.png',
          crop: initialCrop
        }
      })

      const newCoordinates: CropAreaCoordinator = [15, 25, 35, 45]
      const resizeParameters: CropAreaEventParameters = {
        coordinator: newCoordinates
      } as unknown as CropAreaEventParameters

      cropHelper.onResize(resizeParameters)
      expect(cropHelper.currentRef.value).toEqual(newCoordinates)
      expect(cropHelper.valueRef.value).toEqual(initialCrop)
    })

    it('resets current coordinates back to saved value', () => {
      const initialCrop: CropAreaCoordinator = [0, 10, 20, 30]
      const { cropHelper } = createHelper({
        value: {
          id: '1',
          name: 'photo.png',
          crop: initialCrop
        }
      })

      const resizeParameters: CropAreaEventParameters = {
        coordinator: [50, 60, 70, 80]
      } as unknown as CropAreaEventParameters

      cropHelper.onResize(resizeParameters)
      expect(cropHelper.currentRef.value).toEqual([50, 60, 70, 80])

      cropHelper.callReset()
      expect(cropHelper.currentRef.value).toEqual(initialCrop)
    })
  })

  describe('onSave', () => {
    it('updates value and coordinator with updated coordinates', () => {
      const mockFile = new File([''], 'photo.png', { type: 'image/png' })
      const { cropHelper } = createHelper({
        crop: true,
        file: mockFile
      })

      const newCoordinates: CropAreaCoordinator = [5, 10, 15, 20]
      const resizeParameters: CropAreaEventParameters = {
        coordinator: newCoordinates
      } as unknown as CropAreaEventParameters

      cropHelper.onResize(resizeParameters)
      cropHelper.callOnSave()

      expect(cropHelper.valueRef.value).toEqual(newCoordinates)
      expect(cropHelper.coordinator).toEqual(newCoordinates)
    })

    it('invokes optional onCrop callback after saving coordinates', () => {
      let called = 0
      const text = new TextInclude({} as InputFileItemPropsBasic)
      const cropHelper = new TestInputFileItemCrop({ crop: true }, () => text, () => {
        called += 1
      })

      cropHelper.onResize({ coordinator: [10, 10, 10, 10] } as unknown as CropAreaEventParameters)
      cropHelper.callOnSave()

      expect(called).toBe(1)
    })

    it('clones crop coordinate tuples to prevent external mutation of saved state', () => {
      const externalCrop: CropAreaCoordinator = [1, 2, 3, 4]
      const { cropHelper } = createHelper({
        crop: true,
        value: { name: 'photo.png', crop: externalCrop }
      })

      externalCrop[0] = 99
      expect(cropHelper.coordinator).toEqual([1, 2, 3, 4])

      const resizedCrop: CropAreaCoordinator = [10, 20, 30, 40]
      cropHelper.onResize({ direction: 'center', value: 10, coordinator: resizedCrop })
      cropHelper.callOnSave()
      resizedCrop[0] = 77
      expect(cropHelper.coordinator).toEqual([10, 20, 30, 40])
    })
  })

  describe('dialog', () => {
    it('returns dialog configuration object', () => {
      const { cropHelper } = createHelper()
      const dialogConfig = cropHelper.dialog

      expect(dialogConfig).toBeDefined()
      expect(dialogConfig?.closeButton).toBe(true)
      expect(dialogConfig?.clickOkAndClose).toBe(true)
      expect(typeof dialogConfig?.beforeOpening).toBe('function')
      expect(dialogConfig?.beforeOpening?.()).toBe(true)
      expect(typeof dialogConfig?.onOk).toBe('function')
    })
  })
})
