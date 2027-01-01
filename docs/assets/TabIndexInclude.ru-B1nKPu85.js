import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/TabIndexInclude - Управление фокусом и ловушка Tab`}),`
`,c.jsx(n.h1,{id:`класс-tabindexinclude`,children:`Класс TabIndexInclude`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`TabIndexInclude`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` наследует `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),` и обеспечивает доступное удержание клавиатурного фокуса (`,c.jsx(n.code,{children:`Tab`}),` / `,c.jsx(n.code,{children:`Shift+Tab`}),`), начальную установку фокуса и безопасный возврат фокуса для всплывающих слоёв (`,c.jsx(n.code,{children:`Window`}),`, `,c.jsx(n.code,{children:`MotionTransform`}),`).`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Доступная ловушка фокуса и защита IME`}),` — циклически переводит фокус по `,c.jsx(n.code,{children:`Tab`}),` и `,c.jsx(n.code,{children:`Shift+Tab`}),` между первым и последним видимым фокусируемым элементом контейнера, игнорируя сессии ввода `,c.jsx(n.code,{children:`event.isComposing`}),` и неактивное состояние.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Возврат фокуса с поддержкой Shadow DOM`}),` — сохраняет `,c.jsx(n.code,{children:`document.activeElement`}),` (включая активные элементы внутри открытого `,c.jsx(n.code,{children:`ShadowRoot`}),`) через `,c.jsx(n.code,{children:`updateOldElement()`}),` и возвращает фокус асинхронно в `,c.jsx(n.code,{children:`requestAnimationFrame`}),` только при потере фокуса в `,c.jsx(n.code,{children:`document.body`}),` или удалённый узел.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасный резервный фокус контейнера`}),` — при отсутствии фокусируемых потомков временно выставляет `,c.jsx(n.code,{children:`tabindex="-1"`}),`, фокусирует контейнер и гарантированно восстанавливает исходный `,c.jsx(n.code,{children:`tabindex`}),` в следующем кадре, при `,c.jsx(n.code,{children:`reset()`}),`, `,c.jsx(n.code,{children:`destroy()`}),` или смене контейнера.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Поддержка `,c.jsx(n.code,{children:`RefOrNormalOrFunction`})]}),` — принимает `,c.jsx(n.code,{children:`Ref`}),`, `,c.jsx(n.code,{children:`ComputedRef`}),`, функции-геттеры и прямые DOM-элементы `,c.jsx(n.code,{children:`HTMLElement`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-изоморфизм и автоматическая очистка`}),` — защищает обращения к DOM через `,c.jsx(n.code,{children:`isDomRuntime()`}),` и автоматически освобождает слушатели, кадры анимации и временные атрибуты в `,c.jsx(n.code,{children:`onUnmounted()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Инициализирует менеджер фокуса ссылкой на целевой контейнер и необязательными функциями-условиями активации.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element: RefOrNormalOrFunction<E | undefined>`}),` — Целевой элемент-контейнер (`,c.jsx(n.code,{children:`Ref`}),`, `,c.jsx(n.code,{children:`ComputedRef`}),`, функция-геттер или прямой `,c.jsx(n.code,{children:`HTMLElement`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`active?: () => boolean`}),` — Колбэк активности управления фокусом (по умолчанию `,c.jsx(n.code,{children:`() => true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`activeOpen?: () => boolean`}),` — Колбэк разрешения перевода фокуса при открытии (по умолчанию `,c.jsx(n.code,{children:`() => true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`activeClose?: () => boolean`}),` — Колбэк разрешения возврата фокуса на `,c.jsx(n.code,{children:`oldElement`}),` при закрытии (по умолчанию `,c.jsx(n.code,{children:`() => true`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`TabIndexInclude<E>`}),` — Инициализированный экземпляр менеджера фокуса.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { TabIndexInclude } from '@dxtmisha/constructor'

const containerElement = ref<HTMLElement>()
const tabIndex = new TabIndexInclude(
  containerElement,
  () => true,
  () => true,
  () => true
)
`})}),`
`,c.jsx(n.h3,{id:`управление-фокусом`,children:`Управление фокусом`}),`
`,c.jsx(n.h4,{id:`goto`,children:c.jsx(n.code,{children:`goTo`})}),`
`,c.jsxs(n.p,{children:[`Отменяет ожидающий кадр сброса фокуса, переводит фокус на первый фокусируемый потомок (или временно фокусирует сам контейнер) и запускает слушатель `,c.jsx(n.code,{children:`keydown`}),` на `,c.jsx(n.code,{children:`document.body`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — Текущий экземпляр `,c.jsx(n.code,{children:`TabIndexInclude`}),` для цепочки вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`tabIndex.updateOldElement()
tabIndex.goTo()
`})}),`
`,c.jsx(n.h4,{id:`reset`,children:c.jsx(n.code,{children:`reset`})}),`
`,c.jsxs(n.p,{children:[`Отменяет ожидающие кадры анимации, восстанавливает временный `,c.jsx(n.code,{children:`tabindex`}),` контейнера, останавливает слушатель `,c.jsx(n.code,{children:`keydown`}),` и при активных `,c.jsx(n.code,{children:`active()`}),` и `,c.jsx(n.code,{children:`activeClose()`}),` планирует возврат фокуса на `,c.jsx(n.code,{children:`oldElement`}),` через `,c.jsx(n.code,{children:`requestAnimationFrame`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — Текущий экземпляр `,c.jsx(n.code,{children:`TabIndexInclude`}),` для цепочки вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`tabIndex.reset()
`})}),`
`,c.jsx(n.h4,{id:`toggle`,children:c.jsx(n.code,{children:`toggle`})}),`
`,c.jsxs(n.p,{children:[`Включает или отключает управление фокусом, вызывая `,c.jsx(n.code,{children:`goTo()`}),` при `,c.jsx(n.code,{children:`status === true`}),` и `,c.jsx(n.code,{children:`reset()`}),` при `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`status: boolean`}),` — Целевой статус активности.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — Текущий экземпляр `,c.jsx(n.code,{children:`TabIndexInclude`}),` для цепочки вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`tabIndex.toggle(isOpen.value)
`})}),`
`,c.jsx(n.h3,{id:`поиск-элементов-и-жизненный-цикл`,children:`Поиск элементов и жизненный цикл`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`updateOldElement(): void`}),` — Сохраняет текущий сфокусированный элемент (включая активные элементы внутри открытого `,c.jsx(n.code,{children:`ShadowRoot`}),`) для последующего возврата фокуса. Если фокуса ни на чём нет и передан пятый аргумент конструктора `,c.jsx(n.code,{children:`control`}),`, вместо этого сохраняется фокусируемый элемент управления.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`findFirstElement(): HTMLElement | undefined`}),` — Возвращает первый видимый, активный и не находящийся в `,c.jsx(n.code,{children:`[inert]`}),` фокусируемый элемент внутри контейнера.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`findLastElement(): HTMLElement | undefined`}),` — Возвращает последний видимый, активный и не находящийся в `,c.jsx(n.code,{children:`[inert]`}),` фокусируемый элемент внутри контейнера.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`destroy(): this`}),` — Отменяет ожидающие кадры анимации, восстанавливает временный `,c.jsx(n.code,{children:`tabindex`}),`, очищает `,c.jsx(n.code,{children:`oldElement`}),`, останавливает и освобождает глобальный слушатель `,c.jsx(n.code,{children:`keydown`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onUnmounted: () => void`}),` — Хук `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),`, автоматически вызывающий `,c.jsx(n.code,{children:`destroy()`}),` при размонтировании компонента.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`TabIndexInclude`}),` подключается в конструкторах `,c.jsx(n.code,{children:`Window`}),` и `,c.jsx(n.code,{children:`MotionTransform`}),` через `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};