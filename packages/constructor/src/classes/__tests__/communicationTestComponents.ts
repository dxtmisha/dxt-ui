import { createApp, defineComponent, h, type Component, type Slots, type VNode } from 'vue'

import { ChatListItemDesign } from '../../constructors/ChatListItem/ChatListItemDesign'
import { CommentDesign } from '../../constructors/Comment/CommentDesign'
import { NotificationItemDesign } from '../../constructors/NotificationItem/NotificationItemDesign'
import { defaultsComment } from '../../constructors/Comment/props'
import { defaultsNotificationItem } from '../../constructors/NotificationItem/props'

/** Creates a stub that shows the received values as text and data attributes / Заглушка, выводящая полученные значения */
function createStub(tag: string, name: string): Component {
  return defineComponent({
    name: `Stub${name}`,
    inheritAttrs: false,
    setup(_properties, { attrs }) {
      return () => {
        const { label, icon, selected, value, image, isSkeleton, reduction, count, ...rest } = attrs

        return h(tag, {
          ...rest,
          'data-stub': name,
          'data-icon': icon,
          'data-image': image,
          'data-value': value,
          'data-selected': selected === undefined ? undefined : String(selected)
        }, label === undefined ? undefined : String(label))
      }
    }
  })
}

export const stubs = {
  avatar: createStub('span', 'avatar'),
  badge: createStub('span', 'badge'),
  button: createStub('button', 'button'),
  chip: createStub('button', 'chip'),
  icon: createStub('span', 'icon'),
  rating: createStub('span', 'rating')
}

/**
 * Wraps a design class into a component, as a UI library does.
 *
 * Оборачивает класс дизайна в компонент так же, как это делает UI-библиотека.
 */
export function createTestComponent(
  name: string,
  Design: new (...parameters: any[]) => { render(): any },
  defaults: object,
  props: string[],
  emits: string[] = [],
  components: Record<string, unknown> = stubs
): Component {
  return defineComponent({
    name: `Test${name}`,
    inheritAttrs: false,
    props,
    emits,
    setup(properties, context) {
      const merged = new Proxy(properties as Record<string, unknown>, {
        get: (target, key: string) => target[key] ?? (defaults as Record<string, unknown>)[key]
      })
      const design = new Design(`d1.${name}`, merged, {
        components,
        slots: context.slots as Slots,
        emits: (type: string, ...values: unknown[]) => context.emit(type, ...values)
      })

      return design.render()
    }
  })
}

export const TestChatListItem = createTestComponent(
  'chatListItem',
  ChatListItemDesign,
  {},
  ['id', 'name', 'avatar', 'message', 'time', 'timeTitle', 'unread', 'typing', 'selected', 'disabled', 'href', 'to', 'isSkeleton'],
  ['click', 'clickLite', 'clickTo']
)

export const TestComment = createTestComponent(
  'comment',
  CommentDesign,
  defaultsComment,
  ['id', 'authorName', 'avatar', 'time', 'content', 'rating', 'likes', 'liked', 'likeable', 'replyable', 'editable', 'removable', 'disabled'],
  ['like', 'reply', 'edit', 'remove']
)

export const TestNotificationItem = createTestComponent(
  'notificationItem',
  NotificationItemDesign,
  defaultsNotificationItem,
  ['id', 'headline', 'description', 'time', 'icon', 'avatar', 'unread', 'removable', 'autoHide', 'disabled', 'href', 'to'],
  ['click', 'clickLite', 'clickTo', 'remove']
)

const cleanups: (() => void)[] = []

/** Mounts a render function into the document / Монтирует функцию рендера в документ */
export function mount(render: () => VNode): HTMLDivElement {
  const host = document.createElement('div')
  document.body.append(host)
  const app = createApp({ render })
  app.mount(host)
  cleanups.push(() => {
    app.unmount()
    host.remove()
  })

  return host
}

/** Unmounts everything mounted by the test / Размонтирует всё, что смонтировал тест */
export function unmountAll(): void {
  cleanups.splice(0).forEach(cleanup => cleanup())
}
