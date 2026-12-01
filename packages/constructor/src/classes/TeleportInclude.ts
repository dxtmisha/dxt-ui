import { getCurrentInstance, h, inject, Teleport, type VNode } from 'vue'
import {
  type ConstrBind,
  domQuerySelector,
  executeFunctionRef,
  isArray,
  isString,
  type RawChildren,
  type RawSlots,
  type RefOrNormalOrFunction
} from '@dxtmisha/functional'

/** Default teleport target name / Имя цели телепортации по умолчанию */
const TELEPORT_BODY_NAME = 'body'
/** Key for injecting SSR teleport target / Ключ для внедрения цели телепортации SSR */
const TELEPORT_BODY_KEY = '__ui-teleport-ssr-body__'

/**
 * Class for handling teleportation of components, including SSR support.
 * It manages the target destination for the Teleport component, defaulting to a shared SSR-friendly body.
 *
 * Класс для обработки телепортации компонентов, включая поддержку SSR.
 * Он управляет целевым местом назначения для компонента Teleport, по умолчанию используя общее тело, дружественное к SSR.
 */
export class TeleportInclude {
  /** SSR teleport target identifier / Идентификатор цели телепортации SSR */
  protected readonly toSsr: RefOrNormalOrFunction<string | undefined> = getCurrentInstance()
    ? inject<RefOrNormalOrFunction<string | undefined>>(TELEPORT_BODY_KEY, TELEPORT_BODY_NAME)
    : TELEPORT_BODY_NAME

  /**
   * Constructor for initializing TeleportInclude properties.
   *
   * Конструктор для инициализации свойств TeleportInclude.
   * @param toDefault default teleport target selector, ref, or getter / селектор, ref или геттер цели телепортации по умолчанию
   */
  constructor(
    protected readonly toDefault: RefOrNormalOrFunction<string | undefined> = TELEPORT_BODY_NAME
  ) {
  }

  /**
   * Teleport target.
   *
   * Цель телепортации.
   * @returns teleport target selector / селектор цели телепортации
   */
  get to(): string {
    const to = executeFunctionRef(this.toDefault)?.trim()

    if (!to || to === TELEPORT_BODY_NAME) {
      return executeFunctionRef(this.toSsr)?.trim() || TELEPORT_BODY_NAME
    }

    return to
  }

  /**
   * Checks if the element is a teleport item.
   *
   * Проверяет, является ли элемент элементом телепорта.
   * @param element element to check / элемент для проверки
   * @returns true if the element is a teleport item, false otherwise / true, если элемент является элементом телепорта, иначе false
   */
  isTeleportElement(element?: Element | null): boolean {
    if (!element) {
      return false
    }

    return domQuerySelector(this.to) === element
  }

  /**
   * Renders the Teleport component with the specified properties and children.
   *
   * Рендерит компонент Teleport с указанными свойствами и дочерними элементами.
   * @param slotsChildren inner content of the Teleport / внутреннее содержимое Teleport
   * @param props additional properties for the Teleport / дополнительные свойства для Teleport
   * @returns array of virtual nodes / массив виртуальных узлов
   */
  render(
    slotsChildren?: RawChildren | RawSlots,
    props: ConstrBind = {}
  ): VNode[] {
    if (
      slotsChildren !== undefined
      && slotsChildren !== null
      && slotsChildren !== ''
      && slotsChildren !== false
      && (!isArray(slotsChildren) || slotsChildren.length > 0)
    ) {
      const to = isString(props.to)
        ? props.to.trim()
        : props.to

      return [
        h(
          Teleport,
          {
            ...props,
            key: props.key ?? 'teleport',
            to: to || this.to
          },
          slotsChildren
        )
      ]
    }

    return []
  }
}
