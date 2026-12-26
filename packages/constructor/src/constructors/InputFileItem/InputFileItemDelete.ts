import type { ConstrBind } from '@dxtmisha/functional'

import type { TextInclude } from '../../classes/TextInclude'
import type { DialogProps } from '../Dialog'
import type { InputFileItemEvent } from './InputFileItemEvent'

import type { InputFileItemPropsBasic } from './props'

/**
 * Helper class for managing delete confirmation and dialog configuration in InputFileItem.
 *
 * Вспомогательный класс для управления подтверждением удаления и конфигурацией диалога в InputFileItem.
 */
export class InputFileItemDelete {
  /**
   * Constructor.
   *
   * Конструктор.
   * @param props input data / входные данные
   * @param event event interaction manager getter / геттер менеджера событий взаимодействия
   * @param text text translations manager getter / геттер менеджера переводов текста
   */
  constructor(
    protected readonly props: Readonly<InputFileItemPropsBasic>,
    protected readonly event: () => InputFileItemEvent,
    protected readonly text: () => TextInclude
  ) {
  }

  /**
   * Resolves properties and settings for the confirmation dialog.
   *
   * Определяет свойства и настройки для диалога подтверждения.
   * @returns dialog configuration object / объект конфигурации диалога
   */
  get dialog(): ConstrBind<DialogProps> {
    return {
      icon: this.props.iconWarning,
      label: this.text().delete,
      description: this.text().deleteConfirm,
      clickOkAndClose: true,
      onOk: this.event().onDelete
    }
  }

  /**
   * Checks whether the delete confirmation dialog is required.
   *
   * Проверяет, требуется ли диалог подтверждения удаления.
   * @returns check result / результат проверки
   */
  is(): boolean {
    return this.props.confirmDelete !== false
  }
}
