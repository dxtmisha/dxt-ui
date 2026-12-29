// @vitest-environment jsdom
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { ErrorCenter } from '../ErrorCenter'
import { Geo } from '../Geo'
import { GeoList } from '../GeoList'
import { GeoUnit } from '../GeoUnit'

describe('GeoUnit', () => {
  beforeEach(() => {
    ErrorCenter.setIsConsole(false)
    Geo.set('en-US')
  })

  it('should return cached instances via getInstance and constructor and expose getLocation()', () => {
    const firstInstance = GeoUnit.getInstance('en-US')
    const secondInstance = GeoUnit.getInstance('en-US')
    const thirdInstance = new GeoUnit('en-US')

    expect(firstInstance).toBe(secondInstance)
    expect(firstInstance).toBe(thirdInstance)
    expect(firstInstance.getLocation()).toBe('en-US')

    const frenchInstance = GeoUnit.getInstance('fr-FR')
    expect(frenchInstance.getLocation()).toBe('fr-FR')

    expect(GeoUnit.getInstance('toString')).toBe(firstInstance)
  })

  it('should format all metric units without conversion for metric countries (ru-RU)', () => {
    Geo.set('ru-RU')
    const geoUnit = new GeoUnit('ru-RU')

    expect(geoUnit.millimeter(10)).toContain('10')
    expect(geoUnit.centimeter(10)).toContain('10')
    expect(geoUnit.meter(10)).toContain('10')
    expect(geoUnit.kilometer(10)).toContain('10')
    expect(geoUnit.squareMeter(10)).toContain('10')
    expect(geoUnit.hectare(10)).toContain('10')
    expect(geoUnit.gram(1000)).toContain('1\u00A0000')
    expect(geoUnit.kilogram(10)).toContain('10')
    expect(geoUnit.tonne(10)).toContain('10')
    expect(geoUnit.milliliter(10)).toContain('10')
    expect(geoUnit.liter(10)).toContain('10')
    expect(geoUnit.celsius(0)).toContain('0')
    expect(geoUnit.kilometerPerHour(100)).toContain('100')
  })

  it('should convert and format distance, area, weight, volume, temperature, and speed units for non-metric countries (en-US)', () => {
    Geo.set('en-US')
    const geoUnit = new GeoUnit('en-US')

    // Distance
    expect(geoUnit.millimeter(100)).toContain('3.937')
    expect(geoUnit.millimeter(100)).toContain('in')

    expect(geoUnit.centimeter(10)).toContain('3.937')
    expect(geoUnit.centimeter(10)).toContain('in')

    expect(geoUnit.meter(100)).toContain('328.084')
    expect(geoUnit.meter(100)).toContain('ft')

    expect(geoUnit.kilometer(100)).toContain('62.137')
    expect(geoUnit.kilometer(100)).toContain('mi')

    // Area
    expect(geoUnit.squareMeter(10)).toContain('107.639')

    expect(geoUnit.hectare(10)).toContain('24.711')
    expect(geoUnit.hectare(10)).toContain('ac')

    // Weight
    expect(geoUnit.gram(1000)).toContain('35.274')
    expect(geoUnit.gram(1000)).toContain('oz')

    expect(geoUnit.kilogram(10)).toContain('22.046')
    expect(geoUnit.kilogram(10)).toContain('lb')

    expect(geoUnit.tonne(10)).toContain('11.023')

    // Volume
    expect(geoUnit.milliliter(100)).toContain('3.381')
    expect(geoUnit.milliliter(100)).toContain('fl oz')

    expect(geoUnit.liter(10)).toContain('2.642')
    expect(geoUnit.liter(10)).toContain('gal')

    // Temperature
    expect(geoUnit.celsius(0)).toContain('32')
    expect(geoUnit.celsius(0)).toContain('F')

    // Speed
    expect(geoUnit.kilometerPerHour(100)).toContain('62.137')
    expect(geoUnit.kilometerPerHour(100)).toContain('mph')
  })

  it('should format all supported units via the general format() method and fallback for unknown units', () => {
    Geo.set('en-US')
    const geoUnit = new GeoUnit('en-US')

    expect(geoUnit.format(100, 'millimeter')).toContain('in')
    expect(geoUnit.format(10, 'centimeter')).toContain('in')
    expect(geoUnit.format(100, 'meter')).toContain('ft')
    expect(geoUnit.format(100, 'kilometer')).toContain('mi')
    expect(geoUnit.format(10, 'square-meter')).toContain('107.639')
    expect(geoUnit.format(10, 'hectare')).toContain('ac')
    expect(geoUnit.format(1000, 'gram')).toContain('oz')
    expect(geoUnit.format(10, 'kilogram')).toContain('lb')
    expect(geoUnit.format(10, 'tonne')).toContain('11.023')
    expect(geoUnit.format(100, 'milliliter')).toContain('fl oz')
    expect(geoUnit.format(10, 'liter')).toContain('gal')
    expect(geoUnit.format(0, 'celsius')).toContain('32')
    expect(geoUnit.format(100, 'kilometer-per-hour')).toContain('mph')

    // Fallback for unknown unit
    expect(geoUnit.format(100, 'unknown-unit')).toBe('100')
  })

  it('should keep the converted unit while applying display options', () => {
    const geoUnit = new GeoUnit('en-US')

    expect(geoUnit.meter(1, { unit: 'meter' })).toBe('3.281 ft')
    expect(geoUnit.meter(1, { style: 'percent' })).toBe('3.281 ft')
    expect(geoUnit.meter(1, { maximumFractionDigits: 1, unitDisplay: 'long' })).toBe('3.3 feet')
    expect(geoUnit.squareMeter(10, { style: 'percent', maximumFractionDigits: 1 })).toBe('107.6 sq ft')
  })

  it('should keep the source unit when the configured conversion is unavailable', () => {
    Geo.add('GB', { unit: { meter: 'yard' } })

    try {
      expect(new GeoUnit('en-GB').meter(1)).toBe('1 m')
    } finally {
      GeoList.reset()
    }
  })

  it('should format area and tonnes without sending errors for text fallback units', () => {
    const callback = vi.fn()
    ErrorCenter.addCallback(callback)

    try {
      const imperial = new GeoUnit('en-US')
      const metric = new GeoUnit('ru-RU')

      expect(imperial.squareMeter(10)).toBe('107.639 sq ft')
      expect(imperial.tonne(10)).toBe('11.023 tn')
      expect(metric.squareMeter(1)).toBe('1 m²')
      expect(metric.squareMeter(1.5)).toBe('1,5 m²')
      expect(metric.tonne(1)).toBe('1 t')
      expect(metric.tonne(10)).toBe('10 t')
      expect(callback).not.toHaveBeenCalled()
    } finally {
      ErrorCenter.removeCallback(callback)
    }
  })

  it('should convert values to raw numbers via toNumber() for metric, non-metric, and unknown units', () => {
    const metric = new GeoUnit('ru-RU')
    const imperial = new GeoUnit('en-US')

    expect(metric.toNumber(10, 'kilometer')).toBe(10)
    expect(metric.toNumber('25', 'celsius')).toBe(25)

    expect(imperial.toNumber(100, 'millimeter')).toBeCloseTo(3.937007874)
    expect(imperial.toNumber(10, 'centimeter')).toBeCloseTo(3.937007874)
    expect(imperial.toNumber(100, 'meter')).toBeCloseTo(328.0839895)
    expect(imperial.toNumber(10, 'kilometer')).toBeCloseTo(6.21371192)
    expect(imperial.toNumber(10, 'square-meter')).toBeCloseTo(107.63910417)
    expect(imperial.toNumber(10, 'hectare')).toBeCloseTo(24.710538147)
    expect(imperial.toNumber(1000, 'gram')).toBeCloseTo(35.27396195)
    expect(imperial.toNumber(10, 'kilogram')).toBeCloseTo(22.046226218)
    expect(imperial.toNumber(10, 'tonne')).toBeCloseTo(11.023113109)
    expect(imperial.toNumber(100, 'milliliter')).toBeCloseTo(3.38140227)
    expect(imperial.toNumber(10, 'liter')).toBeCloseTo(2.641720524)
    expect(imperial.toNumber(0, 'celsius')).toBe(32)
    expect(imperial.toNumber('100', 'kilometer-per-hour')).toBeCloseTo(62.1371192)

    expect(imperial.toNumber('42.5', 'unknown-unit')).toBe(42.5)
  })

  it('should convert values to raw numbers via unit-specific *Number() methods', () => {
    const metric = new GeoUnit('ru-RU')
    const imperial = new GeoUnit('en-US')

    expect(metric.kilometerNumber(10)).toBe(10)
    expect(metric.celsiusNumber(25)).toBe(25)

    expect(imperial.millimeterNumber(100)).toBeCloseTo(3.937007874)
    expect(imperial.centimeterNumber(10)).toBeCloseTo(3.937007874)
    expect(imperial.meterNumber(100)).toBeCloseTo(328.0839895)
    expect(imperial.kilometerNumber(10)).toBeCloseTo(6.21371192)
    expect(imperial.squareMeterNumber(10)).toBeCloseTo(107.63910417)
    expect(imperial.hectareNumber(10)).toBeCloseTo(24.710538147)
    expect(imperial.gramNumber(1000)).toBeCloseTo(35.27396195)
    expect(imperial.kilogramNumber(10)).toBeCloseTo(22.046226218)
    expect(imperial.tonneNumber(10)).toBeCloseTo(11.023113109)
    expect(imperial.milliliterNumber(100)).toBeCloseTo(3.38140227)
    expect(imperial.literNumber(10)).toBeCloseTo(2.641720524)
    expect(imperial.celsiusNumber(0)).toBe(32)
    expect(imperial.kilometerPerHourNumber(100)).toBeCloseTo(62.1371192)
  })

  it('should return only the localized unit label via unit() without sending errors', () => {
    const callback = vi.fn()
    ErrorCenter.addCallback(callback)

    try {
      const metric = new GeoUnit('ru-RU')
      const imperial = new GeoUnit('en-US')

      expect(metric.unit('meter')).toBe('м')
      expect(metric.unit('kilometer')).toBe('км')
      expect(metric.unit('celsius')).toBe('°C')
      expect(metric.unit('square-meter')).toBe('m²')
      expect(metric.unit('tonne')).toBe('t')

      expect(imperial.unit('millimeter')).toBe('in')
      expect(imperial.unit('centimeter')).toBe('in')
      expect(imperial.unit('meter')).toBe('ft')
      expect(imperial.unit('kilometer')).toBe('mi')
      expect(imperial.unit('square-meter')).toBe('sq ft')
      expect(imperial.unit('hectare')).toBe('ac')
      expect(imperial.unit('gram')).toBe('oz')
      expect(imperial.unit('kilogram')).toBe('lb')
      expect(imperial.unit('tonne')).toBe('tn')
      expect(imperial.unit('milliliter')).toBe('fl oz')
      expect(imperial.unit('liter')).toBe('gal')
      expect(imperial.unit('celsius')).toBe('°F')
      expect(imperial.unit('kilometer-per-hour')).toBe('mph')

      expect(imperial.unit('meter', { unitDisplay: 'long' })).toBe('foot')
      expect(imperial.unit('meter', { unitDisplay: 'long' }, 1)).toBe('feet')
      expect(imperial.unit('meter', { style: 'percent', unit: 'meter' })).toBe('ft')
      expect(imperial.unit('unknown-unit')).toBe('unknown-unit')

      expect(callback).not.toHaveBeenCalled()
    } finally {
      ErrorCenter.removeCallback(callback)
    }
  })

  it('should return the target unit identifier via getTargetUnit()', () => {
    const metric = new GeoUnit('ru-RU')
    const imperial = new GeoUnit('en-US')

    expect(metric.getTargetUnit('kilometer')).toBe('kilometer')
    expect(metric.getTargetUnit('celsius')).toBe('celsius')

    expect(imperial.getTargetUnit('millimeter')).toBe('inch')
    expect(imperial.getTargetUnit('centimeter')).toBe('inch')
    expect(imperial.getTargetUnit('meter')).toBe('foot')
    expect(imperial.getTargetUnit('kilometer')).toBe('mile')
    expect(imperial.getTargetUnit('square-meter')).toBe('square-foot')
    expect(imperial.getTargetUnit('hectare')).toBe('acre')
    expect(imperial.getTargetUnit('gram')).toBe('ounce')
    expect(imperial.getTargetUnit('kilogram')).toBe('pound')
    expect(imperial.getTargetUnit('tonne')).toBe('ton')
    expect(imperial.getTargetUnit('milliliter')).toBe('fluid-ounce')
    expect(imperial.getTargetUnit('liter')).toBe('gallon')
    expect(imperial.getTargetUnit('celsius')).toBe('fahrenheit')
    expect(imperial.getTargetUnit('kilometer-per-hour')).toBe('mile-per-hour')
    expect(imperial.getTargetUnit('unknown-unit')).toBe('unknown-unit')
    expect(imperial.getTargetUnit('toString')).toBe('toString')
  })

  it('should clear and limit cached instances via setMaxItems()', () => {
    try {
      GeoUnit.setMaxItems(1)

      const firstUs = GeoUnit.getInstance('en-US')
      expect(GeoUnit.getInstance('en-US')).toBe(firstUs)

      const firstRu = GeoUnit.getInstance('ru-RU')
      expect(GeoUnit.getInstance('ru-RU')).toBe(firstRu)

      const secondUs = GeoUnit.getInstance('en-US')
      expect(secondUs).not.toBe(firstUs)

      GeoUnit.setMaxItems(0)
      expect(GeoUnit.getInstance('en-US')).not.toBe(secondUs)
    } finally {
      GeoUnit.setMaxItems()
    }
  })
})
