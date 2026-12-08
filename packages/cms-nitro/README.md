# @dxtmisha/cms-nitro

Nitro plugins and server integration utilities for DXT CMS.

## Overview

- `initPluginCms(nitroApp, options)` — Initializes CMS runtime (`initCms`) and optional CSRF protection on Nitro server startup using `CmsInitOptions` (`connectionString`, `database`, `auth`, `password`, `file`, `storage`, `errorCenter`, `causes`) and `csrf`.
- `CmsNitroOptions` / `CmsNitroInitResult` — Configuration and result interfaces for `initPluginCms`.
