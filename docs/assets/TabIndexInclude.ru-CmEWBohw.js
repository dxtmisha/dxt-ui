import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/TabIndexInclude - Управление фокусом и ловушка Tab`}),`
`,c.jsx(t.h1,{id:`класс-tabindexinclude`,children:`Класс TabIndexInclude`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`TabIndexInclude`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` наследует `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),` и обеспечивает доступное удержание клавиатурного фокуса (`,c.jsx(t.code,{children:`Tab`}),` / `,c.jsx(t.code,{children:`Shift+Tab`}),`), начальную установку фокуса и безопасный возврат фокуса для всплывающих слоёв (`,c.jsx(t.code,{children:`Window`}),`, `,c.jsx(t.code,{children:`MotionTransform`}),`).`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Доступная ловушка фокуса и защита IME`}),` — циклически переводит фокус по `,c.jsx(t.code,{children:`Tab`}),` и `,c.jsx(t.code,{children:`Shift+Tab`}),` между первым и последним видимым фокусируемым элементом контейнера, игнорируя сессии ввода `,c.jsx(t.code,{children:`event.isComposing`}),` и неактивное состояние.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Возврат фокуса с поддержкой Shadow DOM`}),` — сохраняет `,c.jsx(t.code,{children:`document.activeElement`}),` (включая активные элементы внутри открытого `,c.jsx(t.code,{children:`ShadowRoot`}),`) через `,c.jsx(t.code,{children:`updateOldElement()`}),` и возвращает фокус асинхронно в `,c.jsx(t.code,{children:`requestAnimationFrame`}),` только при потере фокуса в `,c.jsx(t.code,{children:`document.body`}),` или удалённый узел.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасный резервный фокус контейнера`}),` — при отсутствии фокусируемых потомков временно выставляет `,c.jsx(t.code,{children:`tabindex="-1"`}),`, фокусирует контейнер и гарантированно восстанавливает исходный `,c.jsx(t.code,{children:`tabindex`}),` в следующем кадре, при `,c.jsx(t.code,{children:`reset()`}),`, `,c.jsx(t.code,{children:`destroy()`}),` или смене контейнера.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Поддержка `,c.jsx(t.code,{children:`RefOrNormalOrFunction`})]}),` — принимает `,c.jsx(t.code,{children:`Ref`}),`, `,c.jsx(t.code,{children:`ComputedRef`}),`, функции-геттеры и прямые DOM-элементы `,c.jsx(t.code,{children:`HTMLElement`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-изоморфизм и автоматическая очистка`}),` — защищает обращения к DOM через `,c.jsx(t.code,{children:`isDomRuntime()`}),` и автоматически освобождает слушатели, кадры анимации и временные атрибуты в `,c.jsx(t.code,{children:`onUnmounted()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Инициализирует менеджер фокуса ссылкой на целевой контейнер и необязательными функциями-условиями активации.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element: RefOrNormalOrFunction<E | undefined>`}),` — Целевой элемент-контейнер (`,c.jsx(t.code,{children:`Ref`}),`, `,c.jsx(t.code,{children:`ComputedRef`}),`, функция-геттер или прямой `,c.jsx(t.code,{children:`HTMLElement`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`active?: () => boolean`}),` — Колбэк активности управления фокусом (по умолчанию `,c.jsx(t.code,{children:`() => true`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`activeOpen?: () => boolean`}),` — Колбэк разрешения перевода фокуса при открытии (по умолчанию `,c.jsx(t.code,{children:`() => true`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`activeClose?: () => boolean`}),` — Колбэк разрешения возврата фокуса на `,c.jsx(t.code,{children:`oldElement`}),` при закрытии (по умолчанию `,c.jsx(t.code,{children:`() => true`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`TabIndexInclude<E>`}),` — Инициализированный экземпляр менеджера фокуса.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { TabIndexInclude } from '@dxtmisha/constructor'

const containerElement = ref<HTMLElement>()
const tabIndex = new TabIndexInclude(
  containerElement,
  () => true,
  () => true,
  () => true
)
`})}),`
`,c.jsx(t.h3,{id:`управление-фокусом`,children:`Управление фокусом`}),`
`,c.jsx(t.h4,{id:`goto`,children:c.jsx(t.code,{children:`goTo`})}),`
`,c.jsxs(t.p,{children:[`Отменяет ожидающий кадр сброса фокуса, переводит фокус на первый фокусируемый потомок (или временно фокусирует сам контейнер) и запускает слушатель `,c.jsx(t.code,{children:`keydown`}),` на `,c.jsx(t.code,{children:`document.body`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — Текущий экземпляр `,c.jsx(t.code,{children:`TabIndexInclude`}),` для цепочки вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`tabIndex.updateOldElement()
tabIndex.goTo()
`})}),`
`,c.jsx(t.h4,{id:`reset`,children:c.jsx(t.code,{children:`reset`})}),`
`,c.jsxs(t.p,{children:[`Отменяет ожидающие кадры анимации, восстанавливает временный `,c.jsx(t.code,{children:`tabindex`}),` контейнера, останавливает слушатель `,c.jsx(t.code,{children:`keydown`}),` и при активных `,c.jsx(t.code,{children:`active()`}),` и `,c.jsx(t.code,{children:`activeClose()`}),` планирует возврат фокуса на `,c.jsx(t.code,{children:`oldElement`}),` через `,c.jsx(t.code,{children:`requestAnimationFrame`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — Текущий экземпляр `,c.jsx(t.code,{children:`TabIndexInclude`}),` для цепочки вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`tabIndex.reset()
`})}),`
`,c.jsx(t.h4,{id:`toggle`,children:c.jsx(t.code,{children:`toggle`})}),`
`,c.jsxs(t.p,{children:[`Включает или отключает управление фокусом, вызывая `,c.jsx(t.code,{children:`goTo()`}),` при `,c.jsx(t.code,{children:`status === true`}),` и `,c.jsx(t.code,{children:`reset()`}),` при `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`status: boolean`}),` — Целевой статус активности.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — Текущий экземпляр `,c.jsx(t.code,{children:`TabIndexInclude`}),` для цепочки вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`tabIndex.toggle(isOpen.value)
`})}),`
`,c.jsx(t.h3,{id:`поиск-элементов-и-жизненный-цикл`,children:`Поиск элементов и жизненный цикл`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`updateOldElement(): void`}),` — Сохраняет текущий сфокусированный элемент (включая активные элементы внутри открытого `,c.jsx(t.code,{children:`ShadowRoot`}),`) для последующего возврата фокуса. Если фокуса ни на чём нет и передан пятый аргумент конструктора `,c.jsx(t.code,{children:`control`}),`, вместо этого сохраняется фокусируемый элемент управления.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`findFirstElement(): HTMLElement | undefined`}),` — Возвращает первый видимый, активный и не находящийся в `,c.jsx(t.code,{children:`[inert]`}),` фокусируемый элемент внутри контейнера.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`findLastElement(): HTMLElement | undefined`}),` — Возвращает последний видимый, активный и не находящийся в `,c.jsx(t.code,{children:`[inert]`}),` фокусируемый элемент внутри контейнера.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`destroy(): this`}),` — Отменяет ожидающие кадры анимации, восстанавливает временный `,c.jsx(t.code,{children:`tabindex`}),`, очищает `,c.jsx(t.code,{children:`oldElement`}),`, останавливает и освобождает глобальный слушатель `,c.jsx(t.code,{children:`keydown`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onUnmounted: () => void`}),` — Хук `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),`, автоматически вызывающий `,c.jsx(t.code,{children:`destroy()`}),` при размонтировании компонента.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`TabIndexInclude`}),` подключается в конструкторах `,c.jsx(t.code,{children:`Window`}),` и `,c.jsx(t.code,{children:`MotionTransform`}),` через `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { TabIndexInclude } from '@dxtmisha/constructor'

export class CustomOverlay extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    tabIndex: {
      item: TabIndexInclude,
      parameters: () => [
        () => this.i('element').getBody(),
        undefined,
        () => Boolean(this.props.autoTabIndex),
        () => !this.props.disableFocusReturn
      ]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};