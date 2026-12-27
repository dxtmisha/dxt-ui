import { h, mergeProps, type Ref, type VNode } from 'vue'
import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrInstance,
  type ConstrStyles,
  DesignConstructorAbstract,
  hasKey,
  isFunction,
  isString
} from '@dxtmisha/functional'

import type { CarouselConstructors } from './CarouselAbstract'
import type { CarouselSlotDefault, CarouselSlotItem } from './basicTypes'
import type { CarouselProps } from './props'
import type {
  CarouselClasses,
  CarouselComponents,
  CarouselEmits,
  CarouselExpose,
  CarouselSlots
} from './types'

/** Forbidden prototype and reserved carousel slot keys for dynamic item.index slots / Запрещённые ключи прототипа и системных слотов для динамических слотов item.index */
const FORBIDDEN_SLOT_KEYS: ReadonlySet<string> = /* #__PURE__ */ new Set([
  '__proto__',
  'constructor',
  'prototype',
  'default',
  'item',
  'previous',
  'next',
  'autoplay',
  'pagination'
])

/** Structural contract for carousel orchestrators consumed by CarouselDesignAbstract / Структурный контракт оркестратора карусели */
export interface CarouselDesignLogic {
  /** Ref bound to the scrollable track element / Ссылка на прокручиваемый элемент дорожки */
  readonly trackElement: Ref<HTMLDivElement | undefined>
  /** Track attributes and event bindings / Атрибуты и привязки дорожки */
  readonly trackBinds: ConstrBind
  /** Root container bindings / Привязки корневого контейнера */
  readonly binds: ConstrBind
  /** Internal dynamic root classes / Внутренние динамические классы корня */
  readonly classes: ConstrClassObject
  /** Dynamic inline styles / Динамические inline-стили */
  readonly styles: ConstrStyles
  /** Root HTML tag / Корневой HTML-тег */
  readonly tag: string
  /** Exposed imperative API / Экспортируемое императивное API */
  readonly expose: CarouselExpose
  /** Default slot data / Данные слота по умолчанию */
  readonly slotData: CarouselSlotDefault
  /** Checks whether pagination should render / Проверяет видимость пагинации */
  isShowPagination(): boolean
  /** Returns pagination stop count / Возвращает число остановок пагинации */
  getPaginationCount(): number
  /** Returns active pagination index / Возвращает активный индекс пагинации */
  getPaginationSelected(): number
  /** Handles pagination stop selection / Обрабатывает выбор остановки пагинации */
  readonly onPaginationSelect: (index: number) => void
  /** Resolves a dependency instance lazily / Лениво получает экземпляр зависимости */
  i<K extends keyof CarouselConstructors & string>(name: K): ConstrInstance<CarouselConstructors, K>
  /** Invokes a callback on a dependency if allowed / Вызывает колбэк на зависимости при разрешении */
  callInstance<K extends keyof CarouselConstructors & string, R>(
    name: K,
    callback: (instance: ConstrInstance<CarouselConstructors, K>) => R,
    defaultValue?: R | (() => R)
  ): R | undefined
  /** Invokes a boolean callback on a dependency if allowed / Вызывает булев колбэк на зависимости при разрешении */
  callInstanceBoolean<K extends keyof CarouselConstructors & string>(
    name: K,
    callback: (instance: ConstrInstance<CarouselConstructors, K>) => boolean
  ): boolean
}

/**
 * Abstract design rendering and composition class shared by CarouselDesign and CarouselMultipleDesign.
 *
 * Абстрактный базовый класс рендеринга и композиции для CarouselDesign и CarouselMultipleDesign.
 */
export abstract class CarouselDesignAbstract<
  COMP extends CarouselComponents,
  EXPOSE extends CarouselExpose,
  CLASSES extends CarouselClasses,
  P extends CarouselProps
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    CarouselEmits,
    EXPOSE,
    CarouselSlots,
    CLASSES,
    P
  > {
  /** Carousel logic orchestrator / Оркестратор логики карусели */
  protected abstract readonly item: CarouselDesignLogic

  /**
   * Renders the autoplay play/pause toggle control.
   *
   * Рендерит кнопку управления автовоспроизведением.
   * @returns autoplay control VNodes / VNode кнопки автовоспроизведения
   */
  readonly renderAutoplay = (): VNode[] => {
    const navigation = this.item.i('navigation')

    if (!navigation.isShowAutoplay()) {
      return []
    }

    const binds = navigation.getAutoplayBinds()
    const slot = this.initSlot('autoplay', undefined, {
      playing: this.item.callInstanceBoolean('autoplay', item => item.isPlaying.value),
      onClick: () => this.item.callInstance('autoplay', item => item.toggle())
    })

    if (slot) {
      return [
        h('div', { key: 'autoplay', class: this.classes?.value.autoplay }, [slot])
      ]
    }

    return this.components?.render(
      'button',
      mergeProps(
        binds,
        { class: this.classes?.value.autoplay }
      ),
      undefined,
      'autoplay'
    ) ?? []
  }

  /**
   * Renders the navigation controls bar when arrows are placed outside in top or bottom modes.
   *
   * Рендерит панель кнопок навигации при расположении стрелок сверху или снизу.
   * @returns controls VNodes / VNode панели управления
   */
  readonly renderControls = (): VNode[] => {
    const children = [
      ...this.renderPrevious(),
      ...this.renderAutoplay(),
      ...this.renderNext()
    ]

    if (children.length === 0) {
      return []
    }

    return [
      h(
        'div',
        {
          key: 'controls',
          class: this.classes?.value.controls
        },
        children
      )
    ]
  }

  /**
   * Renders the next navigation control button.
   *
   * Рендерит кнопку перехода «Вперёд».
   * @returns next control VNodes / VNode кнопки «Вперёд»
   */
  readonly renderNext = (): VNode[] => {
    const navigation = this.item.i('navigation')

    if (!navigation.isShowNext()) {
      return []
    }

    const track = this.item.i('track')
    const slot = this.initSlot('next', undefined, {
      disabled: navigation.isDisabledNext(),
      isStart: track.isStart.value,
      isEnd: track.isEnd.value,
      onClick: () => {
        this.item.i('selected').next()
        this.item.callInstance('autoplay', item => item.onInteraction())
      }
    })

    if (slot) {
      return [
        h('div', { key: 'next', class: this.classes?.value.next }, [slot])
      ]
    }

    return this.components?.render(
      'button',
      mergeProps(
        navigation.getNextBinds(),
        { class: this.classes?.value.next }
      ),
      undefined,
      'next'
    ) ?? []
  }

  /**
   * Renders the pagination indicator block.
   *
   * Рендерит блок индикаторов пагинации.
   * @returns pagination VNodes / VNode блока пагинации
   */
  readonly renderPagination = (): VNode[] => {
    if (!this.item.isShowPagination()) {
      return []
    }

    const count = this.item.getPaginationCount()
    const selected = this.item.getPaginationSelected()

    const slot = this.initSlot('pagination', undefined, {
      selected,
      count,
      set: this.item.onPaginationSelect
    })

    if (slot) {
      return [
        h('div', { key: 'pagination', class: this.classes?.value.pagination }, [slot])
      ]
    }

    return this.item.callInstance(
      'carouselPagination',
      item => item.render(undefined, {
        count,
        selected,
        'class': this.classes?.value.pagination,
        'onUpdate:selected': this.item.onPaginationSelect
      }),
      []
    ) ?? []
  }

  /**
   * Renders the previous navigation control button.
   *
   * Рендерит кнопку перехода «Назад».
   * @returns previous control VNodes / VNode кнопки «Назад»
   */
  readonly renderPrevious = (): VNode[] => {
    const navigation = this.item.i('navigation')

    if (!navigation.isShowPrevious()) {
      return []
    }

    const track = this.item.i('track')
    const slot = this.initSlot('previous', undefined, {
      disabled: navigation.isDisabledPrevious(),
      isStart: track.isStart.value,
      isEnd: track.isEnd.value,
      onClick: () => {
        this.item.i('selected').previous()
        this.item.callInstance('autoplay', item => item.onInteraction())
      }
    })

    if (slot) {
      return [
        h('div', { key: 'previous', class: this.classes?.value.previous }, [slot])
      ]
    }

    return this.components?.render(
      'button',
      mergeProps(
        navigation.getPreviousBinds(),
        { class: this.classes?.value.previous }
      ),
      undefined,
      'previous'
    ) ?? []
  }

  /**
   * Renders the native CSS Scroll-Snap track element.
   *
   * Рендерит нативный элемент дорожки CSS Scroll-Snap.
   * @returns track VNode / VNode дорожки
   */
  readonly renderTrack = (): VNode => {
    return h(
      'div',
      mergeProps(
        this.item.trackBinds,
        {
          key: 'track',
          ref: this.item.trackElement,
          class: this.classes?.value.track
        }
      ),
      this.renderTrackItems()
    )
  }

  /**
   * Renders slide children from `props.list` and/or the default slot.
   *
   * Рендерит элементы слайдов из `props.list` и/или слота по умолчанию.
   * @returns array of slide VNodes / массив VNode слайдов
   */
  readonly renderTrackItems = (): VNode[] => {
    const children: VNode[] = []
    const list = this.props.list

    if (list && list.length > 0) {
      const selected = this.item.i('selected').get()
      const total = list.length
      const itemSlot = this.slots?.item

      list.forEach((slideItem, index) => {
        const namedSlot = this.getItemNamedSlot(slideItem.index)
        const activeSlot = namedSlot ?? itemSlot
        let renderSlideItem = slideItem

        if (activeSlot) {
          const { image: _ignoredImage, imageAttrs: _ignoredImageAttrs, ...restItem } = slideItem
          renderSlideItem = restItem
        }

        const nodes = this.item.callInstance(
          'carouselItem',
          include => include.renderItem(
            renderSlideItem,
            index,
            total,
            selected === index + 1,
            activeSlot
              ? {
                  default: slotProps => activeSlot({
                    ...slotProps,
                    item: slideItem,
                    index
                  })
                }
              : undefined
          ),
          []
        )

        if (nodes) {
          children.push(...nodes)
        }
      })
    }

    this.initSlot('default', children, this.item.slotData)

    return children
  }

  /**
   * Renders the viewport container wrapping the track and inline/overlay controls.
   *
   * Рендерит контейнер области просмотра с дорожкой и встроенными элементами управления.
   * @returns viewport VNode / VNode области просмотра
   */
  readonly renderViewport = (): VNode => {
    const arrowsPosition = this.props.arrowsPosition ?? 'inside'
    const isGrouped = arrowsPosition === 'top' || arrowsPosition === 'bottom'
    const paginationPosition = this.props.paginationPosition ?? 'outside'

    const children: VNode[] = []

    if (!isGrouped) {
      children.push(...this.renderPrevious())
    }

    children.push(this.renderTrack())

    if (!isGrouped) {
      children.push(...this.renderNext())
      children.push(...this.renderAutoplay())
    }

    if (paginationPosition === 'inside') {
      children.push(...this.renderPagination())
    }

    return h(
      'div',
      {
        key: 'viewport',
        class: this.classes?.value.viewport
      },
      children
    )
  }

  /**
   * Resolves an optional named slot matching slideItem.index with prototype-pollution protection.
   *
   * Находит необязательный именованный слот по полю slideItem.index с защитой от prototype pollution.
   * @param slotName candidate slot name from item.index / имя слота из item.index
   * @returns slot render function or undefined / функция рендеринга слота или undefined
   */
  protected getItemNamedSlot(
    slotName?: string
  ): ((props: CarouselSlotItem) => unknown) | undefined {
    if (
      !this.slots
      || !isString(slotName)
      || !slotName
      || FORBIDDEN_SLOT_KEYS.has(slotName)
      || !hasKey(this.slots, slotName)
    ) {
      return undefined
    }

    const candidate = this.slots[slotName]
    return isFunction(candidate)
      ? candidate as (props: CarouselSlotItem) => unknown
      : undefined
  }

  /**
   * Initialization of all the necessary properties for work.
   *
   * Инициализация всех необходимых свойств для работы.
   * @returns exposed properties / открытые свойства
   */
  protected initExpose(): EXPOSE {
    return this.item.expose as EXPOSE
  }

  /**
   * Refinement of the received list of styles.
   *
   * Доработка полученного списка стилей.
   * @returns list of styles / список стилей
   */
  protected initStyles(): ConstrStyles {
    return {
      ...this.item.styles
    }
  }

  /**
   * A method for rendering the carousel root element.
   *
   * Метод для рендеринга корневого элемента карусели.
   * @returns virtual node of the root element / виртуальный узел корневого элемента
   */
  protected initRender(): VNode {
    const arrowsPosition = this.props.arrowsPosition ?? 'inside'
    const paginationPosition = this.props.paginationPosition ?? 'outside'
    const children: VNode[] = []

    if (arrowsPosition === 'top') {
      children.push(...this.renderControls())
    }

    if (paginationPosition === 'top') {
      children.push(...this.renderPagination())
    }

    children.push(this.renderViewport())

    if (arrowsPosition === 'bottom') {
      children.push(...this.renderControls())
    }

    if (paginationPosition === 'outside') {
      children.push(...this.renderPagination())
    }

    return h(
      this.item.tag,
      mergeProps(
        this.getAttrs(),
        this.item.binds,
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      ),
      children
    )
  }
}
