# Changelog

All notable changes to this project will be documented in this file.

## [0.1.7] - 2027-01-01

### Changed
- **Dependencies**: Updated `@dxtmisha/functional-basic` (`>=2.7.0`).

## [0.1.6] - 2026-12-19

### Changed
- **Dependencies**: Updated `@dxtmisha/functional-basic` dependency to `>=2.6.0`.

## [0.1.5] - 2026-12-08

### Changed
- **Dependencies**: Updated `@dxtmisha/functional-basic` dependency to `>=2.5.0`.

## [0.1.4] - 2026-12-07

### Changed
- **Dependencies**: Updated `@dxtmisha/functional-basic` dependency to `>=2.4.0`.

## [0.1.3] - 2026-12-03

### Changed
- **Dependencies**: Updated `@dxtmisha/functional-basic` dependency to `>=2.3.0`.

## [0.1.2] - 2026-11-30

### Changed
- **Dependencies**: Updated `@dxtmisha/functional-basic` dependency to `>=2.2.1`.

## [0.1.1] - 2026-11-30

### Changed
- **Build & Tooling**: Simplified `vite.config.ts` to use the `@dxtmisha/configuration/viteBasic` preset and updated `.gitignore` to exclude generated AI cache artifacts (`ai-types.md`, `ai-description.md`, `ai-mcp-resources.json`).
- **Types**: Regenerated library exports, build artifacts, and `ai-types-list/` AI type declarations with updated `@keywords` metadata.
- **Dependencies**: Migrated wildcard dependency constraints to explicit semver ranges (`@dxtmisha/functional-basic` `>=2.2.0`, `@modelcontextprotocol/sdk` `>=1.32.2`).

## [0.1.0] - 2026-08-21

### Added
- **`Mcp`**: Core MCP server orchestrator class built on top of `@modelcontextprotocol/sdk`. Manages the full server lifecycle, coordinates tools, resources, and prompts, and supports stdio and custom transports.
- **`McpTool`**: Class for registering and executing modular MCP tools with structured parameter schemas, descriptions, and asynchronous execution handlers.
- **`McpResource`**: Class for registering and serving MCP resources. Supports URI routing, static text/binary blobs, and dynamic asynchronous import handlers with automatic `ReadResourceResult` formatting.
- **`McpPrompt`**: Class for defining and generating structured MCP prompts with configurable argument definitions and message handlers.
- **`McpItemAbstract`**: Abstract base class providing common foundations for MCP items.
- **Types (`McpTypes.ts`)**: Complete TypeScript definitions for MCP items, handlers, options, prompts, and resources.
- **Unit Tests**: Full Vitest test suite covering `Mcp`, `McpTool`, `McpResource`, and `McpPrompt`.
- **Documentation**: Comprehensive `README.md` with architecture principles, installation instructions, and Quick Start examples.
