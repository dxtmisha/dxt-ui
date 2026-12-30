import { ref, watch, type Ref } from 'vue'
import { type ConstrBind, DesignLifecycleDelayAbstract } from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import type { TextInclude } from '../../classes/TextInclude'
import type { VideoEngine } from './VideoEngine'
import type { VideoPropsBasic } from './props'

/** Selector of interactive interface layers that keep controls visible while hovered or focused / Селектор элементов интерфейса, удерживающих панель видимой при наведении или фокусе */
const INTERFACE_SELECTOR = '[data-video-interface]'

/**
 * Helper class managing custom control visibility, auto-hide delay timers,
 * and accessible control button bindings.
 *
 * Вспомогательный класс управления видимостью панели, таймером автоскрытия
 * и привязками доступных кнопок управления.
 */
export class VideoControls extends DesignLifecycleDelayAbstract<'autohide'> {
  /** Whether controls bar is currently visible / Видима ли сейчас панель управления */
  readonly isVisible = ref<boolean>(true)

  /** Whether focus is inside the controls bar / Находится ли фокус внутри панели управления */
  readonly isFocused = ref<boolean>(false)

  /** Whether the overflow menu is currently open / Открыто ли сейчас меню переполнения */
  readonly isMenuOpen = ref<boolean>(false)

  /** Whether a pointer button is held down / Удерживается ли указатель */
  protected pressed: boolean = false

  /** Whether the mouse is over an interface element / Находится ли мышь над элементом интерфейса */
  protected over: boolean = false

  /** Whether focus was moved with the Tab key / Переносится ли фокус клавишей Tab */
  protected tabbing: boolean = false

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props component properties / свойства компонента
   * @param engine video engine getter / геттер движка видео
   * @param text text include getter / геттер локализации текстов
   * @param element root element ref / ссылка на корневой элемент
   */
  constructor(
    protected readonly props: Readonly<VideoPropsBasic>,
    protected readonly engine: () => VideoEngine,
    protected readonly text: () => TextInclude,
    protected readonly element: Ref<HTMLDivElement | undefined>
  ) {
    super()
  }

  /**
   * Synchronizes auto-hide timer with playback state on mount.
   *
   * Синхронизирует таймер автоскрытия с состоянием воспроизведения при монтировании.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch(
        () => this.engine().isPlaying.value,
        (playing) => {
          if (playing) {
            this.scheduleHide()
          } else {
            this.stopTimeout('autohide')
            this.isVisible.value = true
          }
        }
      )
    )
  }

  /**
   * Checks whether custom controls toolbar should be shown.
   *
   * Проверяет, должна ли быть показана пользовательская панель управления.
   * @returns true if visible / true, если панель должна отображаться
   */
  isControlsShown(): boolean {
    if (!this.props.autoHideControls) {
      return true
    }

    if (!this.engine().isPlaying.value) {
      return true
    }

    if (this.isFocused.value || this.isMenuOpen.value) {
      return true
    }

    return this.isVisible.value
  }

  /**
   * Updates overflow menu open state so controls stay visible while the menu is open.
   *
   * Обновляет состояние открытия меню переполнения, чтобы панель не скрывалась при открытом меню.
   * @param open whether the overflow menu is open / открыто ли меню переполнения
   */
  readonly setMenuOpen = (open: boolean): void => {
    this.isMenuOpen.value = open

    if (open) {
      this.isVisible.value = true
      this.stopTimeout('autohide')
    } else {
      this.scheduleHide()
    }
  }

  /** Shows controls and restarts auto-hide timer / Показывает панель и перезапускает таймер скрытия */
  readonly show = (): void => {
    this.isVisible.value = true
    this.scheduleHide()
  }

  /**
   * Handles pointer entering the player.
   *
   * Обрабатывает вход курсора на плеер.
   * @param event pointer event / событие указателя
   */
  readonly onPointerEnter = (event?: PointerEvent): void => {
    this.over = this.isPointerOverInterface(event)
    this.show()
  }

  /**
   * Handles pointer movement inside the player.
   *
   * Обрабатывает движение курсора внутри плеера.
   * @param event pointer event / событие указателя
   */
  readonly onPointerMove = (event?: PointerEvent): void => {
    if (event) {
      this.pressed = event.buttons > 0
      this.over = this.isPointerOverInterface(event)
    }

    this.show()
  }

  /**
   * Handles pointer press inside the player.
   *
   * Обрабатывает нажатие указателя внутри плеера.
   * @param event pointer event / событие указателя
   */
  readonly onPointerDown = (event?: PointerEvent): void => {
    this.pressed = true
    this.tabbing = false

    if (event) {
      this.over = this.isPointerOverInterface(event)
    }

    this.show()
  }

  /**
   * Handles pointer release or cancellation.
   *
   * Обрабатывает отпускание или отмену указателя.
   */
  readonly onPointerUp = (): void => {
    this.pressed = false
    this.scheduleHide()
  }

  /**
   * Handles pointer leaving the player.
   *
   * Обрабатывает выход курсора с плеера.
   */
  readonly onPointerLeave = (): void => {
    this.over = false
    this.pressed = false
    this.scheduleHide()
  }

  /**
   * Shows controls on keyboard activity in capture phase and tracks Tab navigation.
   *
   * Показывает панель при нажатии клавиши в фазе перехвата и отслеживает навигацию через Tab.
   * @param event keyboard event / событие клавиатуры
   */
  readonly onKeydownCapture = (event: KeyboardEvent): void => {
    if (event.key === 'Tab') {
      this.tabbing = true
    }

    this.show()
  }

  /** Handles focus entering controls / Обрабатывает вход фокуса в панель управления */
  readonly onFocusIn = (): void => {
    this.isFocused.value = true
    this.isVisible.value = true
    this.stopTimeout('autohide')
  }

  /**
   * Handles focus leaving controls without flickering when moving between sibling controls.
   *
   * Обрабатывает выход фокуса из панели управления без мерцания при переходе между соседними кнопками.
   * @param event focus event / событие фокуса
   */
  readonly onFocusOut = (event?: FocusEvent): void => {
    if (
      event?.currentTarget instanceof Element
      && event.relatedTarget instanceof Node
      && event.currentTarget.contains(event.relatedTarget)
    ) {
      return
    }

    this.isFocused.value = false
    this.scheduleHide()
  }

  /**
   * Cycles to the next playback speed preset from `props.playbackRates`.
   *
   * Переключает на следующую скорость воспроизведения из `props.playbackRates`.
   */
  readonly cyclePlaybackRate = async (): Promise<void> => {
    const engine = this.engine()
    const rates = this.props.playbackRates && this.props.playbackRates.length > 0
      ? this.props.playbackRates
      : [0.5, 0.75, 1, 1.25, 1.5, 2]
    const currentIndex = rates.indexOf(engine.playbackRate.value)
    const nextIndex = currentIndex >= 0 ? (currentIndex + 1) % rates.length : 0
    await engine.setPlaybackRate(rates[nextIndex])
  }

  /** Play/Pause button bindings / Привязки кнопки воспроизведения и паузы */
  get playButtonBinds(): ConstrBind {
    const engine = this.engine()
    const text = this.text()
    const isPlaying = engine.isPlaying.value
    const label = isPlaying ? text.pause : text.play

    return {
      icon: isPlaying ? this.props.iconPause : this.props.iconPlay,
      disabled: Boolean(this.props.disabled) || Boolean(this.props.readonly) || (!engine.hasCapability('play') && !engine.hasCapability('pause')),
      ...AriaStaticInclude.label(label),
      ...AriaStaticInclude.pressed(isPlaying),
      onClick: () => {
        void engine.toggle()
        this.show()
      }
    }
  }

  /** Large center play overlay button bindings / Привязки центральной кнопки воспроизведения */
  get overlayPlayButtonBinds(): ConstrBind {
    const engine = this.engine()
    const label = this.text().play

    return {
      icon: this.props.iconPlay,
      disabled: Boolean(this.props.disabled) || Boolean(this.props.readonly),
      ...AriaStaticInclude.label(label),
      onClick: () => {
        void engine.dismissPreviewAndPlay()
      }
    }
  }

  /** Stop button bindings / Привязки кнопки остановки */
  get stopButtonBinds(): ConstrBind {
    const engine = this.engine()
    const label = this.text().stop

    return {
      icon: this.props.iconStop,
      disabled: Boolean(this.props.disabled) || Boolean(this.props.readonly) || !engine.hasCapability('stop'),
      ...AriaStaticInclude.label(label),
      onClick: () => {
        void engine.stop()
        this.show()
      }
    }
  }

  /** Mute/Unmute button bindings / Привязки кнопки звука */
  get muteButtonBinds(): ConstrBind {
    const engine = this.engine()
    const text = this.text()
    const isMuted = engine.muted.value || engine.volume.value <= 0
    const label = isMuted ? text.videoUnmute : text.videoMute

    return {
      icon: isMuted ? this.props.iconMute : this.props.iconVolume,
      disabled: Boolean(this.props.disabled) || Boolean(this.props.readonly) || !engine.hasCapability('mute'),
      ...AriaStaticInclude.label(label),
      ...AriaStaticInclude.pressed(isMuted),
      onClick: () => {
        void engine.toggleMute()
        this.show()
      }
    }
  }

  /** Playback speed button bindings / Привязки кнопки скорости воспроизведения */
  get playbackRateButtonBinds(): ConstrBind {
    const engine = this.engine()
    const rate = engine.playbackRate.value

    return {
      label: `${rate}x`,
      disabled: Boolean(this.props.disabled) || Boolean(this.props.readonly) || !engine.hasCapability('playbackRate'),
      ...AriaStaticInclude.label(`${this.text().videoPlaybackRate}: ${rate}x`),
      onClick: () => {
        void this.cyclePlaybackRate()
        this.show()
      }
    }
  }

  /** Loop toggle button bindings / Привязки кнопки повтора */
  get loopButtonBinds(): ConstrBind {
    const engine = this.engine()
    const isLoop = engine.loop.value

    return {
      icon: this.props.iconLoop,
      selected: isLoop,
      disabled: Boolean(this.props.disabled) || Boolean(this.props.readonly) || !engine.hasCapability('loop'),
      ...AriaStaticInclude.label(this.text().videoLoop),
      ...AriaStaticInclude.pressed(isLoop),
      onClick: () => {
        void engine.toggleLoop()
        this.show()
      }
    }
  }

  /** Picture-in-Picture button bindings / Привязки кнопки картинка-в-картинке */
  get pictureInPictureButtonBinds(): ConstrBind {
    const engine = this.engine()

    return {
      icon: this.props.iconPictureInPicture,
      disabled: Boolean(this.props.disabled) || !engine.hasCapability('pictureInPicture'),
      ...AriaStaticInclude.label(this.text().videoPictureInPicture),
      onClick: () => {
        void engine.togglePictureInPicture()
        this.show()
      }
    }
  }

  /** Fullscreen toggle button bindings / Привязки кнопки полноэкранного режима */
  get fullscreenButtonBinds(): ConstrBind {
    const engine = this.engine()
    const text = this.text()
    const isFullscreen = engine.fullscreen.value
    const label = isFullscreen ? text.videoFullscreenExit : text.videoFullscreen

    return {
      icon: isFullscreen ? this.props.iconFullscreenExit : this.props.iconFullscreen,
      disabled: Boolean(this.props.disabled) || !engine.hasCapability('fullscreen'),
      ...AriaStaticInclude.label(label),
      ...AriaStaticInclude.pressed(isFullscreen),
      onClick: () => {
        void engine.toggleFullscreen()
        this.show()
      }
    }
  }

  /** Overflow menu trigger button bindings / Привязки кнопки вызова меню переполнения */
  get moreButtonBinds(): ConstrBind {
    return {
      icon: this.props.iconMore,
      disabled: Boolean(this.props.disabled),
      ...AriaStaticInclude.label(this.text().more)
    }
  }

  /** Retry button bindings shown in error state / Привязки кнопки повтора в состоянии ошибки */
  get retryButtonBinds(): ConstrBind {
    const engine = this.engine()

    return {
      label: this.text().retry,
      icon: this.props.iconRetry,
      disabled: Boolean(this.props.disabled),
      onClick: () => {
        void engine.reload()
      }
    }
  }

  /**
   * Checks whether the pointer event targets an interface element.
   *
   * Проверяет, находится ли событие указателя над элементом интерфейса.
   * @param event pointer event / событие указателя
   * @returns true if pointer is a mouse over an interface element / true, если мышь над элементом интерфейса
   */
  protected isPointerOverInterface(event?: PointerEvent): boolean {
    return Boolean(
      event
      && event.pointerType === 'mouse'
      && event.target instanceof Element
      && event.target.closest(INTERFACE_SELECTOR)
    )
  }

  /**
   * Checks whether the user is actively interacting with the interface so it should remain visible.
   *
   * Проверяет, взаимодействует ли пользователь с интерфейсом, чтобы панель оставалась видимой.
   * @returns true if busy / true, если интерфейс занят пользователем
   */
  protected isBusy(): boolean {
    if (this.pressed || this.over || this.isFocused.value || this.isMenuOpen.value) {
      return true
    }

    if (!this.tabbing) {
      return false
    }

    const root = this.element.value
    const activeElement = root?.ownerDocument.activeElement

    return Boolean(activeElement && root?.contains(activeElement) && activeElement.closest(INTERFACE_SELECTOR))
  }

  /**
   * Schedules automatic hiding of controls while playing.
   *
   * Планирует автоматическое скрытие панели управления во время воспроизведения.
   */
  protected scheduleHide(): void {
    this.stopTimeout('autohide')

    if (!this.props.autoHideControls || !this.engine().isPlaying.value) {
      return
    }

    const delay = this.props.controlsHideDelay ?? 2500
    if (delay <= 0) {
      return
    }

    this.startTimeout(
      this.onTimeout,
      delay,
      'autohide'
    )
  }

  /**
   * Hides controls when the idle timer expires unless the user is interacting with them.
   *
   * Скрывает панель по истечении таймера бездействия, если пользователь с ней не взаимодействует.
   */
  protected readonly onTimeout = (): void => {
    if (!this.props.autoHideControls || !this.engine().isPlaying.value) {
      return
    }

    if (this.isBusy()) {
      this.scheduleHide()
    } else {
      this.isVisible.value = false
    }
  }
}
