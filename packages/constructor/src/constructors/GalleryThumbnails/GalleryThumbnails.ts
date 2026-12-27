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
import { GalleryThumbnailsControl } from './GalleryThumbnailsControl'
import { GalleryThumbnailsSelected } from './GalleryThumbnailsSelected'

import type { GalleryThumbnailsItem, GalleryThumbnailsSlotData } from './basicTypes'
import type { GalleryThumbnailsProps } from './props'
import type {
  GalleryThumbnailsComponents,
  GalleryThumbnailsEmits,
  GalleryThumbnailsSlots
} from './types'

/** GalleryThumbnails dependency constructors type / Тип конструкторов зависимостей GalleryThumbnails */
export type GalleryThumbnailsConstructors = {
  /** Keyboard control constructor / Конструктор клавиатурного управления */
  control: typeof GalleryThumbnailsControl
  /** Selection model synchronization constructor / Конструктор синхронизации модели выбора */
  model: typeof ModelInclude<number>
  /** Selection constructor / Конструктор выбора */
  selected: typeof GalleryThumbnailsSelected
  /** Localized text constructor / Конструктор локализованных текстов */
  text: typeof TextInclude
}

/**
 * Base class for working with the GalleryThumbnails component.
 *
 * Базовый класс для работы с компонентом GalleryThumbnails.
 */
export class GalleryThumbnails extends DesignLogicAbstract<
  HTMLDivElement,
  GalleryThumbnailsComponents,
  GalleryThumbnailsEmits,
  GalleryThumbnailsSlots,
  GalleryThumbnailsProps,
  GalleryThumbnailsConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<GalleryThumbnailsConstructors> = {
    control: {
      item: GalleryThumbnailsControl,
      parameters: () => [
        this.props,
        this.element,
        () => this.i('selected')
      ]
    },
    model: {
      item: ModelInclude<number>,
      parameters: () => [
        'selected',
        this.emits
      ]
    },
    selected: {
      item: GalleryThumbnailsSelected,
      parameters: () => [
        this.props,
        this.element,
        () => this.i('model'),
        this.emits
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [this.props]
    }
  }

  /**
   * Constructor for GalleryThumbnails.
   *
   * Конструктор для GalleryThumbnails.
   * @param props component properties / свойства компонента
   * @param element root element ref / ссылка на корневой элемент
   * @param naming component naming helper / помощник именования компонента
   * @param components connected component registry / реестр подключённых компонентов
   * @param slots named slots registry / реестр именованных слотов
   * @param emits event emitter function / функция отправки событий
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   */
  constructor(
    props: Readonly<GalleryThumbnailsProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<GalleryThumbnailsComponents, GalleryThumbnailsProps>,
    slots?: GalleryThumbnailsSlots,
    emits?: ConstrEmit<GalleryThumbnailsEmits>,
    constructors?: Partial<GalleryThumbnailsConstructors>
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
  }

  /**
   * Returns the root element bindings.
   *
   * Возвращает привязки корневого элемента.
   * @returns root element bindings / привязки корневого элемента
   */
  get binds(): ConstrBind {
    return {
      ...AriaStaticInclude.role('group'),
      ...AriaStaticInclude.label(this.props.ariaLabel ?? this.i('text').thumbnails),
      ...this.i('control').binds
    }
  }

  /**
   * Returns the data of all thumbnails.
   *
   * Возвращает данные всех миниатюр.
   * @returns thumbnail data list / список данных миниатюр
   */
  getList(): GalleryThumbnailsSlotData[] {
    const selected = this.i('selected').get()

    return (this.props.list ?? []).map((item, position) => ({
      item,
      index: position + 1,
      selected: position + 1 === selected
    }))
  }

  /**
   * Returns the bindings of a thumbnail button.
   *
   * Возвращает привязки кнопки миниатюры.
   * @param data thumbnail data / данные миниатюры
   * @returns button bindings / привязки кнопки
   */
  getItemBinds(data: GalleryThumbnailsSlotData): ConstrBind {
    return {
      'key': this.getKey(data.item, data.index),
      'type': 'button',
      'data-index': data.index,
      'tabindex': data.selected || !GalleryThumbnailsControl.is(this.props) ? 0 : -1,
      ...AriaStaticInclude.current(data.selected),
      ...AriaStaticInclude.label(
        data.item.alt ?? this.i('text').slide?.replace('[index]', String(data.index))
      ),
      'onClick': () => this.i('selected').set(data.index)
    }
  }

  /**
   * Returns the render key of a thumbnail.
   *
   * Возвращает ключ рендеринга миниатюры.
   * @param item image data / данные изображения
   * @param index 1-based index / номер, начиная с 1
   * @returns render key / ключ рендеринга
   */
  getKey(item: GalleryThumbnailsItem, index: number): string {
    return String(item.key ?? `${item.image}-${index}`)
  }
}
