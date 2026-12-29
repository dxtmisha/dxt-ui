import type { Ref } from 'vue'
import {
  type ConstrBind,
  type ConstrEmit,
  type ConstrItems,
  type DesignComponents,
  DesignLogicAbstract,
  type DesignName
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { ModelInclude } from '../../classes/ModelInclude'
import { TextInclude } from '../../classes/TextInclude'
import { CarouselInclude } from '../Carousel'
import { CollageBarInclude } from '../CollageBar'
import { GalleryThumbnailsInclude } from '../GalleryThumbnails'
import { ImageZoomInclude } from '../ImageZoom'
import { WindowInclude } from '../Window'
import { GalleryControl } from './GalleryControl'
import { GalleryFile } from './GalleryFile'
import { GalleryInterface } from './GalleryInterface'
import { GalleryNavigation } from './GalleryNavigation'
import { GalleryOpen } from './GalleryOpen'
import { GallerySelected } from './GallerySelected'
import { GallerySwipe } from './GallerySwipe'
import { GalleryZoom } from './GalleryZoom'

import type { GalleryItem, GallerySlide } from './basicTypes'
import type { GalleryProps } from './props'
import type {
  GalleryComponents,
  GalleryEmits,
  GallerySlots
} from './types'

/** Gallery dependency constructors type / Тип конструкторов зависимостей Gallery */
export type GalleryConstructors = {
  /** Carousel inclusion constructor / Конструктор включения Carousel */
  carousel: typeof CarouselInclude
  /** Bottom bar inclusion constructor / Конструктор включения нижней панели */
  collageBar: typeof CollageBarInclude
  /** Keyboard control constructor / Конструктор клавиатурного управления */
  control: typeof GalleryControl
  /** Thumbnail strip inclusion constructor / Конструктор включения ленты миниатюр */
  galleryThumbnails: typeof GalleryThumbnailsInclude
  /** Zoomable image inclusion constructor / Конструктор включения масштабируемого изображения */
  imageZoom: typeof ImageZoomInclude
  /** Interface visibility constructor / Конструктор видимости интерфейса */
  interfaceState: typeof GalleryInterface
  /** Open state model synchronization constructor / Конструктор синхронизации модели открытия */
  modelOpen: typeof ModelInclude<boolean>
  /** Selection model synchronization constructor / Конструктор синхронизации модели выбора */
  modelSelected: typeof ModelInclude<number>
  /** Toolbar buttons constructor / Конструктор кнопок панели */
  navigation: typeof GalleryNavigation
  /** Open state constructor / Конструктор состояния открытия */
  open: typeof GalleryOpen
  /** Selection constructor / Конструктор выбора */
  selected: typeof GallerySelected
  /** Arrow swipe constructor / Конструктор свайпа по стрелкам */
  swipe: typeof GallerySwipe
  /** Localized text constructor / Конструктор локализованных текстов */
  text: typeof TextInclude
  /** Window inclusion constructor / Конструктор включения окна */
  window: typeof WindowInclude
  /** Zoom state constructor / Конструктор состояния масштаба */
  zoom: typeof GalleryZoom
}

/**
 * Base class for working with the Gallery component.
 *
 * Базовый класс для работы с компонентом Gallery.
 */
export class Gallery extends DesignLogicAbstract<
  HTMLDivElement,
  GalleryComponents,
  GalleryEmits,
  GallerySlots,
  GalleryProps,
  GalleryConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<GalleryConstructors> = {
    carousel: {
      item: CarouselInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({
          'selected': this.i('selected').get(),
          'loop': this.props.loop,
          'showArrows': this.props.showArrows,
          'showPagination': false,
          'buttonPreviousAttrs': { ...this.i('swipe').getBinds(), 'data-gallery-interface': 'previous' },
          'buttonNextAttrs': { ...this.i('swipe').getBinds(), 'data-gallery-interface': 'next' },
          'onUpdate:selected': this.i('selected').set
        })
      ]
    },
    collageBar: {
      item: CollageBarInclude,
      parameters: () => [
        // Only own attributes: `selected` of the gallery must not mark the bar as selected
        () => ({ collageBarAttrs: this.props.collageBarAttrs }),
        this.naming,
        this.components,
        () => ({
          position: 'bottom',
          tag: 'div'
        })
      ]
    },
    control: {
      item: GalleryControl,
      parameters: () => [
        () => this.i('selected'),
        () => this.i('zoom')
      ]
    },
    galleryThumbnails: {
      item: GalleryThumbnailsInclude,
      canCreate: () => this.isThumbnails(),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({
          'list': GalleryFile.getThumbnails(this.props.list),
          'selected': this.i('selected').get(),
          'onUpdate:selected': this.i('selected').set
        })
      ]
    },
    imageZoom: {
      item: ImageZoomInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({
          maxZoom: this.props.maxZoom,
          zoomStep: this.props.zoomStep,
          showControls: false,
          ...(this.props.showZoomControls === false ? { disabled: true } : {})
        })
      ]
    },
    interfaceState: {
      item: GalleryInterface,
      parameters: () => [
        this.props,
        () => this.i('open').item.value
      ]
    },
    modelOpen: {
      item: ModelInclude<boolean>,
      parameters: () => [
        'open',
        this.emits
      ]
    },
    modelSelected: {
      item: ModelInclude<number>,
      parameters: () => [
        'selected',
        this.emits
      ]
    },
    navigation: {
      item: GalleryNavigation,
      parameters: () => [
        this.props,
        () => this.i('interfaceState'),
        () => this.i('text'),
        () => this.i('zoom')
      ]
    },
    open: {
      item: GalleryOpen,
      parameters: () => [
        this.props,
        () => this.i('selected'),
        () => this.i('zoom'),
        this.emits
      ]
    },
    selected: {
      item: GallerySelected,
      parameters: () => [
        this.props,
        () => this.i('modelSelected'),
        () => this.i('zoom'),
        this.emits
      ]
    },
    swipe: {
      item: GallerySwipe,
      parameters: () => [
        () => this.i('selected')
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [this.props]
    },
    window: {
      item: WindowInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({
          fullscreen: true,
          open: this.i('open').item.value,
          ariaLabel: this.props.ariaLabel ?? this.i('text').gallery,
          onWindow: this.i('open').onWindow
        }),
        undefined,
        undefined,
        undefined,
        undefined,
        () => this.i('modelOpen')
      ]
    },
    zoom: {
      item: GalleryZoom,
      parameters: () => [
        this.props,
        () => GalleryFile.is(this.getItem()),
        this.emits
      ]
    }
  }

  /**
   * Constructor for Gallery.
   *
   * Конструктор для Gallery.
   * @param props component properties / свойства компонента
   * @param element root element ref / ссылка на корневой элемент
   * @param naming component naming helper / помощник именования компонента
   * @param components connected component registry / реестр подключённых компонентов
   * @param slots named slots registry / реестр именованных слотов
   * @param emits event emitter function / функция отправки событий
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   */
  constructor(
    props: Readonly<GalleryProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<GalleryComponents, GalleryProps>,
    slots?: GallerySlots,
    emits?: ConstrEmit<GalleryEmits>,
    constructors?: Partial<GalleryConstructors>
  ) {
    super(
      props,
      element,
      naming,
      components,
      slots,
      emits,
      constructors
    )

    // External changes of the selection and the open state are watched from mount
    this.i('open')
    this.i('selected')
    this.i('interfaceState')
  }

  /**
   * Checks whether the thumbnail strip has to be shown.
   *
   * Проверяет, нужно ли показывать ленту миниатюр.
   * @returns true if there is more than one image and the strip is enabled / true, если изображений больше одного и лента включена
   */
  isThumbnails(): boolean {
    return this.props.showThumbnails !== false
      && this.i('selected').getTotal() > 1
  }

  /**
   * Returns the selected image.
   *
   * Возвращает выбранное изображение.
   * @returns selected image or undefined / выбранное изображение или undefined
   */
  getItem(): GalleryItem | undefined {
    return this.props.list?.[this.i('selected').get() - 1]
  }

  /**
   * Returns the bindings of a file shown instead of an image.
   *
   * Возвращает привязки файла, показанного вместо изображения.
   * @param item gallery item / элемент галереи
   * @returns file bindings / привязки файла
   */
  getFileBinds(item: GalleryItem): ConstrBind {
    return {
      ...AriaStaticInclude.role('img'),
      ...AriaStaticInclude.label(item.alt ?? GalleryFile.getName(item))
    }
  }

  /**
   * Returns the data of all slides. Images are rendered only for the selected slide and its neighbours.
   *
   * Возвращает данные всех слайдов. Изображения рендерятся только у выбранного слайда и соседних.
   * @returns slide data list / список данных слайдов
   */
  getSlides(): GallerySlide[] {
    const list = this.props.list ?? []
    const selected = this.i('selected').get()
    const total = list.length

    return list.map((item, position) => {
      const index = position + 1
      const distance = Math.abs(index - selected)

      return {
        item,
        index,
        selected: distance === 0,
        near: distance <= 1 || Boolean(this.props.loop && distance === total - 1)
      }
    })
  }

  /**
   * Returns the bindings of a slide.
   *
   * Возвращает привязки слайда.
   * @param slide slide data / данные слайда
   * @returns slide bindings / привязки слайда
   */
  getSlideBinds(slide: GallerySlide): ConstrBind {
    return {
      key: String(slide.item.key ?? `${slide.item.image}-${slide.index}`),
      inert: slide.selected ? undefined : true,
      ...AriaStaticInclude.role('group'),
      ...AriaStaticInclude.label(this.i('text').slide?.replace('[index]', String(slide.index)))
    }
  }

  /**
   * Returns the bindings of the position counter, announced when the image changes.
   *
   * Возвращает привязки счётчика позиции, озвучиваемого при смене изображения.
   * @returns counter bindings / привязки счётчика
   */
  getCounterBinds(): ConstrBind {
    return {
      key: 'counter',
      ...AriaStaticInclude.live('polite')
    }
  }

  /**
   * Returns the text of the position counter.
   *
   * Возвращает текст счётчика позиции.
   * @returns counter text, undefined for an empty list / текст счётчика, undefined для пустого списка
   */
  getCounter(): string | undefined {
    const total = this.i('selected').getTotal()

    if (total === 0) {
      return undefined
    }

    return this.i('text').galleryCounter
      ?.replace('[index]', String(this.i('selected').get()))
      .replace('[count]', String(total))
  }
}
