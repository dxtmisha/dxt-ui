import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract,
  isObjectNotArray
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import type { EventClickValue } from '../../types/eventClickTypes'
import type { MenuControlItem } from '../Menu'
import type { WindowEmitOptions } from '../Window'
import { Video } from './Video'

import type { VideoPropsBasic } from './props'
import type {
  VideoClasses,
  VideoComponents,
  VideoEmits,
  VideoExpose,
  VideoSlots
} from './types'

/**
 * VideoDesign rendering and composition class.
 *
 * Класс рендеринга и композиции VideoDesign.
 */
export class VideoDesign<
  COMP extends VideoComponents,
  EXPOSE extends VideoExpose,
  CLASSES extends VideoClasses,
  P extends VideoPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    VideoEmits,
    EXPOSE,
    VideoSlots,
    CLASSES,
    P
  > {
  /** Video logic constructor / Логический конструктор Video */
  protected readonly item: Video

  /**
   * Constructor for creating a VideoDesign instance.
   *
   * Конструктор для создания экземпляра VideoDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, VideoEmits, P>,
    ItemConstructor: typeof Video = Video
  ) {
    super(
      name,
      props,
      options
    )

    this.item = new ItemConstructor(
      this.props,
      this.element,
      this.naming,
      this.components,
      this.slots,
      this.emits
    )
  }

  /**
   * Renders the inner video stage container.
   *
   * Рендерит внутреннюю сцену видеоплеера.
   * @returns stage VNode / VNode сцены
   */
  readonly renderStage = (): VNode => {
    const children: VNode[] = []

    if (!this.item.isEmbedMode() && !this.item.isEmpty()) {
      children.push(this.renderPlayer())
    }

    const embed = this.renderEmbed()
    if (embed) {
      children.push(embed)
    }

    const poster = this.renderPoster()
    if (poster) {
      children.push(poster)
    }

    const playOverlay = this.renderPlayOverlay()
    if (playOverlay) {
      children.push(playOverlay)
    }

    const loading = this.renderLoading()
    if (loading) {
      children.push(loading)
    }

    const badge = this.renderBadge()
    if (badge) {
      children.push(badge)
    }

    const overlay = this.renderOverlay()
    if (overlay) {
      children.push(overlay)
    }

    const controls = this.renderControls()
    if (controls) {
      children.push(controls)
    }

    const error = this.renderError()
    if (error) {
      children.push(error)
    }

    const empty = this.renderEmpty()
    if (empty) {
      children.push(empty)
    }

    this.initSlot('default', children, this.item.slotData)

    return h(
      'div',
      {
        key: 'stage',
        class: this.classes?.value.stage
      },
      children
    )
  }

  /**
   * Renders the controllable player mount container.
   *
   * Рендерит контейнер монтирования управляемого плеера.
   * @returns player VNode / VNode плеера
   */
  readonly renderPlayer = (): VNode => {
    return h(
      'div',
      {
        key: 'player',
        ref: this.item.playerElement,
        class: this.classes?.value.player,
        onClick: this.item.isCustomControlsShown()
          ? () => {
              void this.item.i('engine').toggle()
              this.item.i('controls').show()
            }
          : undefined
      }
    )
  }

  /**
   * Renders SSR-safe fallback embed descriptor (`<iframe>` or `<video>`) without `v-html`.
   *
   * Рендерит SSR-безопасный резервный тег вставки (`<iframe>` или `<video>`) без `v-html`.
   * @returns embed VNode or undefined / VNode вставки или undefined
   */
  readonly renderEmbed = (): VNode | undefined => {
    if (!this.item.isEmbedMode()) {
      return undefined
    }

    const descriptor = this.item.embedDescriptor
    if (!descriptor) {
      return undefined
    }

    const elementAttrs: Record<string, unknown> = { ...descriptor.attributes }
    if (descriptor.tag === 'iframe' && !elementAttrs.title) {
      elementAttrs.title = this.props.title ?? this.item.i('text').video
    }

    return h(
      'div',
      {
        key: 'embed',
        class: this.classes?.value.embed
      },
      [
        h(descriptor.tag, elementAttrs)
      ]
    )
  }

  /**
   * Renders preview poster facade or custom `poster` slot.
   *
   * Рендерит фасад-обложку превью или пользовательский слот `poster`.
   * @returns poster VNode or undefined / VNode постера или undefined
   */
  readonly renderPoster = (): VNode | undefined => {
    if (!this.item.isPreview()) {
      return undefined
    }

    const slot = this.initSlot('poster', undefined, this.item.slotData)
    let content: VNode[]

    if (slot) {
      content = [slot]
    } else if (this.item.hasPosterImage()) {
      content = this.item.callInstance('image', item => item.render(), [])
    } else if (this.item.provider === 'direct' && this.props.src) {
      content = [
        h('video', {
          'key': 'posterVideo',
          'src': this.props.src,
          'preload': 'metadata',
          'muted': true,
          'playsinline': true,
          'tabindex': -1,
          'aria-hidden': 'true'
        })
      ]
    } else {
      content = []
    }

    return h(
      'div',
      {
        key: 'poster',
        class: this.classes?.value.poster,
        onClick: () => {
          void this.item.i('engine').dismissPreviewAndPlay()
        }
      },
      content
    )
  }

  /**
   * Renders central play button overlay when preview facade is active.
   *
   * Рендерит центральную кнопку запуска поверх активного превью.
   * @returns play overlay VNode or undefined / VNode кнопки запуска или undefined
   */
  readonly renderPlayOverlay = (): VNode | undefined => {
    if (!this.item.isPreview() || this.slots?.poster) {
      return undefined
    }

    const controls = this.item.i('controls')
    const buttonNodes = this.components?.render(
      'button',
      mergeProps(
        controls.overlayPlayButtonBinds,
        this.props.buttonAttrs ?? {},
        { class: this.classes?.value.playOverlayButton }
      ),
      undefined,
      'playOverlayButton'
    ) ?? []

    if (buttonNodes.length === 0) {
      return undefined
    }

    return h(
      'div',
      {
        key: 'playOverlay',
        class: this.classes?.value.playOverlay
      },
      buttonNodes
    )
  }

  /**
   * Renders loading indicator overlay or custom `loading` slot.
   *
   * Рендерит индикатор загрузки или пользовательский слот `loading`.
   * @returns loading VNode or undefined / VNode загрузки или undefined
   */
  readonly renderLoading = (): VNode | undefined => {
    if (!this.item.isLoading()) {
      return undefined
    }

    const slot = this.initSlot('loading', undefined, this.item.slotData)
    const userLoading = isObjectNotArray(this.props.loading) ? this.props.loading : {}
    const content = slot
      ? [slot]
      : (this.components?.render(
          'progress',
          mergeProps({ circular: true, visible: true }, userLoading),
          undefined,
          'loadingProgress'
        ) ?? [h('span', { key: 'loadingText' }, this.item.i('text').loading)])

    return h(
      'div',
      {
        key: 'loading',
        class: this.classes?.value.loading
      },
      content
    )
  }

  /**
   * Renders provider name badge when `showProviderBadge` is enabled.
   *
   * Рендерит бейдж названия провайдера при включённом `showProviderBadge`.
   * @returns badge VNode or undefined / VNode бейджа или undefined
   */
  readonly renderBadge = (): VNode | undefined => {
    if (!this.props.showProviderBadge || !this.item.provider) {
      return undefined
    }

    return h(
      'div',
      {
        'key': 'badge',
        'class': this.classes?.value.badge,
        'data-video-interface': 'top'
      },
      this.item.provider
    )
  }

  /**
   * Renders persistent `overlay` slot content over the stage.
   *
   * Рендерит постоянный слот `overlay` поверх сцены.
   * @returns overlay VNode or undefined / VNode оверлея или undefined
   */
  readonly renderOverlay = (): VNode | undefined => {
    const slot = this.initSlot('overlay', undefined, this.item.slotData)
    if (!slot) {
      return undefined
    }

    return h(
      'div',
      {
        key: 'overlay',
        class: this.classes?.value.overlay
      },
      [slot]
    )
  }

  /**
   * Renders custom controls bar or custom `controls` slot.
   *
   * Рендерит пользовательскую панель управления или слот `controls`.
   * @returns controls VNode or undefined / VNode панели управления или undefined
   */
  readonly renderControls = (): VNode | undefined => {
    if (!this.item.isCustomControlsShown()) {
      return undefined
    }

    const controls = this.item.i('controls')
    const slot = this.initSlot('controls', undefined, this.item.slotData)

    if (slot) {
      return h(
        'div',
        {
          'key': 'controls',
          'class': this.classes?.value.controls,
          'data-video-interface': 'bottom',
          'onFocusin': controls.onFocusIn,
          'onFocusout': controls.onFocusOut
        },
        [slot]
      )
    }

    const children: VNode[] = []
    const controlsEnd = this.renderControlsEnd()
    if (controlsEnd) {
      children.push(controlsEnd)
    }

    const controlsBar = this.renderControlsBar()
    if (controlsBar) {
      children.push(controlsBar)
    }

    if (this.props.showTimeline !== false) {
      children.push(this.renderTimeline())
    }

    if (children.length === 0) {
      return undefined
    }

    return h(
      'div',
      {
        key: 'controls',
        class: this.classes?.value.controls,
        onFocusin: controls.onFocusIn,
        onFocusout: controls.onFocusOut
      },
      children
    )
  }

  /**
   * Renders timeline seek bar with buffered and progress tracks.
   *
   * Рендерит шкалу перемотки с дорожками буферизации и прогресса.
   * @returns timeline VNode / VNode шкалы перемотки
   */
  readonly renderTimeline = (): VNode => {
    const timeline = this.item.i('timeline')

    return h(
      'div',
      {
        'key': 'timeline',
        'class': this.classes?.value.timeline,
        'data-video-interface': 'bottom'
      },
      [
        h(
          'div',
          {
            key: 'timelineTrack',
            class: this.classes?.value.timelineTrack
          },
          [
            h('div', { key: 'timelineBuffered', class: this.classes?.value.timelineBuffered }),
            h('div', { key: 'timelineProgress', class: this.classes?.value.timelineProgress })
          ]
        ),
        h(
          'input',
          mergeProps(
            timeline.timelineInputBinds,
            {
              key: 'timelineInput',
              class: this.classes?.value.timelineInput
            }
          )
        )
      ]
    )
  }

  /**
   * Renders toolbar buttons row inside custom controls.
   *
   * Рендерит строку кнопок панели управления.
   * @returns controls bar VNode or undefined / VNode строки кнопок или undefined
   */
  readonly renderControlsBar = (): VNode | undefined => {
    const controls = this.item.i('controls')
    const overflow = this.item.i('overflow')
    const timeline = this.item.i('timeline')
    const startChildren: VNode[] = []

    if (this.props.showPlay !== false) {
      startChildren.push(...this.renderToolbarButton('play', controls.playButtonBinds))
    }

    if (overflow.isInline('stop')) {
      startChildren.push(...this.renderToolbarButton('stop', controls.stopButtonBinds))
    }

    if (this.props.showVolume !== false) {
      const volumeChildren: VNode[] = []

      if (overflow.isInline('mute')) {
        volumeChildren.push(...this.renderToolbarButton('mute', controls.muteButtonBinds))
      }

      if (overflow.isVolumeSliderShown()) {
        const volumeSliderNode = this.components?.renderOne(
          'slider',
          mergeProps(
            timeline.volumeSliderBinds,
            this.props.sliderAttrs ?? {},
            {
              key: 'volumeSlider',
              class: this.classes?.value.volumeSlider
            }
          ),
          undefined,
          'volumeSlider'
        )

        volumeChildren.push(
          volumeSliderNode ?? h(
            'input',
            mergeProps(
              timeline.volumeInputBinds,
              {
                key: 'volumeSlider',
                class: this.classes?.value.volumeSlider
              }
            )
          )
        )
      }

      if (volumeChildren.length > 0) {
        startChildren.push(
          h(
            'div',
            { key: 'volume', class: this.classes?.value.volume },
            volumeChildren
          )
        )
      }
    }

    if (overflow.isTimeShown()) {
      startChildren.push(
        h(
          'span',
          { key: 'time', class: this.classes?.value.time },
          `${timeline.currentTimeFormatted} / ${timeline.durationFormatted}`
        )
      )
    }

    if (startChildren.length === 0) {
      return undefined
    }

    return h(
      'div',
      {
        'key': 'controlsBar',
        'class': this.classes?.value.controlsBar,
        'data-video-interface': 'bottom'
      },
      [
        h('div', { key: 'controlsStart', class: this.classes?.value.controlsStart }, startChildren)
      ]
    )
  }

  /**
   * Renders top-right utility controls group (speed, loop, Picture-in-Picture, overflow menu, fullscreen).
   *
   * Рендерит верхнюю правую группу кнопок (скорость, повтор, картинка-в-картинке, меню переполнения, полный экран).
   * @returns top-right controls VNode or undefined / VNode верхней правой группы кнопок или undefined
   */
  readonly renderControlsEnd = (): VNode | undefined => {
    const controls = this.item.i('controls')
    const overflow = this.item.i('overflow')
    const endChildren: VNode[] = []

    if (overflow.isInline('playbackRate')) {
      endChildren.push(...this.renderToolbarButton('rate', controls.playbackRateButtonBinds))
    }

    if (overflow.isInline('loop')) {
      endChildren.push(...this.renderToolbarButton('loop', controls.loopButtonBinds))
    }

    if (overflow.isInline('pictureInPicture')) {
      endChildren.push(...this.renderToolbarButton('pip', controls.pictureInPictureButtonBinds))
    }

    const overflowMenu = this.renderOverflowMenu()
    if (overflowMenu) {
      endChildren.push(overflowMenu)
    }

    if (overflow.isInline('fullscreen')) {
      endChildren.push(...this.renderToolbarButton('fullscreen', controls.fullscreenButtonBinds))
    }

    if (endChildren.length === 0) {
      return undefined
    }

    return h(
      'div',
      {
        'key': 'controlsEnd',
        'class': this.classes?.value.controlsEnd,
        'data-video-interface': 'top'
      },
      endChildren
    )
  }

  /**
   * Renders the responsive overflow menu grouping toolbar actions that do not fit inline.
   *
   * Рендерит адаптивное меню переполнения для кнопок панели, не помещающихся в строку.
   * @returns overflow menu VNode or undefined / VNode меню переполнения или undefined
   */
  readonly renderOverflowMenu = (): VNode | undefined => {
    const overflow = this.item.i('overflow')
    if (!overflow.hasOverflowMenu()) {
      return undefined
    }

    const controls = this.item.i('controls')
    const engine = this.item.i('engine')

    return this.components?.renderOne(
      'menu',
      mergeProps(
        {
          key: 'overflowMenu',
          list: overflow.menuItems.value,
          selected: overflow.selectedMenuValues.value,
          tag: 'button',
          roleList: 'menu',
          roleItem: 'menuitem',
          autoClose: true,
          embedded: engine.fullscreen.value,
          onClickLite: (eventValue: EventClickValue) => {
            overflow.onMenuSelect(eventValue.value)
          },
          onWindow: (options: WindowEmitOptions) => {
            controls.setMenuOpen(options.open)
          }
        },
        this.props.menuAttrs ?? {}
      ),
      {
        control: (menuProps: MenuControlItem) => this.renderToolbarButton(
          'more',
          mergeProps(menuProps.binds, controls.moreButtonBinds)
        )
      },
      'overflowMenu'
    )
  }

  /**
   * Renders a toolbar button using the connected `button` component.
   *
   * Рендерит кнопку панели инструментов через подключённый компонент `button`.
   * @param key unique render key / уникальный ключ рендеринга
   * @param binds button bindings / привязки кнопки
   * @returns rendered button nodes / VNode кнопки
   */
  readonly renderToolbarButton = (
    key: string,
    binds: Record<string, unknown>
  ): VNode[] => {
    return this.components?.render(
      'button',
      mergeProps(this.props.buttonAttrs ?? {}, binds, { class: this.classes?.value.controlButton }),
      undefined,
      key
    ) ?? []
  }

  /**
   * Renders error state overlay or custom `error` slot.
   *
   * Рендерит состояние ошибки или пользовательский слот `error`.
   * @returns error VNode or undefined / VNode ошибки или undefined
   */
  readonly renderError = (): VNode | undefined => {
    if (!this.item.isError()) {
      return undefined
    }

    const slot = this.initSlot('error', undefined, this.item.slotData)
    const content: VNode[] = slot
      ? [slot]
      : [
          ...(this.props.iconError
            ? (this.components?.render('icon', { icon: this.props.iconError }, undefined, 'errorIcon') ?? [])
            : []),
          h('span', { key: 'errorText' }, this.item.getErrorText()),
          ...this.components?.render(
            'button',
            mergeProps(this.props.buttonAttrs ?? {}, this.item.i('controls').retryButtonBinds),
            undefined,
            'retryButton'
          ) ?? []
        ]

    return h(
      'div',
      {
        key: 'error',
        class: this.classes?.value.error,
        ...AriaStaticInclude.role('alert')
      },
      content
    )
  }

  /**
   * Renders empty source overlay or custom `empty` slot.
   *
   * Рендерит пустое состояние при отсутствии источника или слот `empty`.
   * @returns empty VNode or undefined / VNode пустого состояния или undefined
   */
  readonly renderEmpty = (): VNode | undefined => {
    if (!this.item.isEmpty() || this.item.isError()) {
      return undefined
    }

    const slot = this.initSlot('empty', undefined, this.item.slotData)
    const content: VNode[] = slot
      ? [slot]
      : [
          ...(this.props.iconEmpty
            ? (this.components?.render('icon', { icon: this.props.iconEmpty }, undefined, 'emptyIcon') ?? [])
            : []),
          h('span', { key: 'emptyText' }, this.item.getEmptyText())
        ]

    return h(
      'div',
      {
        key: 'empty',
        class: this.classes?.value.empty
      },
      content
    )
  }

  /**
   * Initialization of all the necessary properties for work.
   *
   * Инициализация всех необходимых свойств для работы.
   * @returns exposed properties / открытые свойства
   */
  protected initExpose(): EXPOSE {
    return this.item.expose as EXPOSE
  }

  /**
   * Improvement of the obtained list of classes.
   *
   * Доработка полученного списка классов.
   * @returns list of classes / список классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        stage: this.naming.getSubClass('stage'),
        player: this.naming.getSubClass('player'),
        embed: this.naming.getSubClass('embed'),
        poster: this.naming.getSubClass('poster'),
        playOverlay: this.naming.getSubClass('playOverlay'),
        playOverlayButton: this.naming.getSubClass('playOverlayButton'),
        loading: this.naming.getSubClass('loading'),
        controls: this.naming.getSubClass('controls'),
        timeline: this.naming.getSubClass('timeline'),
        timelineTrack: this.naming.getSubClass('timelineTrack'),
        timelineBuffered: this.naming.getSubClass('timelineBuffered'),
        timelineProgress: this.naming.getSubClass('timelineProgress'),
        timelineInput: this.naming.getSubClass('timelineInput'),
        controlsBar: this.naming.getSubClass('controlsBar'),
        controlsStart: this.naming.getSubClass('controlsStart'),
        controlsEnd: this.naming.getSubClass('controlsEnd'),
        controlButton: this.naming.getSubClass('controlButton'),
        time: this.naming.getSubClass('time'),
        volume: this.naming.getSubClass('volume'),
        volumeSlider: this.naming.getSubClass('volumeSlider'),
        badge: this.naming.getSubClass('badge'),
        overlay: this.naming.getSubClass('overlay'),
        error: this.naming.getSubClass('error'),
        empty: this.naming.getSubClass('empty')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Refinement of the received list of styles.
   *
   * Доработка полученного списка стилей.
   * @returns list of styles / список стилей
   */
  protected initStyles(): ConstrStyles {
    return {
      ...this.item.styles
    }
  }

  /**
   * A method for rendering.
   *
   * Метод для рендеринга.
   * @returns virtual node of the root element / виртуальный узел корневого элемента
   */
  protected initRender(): VNode {
    return h(
      'div',
      mergeProps(
        this.getAttrs(),
        this.item.binds,
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      ),
      [
        this.renderStage()
      ]
    )
  }
}
