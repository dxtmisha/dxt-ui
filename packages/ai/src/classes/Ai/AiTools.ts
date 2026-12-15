import { isArray, isObjectNotArray } from '@dxtmisha/functional-basic'
import {
  stepCountIs,
  type StopCondition,
  type ToolChoice,
  type ToolSet
} from 'ai'
import {
  AI_DEFAULT_TOOL_MAX_STEPS,
  type AiStopWhen,
  type AiToolCallParams
} from '../../types/aiTypes'

/** Forbidden object keys prevented from polluting the tool registry / Запрещённые ключи объекта для защиты реестра инструментов от prototype pollution */
const AI_UNSAFE_TOOL_KEYS = /* #__PURE__ */ new Set(['__proto__', 'constructor', 'prototype'])

/**
 * Manages registered Vercel AI SDK tools (`ToolSet`), `toolChoice`, and multi-step `stopWhen` conditions
 * for stateless (`Ai`) and multi-turn (`AiChat`) clients.
 * Automatically applies `stepCountIs(AI_DEFAULT_TOOL_MAX_STEPS)` when tools are active and no custom `stopWhen` is set,
 * ensuring tool execution results are fed back to the model for a final response.
 *
 * Управляет зарегистрированными инструментами Vercel AI SDK (`ToolSet`), стратегией `toolChoice` и условием остановки `stopWhen`
 * для клиентов одиночных запросов (`Ai`) и чат-сессий (`AiChat`).
 * Автоматически применяет `stepCountIs(AI_DEFAULT_TOOL_MAX_STEPS)`, если инструменты заданы без явного `stopWhen`,
 * чтобы результаты вызова инструментов передавались обратно модели для формирования финального ответа.
 */
export class AiTools {
  /** Registered tool definitions map / Словарь зарегистрированных инструментов */
  protected tools: ToolSet = {}

  /** Optional multi-step loop stop condition or step count / Опциональное условие остановки или лимит шагов цикла инструментов */
  protected stopWhen?: number | StopCondition<ToolSet> | Array<StopCondition<ToolSet>>

  /** Optional tool selection strategy / Опциональная стратегия выбора инструмента */
  protected toolChoice?: ToolChoice<ToolSet>

  /**
   * Constructor initializes optional tool definitions, stop condition, and tool choice strategy.
   *
   * Конструктор инициализирует опциональный набор инструментов, условие остановки и стратегию выбора инструмента.
   * @param tools initial tool definitions / начальный набор инструментов
   * @param stopWhen optional stop condition or step count / опциональное условие остановки или лимит шагов
   * @param toolChoice optional tool choice strategy / опциональная стратегия выбора инструмента
   */
  constructor(
    tools?: ToolSet,
    stopWhen?: AiStopWhen,
    toolChoice?: ToolChoice<ToolSet>
  ) {
    if (tools) {
      this.set(tools)
    }

    if (stopWhen !== undefined) {
      this.setStopWhen(stopWhen)
    }

    if (toolChoice !== undefined) {
      this.setToolChoice(toolChoice)
    }
  }

  /**
   * Checks whether no tools are currently registered.
   *
   * Проверяет, пуст ли список зарегистрированных инструментов.
   * @returns true if no tools are registered / true, если инструменты не зарегистрированы
   */
  isEmpty(): boolean {
    return Object.keys(this.tools).length === 0
  }

  /**
   * Checks whether a tool is registered under the specified name.
   *
   * Проверяет, зарегистрирован ли инструмент с указанным именем.
   * @param name tool identifier / идентификатор инструмента
   * @returns true if registered / true, если инструмент зарегистрирован
   */
  has(name: string): boolean {
    return !AI_UNSAFE_TOOL_KEYS.has(name)
      && Object.prototype.hasOwnProperty.call(this.tools, name)
  }

  /**
   * Returns a shallow copy of all registered tool definitions.
   *
   * Возвращает поверхностную копию словаря всех зарегистрированных инструментов.
   * @returns cloned tool definitions record / копия словаря инструментов
   */
  get(): ToolSet {
    return { ...this.tools }
  }

  /**
   * Returns an array of all registered tool names.
   *
   * Возвращает массив имён всех зарегистрированных инструментов.
   * @returns list of tool names / список имён инструментов
   */
  getNames(): string[] {
    return Object.keys(this.tools)
  }

  /**
   * Returns the configured `stopWhen` setting (defensively cloning arrays), if set.
   *
   * Возвращает настроенное условие остановки `stopWhen` (с защитным копированием массива), если оно задано.
   * @returns configured stop condition, step count, or undefined / условие остановки, число шагов или undefined
   */
  getStopWhen(): AiStopWhen | undefined {
    return isArray(this.stopWhen)
      ? [...this.stopWhen]
      : this.stopWhen
  }

  /**
   * Returns the configured `toolChoice` strategy (defensively cloning object form), if set.
   *
   * Возвращает настроенную стратегию выбора инструмента `toolChoice` (с копированием объектной формы), если она задана.
   * @returns tool choice strategy or undefined / стратегия выбора инструмента или undefined
   */
  getToolChoice(): ToolChoice<ToolSet> | undefined {
    return isObjectNotArray(this.toolChoice)
      ? { ...this.toolChoice }
      : this.toolChoice
  }

  /**
   * Replaces all registered tools with a shallow copy of the provided `ToolSet`.
   *
   * Заменяет все зарегистрированные инструменты поверхностной копией переданного `ToolSet`.
   * @param tools replacement tool definitions / новый набор инструментов
   * @returns current instance / текущий экземпляр
   */
  set(tools: ToolSet = {}): this {
    this.tools = {}
    return this.addList(tools)
  }

  /**
   * Sets or clears the multi-step tool execution stop condition (`StopCondition`, `StopCondition[]`, or positive integer step count).
   *
   * Устанавливает или сбрасывает условие остановки цикла инструментов (`StopCondition`, `StopCondition[]` или положительное число шагов).
   * @param stopWhen stop condition, step count, or undefined to use defaults / условие остановки, число шагов или undefined для значения по умолчанию
   * @returns current instance / текущий экземпляр
   */
  setStopWhen(stopWhen?: AiStopWhen): this {
    if (typeof stopWhen === 'number') {
      this.stopWhen = Number.isFinite(stopWhen) && stopWhen >= 1
        ? Math.floor(stopWhen)
        : undefined
      return this
    }

    this.stopWhen = isArray(stopWhen as Array<StopCondition<ToolSet>> | StopCondition<ToolSet> | undefined)
      ? [...(stopWhen as ReadonlyArray<StopCondition<ToolSet>>)]
      : (stopWhen as StopCondition<ToolSet> | undefined)
    return this
  }

  /**
   * Sets or clears the tool selection strategy (`'auto'`, `'none'`, `'required'`, or `{ type: 'tool', toolName }`).
   *
   * Устанавливает или сбрасывает стратегию выбора инструмента (`'auto'`, `'none'`, `'required'` или `{ type: 'tool', toolName }`).
   * @param toolChoice tool choice strategy or undefined / стратегия выбора инструмента или undefined
   * @returns current instance / текущий экземпляр
   */
  setToolChoice(toolChoice?: ToolChoice<ToolSet>): this {
    this.toolChoice = isObjectNotArray(toolChoice)
      ? { ...toolChoice }
      : toolChoice
    return this
  }

  /**
   * Registers or replaces a single tool definition by name.
   *
   * Регистрирует или заменяет определение одного инструмента по имени.
   * @param name tool identifier / идентификатор инструмента
   * @param definition Vercel AI SDK tool definition / определение инструмента Vercel AI SDK
   * @returns current instance / текущий экземпляр
   */
  add(name: string, definition: ToolSet[string]): this {
    if (!AI_UNSAFE_TOOL_KEYS.has(name)) {
      this.tools[name] = definition
    }

    return this
  }

  /**
   * Merges multiple tool definitions into the registered tool set.
   *
   * Добавляет несколько определений инструментов в текущий набор.
   * @param tools record of tool definitions / словарь определений инструментов
   * @returns current instance / текущий экземпляр
   */
  addList(tools: ToolSet): this {
    for (const [name, definition] of Object.entries(tools)) {
      if (!AI_UNSAFE_TOOL_KEYS.has(name)) {
        this.tools[name] = definition
      }
    }

    return this
  }

  /**
   * Removes a registered tool by name.
   *
   * Удаляет зарегистрированный инструмент по имени.
   * @param name tool identifier / идентификатор инструмента
   * @returns current instance / текущий экземпляр
   */
  remove(name: string): this {
    if (!AI_UNSAFE_TOOL_KEYS.has(name) && Object.prototype.hasOwnProperty.call(this.tools, name)) {
      delete this.tools[name]
    }

    return this
  }

  /**
   * Clears all registered tools, `stopWhen`, and `toolChoice` settings.
   *
   * Очищает все зарегистрированные инструменты, `stopWhen` и `toolChoice`.
   * @returns current instance / текущий экземпляр
   */
  reset(): this {
    this.tools = {}
    this.stopWhen = undefined
    this.toolChoice = undefined
    return this
  }

  /**
   * Builds normalized Vercel AI SDK tool call parameters (`tools`, `toolChoice`, `stopWhen`),
   * returning an empty object when no tools or stop conditions are configured.
   *
   * Формирует нормализованные параметры вызова инструментов для Vercel AI SDK (`tools`, `toolChoice`, `stopWhen`),
   * возвращая пустой объект, если инструменты и условия остановки не заданы.
   * @returns normalized tool call parameters / нормализованные параметры вызова инструментов
   */
  toCallParams(): AiToolCallParams {
    const hasTools = !this.isEmpty()
    const resolvedStopWhen = this.resolveStopWhen(hasTools)
    const toolChoice = hasTools ? this.getToolChoice() : undefined

    return {
      ...(hasTools ? { tools: this.get() } : {}),
      ...(toolChoice !== undefined ? { toolChoice } : {}),
      ...(resolvedStopWhen !== undefined ? { stopWhen: resolvedStopWhen } : {})
    }
  }

  /**
   * Resolves `stopWhen` into a Vercel AI SDK `StopCondition` or array of conditions,
   * defaulting to `stepCountIs(AI_DEFAULT_TOOL_MAX_STEPS)` when tools are active without an explicit `stopWhen`.
   *
   * Преобразует `stopWhen` в `StopCondition` или массив условий Vercel AI SDK,
   * используя `stepCountIs(AI_DEFAULT_TOOL_MAX_STEPS)` по умолчанию, когда инструменты активны без явного `stopWhen`.
   * @param hasTools whether at least one tool is registered / зарегистрирован ли хотя бы один инструмент
   * @returns resolved stop condition(s) or undefined / итоговое условие остановки или undefined
   */
  protected resolveStopWhen(
    hasTools: boolean
  ): StopCondition<ToolSet> | Array<StopCondition<ToolSet>> | undefined {
    if (typeof this.stopWhen === 'number') {
      return stepCountIs(this.stopWhen)
    }

    if (this.stopWhen !== undefined) {
      return isArray(this.stopWhen)
        ? [...this.stopWhen]
        : this.stopWhen
    }

    if (hasTools) {
      return stepCountIs(AI_DEFAULT_TOOL_MAX_STEPS)
    }

    return undefined
  }
}
