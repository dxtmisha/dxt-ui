import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/Classes/FieldArrowInclude - Управление стрелками поля`}),`
`,c.jsx(n.h1,{id:`класс-fieldarrowinclude`,children:`Класс FieldArrowInclude`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`FieldArrowInclude`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` управляет стрелками ввода (`,c.jsx(n.code,{children:`stepper`}),` и `,c.jsx(n.code,{children:`carousel`}),`) для числовых и пошаговых полей. Он вычисляет фактический режим стрелок (`,c.jsx(n.code,{children:`auto`}),`, `,c.jsx(n.code,{children:`stepper`}),`, `,c.jsx(n.code,{children:`carousel`}),`, `,c.jsx(n.code,{children:`none`}),`), отслеживает состояния блокировки границ `,c.jsx(n.code,{children:`min`}),`/`,c.jsx(n.code,{children:`max`}),` и выполняет точное пошаговое изменение значения.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическое определение режима`}),` — переводит `,c.jsx(n.code,{children:`arrow="auto"`}),` в `,c.jsx(n.code,{children:`'stepper'`}),`, когда `,c.jsx(n.code,{children:`FieldTypeInclude.item`}),` равен `,c.jsx(n.code,{children:`'number'`}),` или `,c.jsx(n.code,{children:`'number-format'`}),`, и оставляет `,c.jsx(n.code,{children:`is`}),` равным `,c.jsx(n.code,{children:`false`}),` для нечисловых типов ввода.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Точная арифметика без дрейфа IEEE-754`}),` — учитывает десятичную точность текущего значения и шага (включая научную нотацию), благодаря чему дробные шаги (`,c.jsx(n.code,{children:`0.1`}),`, `,c.jsx(n.code,{children:`0.01`}),`, `,c.jsx(n.code,{children:`0.05`}),`) не приводят к артефактам вроде `,c.jsx(n.code,{children:`'0.30000000000000004'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Устойчивый парсинг шага и границ`}),` — отдаёт приоритет `,c.jsx(n.code,{children:`arrowStep`}),` над `,c.jsx(n.code,{children:`step`}),` с безопасным откатом к `,c.jsx(n.code,{children:`1`}),` при `,c.jsx(n.code,{children:`'any'`}),`, пустых, неположительных или нечисловых значениях; корректно парсит числовые и форматированные строковые `,c.jsx(n.code,{children:`min`}),`/`,c.jsx(n.code,{children:`max`}),`, игнорируя пустые и некорректные значения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Контроль границ и прямые переходы`}),` — предотвращает выход за `,c.jsx(n.code,{children:`min`}),`/`,c.jsx(n.code,{children:`max`}),` в `,c.jsx(n.code,{children:`previous()`}),`/`,c.jsx(n.code,{children:`next()`}),`, предоставляет флаги `,c.jsx(n.code,{children:`disabledPrevious`}),`/`,c.jsx(n.code,{children:`disabledNext`}),` и методы `,c.jsx(n.code,{children:`toMin()`}),`/`,c.jsx(n.code,{children:`toMax()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-изоморфность и ленивое DI`}),` — получает `,c.jsx(n.code,{children:`FieldValueInclude`}),` и `,c.jsx(n.code,{children:`FieldTypeInclude`}),` через функции-геттеры, не обращается к DOM и полностью детерминирован в Node.js SSR.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Инициализирует контроллер стрелок с неизменяемыми свойствами поля и ленивыми колбэками для значения и необязательного типа ввода.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<FieldAllProps>`}),` — Свойства поля с параметрами `,c.jsx(n.code,{children:`arrow`}),`, `,c.jsx(n.code,{children:`arrowAlign`}),`, `,c.jsx(n.code,{children:`arrowStep`}),`, `,c.jsx(n.code,{children:`step`}),`, `,c.jsx(n.code,{children:`min`}),` и `,c.jsx(n.code,{children:`max`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: () => FieldValueInclude`}),` — Колбэк-геттер, возвращающий экземпляр `,c.jsx(n.code,{children:`FieldValueInclude`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: () => FieldTypeInclude | undefined`}),` — Необязательный колбэк-геттер, возвращающий экземпляр `,c.jsx(n.code,{children:`FieldTypeInclude`}),` (используется при `,c.jsx(n.code,{children:`arrow === 'auto'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`FieldArrowInclude`}),` — Инициализированный экземпляр контроллера стрелок.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {
  FieldArrowInclude,
  FieldTypeInclude,
  FieldValueInclude
} from '@dxtmisha/constructor'

const props = { type: 'number', arrow: 'auto', step: 0.1, min: 0, max: 10 } as const
const value = new FieldValueInclude(props)
const type = new FieldTypeInclude(props)
const arrow = new FieldArrowInclude(props, () => value, () => type)
`})}),`
`,c.jsx(n.h3,{id:`геттеры-состояния-и-проверки-режима`,children:`Геттеры состояния и проверки режима`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get is(): boolean`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),`, если вычисленный режим стрелок равен `,c.jsx(n.code,{children:`'carousel'`}),` или `,c.jsx(n.code,{children:`'stepper'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get disabledPrevious(): boolean`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),`, если текущее числовое значение нельзя уменьшить ниже `,c.jsx(n.code,{children:`min`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get disabledNext(): boolean`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),`, если текущее числовое значение нельзя увеличить выше `,c.jsx(n.code,{children:`max`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isCarousel(): boolean`}),` — Проверяет, является ли вычисленный режим стрелок `,c.jsx(n.code,{children:`'carousel'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isStepper(): boolean`}),` — Проверяет, является ли вычисленный режим стрелок `,c.jsx(n.code,{children:`'stepper'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isPrevious(value: number): boolean`}),` — Проверяет, что `,c.jsx(n.code,{children:`value`}),` строго больше `,c.jsx(n.code,{children:`min`}),` (или `,c.jsx(n.code,{children:`min`}),` не задан).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isNext(value: number): boolean`}),` — Проверяет, что `,c.jsx(n.code,{children:`value`}),` строго меньше `,c.jsx(n.code,{children:`max`}),` (или `,c.jsx(n.code,{children:`max`}),` не задан).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): FieldArrowProps['arrow'] | undefined`}),` — Возвращает вычисленный режим стрелок (`,c.jsx(n.code,{children:`'stepper'`}),` при `,c.jsx(n.code,{children:`'auto'`}),` для `,c.jsx(n.code,{children:`'number'`}),` / `,c.jsx(n.code,{children:`'number-format'`}),`, иначе `,c.jsx(n.code,{children:`props.arrow`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`align(): FieldArrowProps['arrowAlign']`}),` — Возвращает заданное значение `,c.jsx(n.code,{children:`props.arrowAlign`}),` (`,c.jsx(n.code,{children:`'center' | 'right' | 'left' | undefined`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`пошаговое-изменение-и-управление-границами`,children:`Пошаговое изменение и управление границами`}),`
`,c.jsx(n.h4,{id:`previous`,children:c.jsx(n.code,{children:`previous`})}),`
`,c.jsxs(n.p,{children:[`Уменьшает текущее числовое значение на вычисленный положительный шаг (с нормализацией погрешности плавающей запятой) либо ограничивает его значением `,c.jsx(n.code,{children:`min`}),` через `,c.jsx(n.code,{children:`toMin()`}),` при достижении или превышении нижней границы.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — Текущий экземпляр `,c.jsx(n.code,{children:`FieldArrowInclude`}),` для цепочки вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`arrow.previous()
`})}),`
`,c.jsx(n.h4,{id:`next`,children:c.jsx(n.code,{children:`next`})}),`
`,c.jsxs(n.p,{children:[`Увеличивает текущее числовое значение на вычисленный положительный шаг (с нормализацией погрешности плавающей запятой) либо ограничивает его значением `,c.jsx(n.code,{children:`max`}),` через `,c.jsx(n.code,{children:`toMax()`}),` при достижении или превышении верхней границы.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — Текущий экземпляр `,c.jsx(n.code,{children:`FieldArrowInclude`}),` для цепочки вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`arrow.next()
`})}),`
`,c.jsx(n.h4,{id:`tomin`,children:c.jsx(n.code,{children:`toMin`})}),`
`,c.jsxs(n.p,{children:[`Устанавливает значение поля равным `,c.jsx(n.code,{children:`min`}),`, если граница `,c.jsx(n.code,{children:`min`}),` задана и `,c.jsx(n.code,{children:`disabledPrevious`}),` равно `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — Текущий экземпляр `,c.jsx(n.code,{children:`FieldArrowInclude`}),` для цепочки вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`arrow.toMin()
`})}),`
`,c.jsx(n.h4,{id:`tomax`,children:c.jsx(n.code,{children:`toMax`})}),`
`,c.jsxs(n.p,{children:[`Устанавливает значение поля равным `,c.jsx(n.code,{children:`max`}),`, если граница `,c.jsx(n.code,{children:`max`}),` задана и `,c.jsx(n.code,{children:`disabledNext`}),` равно `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — Текущий экземпляр `,c.jsx(n.code,{children:`FieldArrowInclude`}),` для цепочки вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`arrow.toMax()
`})}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`fieldarrowprops`,children:`FieldArrowProps`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`arrow?: 'auto' | 'carousel' | 'stepper' | 'none'`}),` — Режим отображения стрелок управления.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`arrowStep?: NumberOrString`}),` — Отдельный шаг изменения для стрелок (имеет приоритет над `,c.jsx(n.code,{children:`step`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`arrowAlign?: 'center' | 'right' | 'left'`}),` — Горизонтальное выравнивание стрелок.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`fieldstepprops`,children:`FieldStepProps`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`step?: NumberOrString`}),` — Резервный шаг изменения, используемый при отсутствии или некорректности `,c.jsx(n.code,{children:`arrowStep`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`min?: NumberOrString`}),` — Нижняя числовая граница.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`max?: NumberOrString`}),` — Верхняя числовая граница.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`архитектура-интеграции-с-оркестратором`,children:`Архитектура интеграции с оркестратором`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FieldArrowInclude`}),` регистрируется в `,c.jsx(n.code,{children:`Input`}),` через `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` и используется в `,c.jsx(n.code,{children:`FieldInclude`}),` для привязки `,c.jsx(n.code,{children:`arrowCarousel`}),`, `,c.jsx(n.code,{children:`arrowStepper`}),`, `,c.jsx(n.code,{children:`arrowAlign`}),`, `,c.jsx(n.code,{children:`disabledPrevious`}),`, `,c.jsx(n.code,{children:`disabledNext`}),` и обработчиков нажатий на стрелки:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import {
  FieldArrowInclude,
  FieldTypeInclude,
  FieldValueInclude
} from '@dxtmisha/constructor'

export class CustomInput extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    value: {
      item: FieldValueInclude,
      parameters: () => [this.props]
    },
    type: {
      item: FieldTypeInclude,
      parameters: () => [this.props]
    },
    arrow: {
      item: FieldArrowInclude,
      parameters: () => [
        this.props,
        () => this.i('value'),
        () => this.i('type')
      ]
    }
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};