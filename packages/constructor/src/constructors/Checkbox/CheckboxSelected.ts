// ai-none

import { ref, watch } from 'vue'
import { anyToString, DesignLifecycleAbstract } from '@dxtmisha/functional'

import type { FieldValueInclude } from '../../classes/Field/FieldValueInclude'
import type { ModelInclude } from '../../classes/ModelInclude'

import type { CheckboxProps } from './props'

/**
 * Class for managing bidirectional synchronization between a checkbox boolean value and a group `selected` / `modelSelected` value.
 * Compares `props.modelSelected ?? props.selected` with `props.valueVariant` on initialization and mount, and emits model updates when checked.
 *
 * Класс для управления двусторонней синхронизацией между булевым значением флажка и групповым значением `selected` / `modelSelected`.
 * Сопоставляет `props.modelSelected ?? props.selected` с `props.valueVariant` при инициализации и монтировании и испускает обновления модели при выборе.
 */
export class CheckboxSelected extends DesignLifecycleAbstract {
  /**
   * Checks whether selected state synchronization is enabled in properties.
   *
   * Проверяет, включена ли синхронизация состояния выбора в свойствах.
   * @param props input data / входные данные
   * @returns true if modelSelected, selected, or valueVariant is defined / true, если задано modelSelected, selected или valueVariant
   */
  static is(props?: Readonly<CheckboxProps>): boolean {
    return props?.modelSelected !== undefined
      || props?.selected !== undefined
      || props?.valueVariant !== undefined
  }

  /**
   * Constructor
   *
   * Конструктор
   * @param props input data / входные данные
   * @param value function returning field value inclusion object / функция, возвращающая объект включения значения поля
   * @param model function returning model inclusion object / функция, возвращающая объект включения модели
   */
  constructor(
    protected readonly props: Readonly<CheckboxProps>,
    protected readonly value: () => FieldValueInclude<boolean>,
    protected readonly model?: () => ModelInclude<string | undefined>
  ) {
    super()

    this.update()
  }

  /**
   * Internal reactive state for the selected value.
   *
   * Внутреннее реактивное состояние для выбранного значения.
   */
  protected readonly selected = ref<string>()

  /**
   * Registers reactive watchers when the component mounts.
   *
   * Регистрирует реактивные наблюдатели при монтировании компонента.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch(
        [
          () => this.getSelectedProp(),
          () => this.props.valueVariant
        ],
        (_newValues, oldValues) => {
          this.update(oldValues?.[0] !== undefined)
        }
      ),
      watch(this.value().item, this.updateByValue),
      watch(this.selected, (newValue) => {
        this.model?.().emit(newValue)
      })
    )
  }

  /**
   * Resolves the external selected value from `modelSelected` or `selected` props.
   *
   * Возвращает внешнее выбранное значение из свойств `modelSelected` или `selected`.
   * @returns external selected value or undefined / внешнее выбранное значение или undefined
   */
  protected getSelectedProp(): string | undefined {
    return this.props.modelSelected ?? this.props.selected
  }

  /**
   * Updates the value state and the internal selected state based on the selected/modelSelected prop.
   *
   * Обновляет состояние значения и внутреннее состояние выбора на основе свойства selected/modelSelected.
   * @param resetOnUndefined whether resetting an explicit selection back to undefined should uncheck the field / нужно ли снимать отметку при сбросе выбранного значения в undefined
   */
  protected readonly update = (resetOnUndefined = false): void => {
    const selected = this.getSelectedProp()

    if (selected === undefined) {
      if (resetOnUndefined) {
        this.value().set(false)
        this.selected.value = undefined
      }

      return
    }

    this.value().set(
      this.props.valueVariant !== undefined
      && selected === anyToString(this.props.valueVariant, { isBooleanString: true })
    )
    this.selected.value = selected
  }

  /**
   * Updates the selected state based on the field value.
   *
   * Обновляет состояние выбора на основе значения поля.
   */
  protected readonly updateByValue = (): void => {
    if (this.props.valueVariant === undefined) {
      return
    }

    const valueVariant = anyToString(this.props.valueVariant, { isBooleanString: true })

    if (
      this.value().item.value
      && this.selected.value !== valueVariant
    ) {
      this.selected.value = valueVariant
    } else if (
      !this.value().item.value
      && this.selected.value === valueVariant
    ) {
      const nextValue = this.props.valueVariantHide !== undefined
        ? anyToString(this.props.valueVariantHide, { isBooleanString: true })
        : undefined

      this.selected.value = nextValue === valueVariant
        ? undefined
        : nextValue
    }
  }
}
