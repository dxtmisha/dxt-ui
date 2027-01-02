import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/FocusDirectionInclude - Контроллер направленной клавиатурной навигации`}),`
`,c.jsx(t.h1,{id:`класс-focusdirectioninclude`,children:`Класс FocusDirectionInclude`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`FocusDirectionInclude`}),` — это `,c.jsx(t.strong,{children:`оркестратор-класс подключения`}),`, наследующий `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` для управления 2D-направленной навигацией фокуса по дочерним элементам с помощью клавиш со стрелками (`,c.jsx(t.code,{children:`ArrowUp`}),`, `,c.jsx(t.code,{children:`ArrowDown`}),`, `,c.jsx(t.code,{children:`ArrowLeft`}),`, `,c.jsx(t.code,{children:`ArrowRight`}),`), активацией по `,c.jsx(t.code,{children:`Enter`}),`/`,c.jsx(t.code,{children:`Space`}),` и отслеживанием `,c.jsx(t.code,{children:`aria-activedescendant`}),` при сохранении фокуса браузера на родительском контейнере.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Модульная декомпозиция`}),` — объединяет `,c.jsx(t.code,{children:`FocusDirectionActive`}),` (состояние активного потомка, CSS-класс и `,c.jsx(t.code,{children:`aria-activedescendant`}),`) и `,c.jsx(t.code,{children:`FocusDirectionCoordinates`}),` (2D-поиск ближайшего элемента) внутри одного оркестратора.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Привязки контейнера и элементов`}),` — формирует `,c.jsx(t.code,{children:`binds`}),` (`,c.jsx(t.code,{children:`tabindex="0"`}),`, `,c.jsx(t.code,{children:`aria-activedescendant`}),`, `,c.jsx(t.code,{children:`onFocus`}),`, `,c.jsx(t.code,{children:`onBlur`}),`) для контейнера и `,c.jsx(t.code,{children:`bindsItem()`}),` (`,c.jsx(t.code,{children:`tabindex="-1"`}),`) для дочерних элементов без мутации переданных объектов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Динамическое управление активностью`}),` — принимает булев флаг или реактивный геттер `,c.jsx(t.code,{children:`control`}),` (`,c.jsx(t.code,{children:`FunctionOr<boolean | undefined>`}),`), синхронно отслеживая реактивные геттеры (`,c.jsx(t.code,{children:`flush: 'sync'`}),`) для немедленного отключения слушателей и очистки активного состояния при выключении.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита IME-ввода и горячих клавиш`}),` — игнорирует стрелки и `,c.jsx(t.code,{children:`Enter`}),`/`,c.jsx(t.code,{children:`Space`}),` при активной композиции (`,c.jsx(t.code,{children:`event.isComposing`}),`) и при нажатых модификаторах `,c.jsx(t.code,{children:`Ctrl`}),`/`,c.jsx(t.code,{children:`Alt`}),`/`,c.jsx(t.code,{children:`Meta`}),` (`,c.jsx(t.code,{children:`isMetaKey`}),`), сохраняя ввод CJK/вьетнамского текста (Telex/VNI) и системные шорткаты браузера.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическая очистка жизненного цикла`}),` — наследует `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),` для снятия слушателя `,c.jsx(t.code,{children:`keydown`}),`, остановки реактивного наблюдателя `,c.jsx(t.code,{children:`control`}),` и освобождения ссылок на DOM в `,c.jsx(t.code,{children:`onUnmounted()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-изоморфизм`}),` — детерминированно генерирует атрибуты `,c.jsx(t.code,{children:`binds`}),` и `,c.jsx(t.code,{children:`bindsItem()`}),` на сервере без обращений к браузерным глобалам до вызова `,c.jsx(t.code,{children:`onFocus()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует контроллер направленного фокуса вместе с внутренними экземплярами `,c.jsx(t.code,{children:`FocusDirectionActive`}),` и `,c.jsx(t.code,{children:`FocusDirectionCoordinates`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element: RefOrNormalOrFunction<E | undefined>`}),` — Ссылка, прямой элемент или геттер, возвращающий родительский контейнер (либо `,c.jsx(t.code,{children:`Ref`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selector: string = '.sys-focusDirection__item'`}),` — CSS-селектор дочерних элементов, участвующих в навигации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`activeSelector: string = '.sys-focusDirection__item--active'`}),` — CSS-селектор приоритетного элемента, получающего фокус по умолчанию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`activeClass: string = 'sys-focusDirection__item--active'`}),` — Имя CSS-класса, назначаемого активному дочернему элементу.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`control: FunctionOr<boolean | undefined> = true`}),` — Булев флаг или геттер, включающий управление навигацией.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`FocusDirectionInclude<E>`}),` — Инициализированный экземпляр контроллера направленного фокуса.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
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
`,c.jsx(t.h3,{id:`публичные-свойства`,children:`Публичные свойства`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get binds(): ConstrBind`}),` — Возвращает `,c.jsx(t.code,{children:`{ tabindex: 0, ...active.aria, onFocus, onBlur }`}),` при активном `,c.jsx(t.code,{children:`is()`}),`, или `,c.jsx(t.code,{children:`{}`}),` при отключении.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`методы-доступа-и-состояния`,children:`Методы доступа и состояния`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(): boolean`}),` — Вычисляет `,c.jsx(t.code,{children:`control`}),` и возвращает `,c.jsx(t.code,{children:`true`}),`, если направленная клавиатурная навигация включена.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getActive(): FocusDirectionActive<E>`}),` — Возвращает управляемый экземпляр состояния `,c.jsx(t.code,{children:`FocusDirectionActive`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCoordinates(): FocusDirectionCoordinates<E>`}),` — Возвращает управляемый калькулятор геометрии `,c.jsx(t.code,{children:`FocusDirectionCoordinates`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`bindsItem(extra?: ConstrBind): ConstrBind`}),` — Объединяет `,c.jsx(t.code,{children:`extra`}),` со значением `,c.jsx(t.code,{children:`tabindex: extra?.tabindex ?? -1`}),` при активном управлении, либо возвращает поверхностную копию `,c.jsx(t.code,{children:`extra`}),` при отключении.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`обработчики-событий-и-жизненного-цикла`,children:`Обработчики событий и жизненного цикла`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onFocus = (): void`}),` — Инициализирует активный элемент по умолчанию через `,c.jsx(t.code,{children:`active.initDefault()`}),` и запускает слушатель `,c.jsx(t.code,{children:`keydown`}),` на контейнере вместе с реактивным наблюдателем `,c.jsx(t.code,{children:`control`}),` при включённом управлении.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onBlur = (): void`}),` — Останавливает слушатель `,c.jsx(t.code,{children:`keydown`}),` и наблюдатель `,c.jsx(t.code,{children:`control`}),`, а также очищает активное состояние и CSS-классы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onUnmounted = (): void`}),` — Останавливает слушатель `,c.jsx(t.code,{children:`keydown`}),` и наблюдатель `,c.jsx(t.code,{children:`control`}),`, а также сбрасывает кэшированные ссылки при размонтировании компонента.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FocusDirectionInclude`}),` регистрируется в `,c.jsx(t.code,{children:`constructorItems`}),` подклассов `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` (например, в `,c.jsx(t.code,{children:`Collage`}),` и `,c.jsx(t.code,{children:`Pagination`}),`) и привязывается к корневому и дочерним VNode:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};