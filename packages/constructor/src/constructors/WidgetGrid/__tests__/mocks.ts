import { effectScope } from 'vue'
import { vi } from 'vitest'

/** Effect scopes created by the tests / Области эффектов, созданные тестами */
const scopes: Array<ReturnType<typeof effectScope>> = []

/**
 * Creates an instance inside an effect scope, as a component setup does.
 *
 * Создаёт экземпляр внутри области эффектов, как это делает setup компонента.
 * @param factory creating function / создающая функция
 * @returns created instance / созданный экземпляр
 */
export const createInScope = <T>(factory: () => T): T => {
  const scope = effectScope()

  scopes.push(scope)

  return scope.run(factory) as T
}

/** Stops all created scopes / Останавливает все созданные области */
export const stopScopes = (): void => {
  scopes.splice(0).forEach(scope => scope.stop())
}

/**
 * Replaces the measured rectangle of an element.
 *
 * Подменяет измеряемый прямоугольник элемента.
 * @param element measured element / измеряемый элемент
 * @param left left side / левая сторона
 * @param top top side / верхняя сторона
 * @param width width / ширина
 * @param height height / высота
 */
export const setRect = (element: Element, left: number, top: number, width: number, height: number): void => {
  vi.spyOn(element, 'getBoundingClientRect').mockReturnValue({
    left,
    top,
    width,
    height,
    right: left + width,
    bottom: top + height,
    x: left,
    y: top,
    toJSON: () => ({})
  })
}

/**
 * Replaces the computed style: 4 columns of 100px, rows of 50px and a gap of 10px.
 *
 * Подменяет вычисленный стиль: 4 колонки по 100px, строки по 50px и промежуток 10px.
 * @param values overridden values / переопределяемые значения
 * @param mark active breakpoint / активная точка перелома
 */
export const setComputedStyle = (values: Record<string, string> = {}, mark: string = 'base'): void => {
  vi.spyOn(window, 'getComputedStyle').mockReturnValue({
    gridTemplateColumns: '100px 100px 100px 100px',
    gridTemplateRows: 'none',
    gridAutoRows: '50px',
    columnGap: '10px',
    rowGap: '10px',
    direction: 'ltr',
    getPropertyValue: () => mark,
    ...values
  } as unknown as CSSStyleDeclaration)
}

/**
 * Creates a pointer event which jsdom can dispatch.
 *
 * Создаёт событие указателя, которое может отправить jsdom.
 * @param type event type / тип события
 * @param clientX horizontal position / горизонтальное положение
 * @param clientY vertical position / вертикальное положение
 * @param pointerType kind of the pointer / вид указателя
 * @returns event / событие
 */
export const createPointerEvent = (
  type: string,
  clientX: number = 0,
  clientY: number = 0,
  pointerType: string = 'mouse'
): PointerEvent => {
  const event = new MouseEvent(type, { bubbles: true, cancelable: true, button: 0, clientX, clientY })

  Object.defineProperties(event, {
    pointerId: { value: 1 },
    pointerType: { value: pointerType },
    isPrimary: { value: true }
  })

  return event as PointerEvent
}
