// ai-none

import type { ConstrEmit } from '@dxtmisha/functional'

import type { ClockDialEventItem } from './basicTypes'
import type { ClockDialList } from './ClockDialList'
import type { ClockDialValue } from './ClockDialValue'
import type { ClockDialEmits } from './types'
import type { ClockDialProps } from './props'

/**
 * Class for managing event emissions for ClockDial.
 * Assembles payload metadata from current clock value and mark item, and dispatches `input`/`inputLite` or `change`/`changeLite` events.
 *
 * Класс для управления отправкой событий для ClockDial.
 * Формирует данные полезной нагрузки из текущего значения часов и элемента метки и отправляет события `input`/`inputLite` или `change`/`changeLite`.
 */
export class ClockDialEmit {
  /**
   * Constructor.
   *
   * Конструктор.
   * @param props component input properties / входные свойства компонента
   * @param list clock dial list manager factory / фабрика менеджера списка циферблата часов
   * @param value time values manager factory / фабрика менеджера значений времени
   * @param emits callback function triggered on events / функция обратного вызова, запускаемая при событиях
   */
  constructor(
    protected readonly props: Readonly<ClockDialProps>,
    protected readonly list: () => ClockDialList,
    protected readonly value: () => ClockDialValue,
    protected readonly emits?: ConstrEmit<ClockDialEmits>
  ) {}

  /**
   * Emits input, change or pick event with complete clock payload and numeric value.
   *
   * Испускает событие input, change или pick с полной полезной нагрузкой часов и числовым значением.
   * @param eventType type of event to emit ('input', 'change' or 'pick') / тип испускаемого события ('input', 'change' или 'pick')
   */
  emit(eventType: 'input' | 'change' | 'pick' = 'input'): void {
    if (!this.emits) {
      return
    }

    const currentValue = this.value().value
    const currentItem = this.list().find(currentValue)

    const eventItem: ClockDialEventItem = {
      clock: this.props.type,
      item: currentItem,
      value: currentValue
    }

    if (eventType === 'input') {
      this.emits('input', eventItem, currentValue)
      this.emits('inputLite', currentValue)
    } else if (eventType === 'change') {
      this.emits('change', eventItem, currentValue)
      this.emits('changeLite', currentValue)
    } else if (eventType === 'pick') {
      this.emits('pick', eventItem, currentValue)
      this.emits('pickLite', currentValue)
    }
  }
}
