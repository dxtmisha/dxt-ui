// ai-none

import { ServerStorage } from '@dxtmisha/functional'
import { ImageCalculation } from './ImageCalculation'

/** Server storage key for image calculation list / Ключ серверного хранилища для списка вычислений изображений */
const SERVER_STORAGE_KEY_CALCULATION = '__ui:image-calculation-list__'

/**
 * Static manager for all ImageCalculation objects across image groups.
 * Stores group instances in request-isolated ServerStorage and provides lazy retrieval,
 * aggregate size checks, and batch resets.
 *
 * Статический менеджер для управления всеми объектами ImageCalculation по группам изображений.
 * Хранит экземпляры групп в изолированном на уровне запроса ServerStorage и обеспечивает
 * ленивое получение, общую проверку наличия размеров и массовый сброс параметров.
 */
export class ImageCalculationList {
  /**
   * Checks if at least one group has elements with sizes. It is used to check if there is data for work.
   *
   * Проверяет, есть ли хотя бы у одной группы элементы с размерами. Используется для проверки, есть ли данные для работы.
   * @returns true if sizes are present / true, если размеры присутствуют
   */
  static isSize(): boolean {
    return this.items.some(item => item.isSize())
  }

  /**
   * Returns an object with data for calculation by the name of its group.
   *
   * Возвращает объект с данными для вычисления по названию его группы.
   * @param name group name / название группы
   * @returns ImageCalculation instance / экземпляр ImageCalculation
   */
  static get(name: string): ImageCalculation {
    return this.find(name) ?? this.init(name)
  }

  /**
   * Resets all calculations and optionally releases groups without registered images.
   *
   * Сбрасывает все расчёты и при необходимости освобождает группы без зарегистрированных изображений.
   * @param groups names to retain, all if omitted / сохраняемые группы, по умолчанию все
   */
  static reset(groups?: ReadonlySet<string>): void {
    const items = this.items
    let retained = 0

    for (const item of items) {
      item.reset()

      if (!groups || item.isIn(groups)) {
        items[retained++] = item
      }
    }

    items.length = retained
  }

  /**
   * Returns a request-isolated list of calculations from ServerStorage.
   *
   * Возвращает изолированный в рамках запроса список вычислений из ServerStorage.
   * @returns list of ImageCalculation objects / список объектов ImageCalculation
   */
  protected static get items(): ImageCalculation[] {
    return ServerStorage.get(SERVER_STORAGE_KEY_CALCULATION, () => [])
  }

  /**
   * Search for the ImageCalculation object by the name of the group.
   *
   * Поиск объекта ImageCalculation по названию группы.
   * @param name group name / название группы
   * @returns ImageCalculation object or undefined / объект ImageCalculation или undefined
   */
  protected static find(name: string): ImageCalculation | undefined {
    return this.items.find(item => item.is(name))
  }

  /**
   * Creating a new ImageCalculation object by the name of the group.
   *
   * Создание нового объекта ImageCalculation по названию группы.
   * @param name group name / название группы
   * @returns newly created ImageCalculation instance / созданный экземпляр ImageCalculation
   */
  protected static init(name: string): ImageCalculation {
    const item = new ImageCalculation(name)

    this.items.push(item)
    return item
  }
}
