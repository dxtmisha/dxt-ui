import { isArray, toNumber } from '@dxtmisha/functional'

import type { FieldValueInclude } from '../../classes/Field/FieldValueInclude'

import type { CropAreaCoordinator } from '../CropArea'

import type { InputFileValue, InputFileValueItem } from './basicTypes'
import type { InputFileProps } from './props'

/**
 * Class for working with the file list of InputFile.
 * It builds new lists without changing the current one, so that every change can be detected.
 *
 * Класс для работы со списком файлов InputFile.
 * Создаёт новые списки, не изменяя текущий, чтобы любое изменение можно было обнаружить.
 */
export class InputFileFiles {
  /** Number of items created by this instance / Количество элементов, созданных этим экземпляром */
  protected count: number = 0

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props input data / входные данные
   * @param value field value controller getter / геттер контроллера значения поля
   * @param idPrefix unique prefix for item identifiers / уникальный префикс идентификаторов элементов
   */
  constructor(
    protected readonly props: Readonly<InputFileProps>,
    protected readonly value: () => FieldValueInclude<InputFileValue>,
    protected readonly idPrefix: string
  ) {
  }

  /**
   * Returns the current file list.
   *
   * Возвращает текущий список файлов.
   * @returns file list / список файлов
   */
  get list(): InputFileValue {
    const value = this.value().item.value

    return isArray(value) ? value as InputFileValue : []
  }

  /**
   * Checks whether the item is an image.
   *
   * Проверяет, является ли элемент изображением.
   * @param item list item / элемент списка
   * @returns true if the item has an image MIME type / true, если у элемента MIME-тип изображения
   */
  isImage(item: InputFileValueItem): boolean {
    return Boolean((item.file?.type || item.type)?.toLowerCase().startsWith('image/'))
  }

  /**
   * Checks whether the list contains files.
   *
   * Проверяет, есть ли файлы в списке.
   * @returns true if the list is not empty / true, если список не пуст
   */
  hasFiles(): boolean {
    return this.list.length > 0
  }

  /**
   * Returns items of the current list that match the passed items by identifier.
   *
   * Возвращает элементы текущего списка, совпадающие с переданными по идентификатору.
   * @param items items to find / искомые элементы
   * @returns items of the current list / элементы текущего списка
   */
  getByItems(items: InputFileValue): InputFileValue {
    const ids = new Set(items.map(item => item.id))

    return this.list.filter(item => ids.has(item.id))
  }

  /**
   * Returns the position of the item in the list, by reference or by identifier.
   *
   * Возвращает позицию элемента в списке по ссылке или по идентификатору.
   * @param target item to find / искомый элемент
   * @returns item index or -1 / индекс элемента или -1
   */
  getIndex(target: InputFileValueItem): number {
    const list = this.list
    const index = list.indexOf(target)

    if (
      index !== -1
      || target.id === undefined
    ) {
      return index
    }

    return list.findIndex(item => item.id === target.id)
  }

  /**
   * Builds the list with new crop coordinates of the passed item.
   *
   * Формирует список с новыми координатами кадрирования переданного элемента.
   * @param target changed item / изменяемый элемент
   * @param crop crop coordinates / координаты кадрирования
   * @returns new list and item index or undefined if the item was not found /
   * новый список и индекс элемента или undefined, если элемент не найден
   */
  setCrop(
    target: InputFileValueItem,
    crop?: CropAreaCoordinator
  ): { list: InputFileValue, index: number } | undefined {
    const index = this.getIndex(target)

    if (index === -1) {
      return undefined
    }

    return {
      list: this.list.map((item, itemIndex) => itemIndex === index ? { ...item, crop } : item),
      index
    }
  }

  /**
   * Builds the list with the selected files added. In single mode the selected file replaces the current one.
   *
   * Формирует список с добавленными выбранными файлами. В одиночном режиме выбранный файл заменяет текущий.
   * @param files selected files / выбранные файлы
   * @returns new list, added items and files over the limit / новый список, добавленные элементы и файлы сверх лимита
   */
  add(files: readonly File[]): {
    list: InputFileValue
    added: InputFileValue
    rejected: File[]
  } {
    const current = this.props.multiple ? this.list : []
    const count = this.getAvailableCount(current.length, files.length)
    const added = files.slice(0, count).map(file => this.toItem(file))

    return {
      list: [...current, ...added],
      added,
      rejected: files.slice(count)
    }
  }

  /**
   * Builds the list without the passed item.
   *
   * Формирует список без переданного элемента.
   * @param target item to remove / удаляемый элемент
   * @returns new list or undefined if the item was not found / новый список или undefined, если элемент не найден
   */
  remove(target: InputFileValueItem): InputFileValue | undefined {
    const index = this.getIndex(target)

    if (index === -1) {
      return undefined
    }

    return this.list.filter((_, itemIndex) => itemIndex !== index)
  }

  /**
   * Returns how many of the selected files fit into the list, taking `multiple` and `maxlength` into account.
   *
   * Возвращает, сколько из выбранных файлов помещается в список с учётом `multiple` и `maxlength`.
   * @param filled number of files already in the list / количество файлов, уже находящихся в списке
   * @param selected number of selected files / количество выбранных файлов
   * @returns number of accepted files / количество принимаемых файлов
   */
  protected getAvailableCount(filled: number, selected: number): number {
    if (!this.props.multiple) {
      return Math.min(selected, 1)
    }

    const maxlength = toNumber(this.props.maxlength)

    if (maxlength > 0) {
      return Math.min(selected, Math.max(maxlength - filled, 0))
    }

    return selected
  }

  /**
   * Creates a list item from a selected file.
   *
   * Создаёт элемент списка из выбранного файла.
   * @param file selected file / выбранный файл
   * @returns list item / элемент списка
   */
  protected toItem(file: File): InputFileValueItem {
    return {
      // The time part keeps identifiers unique among values saved in earlier sessions
      id: `${this.idPrefix}-${Date.now().toString(36)}-${this.count++}`,
      name: file.name,
      size: file.size,
      type: file.type,
      lastModified: file.lastModified,
      file
    }
  }
}
