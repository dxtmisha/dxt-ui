---
name: docs-generate-jsdoc-in-project-language
description: Guidelines and standards for generating comprehensive JSDoc comments for classes, methods, and types in the language established by the project. Use when writing, adding, or updating JSDoc/TSDoc comments for classes, methods, functions, and types.
---

# Task: JSDoc Generation

Act as a documentation expert. Your goal is to add comprehensive JSDoc comments to all entities in the attached files.

## Documentation Language
Determine the language of all JSDoc descriptions, including `@param`, `@returns`, and other descriptive tags, in the following order of priority:

1. **Existing project convention**: Study representative JSDoc and code comments across the current project or package. Use the established documentation language or combination of languages, preserving their order and formatting if the project uses multilingual documentation.
2. **Developer language**: If no consistent documentation language can be determined from the project code, use the language used by the developer in the current conversation.
3. **Default language**: If neither source provides a clear language, use English.

Keep the selected language convention consistent throughout the documented entities. The English examples below illustrate the comment structure and must be adapted to the selected language convention.

### 1. Classes
For classes, provide a detailed overview of the class's purpose and logic. Use a multiline block for the class header and method headers.
```ts
/**
 * Manager for handling API error states and global notifications.
 * It provides a centralized storage for tracking and clearing errors.
 */
class ApiErrorStorage {
  /** Map of active error messages */
  private errors = new Map<string, string>();

  /**
   * Registers a new error in the storage.
   * @param key unique error identifier
   * @param message error description
   */
  setError(key: string, message: string) { ... }
}
```

### 2. Functions and Methods
Use multiline blocks for complex logic. Use `@param` and `@returns` with descriptions following the selected language convention.
```ts
/**
 * Processes the raw response and extracts data.
 * @param response raw fetch response
 * @returns parsed JSON data
 */
```

### 3. Interfaces, Types, Enums, and Properties
Use a compact single-line comment. If the description is too long, use a multiline block. Follow the project's established separator and formatting when multiple languages are used.
```ts
/** Saved value in cache */

/**
 * Shape of API response data wrapper
 */
```

## Requirements
- **Total Coverage**: Every exported entity, every property (public/protected/private), and every method must be documented.
- **Detailed Class Headers**: For classes, the JSDoc must explain the core logic, responsibility, and how the class should be used within the system.
- **Contextual Accuracy**: Infer the purpose from naming and logic. If it's an API-related class, use appropriate terminology.
- **Preservation**: Do NOT change any code, logic, or formatting other than adding the JSDoc comments.
- **Consistency**: Maintain the JSDoc style used in the current project or package.

## Execution
Review the attached files and provide the updated code with all JSDoc comments added.
