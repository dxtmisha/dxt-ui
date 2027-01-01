import { MediaSocial } from '@dxtmisha/media'
import {
  type ConstrBind,
  type ConstrItems,
  DesignLogicAbstract,
  isDomRuntime
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { TextInclude } from '../../classes/TextInclude'
import { ButtonInclude } from '../Button'
import { SkeletonInclude } from '../Skeleton'
import { SnippetStatus } from '../Snippet/SnippetStatus'

import { ShareCopy } from './ShareCopy'

import type { ShareNetwork } from './basicTypes'
import type { ShareProps } from './props'
import type { ShareComponents, ShareEmits, ShareSlots } from './types'

/** Addresses of the sharing pages / Адреса страниц отправки ссылки */
const SHARE_ADDRESSES: Record<ShareNetwork, (url: string, title: string) => string> = {
  email: (url, title) => `mailto:?subject=${title}&body=${url}`,
  facebook: url => `https://www.facebook.com/sharer/sharer.php?u=${url}`,
  linkedin: url => `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
  telegram: (url, title) => `https://t.me/share/url?url=${url}&text=${title}`,
  vk: (url, title) => `https://vk.com/share.php?url=${url}&title=${title}`,
  whatsapp: (url, title) => `https://wa.me/?text=${title}%20${url}`,
  x: (url, title) => `https://x.com/intent/post?url=${url}&text=${title}`
}

/** Beginning of an address with a scheme / Начало адреса со схемой */
const ABSOLUTE_ADDRESS_EXPRESSION = /^[a-z][a-z0-9+.-]*:/i

/** Share dependency constructors type / Тип конструкторов зависимостей Share */
export type ShareConstructors = {
  /** Buttons constructor / Конструктор кнопок */
  button: typeof ButtonInclude
  /** Link copying constructor / Конструктор копирования ссылки */
  copy: typeof ShareCopy
  /** Skeleton constructor / Конструктор скелетона */
  skeleton: typeof SkeletonInclude
  /** Live region of the copying result / Живая область результата копирования */
  status: typeof SnippetStatus
  /** Text manager constructor / Конструктор менеджера текста */
  text: typeof TextInclude
}

/**
 * Share orchestrator: sends the address of a page to social networks, the system dialog or the clipboard.
 *
 * Оркестратор Share: отправляет адрес страницы в социальные сети, системное окно или буфер обмена.
 */
export class Share extends DesignLogicAbstract<
  HTMLDivElement,
  ShareComponents,
  ShareEmits,
  ShareSlots,
  ShareProps,
  ShareConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ShareConstructors> = {
    button: {
      item: ButtonInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({
          type: 'button',
          ...(this.props.isSkeleton ? { isSkeleton: true } : {})
        })
      ]
    },
    copy: {
      item: ShareCopy,
      parameters: () => [
        this.props,
        () => this.getUrl(),
        this.emits
      ]
    },
    skeleton: SkeletonInclude.getConstrItem(this.props, this.naming, ['classBackground']),
    status: {
      item: SnippetStatus,
      parameters: () => [
        this.naming,
        () => this.i('copy'),
        () => this.i('text')
      ]
    },
    text: TextInclude.getConstrItem(this.props)
  }

  /** Bindings of the root element / Привязки корневого элемента */
  get binds(): ConstrBind {
    return {
      ...AriaStaticInclude.role('group'),
      ...AriaStaticInclude.label(this.i('text').share)
    }
  }

  /**
   * Shared address: the property, or the address of the current page after mounting.
   *
   * Отправляемый адрес: свойство или адрес текущей страницы после монтирования.
   * @returns address or undefined / адрес или undefined
   */
  getUrl(): string | undefined {
    const url = this.props.url
    const isClient = this.isMounted.value && isDomRuntime()

    if (!url) {
      return isClient ? window.location.href : undefined
    }

    // A network cannot open a relative address
    if (
      isClient
      && !ABSOLUTE_ADDRESS_EXPRESSION.test(url)
    ) {
      return new URL(url, window.location.href).href
    }

    return url
  }

  /**
   * Returns the networks that can be shown. Unknown values, for example from settings, are skipped.
   *
   * Возвращает сети, которые можно показать. Неизвестные значения, например из настроек, пропускаются.
   * @returns list of networks / список сетей
   */
  getNetworks(): ShareNetwork[] {
    return (this.props.networks ?? []).filter(network => Object.hasOwn(SHARE_ADDRESSES, network))
  }

  /** Whether the system share dialog is available / Доступно ли системное окно «Поделиться» */
  isNative(): boolean {
    return !this.props.nativeHide
      && this.isMounted.value
      && isDomRuntime()
      && typeof navigator.share === 'function'
  }

  /** Bindings of the system share button / Привязки кнопки системного окна */
  getNativeBinds(): ConstrBind {
    return {
      icon: this.props.iconShare,
      onClick: this.onNative,
      ...AriaStaticInclude.label(this.i('text').share)
    }
  }

  /** Bindings of the copy button / Привязки кнопки копирования */
  getCopyBinds(): ConstrBind {
    return {
      icon: this.i('copy').isCopied() ? this.props.iconCopied : this.props.iconCopy,
      onClick: this.i('copy').copy,
      ...AriaStaticInclude.label(this.i('text').copyLink)
    }
  }

  /**
   * Bindings of a network button. Without an address the button is not a link.
   *
   * Привязки кнопки сети. Без адреса кнопка не является ссылкой.
   * @param network social network / социальная сеть
   * @returns button bindings / привязки кнопки
   */
  getNetworkBinds(network: ShareNetwork): ConstrBind {
    const data = network === 'email' ? undefined : MediaSocial.get(network)
    const name = network === 'email' ? this.i('text').email : data?.name ?? network
    const icon = network === 'email' ? this.props.iconEmail : data?.icon
    const url = this.getUrl()

    return {
      ...icon ? { icon } : { label: name },
      ...AriaStaticInclude.label(name),
      ...url
        ? {
            tag: 'a',
            href: SHARE_ADDRESSES[network](
              encodeURIComponent(url),
              encodeURIComponent(this.props.title ?? '')
            ),
            ...network === 'email'
              ? {}
              : { target: '_blank', rel: 'noopener noreferrer' }
          }
        : {}
    }
  }

  /**
   * Reports the opening of a network link. The button does not report clicks of a native link,
   * so the click is caught on the element around it.
   *
   * Сообщает об открытии ссылки сети. Кнопка не сообщает о кликах обычной ссылки,
   * поэтому клик перехватывается на элементе вокруг неё.
   * @param event click event / событие клика
   * @param network social network / социальная сеть
   */
  onNetworkClick(
    event: MouseEvent,
    network: ShareNetwork
  ): void {
    const url = this.getUrl()

    if (
      url
      && (event.target as Element | null)?.closest('a[href]')
    ) {
      this.emits?.('share', network, url)
    }
  }

  /** Opens the system share dialog / Открывает системное окно «Поделиться» */
  readonly onNative = async (): Promise<void> => {
    const url = this.getUrl()

    if (!url) {
      return
    }

    try {
      await navigator.share({ url, title: this.props.title })
      this.emits?.('share', 'native', url)
    } catch {
      // The user closed the dialog: there is nothing to report
    }
  }
}
