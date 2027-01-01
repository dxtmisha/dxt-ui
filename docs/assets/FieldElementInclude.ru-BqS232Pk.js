import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/FieldElementInclude - Менеджер DOM-элемента поля`}),`
`,c.jsx(n.h1,{id:`класс-fieldelementinclude`,children:`Класс FieldElementInclude`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`FieldElementInclude`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` обеспечивает доступ к базовому DOM-элементу `,c.jsx(n.code,{children:`<input>`}),` / `,c.jsx(n.code,{children:`<textarea>`}),` компонента поля. Он прозрачно извлекает узел из экспонированных обёрток компонентов (`,c.jsx(n.code,{children:`input`}),` или `,c.jsx(n.code,{children:`elementHtml`}),` как прямой узел или Vue `,c.jsx(n.code,{children:`Ref`}),`), безопасно делегирует `,c.jsx(n.code,{children:`clear()`}),` и выполняет SSR-безопасный поиск связанных полей в родительской `,c.jsx(n.code,{children:`<form>`}),` или документе.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Единое извлечение элемента (`,c.jsx(n.code,{children:`get()`}),`)`]}),` — возвращает базовый `,c.jsx(n.code,{children:`HTMLInputElement`}),` из прямого DOM-узла либо из обёртки компонента со свойством `,c.jsx(n.code,{children:`input`}),` или `,c.jsx(n.code,{children:`elementHtml`}),` (автоматически раскрывая Vue `,c.jsx(n.code,{children:`Ref`}),` через `,c.jsx(n.code,{children:`unref`}),`, нормализуя `,c.jsx(n.code,{children:`null`}),` в `,c.jsx(n.code,{children:`undefined`}),` и проверяя объекты через `,c.jsx(n.code,{children:`isObject`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Безопасная очистка обёртки (`,c.jsx(n.code,{children:`clear()`}),`)`]}),` — проверяет `,c.jsx(n.code,{children:`isObject(element)`}),` и `,c.jsx(n.code,{children:`isFunction(element.clear)`}),` перед вызовом `,c.jsx(n.code,{children:`clear()`}),` на обёрнутом компоненте (например, `,c.jsx(n.code,{children:`Mask`}),`), безопасно ничего не делая для нативных элементов и не-функциональных свойств.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Поиск в форме и глобально (`,c.jsx(n.code,{children:`findByName()`}),`)`]}),` — принимает готовый `,c.jsx(n.code,{children:`HTMLInputElement`}),`, атрибут `,c.jsx(n.code,{children:`name`}),` поля или CSS-селектор; экранирует кавычки, обратные слеши и переводы строк в `,c.jsx(n.code,{children:`[name="..."]`}),` для защиты от выхода за пределы CSS-селектора и при `,c.jsx(n.code,{children:`isGlobal === true`}),` выполняет резервный поиск в `,c.jsx(n.code,{children:`document`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита от исключений и SSR-изоморфность`}),` — защищает DOM-запросы через `,c.jsx(n.code,{children:`isDomRuntime()`}),` и `,c.jsx(n.code,{children:`typeof Element !== 'undefined'`}),`, отсекает пустые селекторы и безопасно перехватывает `,c.jsx(n.code,{children:`DOMException`}),` при некорректных CSS-селекторах.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует менеджер элемента с неизменяемыми свойствами поля и Vue `,c.jsx(n.code,{children:`Ref`}),`, содержащим элемент ввода или экземпляр компонента-обёртки.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<FieldAllProps>`}),` — Свойства поля.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element: Ref<FieldElementInput>`}),` — Реактивный template ref на `,c.jsx(n.code,{children:`HTMLInputElement`}),`, `,c.jsx(n.code,{children:`HTMLTextAreaElement`}),`, объект expose компонента-обёртки или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`FieldElementInclude`}),` — Инициализированный экземпляр менеджера элемента поля.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { FieldElementInclude, type FieldElementInput } from '@dxtmisha/constructor'

const inputRef = ref<FieldElementInput>()
const elementItem = new FieldElementInclude({ name: 'password' }, inputRef)
`})}),`
`,c.jsx(n.h3,{id:`доступ-к-элементу-и-действия`,children:`Доступ к элементу и действия`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): HTMLInputElement | undefined`}),` — Возвращает извлечённый нативный `,c.jsx(n.code,{children:`HTMLInputElement`}),` из `,c.jsx(n.code,{children:`element.input`}),`, `,c.jsx(n.code,{children:`element.elementHtml`}),` или прямого DOM-узла, либо `,c.jsx(n.code,{children:`undefined`}),`, если элемент не смонтирован (`,c.jsx(n.code,{children:`null`}),` нормализуется в `,c.jsx(n.code,{children:`undefined`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getElement(): Ref<FieldElementInput>`}),` — Возвращает исходный Vue `,c.jsx(n.code,{children:`Ref<FieldElementInput>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clear(): this`}),` — Вызывает `,c.jsx(n.code,{children:`element.clear()`}),`, если обёрнутый ref предоставляет функцию `,c.jsx(n.code,{children:`clear`}),`, и возвращает `,c.jsx(n.code,{children:`this`}),` для цепочки вызовов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`focus(selector?: string): void`}),` — Переводит фокус клавиатуры на элемент управления поля.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static focusElement(target: FieldElementInput, selector?: string): void`}),` — Фокусирует найденный DOM-элемент или первый подходящий вложенный.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static resolveElement(target: FieldElementInput): HTMLInputElement | undefined`}),` — Извлекает нативный input из DOM-узла или expose компонента (`,c.jsx(n.code,{children:`input`}),` или `,c.jsx(n.code,{children:`elementHtml`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`поиск-элемента`,children:`Поиск элемента`}),`
`,c.jsx(n.h4,{id:`findbyname`,children:c.jsx(n.code,{children:`findByName`})}),`
`,c.jsxs(n.p,{children:[`Находит целевой `,c.jsx(n.code,{children:`HTMLInputElement`}),`: возвращает переданный `,c.jsx(n.code,{children:`Element`}),` напрямую, ищет по экранированному селектору `,c.jsx(n.code,{children:`[name="..."]`}),` внутри родительской `,c.jsx(n.code,{children:`<form>`}),` текущего элемента и при `,c.jsx(n.code,{children:`isGlobal === true`}),` выполняет резервный поиск через `,c.jsx(n.code,{children:`document.querySelector`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nameSelectors?: string | HTMLInputElement`}),` — Имя поля (`,c.jsx(n.code,{children:`name`}),`), CSS-селектор или прямой экземпляр `,c.jsx(n.code,{children:`HTMLInputElement`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isGlobal: boolean = true`}),` — Выполнять ли глобальный поиск в `,c.jsx(n.code,{children:`document`}),`, если элемент не найден в родительской `,c.jsx(n.code,{children:`<form>`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`HTMLInputElement | undefined`}),` — Найденный элемент ввода или `,c.jsx(n.code,{children:`undefined`}),` (в том числе в SSR или при невалидном селекторе).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const passwordField = elementItem.findByName('password')
const formOnlyMatch = elementItem.findByName('confirmPassword', false)
`})}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`fieldelementinput`,children:`FieldElementInput`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`HTMLInputElement | HTMLTextAreaElement | HTMLElement | Record<string, any> | undefined`}),` — Поддерживаемый DOM-элемент или объект expose компонента, хранимый во Vue `,c.jsx(n.code,{children:`Ref`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldElementInclude`}),` регистрируется в `,c.jsx(n.code,{children:`Input`}),`, `,c.jsx(n.code,{children:`Textarea`}),`, `,c.jsx(n.code,{children:`Checkbox`}),`, `,c.jsx(n.code,{children:`Select`}),`, `,c.jsx(n.code,{children:`InputImage`}),`, `,c.jsx(n.code,{children:`InputPhone`}),`, `,c.jsx(n.code,{children:`InputSearch`}),`, `,c.jsx(n.code,{children:`InputSocial`}),`, `,c.jsx(n.code,{children:`MenuButton`}),` и `,c.jsx(n.code,{children:`MenuChip`}),` через `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` и передаётся в `,c.jsx(n.code,{children:`FieldValueInclude`}),` и `,c.jsx(n.code,{children:`FieldMatchInclude`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};