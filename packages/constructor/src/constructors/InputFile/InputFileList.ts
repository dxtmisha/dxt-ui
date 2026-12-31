import { mergeProps, type VNode } from 'vue'
import {
  type ConstrBind,
  type DesignComponents,
  type DesignName,
  getObjectNoUndefined,
  type RawSlots
} from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { InputFileItemExpose, InputFileItemPropsBasic, InputFileItemSlots } from '../InputFileItem'
import type { InputFileEvent } from './InputFileEvent'
import type { InputFileFiles } from './InputFileFiles'

import type { ComponentIncludeProps } from '../../types/componentInclude'
import type { FieldFileValue } from '../../types/fieldTypes'
import type { InputFileValueItem } from './basicTypes'
import type { InputFileProps } from './props'
import type { InputFileComponents } from './types'

/**
 * Inclusion class rendering one InputFileItem for every file of InputFile.
 *
 * Класс включения, отрисовывающий по одному InputFileItem на каждый файл InputFile.
 */
export class InputFileList extends ComponentIncludeAbstract<
  InputFileProps,
  InputFileItemPropsBasic,
  InputFileItemExpose,
  InputFileItemSlots
> {
  /** Prevents binding all list items to a single shared element ref / Предотвращает привязку всех элементов списка к одному общему ref */
  protected override readonly hasInitElement: boolean = false

  /** Sub-component name / Название субкомпонента */
  protected override readonly name = 'inputFileItem'

  /** Property name containing shared item attributes / Название свойства с общими атрибутами элементов */
  protected override readonly propsAttrsName = 'inputFileItemAttrs'

  /** Render keys of items without an identifier / Ключи отрисовки элементов без идентификатора */
  protected readonly keys = new WeakMap<InputFileValueItem, string>()

  /** Number of generated render keys / Количество созданных ключей отрисовки */
  protected keyCount: number = 0

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props input data / входные данные
   * @param naming component naming helper / помощник именования компонента
   * @param components object for working with components / объект для работы с компонентами
   * @param event user action handler getter / геттер обработчика действий пользователя
   * @param files file list manager getter / геттер менеджера списка файлов
   */
  constructor(
    props: ComponentIncludeProps<InputFileProps>,
    naming: DesignName,
    components: DesignComponents<InputFileComponents, InputFileProps> | undefined,
    protected readonly event: () => InputFileEvent,
    protected readonly files: () => InputFileFiles
  ) {
    super(props, naming, components)
  }

  /**
   * Checks whether there are files to display.
   *
   * Проверяет, есть ли файлы для отображения.
   * @returns visibility status / статус видимости
   */
  override get is(): boolean {
    return this.files().hasFiles()
  }

  /**
   * Returns attributes of one file item.
   *
   * Возвращает атрибуты одного элемента файла.
   * @param item list item / элемент списка
   * @returns item attributes / атрибуты элемента
   */
  protected getItemAttrs(item: InputFileValueItem): ConstrBind {
    return getObjectNoUndefined({
      value: item,
      status: item.status,
      loading: item.loading,
      crop: Boolean(this.getProps().crop) && this.files().isImage(item),
      onCrop: (file?: FieldFileValue) => this.event().onCrop(item, file?.crop),
      onDelete: () => this.event().onDelete(item),
      onRetry: () => this.event().onRetry(item)
    })
  }

  /**
   * Returns a stable render key of the item, so that the state of one item never moves to another.
   *
   * Возвращает постоянный ключ отрисовки элемента, чтобы состояние одного элемента не переходило к другому.
   * @param item list item / элемент списка
   * @returns render key / ключ отрисовки
   */
  protected getKey(item: InputFileValueItem): string {
    if (item.id !== undefined) {
      return `inputFileItem-${item.id}`
    }

    let key = this.keys.get(item)

    if (!key) {
      key = `inputFileItem--${this.keyCount++}`
      this.keys.set(item, key)
    }

    return key
  }

  /**
   * Returns attributes shared by all items.
   *
   * Возвращает атрибуты, общие для всех элементов.
   * @param attrs additional override attributes / дополнительные переопределяющие атрибуты
   * @returns shared attributes / общие атрибуты
   */
  protected getSharedAttrs(attrs?: ConstrBind): ConstrBind {
    const props = this.getProps()

    return mergeProps(
      getObjectNoUndefined({
        appearance: props.appearance,
        confirmDelete: props.confirmDelete,
        disabled: props.disabled,
        readonly: props.readonly,
        isSkeleton: props.isSkeleton,
        role: 'listitem',
        tabindex: -1,
        class: this.naming.getSubClass('item')
      }),
      getObjectNoUndefined(this.getPropsAttrs() ?? {}),
      getObjectNoUndefined(attrs ?? {})
    )
  }

  /**
   * Renders the list of InputFileItem VNodes.
   *
   * Рендерит список VNode компонентов InputFileItem.
   * @param slotsChildren child slots / слоты дочерних элементов
   * @param attrs optional override attributes / необязательные переопределяющие атрибуты
   * @param isShow function returning visibility state / функция, возвращающая состояние видимости
   * @returns rendered virtual node list / отрендеренный список виртуальных узлов
   */
  protected override initRender(
    slotsChildren?: InputFileItemSlots,
    attrs?: ConstrBind,
    isShow: () => boolean = () => this.is
  ): VNode[] {
    const elements: VNode[] = []

    if (this.components && isShow()) {
      const sharedAttrs = this.getSharedAttrs(attrs)

      for (const item of this.files().list) {
        this.components.renderAdd(
          elements,
          this.name,
          mergeProps(sharedAttrs, this.getItemAttrs(item)),
          slotsChildren as RawSlots,
          this.getKey(item)
        )
      }
    }

    return elements
  }
}
