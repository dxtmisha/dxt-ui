# Changelog

All notable changes to this project will be documented in this file.

## [0.1.2] - 2027-01-01

### Changed
- Renamed `ai-resources/` skill files.
- **Dependencies**: Updated `@dxtmisha/functional-basic` (`>=2.7.0`) and `@dxtmisha/config` (`>=0.1.2`).

### Fixed
- Builds no longer fail when an optional provider SDK is missing; providers report which package to install.

## [0.1.1] - 2026-12-19

### Changed
- **Documentation**: Added full `README.md` with provider setup, quick start examples, and package principles.
- **Dependencies**: Updated peer dependency `@dxtmisha/config` (`>=0.1.1`).

## [0.1.0] - 2026-12-19

### Added
- **Initial Release**: Added unified AI client layer (`AiSingle`, `AiChat`, `AiProviders`, `AiEndpoint`, `createAiByConfig`) supporting single-request generation, stateful multi-turn chat, streaming, structured JSON output, tool calling, and cloud/CLI/proxy providers.
- **Entry Points**: Exposed `.` (`dist/library.js`) and `./config` (`dist/config.js`) along with `ai-resources/` guides and AI type definitions (`ai-types.md`, `ai-types-list/`).
