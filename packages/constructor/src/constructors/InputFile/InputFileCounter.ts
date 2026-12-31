import type { TextInclude } from '../../classes/TextInclude'

import type { InputFileFiles } from './InputFileFiles'
import type { InputFileProps } from './props'

/**
 * Counter of the selected files: turns the number of files into the properties of the field counter.
 *
 * Счётчик выбранных файлов: превращает количество файлов в свойства счётчика поля.
 */
export class InputFileCounter {
  /**
   * Constructor.
   *
   * Конструктор.
   * @param props input data / входные данные
   * @param files file list manager / менеджер списка файлов
   * @param text text helper / помощник текстов
   */
  constructor(
    protected readonly props: Readonly<InputFileProps>,
    protected readonly files: () => InputFileFiles,
    protected readonly text: () => TextInclude
  ) {
  }

  /**
   * Returns the properties for the field message. With `counterShow` they get the number of files
   * (a passed `counter` has priority) and the counter texts about files instead of characters.
   *
   * Возвращает свойства для сообщения поля. При `counterShow` в них добавляются количество файлов
   * (переданный `counter` имеет приоритет) и тексты счётчика о файлах вместо символов.
   * @returns message properties / свойства сообщения
   */
  readonly getMessageProps = (): InputFileProps => {
    if (!this.props.counterShow) {
      return this.props
    }

    return {
      ...this.props,
      counter: this.props.counter ?? this.files().list.length,
      fieldCounterAttrs: {
        textCharacterLimit: this.text().fileLimit,
        textCharacterWords: this.text().fileWords,
        ...this.props.fieldCounterAttrs
      }
    }
  }
}
