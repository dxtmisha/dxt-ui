// ai-none

import { isNull } from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import type { AriaList } from '../../types/ariaTypes'
import type { RoleType } from '../../types/roleTypes'
import type { CarouselItemProps } from './props'

/**
 * Helper class for managing CarouselItem data, states, and accessibility.
 *
 * Вспомогательный класс для управления данными, состояниями и доступностью CarouselItem.
 */
export class CarouselItemData {
  /**
   * Constructor for initializing CarouselItemData.
   *
   * Конструктор для инициализации CarouselItemData.
   * @param props input reactive properties / входные реактивные свойства
   */
  constructor(
    protected readonly props: Readonly<CarouselItemProps>
  ) {}

  /**
   * Returns the slide's role, accessible label, and optional hidden state.
   * Keeps link slides anchored to visible text unless explicit ariaLabel is passed,
   * and omits aria-label on plain anchor placeholders without destination or role.
   *
   * Возвращает роль, доступную метку и признак скрытого слайда.
   * Не перезаписывает видимый текст ссылок автоматической меткой без явного ariaLabel
   * и не задаёт aria-label для тега a без назначения или роли.
   * @returns ARIA attribute dictionary / словарь ARIA-атрибутов
   */
  get aria(): AriaList {
    const role = this.role
    const aria: AriaList = {
      ...AriaStaticInclude.role(role),
      ...AriaStaticInclude.label(this.resolveAriaLabel(role))
    }

    if (role && role !== 'link') {
      Object.assign(aria, AriaStaticInclude.roledescription('slide'))
    }

    if (this.isHidden()) {
      Object.assign(aria, AriaStaticInclude.hidden())
    }

    return aria
  }

  /**
   * Uses the explicit label or falls back to the slide identifier and total, treating blank strings as absent.
   *
   * Использует явную метку либо номер слайда и общее число слайдов, пропуская строки из пробелов.
   * @returns label string or undefined / строка метки или undefined
   */
  get label(): string | undefined {
    const { ariaLabel, slide, total } = this.props

    if (ariaLabel?.trim()) {
      return ariaLabel
    }

    if (isNull(slide) || String(slide).trim() === '') {
      return undefined
    }

    return !isNull(total) && String(total).trim() !== ''
      ? `${slide} / ${total}`
      : String(slide)
  }

  /**
   * Returns the explicit or default ARIA role, leaving anchors with native semantics by default.
   *
   * Возвращает явную роль или роль по умолчанию, сохраняя нативную семантику тега a.
   * @returns role string or undefined / строка роли или undefined
   */
  get role(): RoleType | undefined {
    if (this.props.role) {
      return this.props.role
    }

    if (this.tag === 'a') {
      return undefined
    }

    return 'group'
  }

  /**
   * Returns the slide number or identifier.
   *
   * Возвращает номер или идентификатор слайда.
   * @returns slide number or identifier / номер или идентификатор слайда
   */
  get slide(): number | string | undefined {
    return this.props.slide
  }

  /**
   * Resolves the HTML tag for the container.
   *
   * Определяет HTML-тег для контейнера.
   * @returns HTML tag name / имя HTML-тега
   */
  get tag(): string {
    if (this.props.tag) {
      return this.props.tag
    }

    if (
      this.props.to
      || this.props.href
    ) {
      return 'a'
    }

    return 'div'
  }

  /**
   * Checks whether the unselected slide is configured to be hidden.
   *
   * Проверяет, нужно ли скрыть невыбранный слайд.
   * @returns true if the slide is hidden / true, если слайд скрыт
   */
  isHidden(): boolean {
    return Boolean(this.props.hideUnselected && !this.isSelected())
  }

  /**
   * Checks whether the current slide is selected.
   *
   * Проверяет, выбран ли текущий слайд.
   * @returns true if slide is selected / true, если слайд выбран
   */
  isSelected(): boolean {
    return Boolean(this.props.selected)
  }

  /**
   * Resolves ARIA label according to element semantics and explicit overrides.
   *
   * Вычисляет ARIA-метку с учётом семантики элемента и явных переопределений.
   * @param role resolved ARIA role / определённая ARIA-роль
   * @returns label string or undefined / строка метки или undefined
   */
  protected resolveAriaLabel(role: RoleType | undefined): string | undefined {
    const { ariaLabel, href, to } = this.props

    if (role && role !== 'link') {
      return this.label
    }

    if (role === 'link' || href || to) {
      return ariaLabel?.trim() ? ariaLabel : undefined
    }

    return undefined
  }
}
