import { mergeProps, type VNode } from 'vue'
import { type ConstrBind } from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import type { TextInclude } from '../../classes/TextInclude'
import type { ButtonPropsBasic } from '../Button'
import type { IconValue } from '../Icon'

import type { GalleryInterface } from './GalleryInterface'
import type { GalleryZoom } from './GalleryZoom'
import type { GalleryProps } from './props'

/**
 * Builds the bindings of the toolbar buttons of the gallery.
 * A button at a zoom limit gets `aria-disabled` instead of `disabled`, so the focus stays inside the window.
 *
 * Формирует привязки кнопок панели галереи.
 * Кнопка на пределе масштаба получает `aria-disabled` вместо `disabled`, поэтому фокус остаётся внутри окна.
 */
export class GalleryNavigation {
  /**
   * Constructor for GalleryNavigation.
   *
   * Конструктор для GalleryNavigation.
   * @param props component properties / свойства компонента
   * @param interfaceState lazy getter of the interface visibility / ленивый геттер видимости интерфейса
   * @param text lazy getter of the localized texts / ленивый геттер локализованных текстов
   * @param zoom lazy getter of the zoom state / ленивый геттер состояния масштаба
   */
  constructor(
    protected readonly props: Readonly<GalleryProps>,
    protected readonly interfaceState: () => GalleryInterface,
    protected readonly text: () => TextInclude,
    protected readonly zoom: () => GalleryZoom
  ) {}

  /**
   * Returns the bindings of the close button.
   * The window closes on a click on an element with its close class.
   *
   * Возвращает привязки кнопки закрытия.
   * Окно закрывается по клику на элементе с его классом закрытия.
   * @param className close class of the window / класс закрытия окна
   * @returns button bindings / привязки кнопки
   */
  getCloseBinds(className: string): ConstrBind<ButtonPropsBasic> {
    return mergeProps(
      this.toBinds(this.text().close, this.props.iconClose, this.props.buttonCloseAttrs),
      { 'class': className, 'data-gallery-close': true }
    ) as ConstrBind<ButtonPropsBasic>
  }

  /**
   * Returns the bindings of the download button, a link to the file.
   * A file of another origin ignores `download` and opens in a new tab, so the gallery stays open.
   *
   * Возвращает привязки кнопки скачивания — ссылки на файл.
   * Файл с другого источника игнорирует `download` и открывается в новой вкладке, поэтому галерея остаётся открытой.
   * @param href link to the file / ссылка на файл
   * @returns button bindings / привязки кнопки
   */
  getDownloadBinds(href: string): ConstrBind<ButtonPropsBasic> {
    return this.toBinds(
      this.text().download,
      this.props.iconDownload,
      this.props.buttonDownloadAttrs,
      { href, download: '', target: '_blank', onVnodeBeforeUnmount: this.keepFocus }
    )
  }

  /**
   * Returns the bindings of the button that hides the interface.
   *
   * Возвращает привязки кнопки, скрывающей интерфейс.
   * @returns button bindings / привязки кнопки
   */
  getHideBinds(): ConstrBind<ButtonPropsBasic> {
    return this.toBinds(
      this.text().hide,
      this.props.iconHide,
      this.props.buttonHideAttrs,
      { onClick: this.interfaceState().hide }
    )
  }

  /**
   * Returns the bindings of the zoom-in button.
   *
   * Возвращает привязки кнопки увеличения.
   * @returns button bindings / привязки кнопки
   */
  getZoomInBinds(): ConstrBind<ButtonPropsBasic> {
    return this.toBinds(
      this.text().zoomIn,
      this.props.iconZoomIn,
      this.props.buttonZoomInAttrs,
      { ...AriaStaticInclude.disabled(this.zoom().isMax()), onClick: this.zoom().zoomIn }
    )
  }

  /**
   * Returns the bindings of the zoom-out button.
   *
   * Возвращает привязки кнопки уменьшения.
   * @returns button bindings / привязки кнопки
   */
  getZoomOutBinds(): ConstrBind<ButtonPropsBasic> {
    return this.toBinds(
      this.text().zoomOut,
      this.props.iconZoomOut,
      this.props.buttonZoomOutAttrs,
      { ...AriaStaticInclude.disabled(!this.zoom().isZoomed()), onClick: this.zoom().zoomOut }
    )
  }

  /**
   * Returns the bindings of the reset button.
   *
   * Возвращает привязки кнопки сброса масштаба.
   * @returns button bindings / привязки кнопки
   */
  getZoomResetBinds(): ConstrBind<ButtonPropsBasic> {
    return this.toBinds(
      this.text().zoomReset,
      this.props.iconZoomReset,
      this.props.buttonZoomResetAttrs,
      { ...AriaStaticInclude.disabled(!this.zoom().isZoomed()), onClick: this.zoom().reset }
    )
  }

  /**
   * Moves the focus to the close button when the focused button is removed, for example the download
   * button on an image without a file. Otherwise the focus leaves the window and the keys stop working.
   *
   * Переносит фокус на кнопку закрытия, когда удаляется кнопка в фокусе, например кнопка скачивания
   * на изображении без файла. Иначе фокус уходит из окна и клавиши перестают работать.
   * @param vnode node of the removed button / узел удаляемой кнопки
   */
  protected readonly keepFocus = (vnode: VNode): void => {
    const element = vnode.el

    if (element instanceof HTMLElement && element === document.activeElement) {
      element
        .closest('[data-gallery-body]')
        ?.querySelector<HTMLElement>('[data-gallery-close]')
        ?.focus({ preventScroll: true })
    }
  }

  /**
   * Builds the bindings of an icon button.
   *
   * Формирует привязки кнопки с иконкой.
   * @param label accessible button label / доступное название кнопки
   * @param icon button icon / иконка кнопки
   * @param attrs additional button attributes / дополнительные атрибуты кнопки
   * @param binds state bindings of the button / привязки состояния кнопки
   * @returns button bindings / привязки кнопки
   */
  protected toBinds(
    label: string | undefined,
    icon: IconValue | undefined,
    attrs?: ConstrBind<ButtonPropsBasic>,
    binds: Record<string, unknown> = {}
  ): ConstrBind<ButtonPropsBasic> {
    return mergeProps(
      {
        icon,
        hasLabelMinWidth: false,
        title: label,
        ...AriaStaticInclude.label(label),
        ...binds
      },
      (attrs ?? {}) as Record<string, unknown>
    ) as ConstrBind<ButtonPropsBasic>
  }
}
