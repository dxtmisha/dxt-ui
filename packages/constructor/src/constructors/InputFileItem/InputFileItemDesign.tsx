import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { InputFileItem } from './InputFileItem'

import type { WindowControlItem } from '../Window'
import type { InputFileItemPropsBasic } from './props'
import type {
  InputFileItemClasses,
  InputFileItemComponents,
  InputFileItemEmits,
  InputFileItemExpose,
  InputFileItemSlots
} from './types'

/**
 * Design constructor class representing the visual assembly of the InputFileItem component.
 * It manages class lists, style lists, exposure options, and h-rendering.
 *
 * Класс конструктора дизайна, представляющий визуальную сборку компонента InputFileItem.
 * Управляет списками классов, стилей, экспортом свойств и рендерингом виртуальных узлов.
 */
export class InputFileItemDesign<
  COMP extends InputFileItemComponents,
  EXPOSE extends InputFileItemExpose,
  CLASSES extends InputFileItemClasses,
  P extends InputFileItemPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    InputFileItemEmits,
    EXPOSE,
    InputFileItemSlots,
    CLASSES,
    P
  > {
  /** Orchestrator item / Элемент оркестратора */
  protected readonly item: InputFileItem

  /**
   * Constructor.
   *
   * Конструктор.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, InputFileItemEmits, P>,
    ItemConstructor: typeof InputFileItem = InputFileItem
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
   * Initialization of all the necessary properties for work.
   *
   * Инициализация всех необходимых свойств для работы.
   * @returns object of exported properties / объект экспортируемых свойств
   */
  protected initExpose(): EXPOSE {
    return this.item.expose as EXPOSE
  }

  /**
   * Improvement of the obtained list of classes.
   *
   * Доработка полученного списка классов.
   * @returns list of classes / список классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        thumbnail: this.naming.getSubClass('thumbnail'),
        body: this.naming.getSubClass('body'),
        label: this.naming.getSubClass('label'),
        caption: this.naming.getSubClass('caption'),
        progress: this.naming.getSubClass('progress'),
        actions: this.naming.getSubClass('actions'),
        buttonCrop: this.naming.getSubClass('buttonCrop'),
        buttonDelete: this.naming.getSubClass('buttonDelete'),
        buttonRetry: this.naming.getSubClass('buttonRetry')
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
   * Main rendering method.
   *
   * Главный метод рендеринга.
   * @returns rendered virtual node / отрендеренная виртуальная нода
   */
  protected initRender(): VNode {
    return h(
      'div',
      mergeProps(
        this.getAttrs(),
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value,
          ...this.item.aria
        }
      ),
      this.renderChildren()
    )
  }

  /**
   * Rendering method for children nodes based on appearance mode.
   *
   * Метод рендеринга дочерних узлов в зависимости от режима отображения.
   * @returns array of virtual nodes / массив виртуальных нод
   */
  readonly renderChildren = (): VNode[] => {
    const appearance = this.item.i('appearance')

    if (appearance.isTile()) {
      return this.renderTile()
    }

    if (appearance.isCompact()) {
      return this.renderCompact()
    }

    return this.renderList()
  }

  /**
   * Rendering method for tile appearance layout.
   *
   * Метод рендеринга для плиточного режима отображения.
   * @returns array of virtual nodes / массив виртуальных нод
   */
  readonly renderTile = (): VNode[] => {
    return [
      ...this.renderThumbnail(),
      ...this.renderProgress(),
      ...this.renderActions()
    ]
  }

  /**
   * Rendering method for compact appearance layout.
   *
   * Метод рендеринга для компактного режима отображения.
   * @returns array of virtual nodes / массив виртуальных нод
   */
  readonly renderCompact = (): VNode[] => {
    return [
      ...this.item.i('label').render(),
      ...this.renderProgress(),
      ...this.renderStatus(),
      ...this.renderActions()
    ]
  }

  /**
   * Rendering method for list (default) appearance layout.
   *
   * Метод рендеринга для списочного (по умолчанию) режима отображения.
   * @returns array of virtual nodes / массив виртуальных нод
   */
  readonly renderList = (): VNode[] => {
    return [
      ...this.renderThumbnail(),
      ...this.renderBody(),
      ...this.renderActions()
    ]
  }

  /**
   * Rendering method for the action buttons (retry, delete).
   *
   * Метод рендеринга для кнопок действий (повтор, удаление).
   * @returns array of virtual nodes / массив виртуальных нод
   */
  readonly renderActions = (): VNode[] => {
    if (this.props.readonly) {
      return []
    }

    return [
      h(
        'div',
        { class: this.classes?.value.actions },
        [
          ...this.renderButtonRetry(),
          ...this.renderDialogCrop(),
          ...this.renderDialog()
        ]
      )
    ]
  }

  /**
   * Rendering method for the body section (label and caption/progress).
   *
   * Метод рендеринга для основной секции (метка и подпись/прогресс).
   * @returns array of virtual nodes / массив виртуальных нод
   */
  readonly renderBody = (): VNode[] => {
    return [
      h(
        'div',
        { class: this.classes?.value.body },
        [
          ...this.item.i('label').render(),
          ...this.renderProgress(),
          ...this.renderCaption()
        ]
      )
    ]
  }

  /**
   * Rendering method for the crop action button.
   *
   * Метод рендеринга для кнопки действия кадрирования.
   * @param props control properties from dialog / свойства управления из диалога
   * @returns array of virtual nodes / массив виртуальных нод
   */
  readonly renderButtonCrop = (props?: Partial<WindowControlItem>): VNode[] => {
    return this.item.callInstance(
      'buttonCrop',
      item => item.render(
        undefined,
        mergeProps(
          props?.binds ?? {},
          { class: this.classes?.value.buttonCrop }
        )
      ),
      []
    )
  }

  /**
   * Rendering method for the delete action button.
   *
   * Метод рендеринга для кнопки действия удаления.
   * @param props control properties from dialog / свойства управления из диалога
   * @returns array of virtual nodes / массив виртуальных нод
   */
  readonly renderButtonDelete = (props?: { binds?: Partial<WindowControlItem['binds']> }): VNode[] => {
    return this.item.callInstance(
      'buttonDelete',
      item => item.render(
        undefined,
        mergeProps(
          props?.binds ?? {},
          { class: this.classes?.value.buttonDelete }
        )
      ),
      []
    )
  }

  /**
   * Rendering method for the retry action button.
   *
   * Метод рендеринга для кнопки действия повтора.
   * @returns array of virtual nodes / массив виртуальных нод
   */
  readonly renderButtonRetry = (): VNode[] => {
    if (this.item.i('status').isError()) {
      return this.item.callInstance(
        'buttonRetry',
        item => item.render(undefined, {
          class: this.classes?.value.buttonRetry
        }),
        []
      )
    }

    return []
  }

  /**
   * Rendering method for the caption and status message line.
   *
   * Метод рендеринга для строки подписи и статусного сообщения.
   * @returns array of virtual nodes / массив виртуальных нод
   */
  readonly renderCaption = (): VNode[] => {
    return this.item.i('caption').render([
      ...this.renderStatus(),
      this.item.i('status').message
    ])
  }

  /**
   * Rendering method for the image crop editor.
   *
   * Метод рендеринга для редактора кадрирования изображения.
   * @returns array of virtual nodes / массив виртуальных нод
   */
  readonly renderCrop = (): VNode[] => {
    return this.item.callInstance('imageCrop', item => item.render(), [])
  }

  /**
   * Rendering method for the confirmation dialog.
   *
   * Метод рендеринга для диалога подтверждения.
   * @returns array of virtual nodes / массив виртуальных нод
   */
  readonly renderDialog = (): VNode[] => {
    const deleteItem = this.item.i('delete')

    if (deleteItem.is()) {
      if (this.components?.is('dialog')) {
        return this.components.render(
          'dialog',
          deleteItem.dialog,
          {
            control: this.renderButtonDelete
          }
        )
      }

      return this.renderButtonDelete({
        binds: {
          onClick: async (event?: Event) => {
            this.item.i('event').onDelete(event)
          }
        }
      })
    }

    return this.renderButtonDelete()
  }

  /**
   * Rendering method for the crop dialog.
   *
   * Метод рендеринга для диалога кадрирования.
   * @returns array of virtual nodes / массив виртуальных нод
   */
  readonly renderDialogCrop = (): VNode[] => {
    const cropItem = this.item.i('crop')

    if (
      cropItem.is()
      && this.components?.is('dialog')
    ) {
      return this.components.render(
        'dialog',
        cropItem.dialog,
        {
          default: this.renderCrop,
          control: this.renderButtonCrop
        }
      )
    }

    return []
  }

  /**
   * Rendering method for the progress bar.
   *
   * Метод рендеринга для индикатора прогресса.
   * @returns array of virtual nodes / массив виртуальных нод
   */
  readonly renderProgress = (): VNode[] => {
    if (this.item.i('status').isUploading()) {
      return this.item.callInstance(
        'progress',
        item => item.render(undefined, {
          class: this.classes?.value.progress
        }),
        []
      )
    }

    return []
  }

  /**
   * Rendering method for the status indicator icon or spinner.
   *
   * Метод рендеринга для иконки индикатора статуса или спиннера.
   * @returns array of virtual nodes / массив виртуальных нод
   */
  readonly renderStatus = (): VNode[] => {
    const status = this.item.i('status')

    if (
      status.isUploaded()
      || status.isError()
    ) {
      return this.item.callInstance('iconStatus', item => item.renderIcon(), [])
    }

    return []
  }

  /**
   * Rendering method for the thumbnail element.
   *
   * Метод рендеринга для элемента миниатюры.
   * @returns array of virtual nodes / массив виртуальных нод
   */
  readonly renderThumbnail = (): VNode[] => {
    return [
      h(
        'div',
        {
          class: this.classes?.value.thumbnail
        },
        this.item.i('image').render()
      )
    ]
  }
}
