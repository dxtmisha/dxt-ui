// export:none

import { LibraryItems } from './LibraryItems'

import { forEach, toCamelCase, toKebabCase, uniqueArray } from '@dxtmisha/functional-basic'
import { getPackageJson } from '../../functions/getPackageJson'

import { PropertiesConfig } from '@dxtmisha/config'
import { FileSystem } from '@dxtmisha/config'

import { UI_DIRS_STYLES, UI_FILE_NAME_DESIGN } from '../../config'

/**
 * Class for generating the design system overview file, including component imports and regular expressions.
 *
 * Класс для создания обзорного файла дизайн-системы, включая импорты компонентов и регулярные выражения.
 */
export class LibraryList {
  /** Cached package name from package.json / Кэшированное имя пакета из package.json */
  protected readonly packageName: string

  /**
   * Constructor for LibraryList.
   *
   * Конструктор для LibraryList.
   * @param items object for working with the list of components / объект для работы со списком компонентов
   */
  constructor(
    protected readonly items: LibraryItems
  ) {
    this.packageName = getPackageJson()?.name
  }

  /**
   * Creates the design system overview file (`design.ts`) with metadata and component lists.
   *
   * Создает обзорный файл дизайн-системы (`design.ts`) с метаданными и списками компонентов.
   * @returns this instance / текущий экземпляр
   */
  make(): this {
    const list = this.getComponents()
    const listReg = this.getComponentsReg()

    this.items.write(
      UI_FILE_NAME_DESIGN,
      [
        'import type { PluginComponentImports } from \'@dxtmisha/constructor/plugin\'',
        '',
        `// count: ${this.items.getCount()}`,
        `export const designName: string = '${PropertiesConfig.getDesignName()}'`,
        `export const designDescription: string = ${this.getStringLiteral(PropertiesConfig.getDesignDescription())}`,
        `export const designImage: string = ${this.getStringLiteral(PropertiesConfig.getDesignImage())}`,
        `export const packageName: string = '${this.packageName}'`,
        `export const componentsReg: RegExp = ${listReg}`,
        `export const styleVarsReg: RegExp = ${this.getVarsReg()}`,
        '',
        'export const componentsList: PluginComponentImports = [',
        list.join(',\n'),
        ']'
      ]
    )

    return this
  }

  /**
   * Returns a list of components for the file.
   *
   * Возвращает список компонентов для файла.
   * @returns array of component import definition strings / массив строк определений импорта компонентов
   */
  protected getComponents(): string[] {
    const list: string[] = []

    if (this.packageName) {
      forEach(
        this.items.getComponentList(),
        (item) => {
          list.push(`  {
    name: '${item.codeFull}',
    reg: ${this.getReg([item.name], true)}
  }`)
        }
      )
    }

    return list
  }

  /**
   * Returns a regular expression for all components.
   *
   * Возвращает регулярное выражение для всех компонентов.
   * @returns string representation of component regex / строковое представление регулярного выражения компонентов
   */
  protected getComponentsReg(): string {
    const names: string[] = forEach(
      this.items.getComponentList(),
      item => item.name
    )

    return this.getReg(names)
  }

  /**
   * Returns a list of design names.
   *
   * Возвращает список названий дизайнов.
   * @returns array of design names / массив названий дизайнов
   */
  protected getDesigns(): string[] {
    return [
      PropertiesConfig.getDesignName(),
      ...(PropertiesConfig.getDesignAlternativeName() ?? [])
    ]
  }

  /**
   * Generates a regular expression for the list of names.
   *
   * Генерирует регулярное выражение для списка имен.
   * @param names list of names / список имен
   * @param only exact match / точное совпадение
   * @returns regex literal string / строка литерала регулярного выражения
   */
  protected getReg(
    names: string[],
    only: boolean = false
  ): string {
    const designs = this.getDesigns().join('|')
    const namesReg = this.getRegName(names)
    let code = `((${designs})-?(${namesReg}))`

    if (only) {
      code = `^${code}$`
    } else {
      code = `${code}(?![\\w-])`
    }

    return `/${code}/ig`
  }

  /**
   * Formats names for regular expression.
   *
   * Форматирует имена для регулярного выражения.
   * @param names list of names / список имен
   * @returns formatted name pattern string / строка отформатированного паттерна имен
   */
  protected getRegName(names: string[]): string {
    return forEach(
      names,
      name => toKebabCase(name)
        .replace(/-/g, '-?')
    ).join('|')
  }

  /**
   * Returns a value as a string literal of the generated code.
   *
   * Возвращает значение в виде строкового литерала генерируемого кода.
   * @param text value from the configuration / значение из конфигурации
   * @returns string literal in single quotes / строковый литерал в одинарных кавычках
   */
  protected getStringLiteral(text: string): string {
    const value = JSON.stringify(text).slice(1, -1)

    return `'${value.replace(/\\"/g, '"').replace(/'/g, '\\\'')}'`
  }

  /**
   * Returns a list of CSS variables.
   *
   * Возвращает список CSS переменных.
   * @returns array of CSS variable prefixes / массив префиксов CSS-переменных
   */
  protected getVars(): string[] {
    const design: string = toCamelCase(PropertiesConfig.getDesignName())
    const path = [...UI_DIRS_STYLES, PropertiesConfig.getProjectName(), 'vars.scss']
    const context = FileSystem.readFileOnly(path)
    const data: string[] = []

    if (context) {
      const vars = context.match(/(?<=--)[^: ]+(?=:)/g)

      if (vars) {
        vars.forEach((varName) => {
          const value = varName.match(/^([^-]+)-(.*?)$/)

          if (
            value
            && value?.[1] === design
            && value?.[2]
          ) {
            const varName = value[2].split('-')

            if (varName.length > 2) {
              varName.pop()
            }

            data.push(varName.join('-'))
          }
        })
      }
    }

    return uniqueArray(data)
  }

  /**
   * Generates regular expression for CSS variables.
   *
   * Генерирует регулярное выражение для CSS-переменных.
   * @returns regex literal string for style variables / строка литерала регулярного выражения для стилевых переменных
   */
  protected getVarsReg(): string {
    return `/(?<=var\\(--)(${this.getVars().join('|')})/ig`
  }
}
