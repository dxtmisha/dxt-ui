import { ref, computed } from 'vue'

import type { FieldValidationItem } from '@dxtmisha/constructor'
import type { TableDataList } from '../types/tableTypes'

import { dataFirstNames } from '../media/data/dataFirstNames'
import { dataLastNames } from '../media/data/dataLastNames'
import { dataLocations } from '../media/data/dataLocations'
import { dataRoles } from '../media/data/dataRoles'
import { dataStatuses } from '../media/data/dataStatuses'

const salaryFormatter = /* #__PURE__ */ new Intl.NumberFormat('en-US')

const variableRoleNotes: readonly string[] = [
  '',
  ' · Core team',
  ' · Cross-functional platform squad & design system maintainers',
  '',
  ' · Responsible for distributed observability, multi-region failover automation, incident response playbooks, and quarterly SLA audits across cloud clusters',
  ' · Owns API gateway performance budgets, telemetry dashboards, and automated canary rollouts',
  ' · Leads end-to-end architecture, WCAG 2.2 AA accessibility compliance, RTL localization pipelines, SSR hydration performance, automated visual regression suites, and cross-browser release sign-off across desktop and mobile devices'
]

const variableNameNotes: readonly string[] = [
  '',
  ' (Lead)',
  '',
  ' — Staff Specialist',
  ' · Principal Technical Advisor'
]

const variableCityNotes: readonly string[] = [
  '',
  ', Central District',
  '',
  ', Innovation Park · Campus B, Floor 12'
]

/**
 * Composable for managing and generating demo table records.
 *
 * Композиция для управления и генерации демонстрационных записей таблицы.
 * @param initialCount initial record count / начальное количество записей
 * @param initialVariableHeight whether variable multi-line row heights are enabled initially / включена ли разная многострочная высота строк по умолчанию
 * @returns object containing records list, count states, and generator function / объект, содержащий список записей, состояния количества и функцию генератора
 */
export const useDemoTableRecords = (
  initialCount: number = 20,
  initialVariableHeight: boolean = false
) => {
  /** Reactive record count state / Реактивное состояние количества записей */
  const count = ref<number>(initialCount)

  /** Whether generated rows include variable multi-line content / Содержат ли сгенерированные строки контент разной высоты */
  const variableHeight = ref<boolean>(initialVariableHeight)

  /** String representation of record count for inputs / Строковое представление количества записей для инпутов */
  const countString = computed<string>(() => String(count.value))

  /** Computed list of generated table records / Вычисляемый список сгенерированных записей таблицы */
  const records = computed<TableDataList>(() => generateRecords(count.value, variableHeight.value))

  /**
   * Generates a deterministic full name string by record index for SSR compatibility.
   *
   * Генерирует детерминированную строку полного имени по индексу записи для совместимости с SSR.
   * @param index record sequence index / индекс последовательности записи
   * @returns deterministic full name string / детерминированная строка полного имени
   */
  const getRandomName = (index: number): string => {
    const firstName = dataFirstNames[index % dataFirstNames.length] ?? 'John'
    const lastName = dataLastNames[(index * 3) % dataLastNames.length] ?? 'Doe'

    return `${firstName} ${lastName}`
  }

  /**
   * Generates a deterministic email string from name and index for SSR compatibility.
   *
   * Генерирует детерминированную электронную почту на основе имени и индекса для совместимости с SSR.
   * @param name full name string / строка имени
   * @param index record sequence index / индекс последовательности записи
   * @returns formatted email string / отформатированная строка email
   */
  const getRandomEmail = (name: string, index: number): string => {
    const num = (index * 13) % 90 + 10
    return `${name.toLowerCase().replace(/\s+/g, '.')}${num}@example.com`
  }

  /**
   * Generates mock table data records deterministically for SSR compatibility.
   *
   * Генерирует моковые записи данных таблицы детерминированно для совместимости с SSR.
   * @param countQuantity quantity of records to generate / количество записей для генерации
   * @param hasVariableHeight whether to vary multi-line text height per row / варьировать ли высоту строк многострочным текстом
   * @returns list of records / список записей
   */
  const generateRecords = (
    countQuantity: number,
    hasVariableHeight: boolean = false
  ): TableDataList => {
    const result: TableDataList = []

    for (let index = 1; index <= countQuantity; index++) {
      const baseName = getRandomName(index)
      const email = getRandomEmail(baseName, index)
      const nameNote = hasVariableHeight
        ? (variableNameNotes[(index * 2) % variableNameNotes.length] ?? '')
        : ''
      const name = `${baseName}${nameNote}`

      const location = dataLocations[index % dataLocations.length] ?? { country: 'USA', city: 'New York' }
      const cityNote = hasVariableHeight
        ? (variableCityNotes[(index * 5) % variableCityNotes.length] ?? '')
        : ''
      const city = `${location.city}${cityNote}`
      const baseRole = dataRoles[index % dataRoles.length] ?? 'User'
      const extraNote = hasVariableHeight
        ? (variableRoleNotes[(index * 3) % variableRoleNotes.length] ?? '')
        : ''
      const role = `${baseRole}${extraNote}`
      const status = dataStatuses[index % dataStatuses.length] ?? 'Active'
      const age = 18 + ((index * 7) % 48)
      const salary = `$${salaryFormatter.format(3000 + ((index * 473) % 12000))}`

      result.push({
        id: index,
        name,
        status,
        role,
        email,
        age,
        country: location.country,
        city,
        salary
      })
    }

    return result
  }

  return {
    /** Reactive record count (number format) / Реактивное количество записей (числовой формат) */
    count,
    /** Reactive record count (string format for inputs) / Реактивное количество записей (строковый формат для инпутов) */
    countString,
    /** Generated records / Сгенерированные записи */
    records,
    /** Reactive variable-height mode flag / Реактивный флаг режима разной высоты строк */
    variableHeight,

    /**
     * Generates mock table data records.
     *
     * Генерирует моковые записи данных таблицы.
     * @param countQuantity quantity of records to generate / количество записей для генерации
     * @param hasVariableHeight whether to vary multi-line text height per row / варьировать ли высоту строк
     * @returns list of records / список записей
     */
    generateRecords,
    /**
     * Toggles variable multi-line row height mode.
     *
     * Переключает режим разной многострочной высоты строк.
     */
    toggleVariableHeight: (): void => {
      variableHeight.value = !variableHeight.value
    },
    /**
     * Sets the record count state.
     *
     * Устанавливает значение количества записей.
     * @param value new count number / новое значение количества
     */
    setCount: (value: number) => {
      count.value = value
    },
    /**
     * Input event handler for updating record count state.
     *
     * Обработчик события ввода для обновления количества записей.
     * @param item input item with validation and value data / элемент ввода с данными валидации и значения
     */
    onInput: (item: FieldValidationItem) => {
      count.value = Number(item.value)
    }
  }
}
