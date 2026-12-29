import type { Ref } from 'vue'
import type { ConstrEmit, DesignComp, DesignName } from '@dxtmisha/functional'

import { ModalAbstract, type ModalConstructors } from '../Modal'
import type { WindowProps } from '../Window'

import type { DrawerPosition } from './basicTypes'
import type { DrawerProps } from './props'
import type { DrawerComponents, DrawerEmits, DrawerSlots } from './types'

/** Mapping from Drawer position to Window alignment and origin / Сопоставление позиции Drawer с выравниванием и origin у Window */
const DRAWER_POSITION_MAP: Readonly<Record<DrawerPosition, Pick<WindowProps, 'alignment' | 'origin'>>> = {
  right: {
    alignment: 'rightFull',
    origin: 'rightToLeft'
  },
  left: {
    alignment: 'leftFull',
    origin: 'leftToRight'
  },
  top: {
    alignment: 'topFull',
    origin: 'topToBottom'
  },
  bottom: {
    alignment: 'bottomFull',
    origin: 'bottomToTop'
  }
}

/** Drawer dependency constructors type / Тип конструкторов зависимостей Drawer */
export type DrawerConstructors = ModalConstructors

/**
 * Drawer orchestrator class extending ModalAbstract with directional edge-attached panel behavior.
 *
 * Класс-оркестратор Drawer, расширяющий ModalAbstract для боковых и вертикальных выезжающих панелей.
 */
export class Drawer extends ModalAbstract {
  /** Drawer input properties / Входные свойства панели Drawer */
  protected override readonly props: Readonly<DrawerProps>

  /**
   * Constructor for initializing the drawer logic and sub-components.
   *
   * Конструктор для инициализации логики и подкомпонентов панели Drawer.
   * @param props input data / входные данные
   * @param element target element / целевой элемент
   * @param naming component naming helper / помощник именования компонента
   * @param components object for working with components / объект для работы с компонентами
   * @param slots object for working with slots / объект для работы со слотами
   * @param emits the function is called when an event is triggered / функция вызывается, когда срабатывает событие
   * @param constructors object with constructor classes / объект с классами конструкторов
   */
  constructor(
    props: Readonly<DrawerProps>,
    element: Ref<HTMLElement | undefined>,
    naming: DesignName,
    components?: DesignComp<DrawerComponents, DrawerProps>,
    slots?: DrawerSlots,
    emits?: ConstrEmit<DrawerEmits>,
    constructors?: Partial<DrawerConstructors>
  ) {
    super(
      props,
      element,
      naming,
      components,
      slots,
      emits,
      constructors,
      () => {
        const position: DrawerPosition = this.props.position ?? 'right'
        const positionSettings = Object.hasOwn(DRAWER_POSITION_MAP, position)
          ? DRAWER_POSITION_MAP[position]
          : DRAWER_POSITION_MAP.right

        return {
          dense: true,
          ...(this.props.divider !== undefined ? { divider: this.props.divider } : {}),
          alignment: positionSettings.alignment,
          origin: positionSettings.origin,
          ...(this.props.barsBackHide !== undefined ? { closeButton: this.props.barsBackHide } : {})
        }
      },
      undefined,
      () => ({
        align: 'right'
      })
    )

    this.props = props
  }
}
