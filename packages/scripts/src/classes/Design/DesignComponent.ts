// export:none

import {
  forEach,
  isObjectNotArray,
  replaceComponentName,
  toArray,
  toCamelCase
} from '@dxtmisha/functional-basic'
import type { StorybookComponentsDescriptionItem } from '@dxtmisha/wiki'

import { PropertiesConfig } from '@dxtmisha/config'
import { PropertiesConstructor } from '../Properties/PropertiesConstructor'
import { FileSystem } from '@dxtmisha/config'
import { DesignCommand } from './DesignCommand'

import { DesignTypescript } from './DesignTypescript'
import type { DesignReplace } from './DesignReplace'

import { componentTemplates } from '../../media/templates/componentTemplates'

import {
  UI_DIR_COMPONENTS,
  UI_DIR_CONSTRUCTOR,
  UI_DIR_DIST,
  UI_DIR_IN,
  UI_DIRS_COMPONENTS,
  UI_DIRS_LIBRARY,
  UI_PROJECT_CONSTRUCTOR_FULL_NAME,
  UI_PROJECT_CONSTRUCTOR_NAME
} from '../../config'
import type { DesignTypescriptProp } from '../../types/designTypes'

/** Properties configuration filename / Имя файла конфигурации свойств */
const FILE_PROPERTIES = 'properties.json'
/** Props definition filename / Имя файла определения props */
const FILE_PROPS = 'props.ts'
/** Style tokens SCSS filename / Имя файла токенов стилей SCSS */
const FILE_STYLE = 'styleToken.scss'
/** Vue component filename / Имя файла компонента Vue */
const FILE_CLASS = 'DesignComponent.vue'
/** AI wiki documentation component filename / Имя файла компонента ИИ вики-документации */
const FILE_CLASS_AI = 'DesignComponentAiWiki.vue'
/** Module entrypoint filename / Имя файла точки входа модуля */
const FILE_INDEX = 'index.ts'
/** Type declaration entrypoint filename / Имя файла точки входа объявлений типов */
const FILE_INDEX_DTS = 'index.d.ts'
/** Wiki entrypoint filename / Имя файла точки входа вики */
const FILE_WIKI = 'wiki.ts'
/** Wiki data definition filename / Имя файла определений данных вики */
const FILE_WIKI_DATA = 'wikiData.ts'
/** Storybook stories filename / Имя файла историй Storybook */
const FILE_STORIES = 'DesignComponent.stories.ts'
/** Storybook MDX documentation filename / Имя файла MDX-документации Storybook */
const FILE_STORIES_DOCUMENTATION = 'DesignComponent.mdx'

/**
 * Class for generating and updating all files and configurations associated with a design system component.
 * It manages the lifecycle of properties, styles, Vue components, stories, and wiki documentation.
 *
 * Класс для генерации и обновления всех файлов и конфигураций, связанных с компонентом дизайн-системы.
 * Управляет жизненным циклом свойств, стилей, компонентов Vue, историй и вики-документации.
 */
export class DesignComponent extends DesignCommand {
  /** Map of component templates / Карта шаблонов компонентов */
  protected sample = componentTemplates

  /** Replacement mark identifier / Идентификатор маркера замены */
  protected mark = 'component'

  /** Component directory path segments / Сегменты пути директории компонента */
  protected dir: string[]

  /** Cached parsed props list / Кэшированный список распарсенных props */
  protected propsType: DesignTypescriptProp[] | undefined

  /** Cached parsed slots list / Кэшированный список распарсенных слотов */
  protected slotsType: DesignTypescriptProp[] | undefined

  /** Cached parsed events list / Кэшированный список распарсенных событий */
  protected eventsType: DesignTypescriptProp[] | undefined

  /**
   * Constructor for DesignComponent.
   *
   * Конструктор для DesignComponent.
   * @param command component name or command identifier / название компонента или идентификатор команды
   * @param options additional key-value parameters / дополнительные параметры ключ-значение
   */
  constructor(
    command: string,
    options: Record<string, string> = {}
  ) {
    super(command, options)

    const structure = this.getStructure()

    this.dir = [
      FileSystem.getRoot(),
      ...UI_DIRS_COMPONENTS,
      PropertiesConfig.getProjectName(),
      structure.getComponentNameFirst()
    ]
  }

  /**
   * Initializes the creation of all files for the current team.
   *
   * Инициализирует создание всех файлов для текущей команды.
   */
  protected async initMain(): Promise<void> {
    this
      .makeProperties()
      .makeProps()
      .makeStyle()
      .makeMain()
      .makeIndex()
      .makeWiki()
      .makeWikiData()
      .makeFilePackage()
      .makeLibrary()

    await this.makeMainAi()
    await this.makeStories()
    await this.makeStoriesDocumentation()
  }

  /**
   * This code generates the properties.json.
   *
   * Генерация файла properties.json.
   * @returns current instance / текущий экземпляр
   */
  protected makeProperties(): this {
    const file = FILE_PROPERTIES

    if (!this.isFile(file)) {
      this.write(file, `{\n  "main": "{d.${this.getStructure().getComponentName()}}"\n}\n`)
    }

    return this
  }

  /**
   * This code generates the props.ts.
   *
   * Генерация файла props.ts.
   * @returns current instance / текущий экземпляр
   */
  protected makeProps(): this {
    const file = FILE_PROPS
    const sample = this.readDefinable(file)
    const constructor = this.getFileConstructor(file)

    sample
      .replaceType(constructor)
      .replaceDefault()
      .replaceProps()
      .replacePropsValues()

    this.write(file, sample.get())
    return this
  }

  /**
   * This code generates the style.scss.
   *
   * Генерация файла style.scss.
   * @returns current instance / текущий экземпляр
   */
  protected makeStyle(): this {
    const file = FILE_STYLE
    const sample = this.readDefinable(file)
    const styles = this.getStructure().getStyles()

    sample.replaceMark('style', styles)

    this.write(file, sample.get())
    return this
  }

  /**
   * This code generates the style.scss.
   *
   * Генерация файла style.scss.
   * @returns current instance / текущий экземпляр
   */
  protected makeMain(): this {
    const file = FILE_CLASS
    const sample = this.readDefinable(file)

    sample.replaceClassesValues()
    sample.replaceStylesValues()

    this.write(sample.getNameFile(file), sample.get())
    return this
  }

  /**
   * Returns the opening tag of the AI demo slot with only the slot properties used by the example,
   * an unused property fails the type check of the generated component.
   *
   * Возвращает открывающий тег слота AI-демо только с теми свойствами слота, которые использует пример,
   * неиспользуемое свойство ломает проверку типов созданного компонента.
   * @param render example markup / разметка примера
   * @returns opening template tag / открывающий тег template
   */
  protected getAiRenderTag(render: string): string {
    const names = ['args', 'classDemo'].filter(name => new RegExp(`\\b${name}\\b`).test(render))

    return names.length > 0
      ? `<template #render="{ ${names.join(', ')} }">`
      : '<template #render>'
  }

  /**
   * This code generates the DesignComponentWikiAi.vue.
   *
   * Генерация файла DesignComponentWikiAi.vue.
   * @returns current instance / текущий экземпляр
   */
  protected async makeMainAi(): Promise<this> {
    const file = FILE_CLASS_AI
    const sample = this.readDefinable(file)
    const design = this.getStructure().getDesignFirst()
    const componentName = this.getStructure().getComponentNameFirst()
    const fullComponentName = this.getStructure().getFullComponentName()
    const item = await this.getWikiDescription()

    if (
      item?.ai
    ) {
      const imports: string[] = []

      if (item.ai.components) {
        item.ai.components.forEach((component) => {
          const name = `${design}${component}`
          imports.push(`import { ${name} } from '../${component}'`)
        })
      }

      if (item.ai.render) {
        let render = replaceComponentName(
          item.ai.render,
          componentName,
          fullComponentName
        )

        if (render) {
          render = this.toComponentName(render)

          if (item.ai.render.includes('<button')) {
            imports.push(`import { DxtTestButton } from '@dxtmisha/test'`)
            render = replaceComponentName(render, 'button', 'DxtTestButton')
          }

          if (render) {
            sample.replaceMark('component-render', [
              this.getAiRenderTag(render),
              render,
              '</template>'
            ])
          }
        }
      }

      if (item.ai.import) {
        imports.push(...item.ai.import)
      }

      if (imports.length > 0) {
        sample.replaceMark('component-import', imports)
      }
    }

    this.write(
      sample.getNameFile(file),
      sample.get()
        .replace('design="Design"', `design="${design}"`)
    )

    return this
  }

  /**
   * This code generates the index.ts.
   *
   * Генерация файла index.ts.
   * @returns current instance / текущий экземпляр
   */
  protected makeIndex(): this {
    const file = FILE_INDEX
    const sample = this.readDefinable(file)

    this.write(file, sample.get())
    return this
  }

  /**
   * This code generates the wiki.ts.
   *
   * Генерация файла wiki.ts.
   * @returns current instance / текущий экземпляр
   */
  protected makeWiki(): this {
    const file = FILE_WIKI
    const sample = this.readDefinable(file)

    this.write(file, sample.get())
    return this
  }

  /**
   * This code generates the wikiData.ts.
   *
   * Генерация файла wikiData.ts.
   * @returns current instance / текущий экземпляр
   */
  protected makeWikiData(): this {
    const file = FILE_WIKI_DATA
    const typeInfo = this.getPropsList()
    const slotsInfo = this.getSlotsList()
    const eventsInfo = this.getEventsList()
    const sample = this.readDefinable(file)

    if (typeInfo) {
      const props: string[] = []

      typeInfo
        .sort((a, b) => a.name.localeCompare(b.name))
        .forEach((prop) => {
          const option = prop.option
          let item: string = ''

          item += `{ name: '${prop.name}', type: '${prop.type.replace('| undefined', '').trim()}'`

          if (
            option
            && option.length > 0
          ) {
            item += `, option: [${option.map(item => `'${item}'`).join(', ')}]`
          }

          item += ` }`
          props.push(item)
        })

      sample.replaceMark('propsList', props, ',')
    }

    if (slotsInfo) {
      const slots: string[] = []

      slotsInfo
        .sort((a, b) => a.name.localeCompare(b.name))
        .forEach((slot) => {
          const description = slot.description
          const type = slot.type
            .replace(/\(props: ([^)]+)\) => any/i, '$1')
            .trim()

          let item: string = ''

          item += `{ name: '${slot.name}'`

          if (description) {
            item += `, description: \`${description}\``
          }

          if (
            type
            && type !== 'any'
          ) {
            item += `, properties: [{ name: 'props', type: '${type}' }]`
          }

          item += ` }`
          slots.push(item)
        })

      sample.replaceMark('slotsList', slots, ',')
    }

    if (eventsInfo) {
      const events: string[] = []

      eventsInfo
        .sort((a, b) => a.name.localeCompare(b.name))
        .forEach((event) => {
          const description = event.description
          const type = event.type

          let item: string = ''

          item += `{ name: '${event.name}'`

          if (description) {
            item += `, description: \`${description}\``
          }

          if (
            type
            && type !== '[]'
          ) {
            item += `, properties: ${type}`
          }

          item += ` }`
          events.push(item)
        })

      sample.replaceMark('eventsList', events, ',')
    }

    this.write(file, sample.get())
    return this
  }

  /**
   * This code generates the stories.ts.
   *
   * Генерация файла stories.ts.
   * @returns current instance / текущий экземпляр
   */
  protected async makeStories(): Promise<this> {
    const file = FILE_STORIES
    const sample = this.readDefinable(file)
    const description = await this.getWikiDescription()

    if (description) {
      this.replaceMarkStoriesRender(sample, description)
        .replaceMarkStoriesStories(sample, description)
        .replaceMarkStoriesImport(sample, description)
    }

    this.write(sample.getNameFile(file), sample.get())
    return this
  }

  /**
   * This code generates the mdx.
   *
   * Генерация файла mdx.
   * @returns current instance / текущий экземпляр
   */
  protected async makeStoriesDocumentation(): Promise<this> {
    const file = FILE_STORIES_DOCUMENTATION
    const sample = this.readDefinable(file)
    const description = await this.getWikiDescription()
    const documentation = description?.documentation

    if (documentation) {
      this
        .replaceMarkDocumentation(sample, 'import', documentation.import)
        .replaceMarkDocumentation(sample, 'body', documentation.body)
        .replaceMarkDocumentation(sample, 'events', documentation.events, 'Events')
        .replaceMarkDocumentation(sample, 'expose', documentation.expose, 'Expose')
        .replaceMarkDocumentation(sample, 'slots', documentation.slots, 'Slots')
    }

    this.write(sample.getNameFile(file), sample.get())
    return this
  }

  /**
   * Getting the contents of a file from a constructor.
   *
   * Получение содержимого файла из конструктора.
   * @param file file name / имя файла
   * @returns file contents string / строка содержимого файла
   */
  private getFileConstructor(file: string): string {
    const path: string[] = ['..', '..', UI_DIR_CONSTRUCTOR, this.getStructure().getComponentNameFirst(), file]
    const constructor = this.read(path)

    return constructor ?? ''
  }

  /**
   * Getting the paths for the typescript compiler.
   *
   * Получение путей для компилятора typescript.
   * @returns paths for the typescript compiler / пути для компилятора typescript
   */
  private getTypescriptPaths(): string[] | undefined {
    const root = PropertiesConstructor.getRootProject()
    const componentName = this.getStructure().getComponentNameFirst()

    if (root) {
      return [
        root,
        UI_PROJECT_CONSTRUCTOR_NAME,
        UI_DIR_DIST,
        UI_DIR_CONSTRUCTOR,
        componentName
      ]
    }

    return undefined
  }

  /**
   * Getting the path to the index file.
   *
   * Получение пути к файлу index.
   * @returns path to index.d.ts file / путь к файлу index.d.ts
   */
  private getTypescriptPathsIndex(): string | undefined {
    const paths = this.getTypescriptPaths()

    if (paths) {
      return FileSystem.joinPath([
        ...paths,
        FILE_INDEX_DTS
      ])
    }

    return undefined
  }

  /**
   * Getting the path to the type file.
   *
   * Получение пути к файлу type.
   * @returns path to types.d.ts file / путь к файлу types.d.ts
   */
  private getTypescriptPathsType(): string | undefined {
    const paths = this.getTypescriptPaths()

    if (paths) {
      return FileSystem.joinPath([
        ...paths,
        'types.d.ts'
      ])
    }

    return undefined
  }

  /**
   * Getting a list of all properties of a component.
   *
   * Получение списка всех свойств компонента.
   * @returns array of component typescript props / массив typescript props компонента
   */
  private getPropsList(): DesignTypescriptProp[] | undefined {
    if (!this.propsType) {
      const paths = this.getTypescriptPathsIndex()
      const componentName = this.getStructure().getComponentNameFirst()

      if (paths) {
        const tsRead = new DesignTypescript(
          FileSystem.joinPath([
            FileSystem.getRoot(),
            UI_DIR_IN,
            UI_DIR_COMPONENTS,
            PropertiesConfig.getProjectName(),
            componentName,
            FILE_PROPS
          ]),
          {
            paths: {
              [`${UI_PROJECT_CONSTRUCTOR_FULL_NAME}/${componentName}`]: [paths]
            }
          }
        )

        this.propsType = tsRead.getType(`${componentName}Props`)?.props
      }
    }

    return this.propsType
  }

  /**
   * Getting a list of all slots of a component.
   *
   * Получение списка всех слотов компонента.
   * @returns array of component slots / массив слотов компонента
   */
  private getSlotsList(): DesignTypescriptProp[] | undefined {
    if (!this.slotsType) {
      const types = this.getTypesFromConstructor('Slots')

      if (types) {
        this.slotsType = types
      }
    }

    return this.slotsType
  }

  /**
   * Getting a list of all events of a component.
   *
   * Получение списка всех событий компонента.
   * @returns array of component events / массив событий компонента
   */
  private getEventsList(): DesignTypescriptProp[] | undefined {
    if (!this.eventsType) {
      const types = this.getTypesFromConstructor('Emits')

      if (types) {
        this.eventsType = forEach(
          types,
          (item) => {
            return {
              name: item.name,
              type: this.formatEventType(String(item.type)),
              description: item.description
            }
          }
        )
      }
    }

    return this.eventsType
  }

  /**
   * Returns the description of the component from the wiki.
   *
   * Возвращает описание компонента из вики.
   * @returns wiki description item or undefined / элемент описания вики или undefined
   */
  private async getWikiDescription(): Promise<StorybookComponentsDescriptionItem | undefined> {
    const name = this.getStructure().getComponentNameFirst()
    try {
      const { wikiDescriptions } = await import('@dxtmisha/wiki/media')
      return wikiDescriptions.find((item: any) => item.name === name)
    } catch {
      return undefined
    }
  }

  /**
   * Returns the import of components for stories.
   *
   * Возвращает импорт компонентов для сториз.
   * @param description description of the component / описание компонента
   * @returns array of component names / массив имен компонентов
   */
  private getStoriesComponentsImport(description: StorybookComponentsDescriptionItem): string[] {
    if (description.stories) {
      const components: string[] = []

      description.stories.forEach((story) => {
        if (story.components) {
          story.components.forEach((component) => {
            if (!components.includes(component)) {
              components.push(component)
            }
          })
        }
      })

      return components
    }

    return []
  }

  /**
   * Getting the types from the constructor.
   *
   * Получение типов из конструктора.
   * @param name name of the type / имя типа
   * @returns array of parsed props or undefined / массив распарсенных свойств или undefined
   */
  private getTypesFromConstructor(name: string): DesignTypescriptProp[] | undefined {
    const paths = this.getTypescriptPathsType()
    const componentName = this.getStructure().getComponentNameFirst()

    if (paths) {
      const tsRead = new DesignTypescript(paths)
      return tsRead.getType(`${componentName}${name}`)?.props
    }

    return undefined
  }

  /**
   * Transforms an event tuple type string into a Storybook property array format.
   *
   * Преобразует строку типа кортежа события в формат массива свойств Storybook.
   * @param rawType raw event type string / исходная строка типа события
   * @returns formatted type string / отформатированная строка типа
   */
  private formatEventType(rawType: string): string {
    const trimmed = rawType.trim()

    if (!trimmed.startsWith('[') || !trimmed.endsWith(']')) {
      return trimmed
    }

    const inner = trimmed.slice(1, -1).trim()
    if (!inner) {
      return '[]'
    }

    const params: string[] = []
    let current = ''
    let depthBracket = 0
    let depthAngle = 0
    let depthParen = 0
    let depthBrace = 0

    for (let i = 0; i < inner.length; i++) {
      const char = inner[i]
      if (char === '<') {
        depthAngle++
      } else if (char === '>') {
        depthAngle = Math.max(0, depthAngle - 1)
      } else if (char === '[') {
        depthBracket++
      } else if (char === ']') {
        depthBracket = Math.max(0, depthBracket - 1)
      } else if (char === '(') {
        depthParen++
      } else if (char === ')') {
        depthParen = Math.max(0, depthParen - 1)
      } else if (char === '{') {
        depthBrace++
      } else if (char === '}') {
        depthBrace = Math.max(0, depthBrace - 1)
      }

      if (char === ',' && depthBracket === 0 && depthAngle === 0 && depthParen === 0 && depthBrace === 0) {
        if (current.trim()) {
          params.push(current.trim())
        }
        current = ''
      } else {
        current += char
      }
    }

    if (current.trim()) {
      params.push(current.trim())
    }

    const formatted = params.map((param) => {
      const colonIndex = param.indexOf(':')
      if (colonIndex !== -1) {
        const name = param.slice(0, colonIndex).trim()
        const type = param.slice(colonIndex + 1).trim()
        return `{ name: '${name}', type: '${type}' }`
      }

      return `{ name: '${param}', type: 'any' }`
    })

    return `[${formatted.join(', ')}]`
  }

  /**
   * Converts the code to the component name.
   *
   * Преобразует код в название компонента.
   * @param code code to convert / код для преобразования
   * @returns converted code string / преобразованная строка кода
   */
  private toComponentName(code: string): string {
    const design = this.getStructure().getDesignFirst()
    const name = this.getStructure().getComponentName()
    const fullName = this.getStructure().getFullComponentName()

    return code
      .replace(/DesignComponent/g, fullName)
      .replace(/design-component/g, `${toCamelCase(design)}-${toCamelCase(name)}`)
      .replace(/<(\/?)Design/g, `<$1${design}`)
  }

  /**
   * Trims outer blank lines and strips common leading indentation from a code block.
   *
   * Обрезает внешние пустые строки и удаляет общий ведущий отступ из блока кода.
   * @param code source code string / исходная строка кода
   * @returns normalized lines / нормализованные строки
   */
  private normalizeIndentLines(code: string): string[] {
    const rawLines = code.split(/\r?\n/)

    while (rawLines.length > 0 && rawLines[0].trim().length === 0) {
      rawLines.shift()
    }
    while (rawLines.length > 0 && rawLines[rawLines.length - 1].trim().length === 0) {
      rawLines.pop()
    }

    const minIndent = rawLines
      .filter(line => line.trim().length > 0)
      .reduce((min, line) => {
        const match = line.match(/^(\s*)/)
        const len = match ? match[1].length : 0
        return Math.min(min, len)
      }, Infinity)

    return rawLines.map(line =>
      line.trim().length > 0 ? line.slice(minIndent) : '')
  }

  /**
   * Normalizes setup code indentation for Storybook stories.
   *
   * Нормализует отступы кода setup для историй Storybook.
   * @param setup setup code string / строка кода setup
   * @returns array of formatted lines / массив отформатированных строк
   */
  private toSetupStories(setup: string): string[] {
    return this.normalizeIndentLines(setup).map(line =>
      line.length > 0 ? `      ${line}` : '')
  }

  /**
   * Converts the play or test code into Storybook play function lines.
   *
   * Преобразует код play или test в строки play-функции Storybook.
   * @param play play or test code string / строка кода play или test
   * @param indent initial line indentation / начальный отступ строки
   * @returns array of formatted lines / массив отформатированных строк
   */
  private toPlayStories(play: string, indent = ''): string[] {
    const normalizedLines = this.normalizeIndentLines(this.toComponentName(play))
    const fullPlay = normalizedLines.join('\n')

    if (fullPlay.startsWith('async') || fullPlay.startsWith('(') || fullPlay.startsWith('function')) {
      return normalizedLines.map((line, index) =>
        index === 0 ? `${indent}play: ${line}` : `${indent}${line}`)
    }

    const params: string[] = []
    if (/\bcanvasElement\b/.test(fullPlay)) {
      params.push('canvasElement')
    }
    if (/\bstep\s*\(/.test(fullPlay)) {
      params.push('step')
    }
    const paramStr = params.length > 0 ? `{ ${params.join(', ')} }` : 'context'

    return [
      `${indent}play: async (${paramStr}) => {`,
      ...normalizedLines.map(line => (line.length > 0 ? `${indent}  ${line}` : '')),
      `${indent}}`
    ]
  }

  /**
   * Replaces the render in the sample.
   *
   * Заменяет рендер в сэмпле.
   * @param sample sample for replacement / сэмпл для замены
   * @param description description of the component / описание компонента
   * @returns current instance / текущий экземпляр
   */
  private replaceMarkStoriesRender(
    sample: DesignReplace,
    description: StorybookComponentsDescriptionItem
  ): this {
    if (description.render) {
      const name = this.getStructure().getFullComponentName()
      const play = description.play ?? description.test

      const renders = [
        'render: (args: any) => ({',
        `  components: { ${name} },`,
        '  setup: () => ({ args }),',
        '  template: `',
        `    ${this.toComponentName(description.render.trim())}`,
        '  `',
        `})${play ? ',' : ''}`
      ]

      if (play) {
        renders.push(...this.toPlayStories(play))
      }

      sample.replaceMark('story-main', renders)
    }

    return this
  }

  /**
   * Replaces the import in the sample.
   *
   * Заменяет импорт в сэмпле.
   * @param sample sample for replacement / сэмпл для замены
   * @param description description of the component / описание компонента
   * @returns current instance / текущий экземпляр
   */
  private replaceMarkStoriesImport(
    sample: DesignReplace,
    description: StorybookComponentsDescriptionItem
  ): this {
    const design = this.getStructure().getDesignFirst()
    const imports: string[] = []

    this.getStoriesComponentsImport(description).forEach((component) => {
      const name = `${design}${component}`
      imports.push(`import ${name} from '../${component}/${name}.vue'`)
    })

    if (description.import) {
      imports.push(...description.import)
    }

    const playList: string[] = []
    if (description.play) {
      playList.push(description.play)
    }
    if (description.test) {
      playList.push(description.test)
    }
    if (description.stories) {
      description.stories.forEach((story) => {
        if (story.play) {
          playList.push(story.play)
        }
        if (story.test) {
          playList.push(story.test)
        }
      })
    }

    if (playList.length > 0) {
      const hasTestImport = description.import?.some(item => item.includes('storybook/test'))
      if (!hasTestImport) {
        const allPlayCode = playList.join('\n')
        const availableSymbols = [
          'expect',
          'within',
          'userEvent',
          'waitFor',
          'fireEvent',
          'fn',
          'spyOn'
        ]
        const usedSymbols = availableSymbols.filter(symbol =>
          new RegExp(`\\b${symbol}\\b`).test(allPlayCode))

        if (usedSymbols.length > 0) {
          imports.push(`import { ${usedSymbols.join(', ')} } from 'storybook/test'`)
        }
      }
    }

    sample.replaceMark('story-import', imports)
    return this
  }

  /**
   * Replaces the stories in the sample.
   *
   * Заменяет истории в сэмпле.
   * @param sample sample for replacement / сэмпл для замены
   * @param description description of the component / описание компонента
   * @returns current instance / текущий экземпляр
   */
  private replaceMarkStoriesStories(
    sample: DesignReplace,
    description: StorybookComponentsDescriptionItem
  ): this {
    if (description.stories) {
      const wikiLanguage = PropertiesConfig.getWikiLanguage()
      const design = this.getStructure().getDesignFirst()
      const name = this.getStructure().getFullComponentName()
      const stories: string[] = []
      const propsType = this.getPropsList()

      description.stories.forEach((story) => {
        if (
          propsType
          && story.propsName
          && !toArray(story.propsName as string).every(
            name => propsType.some(prop => prop.name === name)
          )
        ) {
          return
        }

        const components = story.components && forEach(story.components, component => `${design}${component}`)
        const template = this.toComponentName(story.template)
        const play = story.play ?? story.test

        stories.push(`export const ${story.id}: Story = {`)

        if (isObjectNotArray(story.name) && story.name?.[wikiLanguage]) {
          stories.push(`  name: '${story.name?.[wikiLanguage]}',`)
        }

        stories.push(`  render: () => ({`)
        stories.push(`    components: { ${name}${components ? `, ${components.join(', ')}` : ''} },`)

        if (story.setup) {
          stories.push(`    setup() {`)
          stories.push(...this.toSetupStories(story.setup))
          stories.push(`    },`)
        }

        stories.push(`    template: \``)
        stories.push(`        ${template}`)
        stories.push(`    \``)
        stories.push(`  })${play ? ',' : ''}`)

        if (play) {
          stories.push(...this.toPlayStories(play, '  '))
        }

        stories.push(`}`)
      })

      sample.replaceMark('story-items', stories)
    }

    return this
  }

  /**
   * Replaces the documentation in the sample.
   *
   * Заменяет документацию в сэмпле.
   * @param sample sample for replacement / сэмпл для замены
   * @param type type of the documentation to replace / тип документации для замены
   * @param documentation documentation text / текст документации
   * @param name name of the documentation section / название секции документации
   * @returns current instance / текущий экземпляр
   */
  private replaceMarkDocumentation(
    sample: DesignReplace,
    type: string,
    documentation?: string,
    name?: string
  ): this {
    if (documentation) {
      const component = this.getStructure().getComponentNameFirst()
      const componentFull = this.getStructure().getFullComponentName()
      const data = []
      const propsType = this.getPropsList()

      if (name) {
        data.push(`## ${name}`)
      }

      data.push(
        documentation
          .replace(/<template prop="([^"]+)">([\S\s]*?)<\/template>/ig, (
            _,
            name: string,
            code: string
          ) => {
            if (propsType?.some(prop => prop.name === name)) {
              return code.trim()
            }

            return ''
          })
          .replace(/\bDesignComponent\b/g, componentFull)
          .replace(/\bComponent\b/g, component)
      )
      sample.replaceMark(`documentation-${type}`, data)
    }

    return this
  }

  /**
   * Updates the package.json file.
   *
   * Обновляет файл package.json.
   * @returns current instance / текущий экземпляр
   */
  protected makeFilePackage(): this {
    const name = `./${this.getFullName()}`

    this.updatePackage(
      `exports|${name}`,
      {
        types: `./dist/library/${this.getFullName()}.d.ts`,
        default: `./dist/library/${this.getFullName()}.js`
      }
    )

    return this
  }

  /**
   * Generates a library file.
   *
   * Генерирует файл библиотеки.
   * @returns current instance / текущий экземпляр
   */
  protected makeLibrary(): this {
    const dir: string = `../${UI_DIR_COMPONENTS}/${this.getProjectName()}/${this.getName()}/`
    const name = this.getFullName()

    FileSystem.writeByPath(
      [...UI_DIRS_LIBRARY, `${name}.ts`],
      `// This file is generated by a script, do not edit.
// Этот файл генерируется скриптом, не редактировать.

export * from '${dir}index.js'
`
    )

    return this
  }
}
