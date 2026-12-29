import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import type { WindowControlItem } from '../Window'
import { Gallery } from './Gallery'
import { GalleryFile } from './GalleryFile'

import type { GalleryItem, GallerySlide } from './basicTypes'
import {
  type GalleryPropsBasic
} from './props'
import {
  type GalleryClasses,
  type GalleryComponents,
  type GalleryEmits,
  type GalleryExpose,
  type GallerySlots
} from './types'

/**
 * GalleryDesign rendering and composition class.
 *
 * Класс рендеринга и композиции GalleryDesign.
 */
export class GalleryDesign<
  COMP extends GalleryComponents,
  EXPOSE extends GalleryExpose,
  CLASSES extends GalleryClasses,
  P extends GalleryPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    GalleryEmits,
    EXPOSE,
    GallerySlots,
    CLASSES,
    P
  > {
  /** Gallery logic constructor / Логический конструктор Gallery */
  protected readonly item: Gallery

  /**
   * Constructor for creating a GalleryDesign instance.
   *
   * Конструктор для создания экземпляра GalleryDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, GalleryEmits, P>,
    ItemConstructor: typeof Gallery = Gallery
  ) {
    super(
      name,
      props,
      options
    )

    this.item = new ItemConstructor(
      this.props,
      this.element,
      this.naming,
      this.components,
      this.slots,
      this.emits
    )
  }

  /**
   * Renders the content of the open window.
   *
   * Рендерит содержимое открытого окна.
   * @param props window slot data / данные слота окна
   * @returns body VNode / VNode содержимого
   */
  readonly renderBody = (props: WindowControlItem): VNode => {
    return h(
      'div',
      mergeProps(
        {
          'key': 'body',
          'class': this.classes?.value.body,
          'data-gallery-body': true,
          'onKeydown': this.item.i('control').onKeydown
        },
        this.item.i('interfaceState').getBinds()
      ),
      [
        this.renderToolbar(props),
        ...this.item.i('carousel').render(
          { default: () => this.item.getSlides().map(this.renderSlide) },
          { class: this.classes?.value.carousel }
        ),
        ...this.renderBar()
      ]
    )
  }

  /**
   * Renders the bar over the bottom of the image: the caption or the `caption` slot and the thumbnails.
   *
   * Рендерит панель поверх низа изображения: подпись или слот `caption` и миниатюры.
   * @returns bar VNodes / VNode панели
   */
  readonly renderBar = (): VNode[] => {
    const item = this.item.getItem()
    const slot = item
      ? this.initSlot('caption', undefined, {
          item,
          index: this.item.i('selected').get()
        })
      : undefined
    const label = slot ? undefined : item?.caption
    const thumbnails = this.renderThumbnails()

    if (!label && !slot && thumbnails.length === 0) {
      return []
    }

    return this.item.i('collageBar').render(
      { body: () => [slot, ...thumbnails] },
      { label, 'class': this.classes?.value.caption, 'data-gallery-interface': 'bottom' },
      () => true
    )
  }

  /**
   * Renders the thumbnail strip.
   *
   * Рендерит ленту миниатюр.
   * @returns strip VNodes / VNode ленты
   */
  readonly renderThumbnails = (): VNode[] => this.item.callInstance(
    'galleryThumbnails',
    item => item.render(
      undefined,
      { class: this.classes?.value.galleryThumbnails },
      () => this.item.isThumbnails()
    ),
    []
  )

  /**
   * Renders one slide with a zoomable image.
   *
   * Рендерит один слайд с масштабируемым изображением.
   * @param slide slide data / данные слайда
   * @returns slide VNode / VNode слайда
   */
  readonly renderSlide = (slide: GallerySlide): VNode => {
    const zoom = this.item.i('zoom')
    const file = GalleryFile.is(slide.item)
    const image = slide.near && !file
      ? this.item.i('imageZoom').render(
          undefined,
          {
            'image': slide.item.image,
            'alt': slide.item.alt,
            'zoom': slide.selected ? zoom.get() : 1,
            'onUpdate:zoom': slide.selected ? zoom.set : undefined
          },
          undefined,
          `imageZoom-${slide.index}`
        )
      : []

    return h(
      'div',
      mergeProps(this.item.getSlideBinds(slide), { class: this.classes?.value.slide }),
      file ? [this.renderFile(slide.item)] : image
    )
  }

  /**
   * Renders the icon of a file in the middle of its slide.
   *
   * Рендерит иконку файла в середине его слайда.
   * @param item gallery item / элемент галереи
   * @returns file VNode / VNode файла
   */
  readonly renderFile = (item: GalleryItem): VNode => {
    return h(
      'div',
      mergeProps(this.item.getFileBinds(item), { key: 'file', class: this.classes?.value.file }),
      this.components?.render('icon', { icon: GalleryFile.getIcon(item) }, undefined, 'file') ?? []
    )
  }

  /**
   * Renders the toolbar with the counter and the buttons.
   *
   * Рендерит панель со счётчиком и кнопками.
   * @param props window slot data / данные слота окна
   * @returns toolbar VNode / VNode панели
   */
  readonly renderToolbar = (props: WindowControlItem): VNode => {
    const navigation = this.item.i('navigation')
    const actions: VNode[] = []

    if (this.props.showZoomControls !== false) {
      actions.push(
        ...this.renderButton('zoomOut', navigation.getZoomOutBinds()),
        ...this.renderButton('zoomReset', navigation.getZoomResetBinds()),
        ...this.renderButton('zoomIn', navigation.getZoomInBinds())
      )
    }

    const current = this.item.getItem()
    const download = GalleryFile.getDownload(current)
      ?? (this.props.showDownload ? current?.image : undefined)

    if (download) {
      actions.push(...this.renderButton('download', navigation.getDownloadBinds(download)))
    }

    if (this.props.showHideButton !== false) {
      actions.push(...this.renderButton('hide', navigation.getHideBinds()))
    }

    actions.push(
      ...this.renderButton('close', navigation.getCloseBinds(props.classesWindow.close))
    )

    return h(
      'div',
      { 'key': 'toolbar', 'class': this.classes?.value.toolbar, 'data-gallery-interface': 'top' },
      [
        h(
          'div',
          mergeProps(this.item.getCounterBinds(), { class: this.classes?.value.counter }),
          this.props.showCounter === false ? undefined : this.item.getCounter()
        ),
        h('div', { key: 'actions', class: this.classes?.value.actions }, actions)
      ]
    )
  }

  /**
   * Initialization of all the necessary properties for work.
   *
   * Инициализация всех необходимых свойств для работы.
   * @returns exposed properties / открытые свойства
   */
  protected initExpose(): EXPOSE {
    return {
      toOpen: (index?: number): void => this.item.i('open').open(index),
      toClose: (): void => this.item.i('open').close(),
      getOpen: (): boolean => this.item.i('open').item.value,
      getSelected: (): number => this.item.i('selected').get(),
      setSelected: (selected: number): void => this.item.i('selected').set(selected),
      next: (): void => this.item.i('selected').next(),
      previous: (): void => this.item.i('selected').previous(),
      zoomIn: (): void => this.item.i('zoom').zoomIn(),
      zoomOut: (): void => this.item.i('zoom').zoomOut(),
      resetZoom: (): void => this.item.i('zoom').reset()
    } as EXPOSE
  }

  /**
   * Improvement of the obtained list of classes.
   *
   * Доработка полученного списка классов.
   * @returns list of classes / список классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: {},
      ...{
        // :classes [!] System label / Системная метка
        window: this.naming.getSubClass('window'),
        body: this.naming.getSubClass('body'),
        toolbar: this.naming.getSubClass('toolbar'),
        counter: this.naming.getSubClass('counter'),
        actions: this.naming.getSubClass('actions'),
        download: this.naming.getSubClass('download'),
        zoomOut: this.naming.getSubClass('zoomOut'),
        zoomReset: this.naming.getSubClass('zoomReset'),
        zoomIn: this.naming.getSubClass('zoomIn'),
        hide: this.naming.getSubClass('hide'),
        close: this.naming.getSubClass('close'),
        carousel: this.naming.getSubClass('carousel'),
        slide: this.naming.getSubClass('slide'),
        file: this.naming.getSubClass('file'),
        imageZoom: this.naming.getSubClass('imageZoom'),
        caption: this.naming.getSubClass('caption'),
        galleryThumbnails: this.naming.getSubClass('galleryThumbnails')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Refinement of the received list of styles.
   *
   * Доработка полученного списка стилей.
   * @returns list of styles / список стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * A method for rendering.
   *
   * Метод для рендеринга.
   * @returns window nodes with the control slot / узлы окна со слотом control
   */
  protected initRender(): VNode[] {
    return this.item.i('window').render(
      {
        control: (props: WindowControlItem) => this.initSlot('control', undefined, {
          ...props,
          openAt: this.item.i('open').open
        }),
        default: this.renderBody
      },
      mergeProps(
        this.getAttrs(),
        {
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      )
    )
  }

  /**
   * Renders one toolbar button.
   *
   * Рендерит одну кнопку панели.
   * @param name button subclass and render key / подкласс и ключ рендеринга кнопки
   * @param binds button bindings / привязки кнопки
   * @returns button VNodes / VNode кнопки
   */
  readonly renderButton = (
    name: 'zoomOut' | 'zoomReset' | 'zoomIn' | 'download' | 'hide' | 'close',
    binds: Record<string, unknown>
  ): VNode[] => {
    return this.components?.render(
      'button',
      mergeProps(binds, { class: this.classes?.value[name] }),
      undefined,
      name
    ) ?? []
  }
}
