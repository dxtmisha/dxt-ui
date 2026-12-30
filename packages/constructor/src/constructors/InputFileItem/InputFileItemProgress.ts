import { isObjectNotArray, toNumber } from '@dxtmisha/functional'

import type { ProgressProps } from '../Progress'
import type { InputFileItemAppearance } from './InputFileItemAppearance'
import type { InputFileItemFile } from './InputFileItemFile'
import type { InputFileItemStatus } from './InputFileItemStatus'
import type { InputFileItemPropsBasic } from './props'

/**
 * Helper class for calculating file item upload progress value and limits.
 *
 * Вспомогательный класс для вычисления значения и пределов прогресса загрузки элемента файла.
 */
export class InputFileItemProgress {
  /**
   * Constructor.
   *
   * Конструктор.
   * @param props input data / входные данные
   * @param appearance appearance manager instance getter / геттер экземпляра менеджера внешнего вида
   * @param file file manager instance getter / геттер экземпляра менеджера файла
   * @param status status manager instance getter / геттер экземпляра менеджера статуса
   */
  constructor(
    protected readonly props: Readonly<InputFileItemPropsBasic>,
    protected readonly appearance: () => InputFileItemAppearance,
    protected readonly file: () => InputFileItemFile,
    protected readonly status: () => InputFileItemStatus
  ) {
  }

  /**
   * Returns current maximum progress value from explicit loading max or file size.
   *
   * Возвращает текущее максимальное значение прогресса из явного max или размера файла.
   * @returns maximum progress value / максимальное значение прогресса
   */
  get max(): number {
    if (isObjectNotArray(this.props.loading) && this.props.loading.max !== undefined) {
      return toNumber(this.props.loading.max)
    }

    return this.file().size
  }

  /**
   * Resolves properties and settings for the progress indicator.
   *
   * Определяет свойства и настройки для индикатора прогресса.
   * @returns progress configuration object / объект конфигурации прогресса
   */
  get progressProps(): ProgressProps {
    const item: ProgressProps = {
      visible: this.status().isUploading()
    }

    if (!this.appearance().isTile()) {
      item.position = 'static'
    }

    if (this.isDeterminate()) {
      item.value = this.value
      item.max = this.max
    }

    if (this.appearance().isCircular()) {
      return {
        ...item,
        circular: true
      }
    }

    return {
      ...item,
      linear: true
    }
  }

  /**
   * Returns current upload progress numeric value without artificial limits.
   *
   * Возвращает текущее числовое значение прогресса загрузки без искусственных ограничений.
   * @returns current progress value / текущее значение прогресса
   */
  get value(): number {
    if (isObjectNotArray(this.props.loading)) {
      return toNumber(this.props.loading.value ?? 0)
    }

    return 0
  }

  /**
   * Checks whether progress value is determinate.
   *
   * Проверяет, является ли значение прогресса определенным.
   * @returns true if determinate / true, если определено
   */
  isDeterminate(): boolean {
    return isObjectNotArray(this.props.loading)
      && this.props.loading.value !== undefined
  }
}
