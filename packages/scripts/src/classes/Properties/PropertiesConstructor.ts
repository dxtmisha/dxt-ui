import { FileSystem } from '@dxtmisha/config'

import { UI_MODULES, UI_PROJECT_NAME } from '../../config'

/**
 * Utility class for resolving constructor package paths and project root directories.
 *
 * Утилитарный класс для определения путей к пакетам конструктора и корневых директорий проекта.
 */
export class PropertiesConstructor {
  /**
   * Returns the root project path containing `@dxtmisha` modules.
   *
   * Возвращает корневой путь проекта, содержащий модули `@dxtmisha`.
   * @param rootProject root project path / путь к корневому проекту
   * @param maxDepth maximum depth of search for the root project / максимальная глубина поиска корневого проекта
   */
  static getRootProject(
    rootProject: string = FileSystem.getRoot(),
    maxDepth: number = 10
  ): string | undefined {
    const path = FileSystem.joinPath([rootProject, UI_MODULES, UI_PROJECT_NAME])

    if (FileSystem.readDir(path).length > 0) {
      return path
    } else if (
      rootProject.includes(FileSystem.sep())
      && maxDepth > 0
    ) {
      return this.getRootProject(
        rootProject.replace(/\/[^/]+$/, ''),
        maxDepth - 1
      )
    }

    return undefined
  }
}
