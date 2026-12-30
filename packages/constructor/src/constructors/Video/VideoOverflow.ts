import { computed, ref, watch, type Ref } from 'vue'
import {
  DesignLifecycleAbstract,
  isDomRuntime,
  type ListRecord
} from '@dxtmisha/functional'

import {
  ResizeObserverInstance,
  type ResizeObserverBatchItem
} from '../../classes/ResizeObserverInstance'
import type { TextInclude } from '../../classes/TextInclude'
import type { VideoControls } from './VideoControls'
import type { VideoEngine } from './VideoEngine'
import type { VideoControlsLayout, VideoOverflowAction } from './basicTypes'
import type { VideoPropsBasic } from './props'

/** Horizontal chrome width reserved for controls bar side padding / Горизонтальный резерв под боковые отступы панели */
const HORIZONTAL_CHROME_WIDTH = 24

/** Width reserved on the top row when the provider badge is shown on the opposite corner / Резерв ширины в верхнем ряду при отображении бейджа провайдера */
const BADGE_RESERVE_WIDTH = 96

/** Standard spacing between adjacent toolbar items / Стандартный зазор между соседними элементами панели */
const ITEM_GAP_WIDTH = 4

/** Width estimate for the overflow menu trigger button / Оценка ширины кнопки вызова меню переполнения */
const MORE_BUTTON_WIDTH = 36

/** Width estimate for the play/pause button / Оценка ширины кнопки воспроизведения */
const PLAY_BUTTON_WIDTH = 36

/** Width estimate for the inline volume slider inside the volume pill / Оценка ширины ползунка громкости внутри пилюли */
const VOLUME_SLIDER_WIDTH = 84

/** Width estimate for a standalone volume slider without mute button / Оценка ширины отдельного ползунка громкости без кнопки звука */
const VOLUME_SLIDER_STANDALONE_WIDTH = 92

/** Width estimate for the formatted time pill / Оценка ширины пилюли времени */
const TIME_WIDTH = 88

/** Width estimates for each collapsible toolbar action / Оценки ширины каждого сворачиваемого действия панели */
const ACTION_WIDTHS: Record<VideoOverflowAction, number> = {
  stop: 36,
  mute: 36,
  playbackRate: 52,
  loop: 36,
  pictureInPicture: 36,
  fullscreen: 36
}

/** Priority order in which top-right actions collapse into the overflow menu / Порядок переноса верхних правых действий в меню переполнения */
const TOP_COLLAPSE_ORDER: readonly VideoOverflowAction[] = [
  'pictureInPicture',
  'loop',
  'playbackRate',
  'fullscreen'
]

/** Display order of actions inside the overflow dropdown menu / Порядок отображения действий в выпадающем меню переполнения */
const MENU_DISPLAY_ORDER: readonly VideoOverflowAction[] = [
  'stop',
  'mute',
  'playbackRate',
  'loop',
  'pictureInPicture',
  'fullscreen'
]

/**
 * Tracks Video container width via pooled ResizeObserverInstance and groups
 * overflowing toolbar controls into an accessible dropdown menu when space is tight.
 *
 * Отслеживает ширину контейнера Video через общий ResizeObserverInstance и группирует
 * не помещающиеся кнопки панели управления в доступное выпадающее меню при нехватке места.
 */
export class VideoOverflow extends DesignLifecycleAbstract implements ResizeObserverBatchItem {
  /** Measured container width in pixels / Измеренная ширина контейнера в пикселях */
  protected readonly measuredWidth = ref<number>(0)

  /** Currently observed DOM elements / Текущие отслеживаемые DOM-элементы */
  protected readonly observedElements = new Set<Element>()

  /** Pending width read during batched ResizeObserver flush / Ожидающая запись ширины в фазе чтения */
  protected pendingWidth: number = 0

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props component properties / свойства компонента
   * @param element root element ref / ссылка на корневой элемент
   * @param engine video engine getter / геттер движка видео
   * @param controls video controls getter / геттер контроллера панели управления
   * @param text text include getter / геттер локализации текстов
   */
  constructor(
    protected readonly props: Readonly<VideoPropsBasic>,
    protected readonly element: Ref<HTMLDivElement | undefined>,
    protected readonly engine: () => VideoEngine,
    protected readonly controls: () => VideoControls,
    protected readonly text: () => TextInclude
  ) {
    super()
  }

  /**
   * Computed responsive toolbar layout describing inline elements and overflow menu actions.
   *
   * Вычисляемая адаптивная раскладка панели управления с видимыми элементами и действиями в меню.
   */
  readonly layout = computed<VideoControlsLayout>(() => {
    const baseVolumeSlider = this.props.showVolume !== false && this.props.showVolumeSlider !== false
    const baseTime = this.props.showTime !== false
    const width = this.measuredWidth.value

    if (width <= 0) {
      return {
        showVolumeSlider: baseVolumeSlider,
        showTime: baseTime,
        overflowActions: []
      }
    }

    const bottomBudget = Math.max(0, width - HORIZONTAL_CHROME_WIDTH)
    const topBudget = Math.max(
      0,
      width - HORIZONTAL_CHROME_WIDTH - (this.props.showProviderBadge ? BADGE_RESERVE_WIDTH : 0)
    )
    let showVolumeSlider = baseVolumeSlider
    let showTime = baseTime
    let overflowActions: VideoOverflowAction[] = []

    // Bottom row: play, stop, mute + volumeSlider, time
    if (this.calculateBottomWidth(showVolumeSlider, showTime, overflowActions) > bottomBudget) {
      if (showVolumeSlider) {
        showVolumeSlider = false
      }

      if (
        this.isActionEnabled('stop')
        && this.calculateBottomWidth(showVolumeSlider, showTime, overflowActions) > bottomBudget
      ) {
        overflowActions.push('stop')
      }

      if (
        showTime
        && this.calculateBottomWidth(showVolumeSlider, showTime, overflowActions) > bottomBudget
      ) {
        showTime = false
      }

      if (
        this.isActionEnabled('mute')
        && this.calculateBottomWidth(showVolumeSlider, showTime, overflowActions) > bottomBudget
      ) {
        overflowActions.push('mute')
      }
    }

    // Top-right row: playbackRate, loop, pictureInPicture, more, fullscreen
    if (this.calculateTopWidth(overflowActions) > topBudget) {
      for (const action of TOP_COLLAPSE_ORDER) {
        if (this.isActionEnabled(action)) {
          overflowActions.push(action)

          if (this.calculateTopWidth(overflowActions) <= topBudget) {
            break
          }
        }
      }
    }

    if (
      overflowActions.length === 1
      && this.calculateBottomWidth(showVolumeSlider, showTime, []) <= bottomBudget
      && this.calculateTopWidth([]) <= topBudget
    ) {
      overflowActions = []
    }

    return {
      showVolumeSlider,
      showTime,
      overflowActions
    }
  })

  /**
   * Computed dropdown menu items for actions currently moved into overflow.
   *
   * Вычисляемый список пунктов выпадающего меню для перенесённых в него действий.
   */
  readonly menuItems = computed<ListRecord>(() => {
    const overflowSet = new Set<VideoOverflowAction>(this.layout.value.overflowActions)
    if (overflowSet.size === 0) {
      return []
    }

    const items: ListRecord = []

    for (const action of MENU_DISPLAY_ORDER) {
      if (overflowSet.has(action)) {
        items.push(this.getMenuItem(action))
      }
    }

    return items
  })

  /**
   * Computed active toggle action values for highlighting selected items in the overflow menu.
   *
   * Вычисляемый список активных переключаемых действий для подсветки выбранных пунктов меню.
   */
  readonly selectedMenuValues = computed<VideoOverflowAction[]>(() => {
    const overflowSet = new Set<VideoOverflowAction>(this.layout.value.overflowActions)
    if (overflowSet.size === 0) {
      return []
    }

    const engine = this.engine()
    const selected: VideoOverflowAction[] = []

    if (overflowSet.has('mute') && (engine.muted.value || engine.volume.value <= 0)) {
      selected.push('mute')
    }

    if (overflowSet.has('loop') && engine.loop.value) {
      selected.push('loop')
    }

    if (overflowSet.has('fullscreen') && engine.fullscreen.value) {
      selected.push('fullscreen')
    }

    return selected
  })

  /**
   * Current measured container width in pixels.
   *
   * Текущая измеренная ширина контейнера в пикселях.
   * @returns measured width / измеренная ширина
   */
  get width(): number {
    return this.measuredWidth.value
  }

  /**
   * Checks whether a toolbar action should be rendered inline on the toolbar.
   *
   * Проверяет, должно ли действие панели отображаться напрямую в строке.
   * @param action toolbar action key / ключ действия панели
   * @returns true if inline / true, если действие отображается в строке
   */
  isInline(action: VideoOverflowAction): boolean {
    return this.isActionEnabled(action) && !this.layout.value.overflowActions.includes(action)
  }

  /**
   * Checks whether the inline volume slider fits in the current width.
   *
   * Проверяет, помещается ли ползунок громкости в текущую ширину.
   * @returns true if volume slider should render / true, если ползунок громкости должен отображаться
   */
  isVolumeSliderShown(): boolean {
    return this.layout.value.showVolumeSlider
  }

  /**
   * Checks whether the time readout fits in the current width.
   *
   * Проверяет, помещается ли счётчик времени в текущую ширину.
   * @returns true if time readout should render / true, если счётчик времени должен отображаться
   */
  isTimeShown(): boolean {
    return this.layout.value.showTime
  }

  /**
   * Checks whether at least one toolbar action is grouped into the overflow menu.
   *
   * Проверяет, сгруппировано ли хотя бы одно действие в меню переполнения.
   * @returns true if overflow menu should render / true, если нужно показать меню переполнения
   */
  hasOverflowMenu(): boolean {
    return this.layout.value.overflowActions.length > 0
  }

  /**
   * Sets the measured width directly (useful for testing and explicit layout synchronization).
   *
   * Устанавливает измеренную ширину напрямую (полезно для тестов и явной синхронизации).
   * @param width container width in pixels / ширина контейнера в пикселях
   */
  setWidth(width: number): void {
    this.measuredWidth.value = Number.isFinite(width) ? Math.max(0, width) : 0
  }

  /**
   * Registers resize observer and watches root element changes on mount.
   *
   * Регистрирует наблюдатель изменения размеров и следит за корневым элементом при монтировании.
   */
  override readonly onMounted = (): void => {
    this.syncObserver()
    this.updateWidth()
    this.stopWatch()
    this.registerWatch(
      watch(
        () => this.element.value,
        () => {
          this.syncObserver()
          this.updateWidth()
        }
      )
    )
  }

  /**
   * Detaches ResizeObserver subscriptions on unmount.
   *
   * Отписывает ResizeObserver при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    ResizeObserverInstance.getInstance().unobserveAll(this.observedElements, this)
  }

  /**
   * Phase 1 of batched ResizeObserver flush: reads container width.
   *
   * Фаза 1 пакетного обновления ResizeObserver: читает ширину контейнера.
   * @returns true when width changed / true, если ширина изменилась
   */
  measure(): boolean {
    const target = this.element.value
    if (!target) {
      return false
    }

    const nextWidth = target.clientWidth || target.offsetWidth || target.getBoundingClientRect().width
    if (nextWidth === this.measuredWidth.value) {
      return false
    }

    this.pendingWidth = nextWidth
    return true
  }

  /**
   * Phase 2 of batched ResizeObserver flush: commits measured width.
   *
   * Фаза 2 пакетного обновления ResizeObserver: применяет измеренную ширину.
   */
  apply(): void {
    this.measuredWidth.value = this.pendingWidth
  }

  /**
   * Executes the selected overflow menu action and keeps controls visible.
   *
   * Выполняет выбранное действие из меню переполнения и удерживает панель видимой.
   * @param action selected menu item value / значение выбранного пункта меню
   */
  readonly onMenuSelect = (action?: unknown): void => {
    const engine = this.engine()
    const controls = this.controls()

    switch (action) {
      case 'stop':
        void engine.stop()
        break
      case 'mute':
        void engine.toggleMute()
        break
      case 'playbackRate':
        void controls.cyclePlaybackRate()
        break
      case 'loop':
        void engine.toggleLoop()
        break
      case 'pictureInPicture':
        void engine.requestPictureInPicture()
        break
      case 'fullscreen':
        void engine.toggleFullscreen()
        break
      default:
        return
    }

    controls.show()
  }

  /**
   * Checks whether a given action is enabled by component props.
   *
   * Проверяет, включено ли указанное действие в свойствах компонента.
   * @param action toolbar action key / ключ действия панели
   * @returns true if enabled / true, если действие включено
   */
  protected isActionEnabled(action: VideoOverflowAction): boolean {
    switch (action) {
      case 'stop':
        return Boolean(this.props.showStop)
      case 'mute':
        return this.props.showVolume !== false && this.props.showMute !== false
      case 'playbackRate':
        return Boolean(this.props.showPlaybackRate)
      case 'loop':
        return Boolean(this.props.showLoop)
      case 'pictureInPicture':
        return Boolean(this.props.showPictureInPicture)
      case 'fullscreen':
        return this.props.showFullscreen !== false
    }
  }

  /**
   * Builds a localized Menu list entry for an overflowed toolbar action.
   *
   * Формирует локализованный элемент списка Menu для перенесённого действия панели.
   * @param action toolbar action key / ключ действия панели
   * @returns menu list record item / объект пункта меню
   */
  protected getMenuItem(action: VideoOverflowAction): Record<string, unknown> {
    const engine = this.engine()
    const text = this.text()
    const isDisabled = Boolean(this.props.disabled)
    const isReadonly = Boolean(this.props.readonly)

    switch (action) {
      case 'stop':
        return {
          value: 'stop',
          label: text.stop,
          icon: this.props.iconStop,
          disabled: isDisabled || isReadonly || !engine.hasCapability('stop')
        }
      case 'mute': {
        const isMuted = engine.muted.value || engine.volume.value <= 0
        return {
          value: 'mute',
          label: isMuted ? text.videoUnmute : text.videoMute,
          icon: isMuted ? this.props.iconMute : this.props.iconVolume,
          disabled: isDisabled || isReadonly || !engine.hasCapability('mute')
        }
      }
      case 'playbackRate': {
        const rate = engine.playbackRate.value
        return {
          value: 'playbackRate',
          label: `${text.videoPlaybackRate}: ${rate}x`,
          icon: this.props.iconPlaybackRate,
          disabled: isDisabled || isReadonly || !engine.hasCapability('playbackRate')
        }
      }
      case 'loop':
        return {
          value: 'loop',
          label: text.videoLoop,
          icon: this.props.iconLoop,
          disabled: isDisabled || isReadonly || !engine.hasCapability('loop')
        }
      case 'pictureInPicture':
        return {
          value: 'pictureInPicture',
          label: text.videoPictureInPicture,
          icon: this.props.iconPictureInPicture,
          disabled: isDisabled || !engine.hasCapability('pictureInPicture')
        }
      case 'fullscreen': {
        const isFullscreen = engine.fullscreen.value
        return {
          value: 'fullscreen',
          label: isFullscreen ? text.videoFullscreenExit : text.videoFullscreen,
          icon: isFullscreen ? this.props.iconFullscreenExit : this.props.iconFullscreen,
          disabled: isDisabled || !engine.hasCapability('fullscreen')
        }
      }
    }
  }

  /**
   * Performs an immediate synchronous width read when mounted in browser DOM.
   *
   * Выполняет немедленное синхронное чтение ширины в браузерном DOM.
   */
  protected updateWidth(): void {
    if (!isDomRuntime() || !this.element.value) {
      return
    }

    const nextWidth = this.element.value.clientWidth
      || this.element.value.offsetWidth
      || this.element.value.getBoundingClientRect().width

    if (nextWidth > 0) {
      this.measuredWidth.value = nextWidth
    }
  }

  /**
   * Calculates inline width required for the bottom playback controls row.
   *
   * Вычисляет ширину в пикселях, необходимую для нижнего ряда кнопок воспроизведения.
   * @param showVolumeSlider whether the volume slider is inline / показан ли ползунок громкости
   * @param showTime whether the time readout is inline / показан ли счётчик времени
   * @param overflowActions actions moved to the overflow menu / действия, перенесённые в меню
   * @returns required bottom row width in pixels / требуемая ширина нижнего ряда в пикселях
   */
  protected calculateBottomWidth(
    showVolumeSlider: boolean,
    showTime: boolean,
    overflowActions: readonly VideoOverflowAction[]
  ): number {
    const overflowSet = new Set<VideoOverflowAction>(overflowActions)
    const itemWidths: number[] = []

    if (this.props.showPlay !== false) {
      itemWidths.push(PLAY_BUTTON_WIDTH)
    }

    if (this.isActionEnabled('stop') && !overflowSet.has('stop')) {
      itemWidths.push(ACTION_WIDTHS.stop)
    }

    const hasInlineMute = this.isActionEnabled('mute') && !overflowSet.has('mute')
    if (hasInlineMute && showVolumeSlider) {
      itemWidths.push(ACTION_WIDTHS.mute + VOLUME_SLIDER_WIDTH)
    } else if (hasInlineMute) {
      itemWidths.push(ACTION_WIDTHS.mute)
    } else if (showVolumeSlider) {
      itemWidths.push(VOLUME_SLIDER_STANDALONE_WIDTH)
    }

    if (showTime) {
      itemWidths.push(TIME_WIDTH)
    }

    const itemsTotal = itemWidths.reduce((sum, itemWidth) => sum + itemWidth, 0)
    const gapsTotal = Math.max(0, itemWidths.length - 1) * ITEM_GAP_WIDTH

    return itemsTotal + gapsTotal
  }

  /**
   * Calculates inline width required for the top-right utility controls row.
   *
   * Вычисляет ширину в пикселях, необходимую для верхнего правого ряда кнопок.
   * @param overflowActions actions moved to the overflow menu / действия, перенесённые в меню
   * @returns required top row width in pixels / требуемая ширина верхнего ряда в пикселях
   */
  protected calculateTopWidth(
    overflowActions: readonly VideoOverflowAction[]
  ): number {
    const overflowSet = new Set<VideoOverflowAction>(overflowActions)
    const itemWidths: number[] = []

    if (this.isActionEnabled('playbackRate') && !overflowSet.has('playbackRate')) {
      itemWidths.push(ACTION_WIDTHS.playbackRate)
    }

    if (this.isActionEnabled('loop') && !overflowSet.has('loop')) {
      itemWidths.push(ACTION_WIDTHS.loop)
    }

    if (this.isActionEnabled('pictureInPicture') && !overflowSet.has('pictureInPicture')) {
      itemWidths.push(ACTION_WIDTHS.pictureInPicture)
    }

    if (overflowActions.length > 0) {
      itemWidths.push(MORE_BUTTON_WIDTH)
    }

    if (this.isActionEnabled('fullscreen') && !overflowSet.has('fullscreen')) {
      itemWidths.push(ACTION_WIDTHS.fullscreen)
    }

    const itemsTotal = itemWidths.reduce((sum, itemWidth) => sum + itemWidth, 0)
    const gapsTotal = Math.max(0, itemWidths.length - 1) * ITEM_GAP_WIDTH

    return itemsTotal + gapsTotal
  }

  /**
   * Synchronizes observed element set with the current root element ref.
   *
   * Синхронизирует набор отслеживаемых элементов с текущей ссылкой на корневой элемент.
   */
  protected syncObserver(): void {
    if (!isDomRuntime()) {
      return
    }

    const nextTargets = new Set<Element>()

    if (this.element.value) {
      nextTargets.add(this.element.value)
    }

    ResizeObserverInstance.getInstance().sync(this.observedElements, nextTargets, this)
  }
}
