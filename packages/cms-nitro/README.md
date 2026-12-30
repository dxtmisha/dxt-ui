# @dxtmisha/cms-nitro

Nitro plugins and server integration utilities for DXT CMS.

## Overview

- `initPluginCmsNitro(nitroApp, options)` — Initializes CMS runtime (`initCmsApi`) and optional CSRF protection on Nitro server startup using `CmsApiInitOptions` (`connectionString`, `database`, `auth`, `password`, `file`, `storage`, `errorCenter`, `causes`) and `csrf`.
- `CmsNitroOptions` / `CmsNitroInitResult` — Configuration and result interfaces for `initPluginCmsNitro`.
