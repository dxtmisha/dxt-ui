import { computedByLanguage } from '@dxtmisha/functional'
import { GeoIntl, isNumber } from '@dxtmisha/functional-basic'

import type {
  ChartTreemapSimpleItem,
  ChartTreemapSimpleTile
} from './basicTypes'
import type { ChartTreemapSimpleProps } from './props'

/** Internal node used during squarified treemap subdivision / Внутренний узел для алгоритма squarified treemap */
type SquarifiedNode = {
  item: ChartTreemapSimpleItem
  area: number
  originalIndex: number
}

/** Placed rectangle in normalized 0..100 coordinates / Размещённый прямоугольник в координатах 0..100 */
type PlacedRectangle = {
  node: SquarifiedNode
  x: number
  y: number
  width: number
  height: number
}

/**
 * Computes squarified proportional tile rectangles for ChartTreemapSimple.
 * Implements the Bruls-Huizing-van Wijk squarified treemap layout so rectangles stay near-square.
 *
 * Вычисляет пропорциональные прямоугольники для ChartTreemapSimple по алгоритму Squarified Treemap.
 */
export class ChartTreemapSimpleData {
  /** Fallback tonal opacities when no palettes are passed / Запасные прозрачности при отсутствии палитр */
  protected static readonly FALLBACK_OPACITIES = ['1', '0.86', '0.72', '0.6', '0.48', '0.38']

  /**
   * Constructor for ChartTreemapSimpleData.
   *
   * Конструктор для ChartTreemapSimpleData.
   * @param props component properties / свойства компонента
   */
  constructor(
    protected readonly props: Readonly<ChartTreemapSimpleProps>
  ) {}

  /** Computed squarified treemap tiles / Вычисленные прямоугольники treemap */
  readonly tiles = computedByLanguage<ChartTreemapSimpleTile[], ChartTreemapSimpleTile[]>(
    () => {
      const source = (this.props.data ?? [])
        .map((item, originalIndex) => ({ item, originalIndex }))
        .filter(({ item }) => isNumber(item.value) && Number.isFinite(item.value) && item.value > 0)

      if (source.length === 0) {
        return []
      }

      const total = source.reduce((sum, entry) => sum + entry.item.value, 0)

      if (total <= 0) {
        return []
      }

      const nodes: SquarifiedNode[] = source
        .slice()
        .sort((first, second) => second.item.value - first.item.value)
        .map(({ item, originalIndex }) => ({
          item,
          area: (item.value / total) * 10000,
          originalIndex
        }))

      const placed = this.squarify(nodes, 0, 0, 100, 100)
      const palettes = this.props.palettes
      const intl = new GeoIntl()

      return placed.map((entry, index) => {
        const { item } = entry.node
        const percent = Math.round((item.value / total) * 1000) / 10
        const unit = item.unit ?? this.props.unit ?? ''
        const formattedValue = `${intl.number(item.value)}${unit}`
        const percentLabel = `${intl.number(percent)}%`
        const x = this.round(entry.x)
        const y = this.round(entry.y)
        const width = this.round(entry.width)
        const height = this.round(entry.height)
        const palette = item.palette
          ?? (palettes && palettes.length > 0 ? palettes[index % palettes.length] : undefined)
        const opacityFallback = palette
          ? undefined
          : ChartTreemapSimpleData.FALLBACK_OPACITIES[index % ChartTreemapSimpleData.FALLBACK_OPACITIES.length]

        return {
          key: item.key ?? `treemap-tile-${entry.node.originalIndex}`,
          index,
          label: item.label,
          group: item.group,
          value: item.value,
          percent,
          formattedValue,
          percentLabel,
          xPercent: `${x}%`,
          yPercent: `${y}%`,
          widthPercent: `${width}%`,
          heightPercent: `${height}%`,
          isCompactTile: width < 16 || height < 26,
          isMinimalTile: width < 10 || height < 15,
          palette,
          opacityFallback,
          raw: item
        }
      })
    },
    []
  )

  /**
   * Packs descending-area nodes into a bounding box using the squarified treemap heuristic.
   *
   * Раскладывает отсортированные по убыванию узлы в заданный прямоугольник по алгоритму Squarified Treemap.
   * @param nodes sorted nodes / отсортированные узлы
   * @param startX left offset / смещение слева
   * @param startY top offset / смещение сверху
   * @param startWidth bounding width / ширина области
   * @param startHeight bounding height / высота области
   * @returns placed rectangles / размещённые прямоугольники
   */
  protected squarify(
    nodes: SquarifiedNode[],
    startX: number,
    startY: number,
    startWidth: number,
    startHeight: number
  ): PlacedRectangle[] {
    const result: PlacedRectangle[] = []
    let x = startX
    let y = startY
    let width = startWidth
    let height = startHeight
    let cursor = 0

    while (cursor < nodes.length) {
      const shortSide = Math.min(width, height)

      if (shortSide <= 0) {
        break
      }

      const row: SquarifiedNode[] = [nodes[cursor]]
      let rowArea = nodes[cursor].area
      cursor++

      while (cursor < nodes.length) {
        const candidate = nodes[cursor]
        const currentWorst = this.worstAspectRatio(row, rowArea, shortSide)
        const nextWorst = this.worstAspectRatio([...row, candidate], rowArea + candidate.area, shortSide)

        if (nextWorst <= currentWorst) {
          row.push(candidate)
          rowArea += candidate.area
          cursor++
        } else {
          break
        }
      }

      if (width >= height) {
        const stripWidth = height > 0 ? Math.min(width, rowArea / height) : 0
        let offsetY = y

        for (const node of row) {
          const itemHeight = stripWidth > 0 ? node.area / stripWidth : 0
          result.push({
            node,
            x,
            y: offsetY,
            width: stripWidth,
            height: itemHeight
          })
          offsetY += itemHeight
        }

        x += stripWidth
        width = Math.max(0, width - stripWidth)
      } else {
        const stripHeight = width > 0 ? Math.min(height, rowArea / width) : 0
        let offsetX = x

        for (const node of row) {
          const itemWidth = stripHeight > 0 ? node.area / stripHeight : 0
          result.push({
            node,
            x: offsetX,
            y,
            width: itemWidth,
            height: stripHeight
          })
          offsetX += itemWidth
        }

        y += stripHeight
        height = Math.max(0, height - stripHeight)
      }
    }

    return result
  }

  /**
   * Computes the worst aspect ratio among rectangles laid out in a single strip.
   *
   * Вычисляет максимальное (худшее) соотношение сторон прямоугольников в одной полосе.
   * @param row candidate nodes in strip / узлы в полосе
   * @param rowArea combined area of row / суммарная площадь полосы
   * @param sideLength length of strip side / длина стороны полосы
   * @returns worst aspect ratio >= 1 / худшее соотношение сторон
   */
  protected worstAspectRatio(
    row: SquarifiedNode[],
    rowArea: number,
    sideLength: number
  ): number {
    if (row.length === 0 || rowArea <= 0 || sideLength <= 0) {
      return Number.POSITIVE_INFINITY
    }

    const sideSquared = sideLength * sideLength
    const areaSquared = rowArea * rowArea
    let maxArea = row[0].area
    let minArea = row[0].area

    for (let index = 1; index < row.length; index++) {
      if (row[index].area > maxArea) {
        maxArea = row[index].area
      }

      if (row[index].area < minArea) {
        minArea = row[index].area
      }
    }

    return Math.max(
      (sideSquared * maxArea) / areaSquared,
      areaSquared / (sideSquared * minArea)
    )
  }

  /**
   * Rounds percentage coordinates to 4 decimals.
   *
   * Округляет процентные координаты до 4 знаков.
   * @param value numeric value / числовое значение
   * @returns rounded number / округлённое число
   */
  protected round(value: number): number {
    return Math.round(value * 10000) / 10000
  }
}
