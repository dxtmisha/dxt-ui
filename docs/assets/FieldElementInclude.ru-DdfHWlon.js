import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/FieldElementInclude - Менеджер DOM-элемента поля`}),`
`,c.jsx(t.h1,{id:`класс-fieldelementinclude`,children:`Класс FieldElementInclude`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`FieldElementInclude`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` обеспечивает доступ к базовому DOM-элементу `,c.jsx(t.code,{children:`<input>`}),` / `,c.jsx(t.code,{children:`<textarea>`}),` компонента поля. Он прозрачно извлекает узел из экспонированных обёрток компонентов (`,c.jsx(t.code,{children:`input`}),` или `,c.jsx(t.code,{children:`elementHtml`}),` как прямой узел или Vue `,c.jsx(t.code,{children:`Ref`}),`), безопасно делегирует `,c.jsx(t.code,{children:`clear()`}),` и выполняет SSR-безопасный поиск связанных полей в родительской `,c.jsx(t.code,{children:`<form>`}),` или документе.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Единое извлечение элемента (`,c.jsx(t.code,{children:`get()`}),`)`]}),` — возвращает базовый `,c.jsx(t.code,{children:`HTMLInputElement`}),` из прямого DOM-узла либо из обёртки компонента со свойством `,c.jsx(t.code,{children:`input`}),` или `,c.jsx(t.code,{children:`elementHtml`}),` (автоматически раскрывая Vue `,c.jsx(t.code,{children:`Ref`}),` через `,c.jsx(t.code,{children:`unref`}),`, нормализуя `,c.jsx(t.code,{children:`null`}),` в `,c.jsx(t.code,{children:`undefined`}),` и проверяя объекты через `,c.jsx(t.code,{children:`isObject`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Безопасная очистка обёртки (`,c.jsx(t.code,{children:`clear()`}),`)`]}),` — проверяет `,c.jsx(t.code,{children:`isObject(element)`}),` и `,c.jsx(t.code,{children:`isFunction(element.clear)`}),` перед вызовом `,c.jsx(t.code,{children:`clear()`}),` на обёрнутом компоненте (например, `,c.jsx(t.code,{children:`Mask`}),`), безопасно ничего не делая для нативных элементов и не-функциональных свойств.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Поиск в форме и глобально (`,c.jsx(t.code,{children:`findByName()`}),`)`]}),` — принимает готовый `,c.jsx(t.code,{children:`HTMLInputElement`}),`, атрибут `,c.jsx(t.code,{children:`name`}),` поля или CSS-селектор; экранирует кавычки, обратные слеши и переводы строк в `,c.jsx(t.code,{children:`[name="..."]`}),` для защиты от выхода за пределы CSS-селектора и при `,c.jsx(t.code,{children:`isGlobal === true`}),` выполняет резервный поиск в `,c.jsx(t.code,{children:`document`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита от исключений и SSR-изоморфность`}),` — защищает DOM-запросы через `,c.jsx(t.code,{children:`isDomRuntime()`}),` и `,c.jsx(t.code,{children:`typeof Element !== 'undefined'`}),`, отсекает пустые селекторы и безопасно перехватывает `,c.jsx(t.code,{children:`DOMException`}),` при некорректных CSS-селекторах.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует менеджер элемента с неизменяемыми свойствами поля и Vue `,c.jsx(t.code,{children:`Ref`}),`, содержащим элемент ввода или экземпляр компонента-обёртки.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<FieldAllProps>`}),` — Свойства поля.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element: Ref<FieldElementInput>`}),` — Реактивный template ref на `,c.jsx(t.code,{children:`HTMLInputElement`}),`, `,c.jsx(t.code,{children:`HTMLTextAreaElement`}),`, объект expose компонента-обёртки или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`FieldElementInclude`}),` — Инициализированный экземпляр менеджера элемента поля.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { FieldElementInclude, type FieldElementInput } from '@dxtmisha/constructor'

const inputRef = ref<FieldElementInput>()
const elementItem = new FieldElementInclude({ name: 'password' }, inputRef)
`})}),`
`,c.jsx(t.h3,{id:`доступ-к-элементу-и-действия`,children:`Доступ к элементу и действия`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): HTMLInputElement | undefined`}),` — Возвращает извлечённый нативный `,c.jsx(t.code,{children:`HTMLInputElement`}),` из `,c.jsx(t.code,{children:`element.input`}),`, `,c.jsx(t.code,{children:`element.elementHtml`}),` или прямого DOM-узла, либо `,c.jsx(t.code,{children:`undefined`}),`, если элемент не смонтирован (`,c.jsx(t.code,{children:`null`}),` нормализуется в `,c.jsx(t.code,{children:`undefined`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getElement(): Ref<FieldElementInput>`}),` — Возвращает исходный Vue `,c.jsx(t.code,{children:`Ref<FieldElementInput>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clear(): this`}),` — Вызывает `,c.jsx(t.code,{children:`element.clear()`}),`, если обёрнутый ref предоставляет функцию `,c.jsx(t.code,{children:`clear`}),`, и возвращает `,c.jsx(t.code,{children:`this`}),` для цепочки вызовов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`focus(selector?: string): void`}),` — Переводит фокус клавиатуры на элемент управления поля.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static focusElement(target: FieldElementInput, selector?: string): void`}),` — Фокусирует найденный DOM-элемент или первый подходящий вложенный.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static resolveElement(target: FieldElementInput): HTMLInputElement | undefined`}),` — Извлекает нативный input из DOM-узла или expose компонента (`,c.jsx(t.code,{children:`input`}),` или `,c.jsx(t.code,{children:`elementHtml`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`поиск-элемента`,children:`Поиск элемента`}),`
`,c.jsx(t.h4,{id:`findbyname`,children:c.jsx(t.code,{children:`findByName`})}),`
`,c.jsxs(t.p,{children:[`Находит целевой `,c.jsx(t.code,{children:`HTMLInputElement`}),`: возвращает переданный `,c.jsx(t.code,{children:`Element`}),` напрямую, ищет по экранированному селектору `,c.jsx(t.code,{children:`[name="..."]`}),` внутри родительской `,c.jsx(t.code,{children:`<form>`}),` текущего элемента и при `,c.jsx(t.code,{children:`isGlobal === true`}),` выполняет резервный поиск через `,c.jsx(t.code,{children:`document.querySelector`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nameSelectors?: string | HTMLInputElement`}),` — Имя поля (`,c.jsx(t.code,{children:`name`}),`), CSS-селектор или прямой экземпляр `,c.jsx(t.code,{children:`HTMLInputElement`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isGlobal: boolean = true`}),` — Выполнять ли глобальный поиск в `,c.jsx(t.code,{children:`document`}),`, если элемент не найден в родительской `,c.jsx(t.code,{children:`<form>`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`HTMLInputElement | undefined`}),` — Найденный элемент ввода или `,c.jsx(t.code,{children:`undefined`}),` (в том числе в SSR или при невалидном селекторе).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const passwordField = elementItem.findByName('password')
const formOnlyMatch = elementItem.findByName('confirmPassword', false)
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`fieldelementinput`,children:`FieldElementInput`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`HTMLInputElement | HTMLTextAreaElement | HTMLElement | Record<string, any> | undefined`}),` — Поддерживаемый DOM-элемент или объект expose компонента, хранимый во Vue `,c.jsx(t.code,{children:`Ref`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FieldElementInclude`}),` регистрируется в `,c.jsx(t.code,{children:`Input`}),`, `,c.jsx(t.code,{children:`Textarea`}),`, `,c.jsx(t.code,{children:`Checkbox`}),`, `,c.jsx(t.code,{children:`Select`}),`, `,c.jsx(t.code,{children:`InputImage`}),`, `,c.jsx(t.code,{children:`InputPhone`}),`, `,c.jsx(t.code,{children:`InputSearch`}),`, `,c.jsx(t.code,{children:`InputSocial`}),`, `,c.jsx(t.code,{children:`MenuButton`}),` и `,c.jsx(t.code,{children:`MenuChip`}),` через `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),` и передаётся в `,c.jsx(t.code,{children:`FieldValueInclude`}),` и `,c.jsx(t.code,{children:`FieldMatchInclude`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import {
  FieldElementInclude,
  FieldMatchInclude,
  FieldValueInclude
} from '@dxtmisha/constructor'

export class CustomInput extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    elementItem: {
      item: FieldElementInclude,
      parameters: () => [
        this.props,
        this.element
      ]
    },
    value: {
      item: FieldValueInclude,
      parameters: () => [
        this.props,
        () => this.i('elementItem')
      ]
    },
    match: {
      item: FieldMatchInclude,
      parameters: () => [
        this.props,
        () => this.i('elementItem'),
        () => this.i('value')
      ]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};