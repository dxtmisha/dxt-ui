# AI Package Memory: @dxtmisha/functional

- `RegistryRef` intentionally maintains one shared, process-wide `version` ref and single `Registry.addCallback(...)` subscription across SSR requests, matching the lifecycle of `Registry`. Do not require per-request `ServerStorage` isolation or report the shared ref as an SSR isolation defect. / `RegistryRef` намеренно хранит единый общий счётчик `version` и одну подписку на `Registry.addCallback(...)` для всего процесса (включая SSR-запросы), в соответствии с жизненным циклом `Registry`. Не требовать изоляцию через `ServerStorage` и не считать общий ref дефектом SSR-изоляции.

