import { isDomRuntime } from '@dxtmisha/functional'

import type { VideoEngine } from './VideoEngine'
import type { VideoPropsBasic } from './props'

/** Interactive descendant tags that handle their own keyboard input / Интерактивные дочерние теги со своей обработкой клавиш */
const INTERACTIVE_TAGS = /* #__PURE__ */ new Set([
  'INPUT',
  'TEXTAREA',
  'SELECT',
  'BUTTON',
  'A'
])

/** Selector matching interactive descendants that own keyboard navigation / Селектор интерактивных потомков со своей клавиатурной навигацией */
const INTERACTIVE_TARGET_SELECTOR = 'input, textarea, select, button, a, [contenteditable="true"], [contenteditable=""], [role="slider"], [role="menuitem"], [role="menu"]'

/**
 * Helper class translating keyboard shortcuts into video playback actions.
 *
 * Вспомогательный класс трансляции горячих клавиш в действия управления видео.
 */
export class VideoKeyboard {
  /**
   * Constructor.
   *
   * Конструктор.
   * @param props component properties / свойства компонента
   * @param engine video engine getter / геттер движка видео
   */
  constructor(
    protected readonly props: Readonly<VideoPropsBasic>,
    protected readonly engine: () => VideoEngine
  ) {
  }

  /**
   * Checks whether keyboard shortcut handling is active.
   *
   * Проверяет, активна ли обработка горячих клавиш.
   * @returns true when enabled / true, если включена
   */
  isEnabled(): boolean {
    if (this.props.keyboard === false) {
      return false
    }

    if (this.props.disabled || this.props.readonly) {
      return false
    }

    return this.engine().isControl()
  }

  /**
   * Handles keydown events on the video root container.
   *
   * Обрабатывает нажатия клавиш на корневом контейнере видео.
   * @param event keyboard event / событие клавиатуры
   */
  readonly onKeydown = (event: KeyboardEvent): void => {
    if (
      !this.isEnabled()
      || event.isComposing
      || event.ctrlKey
      || event.metaKey
      || event.altKey
      || this.isInteractiveTarget(event.target)
    ) {
      return
    }

    const engine = this.engine()
    const rawSeekStep = this.props.seekStep ?? 5
    const seekStep = Number.isFinite(rawSeekStep) && rawSeekStep > 0 ? rawSeekStep : 5
    const rawVolumeStep = this.props.volumeStep ?? 0.1
    const volumeStep = Number.isFinite(rawVolumeStep) && rawVolumeStep > 0 ? rawVolumeStep : 0.1

    switch (event.code) {
      case 'Space':
      case 'KeyK':
        if (engine.hasCapability('play') || engine.hasCapability('pause')) {
          event.preventDefault()
          void engine.toggle()
        }
        break

      case 'KeyM':
        if (engine.hasCapability('mute')) {
          event.preventDefault()
          void engine.toggleMute()
        }
        break

      case 'KeyF':
        if (engine.hasCapability('fullscreen')) {
          event.preventDefault()
          void engine.toggleFullscreen()
        }
        break

      case 'ArrowLeft':
        if (engine.hasCapability('seek')) {
          event.preventDefault()
          void engine.seek(Math.max(0, engine.currentTime.value - seekStep))
        }
        break

      case 'ArrowRight':
        if (engine.hasCapability('seek')) {
          event.preventDefault()
          const target = engine.currentTime.value + seekStep
          const bounded = engine.duration.value > 0
            ? Math.min(engine.duration.value, target)
            : target
          void engine.seek(bounded)
        }
        break

      case 'KeyJ':
        if (engine.hasCapability('seek')) {
          event.preventDefault()
          void engine.seek(Math.max(0, engine.currentTime.value - seekStep * 2))
        }
        break

      case 'KeyL':
        if (engine.hasCapability('seek')) {
          event.preventDefault()
          const target = engine.currentTime.value + seekStep * 2
          const bounded = engine.duration.value > 0
            ? Math.min(engine.duration.value, target)
            : target
          void engine.seek(bounded)
        }
        break

      case 'ArrowUp':
        if (engine.hasCapability('volume')) {
          event.preventDefault()
          void engine.setVolume(Math.min(1, engine.volume.value + volumeStep))
        }
        break

      case 'ArrowDown':
        if (engine.hasCapability('volume')) {
          event.preventDefault()
          void engine.setVolume(Math.max(0, engine.volume.value - volumeStep))
        }
        break

      case 'Home':
        if (engine.hasCapability('seek')) {
          event.preventDefault()
          void engine.seek(0)
        }
        break

      case 'End':
        if (engine.hasCapability('seek') && engine.duration.value > 0) {
          event.preventDefault()
          void engine.seek(engine.duration.value)
        }
        break
    }
  }

  /**
   * Checks whether the event originated from an interactive descendant control.
   *
   * Проверяет, произошло ли событие на интерактивном дочернем элементе.
   * @param target event target / цель события
   * @returns true if target handles its own keys / true, если цель обрабатывает клавиши сама
   */
  protected isInteractiveTarget(target: EventTarget | null): boolean {
    if (!isDomRuntime() || !target || typeof Element === 'undefined' || !(target instanceof Element)) {
      return false
    }

    if (INTERACTIVE_TAGS.has(target.tagName)) {
      return true
    }

    if (target instanceof HTMLElement && target.isContentEditable) {
      return true
    }

    return Boolean(target.closest(INTERACTIVE_TARGET_SELECTOR))
  }
}
