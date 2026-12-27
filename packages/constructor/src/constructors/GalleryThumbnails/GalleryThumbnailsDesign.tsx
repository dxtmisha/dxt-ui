import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { GalleryThumbnails } from './GalleryThumbnails'

import type { GalleryThumbnailsSlotData } from './basicTypes'
import {
  type GalleryThumbnailsPropsBasic
} from './props'
import {
  type GalleryThumbnailsClasses,
  type GalleryThumbnailsComponents,
  type GalleryThumbnailsEmits,
  type GalleryThumbnailsExpose,
  type GalleryThumbnailsSlots
} from './types'

/**
 * GalleryThumbnailsDesign rendering and composition class.
 *
 * Класс рендеринга и композиции GalleryThumbnailsDesign.
 */
export class GalleryThumbnailsDesign<
  COMP extends GalleryThumbnailsComponents,
  EXPOSE extends GalleryThumbnailsExpose,
  CLASSES extends GalleryThumbnailsClasses,
  P extends GalleryThumbnailsPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    GalleryThumbnailsEmits,
    EXPOSE,
    GalleryThumbnailsSlots,
    CLASSES,
    P
  > {
  /** GalleryThumbnails logic constructor / Логический конструктор GalleryThumbnails */
  protected readonly item: GalleryThumbnails

  /**
   * Constructor for creating a GalleryThumbnailsDesign instance.
   *
   * Конструктор для создания экземпляра GalleryThumbnailsDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, GalleryThumbnailsEmits, P>,
    ItemConstructor: typeof GalleryThumbnails = GalleryThumbnails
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
   * Renders one thumbnail button.
   *
   * Рендерит одну кнопку миниатюры.
   * @param data thumbnail data / данные миниатюры
   * @returns button VNode / VNode кнопки
   */
  readonly renderItem = (data: GalleryThumbnailsSlotData): VNode => {
    const slot = this.initSlot('item', undefined, data)

    return h(
      'button',
      mergeProps(this.item.getItemBinds(data), { class: this.classes?.value.item }),
      slot ? [slot] : this.renderImage(data)
    )
  }

  /**
   * Renders the preview image of a thumbnail.
   *
   * Рендерит изображение превью миниатюры.
   * @param data thumbnail data / данные миниатюры
   * @returns image VNodes / VNode изображения
   */
  readonly renderImage = (data: GalleryThumbnailsSlotData): VNode[] => {
    return this.components?.render(
      'image',
      mergeProps(
        {
          value: data.item.thumbnail ?? data.item.image,
          tagImg: true,
          size: 'cover',
          lazy: true,
          alt: '',
          class: this.classes?.value.image
        },
        (this.props.imageAttrs ?? {}) as Record<string, unknown>
      ),
      undefined,
      this.item.getKey(data.item, data.index)
    ) ?? []
  }

  /**
   * Initialization of all the necessary properties for work.
   *
   * Инициализация всех необходимых свойств для работы.
   * @returns exposed properties / открытые свойства
   */
  protected initExpose(): EXPOSE {
    return {
      getSelected: (): number => this.item.i('selected').get(),
      setSelected: (selected: number): void => this.item.i('selected').set(selected)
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
        item: this.naming.getSubClass('item'),
        image: this.naming.getSubClass('image')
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
   * @returns virtual node of the root element / виртуальный узел корневого элемента
   */
  protected initRender(): VNode {
    return h(
      'div',
      mergeProps(
        this.getAttrs(),
        this.item.binds,
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      ),
      this.item.getList().map(this.renderItem)
    )
  }
}
