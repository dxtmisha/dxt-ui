import { Comment, Fragment, isVNode, Text } from 'vue'

/**
 * Stateless checks of slot output.
 *
 * Проверки результата слотов без состояния.
 */
export class SlotStaticInclude {
  /**
   * Whether the output holds something to show. A slot with a false condition returns only comments.
   *
   * Есть ли в результате то, что можно показать. Слот с ложным условием возвращает только комментарии.
   * @param nodes slot output / результат слота
   * @returns true when there is renderable content / true, если есть что отрисовать
   */
  static hasContent(nodes: unknown): boolean {
    if (Array.isArray(nodes)) {
      return nodes.some(node => this.hasContent(node))
    }

    if (isVNode(nodes)) {
      if (nodes.type === Comment) {
        return false
      }

      // A slot wraps a returned string into a text node, an empty one shows nothing
      if (nodes.type === Fragment || nodes.type === Text) {
        return this.hasContent(nodes.children)
      }

      return true
    }

    return nodes !== undefined
      && nodes !== null
      && nodes !== ''
      && typeof nodes !== 'boolean'
  }
}
