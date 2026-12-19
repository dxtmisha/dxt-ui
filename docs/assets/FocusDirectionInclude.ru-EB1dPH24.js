import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/Classes/FocusDirectionInclude - Контроллер направленной клавиатурной навигации`}),`
`,c.jsx(n.h1,{id:`класс-focusdirectioninclude`,children:`Класс FocusDirectionInclude`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`FocusDirectionInclude`}),` — это `,c.jsx(n.strong,{children:`оркестратор-класс подключения`}),`, наследующий `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` для управления 2D-направленной навигацией фокуса по дочерним элементам с помощью клавиш со стрелками (`,c.jsx(n.code,{children:`ArrowUp`}),`, `,c.jsx(n.code,{children:`ArrowDown`}),`, `,c.jsx(n.code,{children:`ArrowLeft`}),`, `,c.jsx(n.code,{children:`ArrowRight`}),`), активацией по `,c.jsx(n.code,{children:`Enter`}),`/`,c.jsx(n.code,{children:`Space`}),` и отслеживанием `,c.jsx(n.code,{children:`aria-activedescendant`}),` при сохранении фокуса браузера на родительском контейнере.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Модульная декомпозиция`}),` — объединяет `,c.jsx(n.code,{children:`FocusDirectionActive`}),` (состояние активного потомка, CSS-класс и `,c.jsx(n.code,{children:`aria-activedescendant`}),`) и `,c.jsx(n.code,{children:`FocusDirectionCoordinates`}),` (2D-поиск ближайшего элемента) внутри одного оркестратора.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Привязки контейнера и элементов`}),` — формирует `,c.jsx(n.code,{children:`binds`}),` (`,c.jsx(n.code,{children:`tabindex="0"`}),`, `,c.jsx(n.code,{children:`aria-activedescendant`}),`, `,c.jsx(n.code,{children:`onFocus`}),`, `,c.jsx(n.code,{children:`onBlur`}),`) для контейнера и `,c.jsx(n.code,{children:`bindsItem()`}),` (`,c.jsx(n.code,{children:`tabindex="-1"`}),`) для дочерних элементов без мутации переданных объектов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Динамическое управление активностью`}),` — принимает булев флаг или реактивный геттер `,c.jsx(n.code,{children:`control`}),` (`,c.jsx(n.code,{children:`FunctionOr<boolean | undefined>`}),`), синхронно отслеживая реактивные геттеры (`,c.jsx(n.code,{children:`flush: 'sync'`}),`) для немедленного отключения слушателей и очистки активного состояния при выключении.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита IME-ввода и горячих клавиш`}),` — игнорирует стрелки и `,c.jsx(n.code,{children:`Enter`}),`/`,c.jsx(n.code,{children:`Space`}),` при активной композиции (`,c.jsx(n.code,{children:`event.isComposing`}),`) и при нажатых модификаторах `,c.jsx(n.code,{children:`Ctrl`}),`/`,c.jsx(n.code,{children:`Alt`}),`/`,c.jsx(n.code,{children:`Meta`}),` (`,c.jsx(n.code,{children:`isMetaKey`}),`), сохраняя ввод CJK/вьетнамского текста (Telex/VNI) и системные шорткаты браузера.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическая очистка жизненного цикла`}),` — наследует `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),` для снятия слушателя `,c.jsx(n.code,{children:`keydown`}),`, остановки реактивного наблюдателя `,c.jsx(n.code,{children:`control`}),` и освобождения ссылок на DOM в `,c.jsx(n.code,{children:`onUnmounted()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-изоморфизм`}),` — детерминированно генерирует атрибуты `,c.jsx(n.code,{children:`binds`}),` и `,c.jsx(n.code,{children:`bindsItem()`}),` на сервере без обращений к браузерным глобалам до вызова `,c.jsx(n.code,{children:`onFocus()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует контроллер направленного фокуса вместе с внутренними экземплярами `,c.jsx(n.code,{children:`FocusDirectionActive`}),` и `,c.jsx(n.code,{children:`FocusDirectionCoordinates`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element: RefOrNormalOrFunction<E | undefined>`}),` — Ссылка, прямой элемент или геттер, возвращающий родительский контейнер (либо `,c.jsx(n.code,{children:`Ref`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selector: string = '.sys-focusDirection__item'`}),` — CSS-селектор дочерних элементов, участвующих в навигации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`activeSelector: string = '.sys-focusDirection__item--active'`}),` — CSS-селектор приоритетного элемента, получающего фокус по умолчанию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`activeClass: string = 'sys-focusDirection__item--active'`}),` — Имя CSS-класса, назначаемого активному дочернему элементу.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`control: FunctionOr<boolean | undefined> = true`}),` — Булев флаг или геттер, включающий управление навигацией.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`FocusDirectionInclude<E>`}),` — Инициализированный экземпляр контроллера направленного фокуса.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { FocusDirectionInclude } from '@dxtmisha/constructor'

const container = ref<HTMLElement>()
const focusDirection = new FocusDirectionInclude(
  container,
  '.grid__item',
  '.grid__item--selected',
  'grid__item--focus',
  () => !props.disabled
)
`})}),`
`,c.jsx(n.h3,{id:`публичные-свойства`,children:`Публичные свойства`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get binds(): ConstrBind`}),` — Возвращает `,c.jsx(n.code,{children:`{ tabindex: 0, ...active.aria, onFocus, onBlur }`}),` при активном `,c.jsx(n.code,{children:`is()`}),`, или `,c.jsx(n.code,{children:`{}`}),` при отключении.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`методы-доступа-и-состояния`,children:`Методы доступа и состояния`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(): boolean`}),` — Вычисляет `,c.jsx(n.code,{children:`control`}),` и возвращает `,c.jsx(n.code,{children:`true`}),`, если направленная клавиатурная навигация включена.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getActive(): FocusDirectionActive<E>`}),` — Возвращает управляемый экземпляр состояния `,c.jsx(n.code,{children:`FocusDirectionActive`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCoordinates(): FocusDirectionCoordinates<E>`}),` — Возвращает управляемый калькулятор геометрии `,c.jsx(n.code,{children:`FocusDirectionCoordinates`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`bindsItem(extra?: ConstrBind): ConstrBind`}),` — Объединяет `,c.jsx(n.code,{children:`extra`}),` со значением `,c.jsx(n.code,{children:`tabindex: extra?.tabindex ?? -1`}),` при активном управлении, либо возвращает поверхностную копию `,c.jsx(n.code,{children:`extra`}),` при отключении.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`обработчики-событий-и-жизненного-цикла`,children:`Обработчики событий и жизненного цикла`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onFocus = (): void`}),` — Инициализирует активный элемент по умолчанию через `,c.jsx(n.code,{children:`active.initDefault()`}),` и запускает слушатель `,c.jsx(n.code,{children:`keydown`}),` на контейнере вместе с реактивным наблюдателем `,c.jsx(n.code,{children:`control`}),` при включённом управлении.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onBlur = (): void`}),` — Останавливает слушатель `,c.jsx(n.code,{children:`keydown`}),` и наблюдатель `,c.jsx(n.code,{children:`control`}),`, а также очищает активное состояние и CSS-классы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onUnmounted = (): void`}),` — Останавливает слушатель `,c.jsx(n.code,{children:`keydown`}),` и наблюдатель `,c.jsx(n.code,{children:`control`}),`, а также сбрасывает кэшированные ссылки при размонтировании компонента.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FocusDirectionInclude`}),` регистрируется в `,c.jsx(n.code,{children:`constructorItems`}),` подклассов `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` (например, в `,c.jsx(n.code,{children:`Collage`}),` и `,c.jsx(n.code,{children:`Pagination`}),`) и привязывается к корневому и дочерним VNode:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { FocusDirectionInclude } from '@dxtmisha/constructor'

export class CustomGrid extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    focusDirection: {
      item: FocusDirectionInclude,
      parameters: () => [
        this.element,
        '.grid__item',
        '.grid__item--selected',
        'grid__item--focus',
        () => this.props.control
      ]
    }
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};