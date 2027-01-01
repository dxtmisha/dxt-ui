import { ref, watch } from 'vue'
import { isDangerousProtocol } from '@dxtmisha/media'
import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrItems,
  type ConstrStyles,
  DesignLogicAbstract,
  isFilled
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { TextInclude } from '../../classes/TextInclude'
import { ButtonInclude } from '../Button'
import { SkeletonInclude } from '../Skeleton'

import type { TickerItem } from './basicTypes'
import type { TickerProps } from './props'
import type { TickerComponents, TickerEmits, TickerSlots } from './types'

/** Seconds given to one news item when the duration is not set / Секунды на одну новость, если длительность не задана */
const SECONDS_BY_ITEM = 8

/** Ticker dependency constructors type / Тип конструкторов зависимостей Ticker */
export type TickerConstructors = {
  /** Pause button constructor / Конструктор кнопки паузы */
  button: typeof ButtonInclude
  /** Skeleton constructor / Конструктор скелетона */
  skeleton: typeof SkeletonInclude
  /** Text manager constructor / Конструктор менеджера текста */
  text: typeof TextInclude
}

/**
 * Ticker orchestrator: a moving line of news that can be stopped.
 *
 * Оркестратор Ticker: бегущая строка новостей с возможностью остановки.
 */
export class Ticker extends DesignLogicAbstract<
  HTMLDivElement,
  TickerComponents,
  TickerEmits,
  TickerSlots,
  TickerProps,
  TickerConstructors
> {
  /** Whether the movement is stopped / Остановлено ли движение */
  readonly paused = ref(false)

  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<TickerConstructors> = {
    button: {
      item: ButtonInclude,
      canCreate: () => !this.props.controlHide,
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({
          type: 'button',
          icon: this.paused.value ? this.props.iconPlay : this.props.iconPause,
          onClick: this.toggle,
          ...AriaStaticInclude.label(this.paused.value ? this.i('text').play : this.i('text').pause)
        })
      ]
    },
    skeleton: SkeletonInclude.getConstrItem(this.props, this.naming, ['classText']),
    text: TextInclude.getConstrItem(this.props)
  }

  constructor(...args: ConstructorParameters<typeof DesignLogicAbstract<
    HTMLDivElement,
    TickerComponents,
    TickerEmits,
    TickerSlots,
    TickerProps,
    TickerConstructors
  >>) {
    super(...args)

    watch(() => this.props.paused, (paused) => {
      this.paused.value = Boolean(paused)
    }, { immediate: true })
  }

  /** Bindings of the root element / Привязки корневого элемента */
  get binds(): ConstrBind {
    return {
      ...AriaStaticInclude.role('region'),
      ...AriaStaticInclude.label(this.i('text').ticker)
    }
  }

  /** State classes of the root element / Классы состояний корневого элемента */
  get classes(): ConstrClassObject {
    return {
      [this.naming.getStatusClass('paused')]: this.paused.value
    }
  }

  /** Duration of the movement / Длительность движения */
  get styles(): ConstrStyles {
    const duration = this.props.duration
      ?? Math.max(1, this.props.list?.length ?? 0) * SECONDS_BY_ITEM

    return {
      '--sys-duration': `${duration}s`
    }
  }

  /**
   * Address of a news item. Dangerous protocols are rejected.
   *
   * Адрес новости. Опасные протоколы отклоняются.
   * @param item news item / новость
   * @returns address or undefined / адрес или undefined
   */
  getHref(item: TickerItem): string | undefined {
    return isFilled(item.href) && !isDangerousProtocol(item.href) ? item.href : undefined
  }

  /** Stops or resumes the movement / Останавливает или продолжает движение */
  readonly toggle = (): void => {
    this.paused.value = !this.paused.value
    this.emits?.('update:paused', this.paused.value)
  }
}
