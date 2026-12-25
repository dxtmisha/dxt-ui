import type { Ref } from 'vue'
import type { ConstrEmit, DesignComp, DesignName } from '@dxtmisha/functional'

import { ModalAbstract, type ModalConstructors } from './ModalAbstract'

import type { ModalProps } from './props'
import type { ModalComponents, ModalEmits, ModalSlots } from './types'

export type { ModalConstructors }

/**
 * Class for managing a modal window component.
 * It extends the abstract modal logic (ModalAbstract) to provide concrete modal behaviors, combining top/bottom bars, action buttons, and window overlays into a cohesive modal interface.
 *
 * Класс для управления компонентом модального окна.
 * Расширяет абстрактную логику модального окна (ModalAbstract) для обеспечения конкретного поведения, объединяя верхние/нижние панели, кнопки действий и оверлеи окон в единый модальный интерфейс.
 */
export class Modal extends ModalAbstract {
  /**
   * Constructor for initializing all sub-components of the modal window.
   *
   * Конструктор для инициализации всех подкомпонентов модального окна.
   * @param props input data / входные данные
   * @param element element / элемент
   * @param naming component naming helper / помощник именования компонента
   * @param components object for working with components / объект для работы с компонентами
   * @param slots slots / слоты
   * @param emits the function called when an event is triggered / функция вызывается, когда срабатывает событие
   * @param constructors object with constructor classes / объект с классами конструкторов
   */
  constructor(
    props: Readonly<ModalProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComp<ModalComponents, ModalProps>,
    slots?: ModalSlots,
    emits?: ConstrEmit<ModalEmits>,
    constructors?: Partial<ModalConstructors>
  ) {
    super(
      props,
      element,
      naming,
      components,
      slots,
      emits,
      constructors,
      () => ({
        adaptive: 'modal',
        ...(this.props.image !== undefined ? { image: this.props.image } : {}),
        ...(this.props.imageAttrs !== undefined ? { imageAttrs: this.props.imageAttrs } : {}),
        ...(this.props.imagePosition !== undefined ? { imagePosition: this.props.imagePosition } : {}),
        ...(this.props.barsBackHide !== undefined ? { closeButton: this.props.barsBackHide } : {})
      })
    )
  }
}
