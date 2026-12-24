// ai-none

import { computed, ref } from 'vue'
import { DesignLifecycleAbstract, forEach, isFunction, isObjectNotArray, isString } from '@dxtmisha/functional'

import { FieldInputCheckInclude } from '../../classes/Field/FieldInputCheckInclude'

import type { MaskDate } from './MaskDate'
import type { MaskSpecial } from './MaskSpecial'
import type { MaskType } from './MaskType'
import type { MaskValue } from './MaskValue'

import {
  FIELD_GROUP_DEFAULT,
  type FieldInputCheckListInclude,
  type FieldMasks,
  type FieldPatternItemOrFunction,
  type FieldPatternList
} from '../../types/fieldTypes'
import type { MaskProps } from './props'

/** Cached validation input entry keyed by serialized pattern / Кэшированная запись валидатора с ключом сериализованного паттерна */
type MaskPatternCacheEntry = {
  /** Serialized pattern key for change detection / Сериализованный ключ паттерна для отслеживания изменений */
  patternKey: string
  /** Cached validation input instance / Кэшированный экземпляр валидатора */
  instance: FieldInputCheckInclude
}

/**
 * Class for producing validation pattern data per mask group.
 *
 * Класс для получения данных паттернов валидации по группам маски.
 */
export class MaskPattern extends DesignLifecycleAbstract {
  /** Cached FieldInputCheckInclude instances per group / Кэш экземпляров FieldInputCheckInclude по группам */
  protected readonly inputCache = new Map<string, MaskPatternCacheEntry>()

  /**
   * Constructor
   *
   * Конструктор
   * @param props input data / входные данные
   * @param date date mask helper / объект помощник маски даты
   * @param special special symbols helper / объект помощник специальных символов
   * @param type mask type helper / объект помощник типа маски
   * @param value entered data helper / объект для работы с введёнными данными
   */
  constructor(
    protected readonly props: Readonly<MaskProps>,
    protected readonly date: () => MaskDate,
    protected readonly special: () => MaskSpecial,
    protected readonly type: () => MaskType,
    protected readonly value: () => MaskValue
  ) {
    super()
  }

  /** Validation input objects by group / Объекты проверки по названию группы */
  readonly item = computed<FieldInputCheckListInclude>(() => {
    if (!this.mounted.value) {
      return {}
    }

    const inputList: FieldInputCheckListInclude = Object.create(null)
    const activeGroups = new Set<string>()
    let valueInfo: FieldMasks | undefined

    forEach(this.list.value, (pattern, group) => {
      const resolved = isFunction(pattern)
        ? pattern(valueInfo ??= this.value().info.value)
        : pattern

      inputList[group] = this.getOrCreateInput(group, resolved)
      activeGroups.add(group)
    })

    if (this.props.check) {
      const resolvedCheck = isFunction(this.props.check)
        ? this.props.check(valueInfo ??= this.value().info.value)
        : this.props.check

      inputList[FIELD_GROUP_DEFAULT] = this.getOrCreateInput(FIELD_GROUP_DEFAULT, resolvedCheck)
      activeGroups.add(FIELD_GROUP_DEFAULT)
    }

    for (const cachedGroup of this.inputCache.keys()) {
      if (!activeGroups.has(cachedGroup)) {
        this.inputCache.delete(cachedGroup)
      }
    }

    return inputList
  })

  /** Patterns list by group / Список паттернов по группам */
  readonly list = computed<FieldPatternList>(() => {
    const basePatterns = this.getByType()
    const patterns: FieldPatternList = Object.create(null)

    for (const [index, base] of Object.entries(basePatterns)) {
      const item = this.getPattern(index)

      if (item !== undefined) {
        if (isFunction(item)) {
          patterns[index] = item
        } else if (isString(item)) {
          patterns[index] = isObjectNotArray(base)
            ? { ...base, pattern: item }
            : { pattern: item }
        } else if (isObjectNotArray(item)) {
          patterns[index] = isObjectNotArray(base)
            ? { ...base, ...item }
            : { ...item }
        } else {
          patterns[index] = base
        }
      } else {
        patterns[index] = base
      }
    }

    return patterns
  })

  /** Whether component is mounted on client / Смонтирован ли компонент на клиенте */
  protected readonly mounted = ref<boolean>(false)

  /**
   * Checks if there is a global check pattern.
   *
   * Проверяет, есть ли глобальный паттерн проверки.
   * @returns true if global check is configured / true, если задан глобальный паттерн проверки
   */
  isCheck(): boolean {
    return Boolean(this.props.check)
  }

  /**
   * Returns validation input object by group.
   *
   * Возвращает объект проверки по названию группы.
   * @param groupName group name (default: check) / имя группы (по умолчанию: check)
   * @returns validation input helper or undefined / помощник проверки или undefined
   */
  getInput(
    groupName: string = FIELD_GROUP_DEFAULT
  ): FieldInputCheckInclude | undefined {
    const item = this.item.value
    return Object.hasOwn(item, groupName) ? item[groupName] : undefined
  }

  /**
   * Enables DOM-backed validation inputs after mount to avoid SSR hydration mismatches.
   *
   * Включает DOM-валидацию после монтирования во избежание расхождений гидратации SSR.
   */
  override readonly onMounted = (): void => {
    this.mounted.value = true
  }

  /**
   * Resets mounted state and clears cached validation inputs on unmount.
   *
   * Сбрасывает состояние монтирования и очищает кэш валидаторов при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.mounted.value = false
    this.inputCache.clear()
  }

  /**
   * Builds base patterns object depending on mask type.
   *
   * Формирует базовый объект паттернов в зависимости от типа маски.
   * @returns base patterns map by group / базовая карта паттернов по группам
   */
  protected getByType(): FieldPatternList {
    if (this.type().isDate()) {
      return this.date().getPattern()
    }

    const patterns: FieldPatternList = Object.create(null)

    this.special().item.value.forEach((name) => {
      patterns[name] = {}
    })

    return patterns
  }

  /**
   * Returns a cached validation input when the resolved pattern is unchanged, otherwise creates a new one.
   *
   * Возвращает кэшированный валидатор, если разрешённый паттерн не изменился, иначе создаёт новый.
   * @param group group name / имя группы
   * @param resolved resolved pattern definition / разрешённое определение паттерна
   * @returns validation input helper / помощник проверки
   */
  protected getOrCreateInput(
    group: string,
    resolved: FieldPatternItemOrFunction
  ): FieldInputCheckInclude {
    const patternKey = JSON.stringify(resolved)
    const cached = this.inputCache.get(group)

    if (cached && cached.patternKey === patternKey) {
      return cached.instance
    }

    const instance = new FieldInputCheckInclude(resolved, group)
    this.inputCache.set(group, { patternKey, instance })
    return instance
  }

  /**
   * Returns pattern definition for group or global pattern.
   *
   * Возвращает определение паттерна для группы или глобальный паттерн.
   * @param groupName group name / имя группы
   * @returns pattern item or function / элемент или функция паттерна
   */
  protected getPattern(groupName?: string): FieldPatternItemOrFunction | undefined {
    const specialPattern = groupName ? this.special().getPattern(groupName) : undefined
    return specialPattern ?? this.props.pattern
  }
}
