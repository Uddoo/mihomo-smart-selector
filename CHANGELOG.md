# Changelog

All notable user-visible and operator-visible changes to Mihomo Smart Selector
will be documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and
the project uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [v0.6.6] - 2026-12-15

### Changed

- Show scan progress through verification and persistence. Allow explicit eligible choices to end optional egress work safely.
- Filter isolated egress candidates in one preflight and limit stable scans to useful candidates by default. Full egress verification remains available per scan.

## [v0.6.5] - 2026-12-15

### Added

- Follow the current leaf node outside a monitoring task’s candidate list. Following is enabled for new tasks and opt-in for existing tasks. Automatic failover remains a separate setting and can only select a configured backup.

### Fixed

- Require Go 1.27.5 to pick up standard library fixes in net/http and encoding/json.

- Verify both node identities before failover and require both consecutive failures to be within 90 seconds. Changing only the follow switch preserves the saved candidate identities.

## [v0.6.4] - 2026-12-04

### Added

- Show the project version from `web/package.json` in the sidebar and the settings footer, so operators can confirm the deployed build at a glance.

### Tests

- Wait for the blocked monitor probe before sampling scheduler concurrency, so the shared-worker assertion no longer depends on goroutine start order.
- Require other monitor groups to persist observations while the slow group is still active.
- Enforce the HTTP API's SQL boundary, TypeScript setup in Vue components, and reduced-motion behavior in browser tests.

### Changed

- Retire redundant internal Agent skills and specifications. Keep installation and operation guides, the design detector, and its source and licensing metadata.

## [v0.6.3] - 2026-11-30

### Changed

- Consolidate real-time and cached scan catalog reads behind one concurrent implementation without changing endpoint selection, cancellation, or error semantics.
- Share the stale-preview request guard used by successful and failed scan preflight responses.

### Tests

- Assert that a real scan refreshes both proxy and provider catalogs after a cached preflight.

## [v0.6.2] - 2026-11-25

### Changed

- Reuse the short-lived Controller catalog for read-only scan previews. Starting a scan still reads current group membership.

### Fixed

- Require a passing result for the current strict rules before a strict-gated switch. Retest older results with missing or outdated rule fingerprints.
- Verify the provider and protocol of a same-name node on an isolated egress Controller before accepting its exit region for selection.

- Fix monitoring retention getting stuck between cleanup batches. When hourly storage is full, maintenance can discard redundant rollups while preserving raw samples. It rebuilds missing rollups from surviving samples before those samples are due for removal.
- Wait for the initial scan form to finish restoring before accepting a scan or a service binding. A failed history read releases the form and subsequent refreshes preserve edits.
- Keep tracking an accepted scan or retest when browser session storage is unavailable.
- Allow saving a valid group and service binding when temporary scan filters match no nodes.
- Keep a shared Controller catalog read available to other callers when one request is canceled.
- Build monitor candidate suggestions from the last completed scan for the current Controller, group, and profile, checking each ranked node against its current provider.
- Return HTTP 500 when a stored scan cannot be read, so the browser can retry the same scan after recovery. Missing scan records continue to return HTTP 404.
- Skip the 24-hour monitoring history read during a failover check when no other node has recent healthy observations.
- Classify Controller authentication and availability errors consistently during sampling and failover verification. A node name containing `HTTP 401` or `HTTP 403` can no longer mask a node-path failure.
- Limit the OpenWrt build script to `amd64`, `arm64`, `arm`, and `386`. Requests for `mips` or `mipsle` now explain the SQLite dependency limitation before compilation.

## [v0.6.1] - 2026-11-25

### Changed

- Speed up node catalog requests by filtering region aliases before regular expression matching and reusing the protocol name normalizer.
- Reduce allocations when reading raw and archived monitoring history by reusing a per-query JSON buffer for small records.

### Security

- Require Go 1.27.4 or later to address GO-2026-6859 in `net/http`.

## [v0.6.0] - 2026-10-29

### Added

- Replace a group's complete monitoring candidate list with the first N nodes in a completed scan's overall ranking. Search, pagination and alternative result views do not change the selected prefix or target group.
- Preserve existing monitoring settings and candidate capacity, growing capacity when necessary; create an enabled task with automatic switching disabled when the group has no task.

### Fixed

- Validate scan-based monitor updates on the server against the stored scan's Controller scope, completion state, group, ranked prefix and current Provider identities. Invalid sources and revision conflicts leave existing plans unchanged.
- Lock scan actions while a historical scan is loading, and show replacement results and errors beside the action.

### Changed

- Include the mainline frontend dependency updates and regenerate matching embedded frontend and gzip resources.

### Security

- Require Go 1.27.3 to address GO-2026-6809 in `crypto/x509`, which distrusts compromised intermediate certificates during certificate verification.

## [v0.5.0] - 2026-10-14

### Added

- Observe ChatGPT monitoring exit IPv4/IPv6 and country through a dedicated probe path, with independent IPQualityScore, Scamalytics, ipapi.is and AbuseIPDB evidence. Preserve source score meanings, timestamps, expiry, unknown fields and partial failures without changing HTTPS health scores or automatic switching.
- Configure IP intelligence credentials through a revision-protected API and settings UI, with private server-side persistence, redacted reads, explicit clear/restore operations and direct navigation from monitoring.
- Support an optional loopback-only egress Controller for isolated exit probing while discovery, HTTPS sampling and business switching retain the primary Controller.

### Changed

- Organize settings into five responsive categories while preserving unsaved drafts, leave-page protection and the existing form save boundaries.
- Compact mobile navigation and connectivity controls so service results enter the first view earlier; move the mobile project link into settings.
- Show one initial scan prompt, reveal result tools when results exist, and compare current/candidate performance out of 90, P95, success rate and sample count.
- Regenerate embedded frontend and gzip resources, and extend Go, frontend and browser regression coverage.

### Security

- Partition in-memory credential caches and backoff with HMAC-SHA-256 and a random per-client key instead of reusable unkeyed credential digests. Encode account fields with length prefixes.
- Keep saved provider keys out of API reads and browser storage; apply Origin checks, JSON-only updates, revision conflict handling and atomic private-file persistence. Credential files are not encrypted at rest.

## [v0.4.4] - 2026-10-12

### Changed

- Update Lucide Vue to 1.53.0, Vite to 8.3.4 with Rolldown 1.2.13 and PostCSS 8.5.29, Playwright to 1.64.0, and the locked vue-tsc to 3.3.12.
- Update upload-artifact to 7.0.2, download-artifact to 8.0.2, and CodeQL Action to 4.38.3 while retaining full commit SHA pins.

### Fixed

- Regenerate the Go-embedded frontend, gzip assets and entry references so shipped pages match the dependency lockfile.
- Make the page-load recovery regression explicitly fail retried module downloads, preserving its error and reload checks across browser retry behavior.

## [v0.4.3] - 2026-10-11

### Changed

- Update SQLite to 1.60.1 with its matching libc 1.77.1 dependency and x/sys 0.48.0.
- Update Lucide Vue to 1.49.0 and Vite to 8.3.2, including the locked Rolldown dependency updates.

### Fixed

- Regenerate the Go-embedded frontend, gzip assets and entry references so the shipped dashboard matches the updated dependency lockfile.

### Security

- Require Go 1.27.2 for the standard-library security fixes and release builds.
- Resolve every source-map-js dependency path to 1.2.2, including Vue compiler, vue-tsc and PostCSS paths.

## [v0.4.2] - 2026-09-29

### Added

- Add a separate `claude-api` profile for the unauthenticated Anthropic models endpoint, with optional strict HTTP 401 and authentication-error body checks. Preserve the existing Claude static-resource profile and bindings; neither probe proves model calls or Claude Code login work.

## [v0.4.1] - 2026-09-29

### Added

- Dedicated built-in reachability profiles for Claude, Gemini Web, Google AI Studio, DeepSeek and Mistral AI, with selector-name suggestions and Chinese/English descriptions.
- Document probe evidence boundaries and custom-profile ID compatibility. Preserve existing ChatGPT and Google recommendations, saved bindings and monitoring behavior.

### Changed

- Refresh embedded frontend assets and extend binding persistence, scan and profile resolution regressions for the new services.

## [v0.4.0] - 2026-09-28

### Added

- Configure a success-rate tolerance independently for each monitoring task.
  The UI and task API accept 0–100 percentage points, including decimals, and
  retain task-local drafts, saved values and explicit zero across restarts.
- Record the configured tolerance and latency preference in automatic-switch
  audit reasons, with matching Chinese and English interface copy.

### Changed

- During confirmed-failure failover, prefer lower 24-hour P95 among healthy,
  fresh alternatives within the configured margin of the highest 24-hour
  baseline success rate. Keep other candidates as success-rate-ordered
  fallbacks. Use one fixed best-rate reference rather than pairwise comparisons.
- Default the tolerance to 8 percentage points for new tasks and older plans
  missing the field. Setting it to 0 restores success-rate-first selection.
  Editing it preserves plan/series identities, samples and failover enablement.

### Upgrade notes

- Existing enabled failover tasks adopt the new default when their saved plan
  lacks `failover_tolerance_pp`; review the setting after upgrading. Omitted
  fields in task updates preserve an existing value. No database schema
  migration is added over v0.3.x.
- Failover remains opt-in and requires confirmed current-node failure, fresh
  healthy candidates, a pre-switch retest, cooldown and durable audit/readback.
  Healthy current nodes are not proactively replaced. The tolerance is a
  configurable preference, not a statistical confidence interval.

## [v0.3.1] - 2026-09-28

### Changed

- Update Lucide Vue to 1.48.0, Vite to 8.3.1 and Prettier to 3.9.9,
  including the locked Rolldown dependency updates.
- Update paired CodeQL actions to 4.38.2 and pnpm/setup to 3.0.0 while
  retaining the pinned Node.js runtime and frozen-lockfile installation.

### Fixed

- Regenerate the Go-embedded frontend, its gzip assets and entry references
  so the shipped dashboard matches the updated dependency lockfile.

## [v0.3.0] - 2026-09-24

### Changed

- Add opt-in Provider and monitoring overview summaries while retaining the
  default full API responses. The UI loads recent samples only for the selected
  node detail and refreshes discovery data according to the active page.
- Stream compact baseline evidence into historical metrics, retaining only the
  recent display tail and exact successful delays needed for P95. Preserve raw
  sample precedence, gaps, failure boundaries and task-scoped cache invalidation.
- Organize frontend code by feature and separate application lifetime, discovery,
  navigation, scans and selection state. Split backend package responsibilities
  and migration files without changing the schema or existing upgrade behavior.
- Add pinned frontend formatting checks and automatic colocated unit-test discovery;
  update architecture and contributor documentation to match current ownership.
- Update the locked SQLite and Vue dependencies and their checked embedded assets.

## [v0.2.0] - 2026-09-20

This release adds concurrent monitoring for independent policy groups and
reduces historical-query and polling costs. Upgrading from v0.1.0 migrates the
monitoring schema; back up the complete data directory before upgrading.

### Added

- Configure multiple monitoring tasks per Controller, one per policy group,
  with independent candidates, probe profiles, enablement, failover preferences
  and revisions. New tasks isolate observation series even for the same node.
- Add task-scoped APIs, a shared scheduler and rolling request budget, task
  navigation, per-task drafts, scoped histories and diagnostics, and combined
  retention-capacity estimates across enabled tasks.
- Preserve legacy task identity, historical revisions, series anchors, samples,
  events and switch audits through a transactional, repeatable migration.

### Changed

- Require explicit task IDs for monitoring views and mutations when multiple
  tasks exist. Ambiguous legacy endpoints return HTTP 409; single-task callers
  retain compatibility. Retention, storage and catalog endpoints remain shared.
- Merge compact archived slots before expanding samples, sort lightweight slot
  keys, reuse decoding buffers and avoid redundant normalization in statistics.
  Cache each series/window independently while refreshing live health and
  invalidating on baseline changes, time boundaries and retention cleanup.
- Combine task/scheduler polling, refresh retention policy independently, and
  suspend repeated history ranking on settings/events tabs. Refresh selected
  node details on relevant evidence changes while preserving cancellation,
  backoff, offline recovery and unsaved drafts.
- Read task revision headers before decoding changed plans, skip idle scheduler
  turns, and index scan filters and result merges.

### Fixed

- Copy caller-owned candidate slices before preparing monitoring series, so
  concurrent saves cannot race while filling identities and serializing plans.
- Preserve absent and unknown fields in legacy revision payloads during
  migration, and retain task ownership in history pagination and audit queries.
- Keep initial overview retries working on settings tabs and prevent slow
  retention reads or responses from another task from replacing the current view.

### Upgrade notes

- Stop the service and back up its executable, configuration, complete data
  directory and external secrets. Restore the pre-upgrade database together
  with the old executable when downgrading to v0.1.0.
- Candidate limits remain 1–30 per task (default 6). All tasks share two
  background workers, up to 360 probe requests/minute and the retention quotas;
  adding groups does not multiply device capacity or increase retention limits.
- Desktop synthetic benchmarks reduced a 30-candidate, seven-day uncached
  overview from about 301–306 ms to 65.6–66.2 ms, and cumulative allocations
  from 107.8 MiB to 51.3 MiB. These are not router latency or peak-memory claims.

## [v0.1.0] - 2026-09-17

The first stable release brings the release-candidate series into a regular
release: service-oriented node comparison, confirmed switching with audit
history, persistent monitoring, browser connectivity checks, and portable
Windows/macOS packages. Pre-1.0 API and configuration compatibility may evolve;
the existing measurement and platform-validation boundaries still apply.

### Added

- Link retention-capacity estimates to the actual selected monitoring candidates.
  Show effective raw/hourly retention, required record counts and shortfalls in
  the plan editor and storage settings. Offer an explicit draft-only adjustment
  that fills record limits with up to 20% headroom, without lowering existing
  caps or changing configured days. Saving a monitoring plan never silently
  changes the retention policy.
- Add a lightweight read-only retention-policy endpoint and eight capacity
  regressions for 12/30 candidates, reactive drafts, invalid input and limits.

### Fixed

- Select the latest 100 event IDs before loading JSON payloads, and add a
  `(plan_id,id)` index so monitoring overviews do not read and sort every event
  payload as history grows. Preserve event identities, contents and ordering;
  provide an opt-in regression against an existing read-only database.
- Distinguish stable tags from prerelease tags when preparing release drafts.
  Update the download entry points and release badges to prefer stable releases.

## [v0.1.0-rc.11] - 2026-09-16

The rc.10 build candidate was not published. This release includes its changes.

### Added

- Add Ocean, Iris, Nord and Catppuccin color palettes alongside classic Geist,
  with independent light, dark and system appearance modes. Apply preferences
  before first paint, preserve existing light/dark choices and synchronize tabs
  without discarding active scans or form edits. Theme surfaces and selections
  together while keeping monitoring status and chart colors semantically stable.
- Configure the monitoring candidate limit from 1 to 30 nodes in monitoring
  settings, with a default of 6 and a shared probe budget that scales with the
  selected nodes and targets. Persist the limit across restarts, retain existing
  node history, and require explicit deselection when lowering the limit.

### Changed

- Organize the 48 browser connectivity targets by AI, social, media, development
  and cloud, search and news, shopping, gaming, and tools. Add category counts
  and service-name search, with tests scoped to the selected category, search
  and valid bindings. Use compact type selection on phones and clearer cards
  with separate sampling rows, progress counts and explicit running states.

### Fixed

- Place the sidebar project link above the connection-status separator and
  simplify the Controller status by removing its explanatory footer text.
- Align monitoring summary actions, node-card metrics and candidate-picker
  controls; use consistent panel spacing across monitoring views.
- Keep scan progress and terminal statistics in one persistent feedback panel,
  with explicit start/stop request states, duplicate-stop protection and
  reduced-motion support. Preserve returned results after failure or stop.
- Show loading, timeout and error states for lazy-loaded pages, with retry and
  page-reload recovery instead of an empty content area after a failed download.
- Protect unsaved runtime and connection settings when navigating, refreshing
  or replacing a draft. Cancel keeps edits; successful saves clear the guard.
- Precompress production JavaScript and CSS at build time. Serve negotiated
  gzip with representation-specific ETags, cache hashed assets immutably, and
  revalidate HTML and unversioned files so service upgrades remain discoverable.
- Generate reproducible gzip assets using a pinned JavaScript compressor and
  zero timestamps, avoiding host OS and Node/zlib differences in release checks.
- Collapse node-catalog filters and sorting on phones so nodes appear in the
  first viewport; preserve selected filters, keyboard access and desktop tools.
- Name the candidate comparison's metric column and scope its row/column headers
  in both languages for assistive technology.

## [v0.1.0-rc.9] - 2026-09-16

### Added

- Present selection history as compact records with clear result badges,
  separate audit-save warnings, unresolved-record reminders and inline details.
- Search and filter loaded records by keyword, policy group, source and result.
  Show loaded and matching counts, local pagination and distinct empty states.
- Provide row-level reconciliation progress and feedback, responsive record
  layouts, collapsible mobile filters and bilingual accessible controls.

### Fixed

- Preserve filters, expanded details and existing evidence during refreshes.
  Distinguish initial loading, read errors and retries, and clear a recovered
  initial history-read error from the shared application feedback.
- Prevent stale history reads from overwriting newer selection or reconciliation
  results; keep reconciliation under the existing shared operation lock.
- Scope history styles to the history page so monitoring detail headings and
  charts retain their existing layout.

## [v0.1.0-rc.8] - 2026-09-16

### Added

- Add a separate Connectivity tab with 48 services, regional groups, eight
  browser samples per service and explicit manual starts. Preserve results
  across tab navigation; offer scoped refresh, issue filtering, issue retesting,
  single-service retesting and mobile-friendly sample details.
- Show explicit service bindings and configured selections, a My services view,
  candidate and recent-scan links, and manual retest prompts after selections
  change. Configuration refresh and navigation do not start probes or scans.
- Define endpoint-specific status, body, content type, redirect and cache rules.
  Distinguish reachable, verified, resource reachable, response mismatch and
  unverifiable observations. Readable HTTP errors remain reachable issues.
- Read historical strict-node evidence on demand with exact binding, member,
  rule identity and expiry checks. Prepare manual verification in the existing
  scan workbench, with browser and dedicated-proxy origins described separately.

### Fixed

- Ship local service icons with source/license records and theme-aware variants.
  Correct stale resource endpoints and avoid nonce-induced redirects; use npm's
  dedicated ping endpoint and suitable public read-only or diagnostic endpoints.
- Discard stale scan navigation and verification responses. Bound response-body
  validation and preserve cancellation, credential isolation and CSP constraints.

## [v0.1.0-rc.7] - 2026-09-15

The rc.6 build candidate was not published. This release includes its changes.

### Added

- Preview, copy and download scan results as CSV or Markdown, with selectable
  fields and filters over all pages matching the current search. Capture a
  fixed snapshot when the export panel opens, including partial scan status,
  measurement context and timestamps. Use consistent name aliases by default.
- Offer stability, response and verification sort views alongside the original
  overall ranking. Preserve score ranks, recommended candidates and selection
  checks; show the ordered comparison rules and handle missing measurements.
- Explain saved scan modes, transport scope, observed samples and timestamps
  next to results, with explicit measurement and cross-scan comparison limits.
- Provide bilingual, responsive controls, clipboard-denial recovery, spreadsheet
  formula protection, and regression coverage for pagination and live snapshots.

### Changed

- Escape Markdown backslashes and metacharacters together in one pass, with
  combined-input regression coverage, making the complete escaping rule explicit.

## [v0.1.0-rc.5] - 2026-09-14

### Fixed

- Bind existing Controller secrets to their original endpoint, including scheme,
  port and base path. Changing the address requires a new secret or no secret;
  server credentials only apply to the Controller configured in YAML.
- Restrict GUI-selected Controller destinations to loopback/private addresses or
  the exact YAML Controller. Validate every DNS answer at connection time, dial
  the checked IP directly, and disable environment proxies and redirects.
- Keep LAN API tokens only in page memory and remove older browser storage
  entries. Authenticated LAN users must enter the token again after reloading.
- Check concurrency bounds directly before applying saved runtime settings and
  allocating probe channels; reject invalid values without changing storage.

### Changed

- Clarify that persistent monitoring depends on this application's backend
  process staying running on an awake host across router, Windows and macOS
  deployments. Distinguish closing the browser from exiting the program, and
  explain that connecting to a router does not transfer the monitoring plan.
- Make Chinese the default repository README, retain the full English version
  in `README.en.md`, and preserve the original header artwork. Keep the old
  Chinese README path as a compatibility entry point and update language links.
- Put portable downloads and a three-step first scan ahead of source setup in
  both READMEs. Link to published Releases instead of a draft version, explain
  the native `url-test` comparison, and expose a first-contribution guide and
  bilingual installation-feedback form.

## [v0.1.0-rc.4] - 2026-09-14

### Fixed

- Confirm the dedicated selector before and after verification requests; discard
  evidence when its selected member or membership changes or cannot be read back.
  Capture the restoration baseline from fresh Controller state, confirm cleanup
  independently of scan cancellation, and avoid knowingly overwriting another
  client's selection. Persist cleanup warnings in scan history and display them
  separately from node results in both languages. Stop later verification from
  reusing the same probe group when its cleanup remains unresolved.
- Reject dedicated verification selectors as scan targets even when the request
  contains leading or trailing whitespace. Recheck current probe reservations
  before selecting from historical scans, with no Controller write or new audit
  for rejected selections. Existing request IDs still return their saved evidence.

## [v0.1.0-rc.3] - 2026-09-14

### Changed

- Update @lucide/vue from 1.41.0 to 1.44.0 and Vite from 8.2.2 to 8.3.0,
  with matching regenerated frontend assets embedded in the executable.
- Update CodeQL Action to 4.38.0, upload-artifact to 7.0.1, and
  download-artifact to 8.0.1, retaining full commit-SHA pins.

### Added

- Verify the desktop artifact upload/download path in ordinary CI and reusable
  release checks. Download all three artifact groups and validate the four
  Windows/macOS archives against their SHA-256 manifests before release collection.
- Document Clash Party Controller setup in both READMEs with a redacted
  configuration screenshot.

## [v0.1.0-rc.2] - 2026-09-11

### Fixed

- Separate the active/recent scan label from its dropdown, with wrapping on narrow screens.
- Show only regions present in the discovered node catalog. Clear removed selections
  after a complete successful refresh while preserving filters during failed reads and active scans.

### Changed

- Give advanced scan regions separate buttons, clear gaps, selected checkmarks and
  responsive wrapping. Keep multiple selection and the All action.
- Refresh English and Chinese README screenshots with 18 native 1440 × 1000 PNGs
  captured from the live router in Edge, including the expanded scan filters and
  verified asset provenance.

### Added

- Add a GitHub project link to the sidebar footer, available on desktop and mobile
  and opening in a new tab.
- Cover region discovery, selection recovery, keyboard interaction, language/theme
  layouts and project-link navigation with browser regressions.

## [v0.1.0-rc.1] - 2026-09-11

### Added

- Add portable macOS packages for Apple Silicon and Intel, an executable Terminal
  launcher, configuration beside the binary, native package runtime checks for both
  architectures, and combined release checksums for all four desktop archives.
- Add a confirmed service restart in Settings. Drain requests and background work,
  reload saved connections in the same process, and wait for the new instance even
  when Mihomo is offline. Reject restart during scans or invalid configuration.
- Offer nested Selector targets with paths, candidate counts and current-path
  labels across Mihomo clients. Preserve the probe profile and filters when
  navigating; keep selection explicit and disclose effects on shared child groups.
- Add Windows AMD64/ARM64 portable ZIP packaging, SHA-256 checksums, first-run
  configuration beside the EXE, native AMD64 package smoke tests and a tag-triggered
  GitHub workflow that attaches tested packages to a draft prerelease.

- Add a graphical Mihomo connection editor in Settings: Controller URL, timeout,
  secret keep/replace/clear/server-source actions, a read-only connection test,
  restart-required save state and restoration of YAML defaults. Persist overrides
  in a separate private server file without returning secrets to the browser.
- Associate scans and switch evidence with their Controller so changing the
  connection cannot reuse another Controller's scan or reconcile its pending
  switch. Preserve legacy history under the original YAML Controller on upgrade.

### Changed

- Adopt Geist typography, self-hosted variable fonts and neutral light/dark
  surfaces across the workbench. Keep status colors tied to actual evidence.
- Apply Carbon-inspired table interactions: persistent scan search with a clear
  action, pagination below results, and a three-state catalog sort with accessible
  direction labels. Inspecting a row retains the explicit switch confirmation.
- Identify mock data across the shared page header and mobile candidate drawer.
- Refine the existing Vue workbench with shared light/dark design tokens,
  clearer controls, readable status text and complete mobile navigation.
- Keep scan results closer to the top on phones with collapsible settings,
  and present monitoring metrics and retest actions together in mobile lists.
- Match failed, interrupted and stopped scans to their actual visual state and
  recovery guidance; synchronize the browser theme color and declare the
  Chinese page language. Preserve keyboard access and reduced-motion support.
- Animate scan progress with transforms instead of width changes, keeping the
  progress indicator from triggering layout on every animation frame.

### Fixed

- Keep scan event streams alive past the ordinary HTTP response timeout, bound
  each stream write, and release subscriptions on write or flush failure.
- Bound API reads including response bodies, retain uncertain mutation outcomes,
  and recover monitoring polling with backoff and immediate online/foreground
  refresh. Failed refreshes retain the previous snapshot and last successful
  read time; discovery displays completed fields while other reads are pending.
- Drain workers and close result channels when a scan is cancelled; cancellation
  during isolated verification also prevents final ranking and completion.
- Use a fresh HTTP connection for each egress candidate to avoid reusing the
  previous node's connection, and restore the probe selector after cancellation.
- Award full jitter points for repeated identical successful samples; keep
  insufficient samples unscored and label them in the score breakdown.
- Use authenticated polling for dashboard scan progress instead of opening an
  EventSource connection without the required Bearer token.

### Added

- Paired Chinese/English documentation screenshots captured in Microsoft Edge
  from the deployed `fe393a8` router build on 2026-09-11, with localized screenshot
  tours, refreshed README examples and capture provenance.
- Chinese and English interfaces across scanning, monitoring, node browsing,
  switch history, settings and LAN access. Language selection follows the
  browser initially, persists locally and updates open views without reloading.
- Localized dates, region names, known status/error messages and accessible
  labels, with responsive English navigation and regression coverage for
  language switching during scans, form editing and monitoring.
- Browser reliability regressions for monitoring history and recovery, partial
  discovery, and idempotent switch retries after a lost response and page reload.
- A built-in 40-region name dictionary merged with legacy custom aliases,
  normalized names and explicit transit/conflicting-cue evidence. Manual region
  overrides retain precedence; inferred regions are not verified egress claims.
- Node-directory entry types and filters separate built-in outbounds, suspected
  subscription notices and dynamic routes from unidentified proxy regions.

- Independent node-catalog filters for region, provider and protocol, searchable
  metadata, natural sorting, removable filter chips and retained browsing state.
- On-demand node details with keyboard navigation and a mobile drawer, explicit
  region-inference explanations, copy actions, sticky headers and adjustable
  pagination with empty-state recovery.

- P2 monitoring: immutable plan revisions and independent observation series
  preserve history across candidate edits; P1 data migrates with a durable
  watermark without guessing missing legacy definitions.
- Exact hourly compaction and 1h/24h/7d views, history selection, latency trends
  and event markers. Automatic failover remains fixed to the 24-hour window.
- Provider correlation episodes, stable paginated incident timelines, configurable
  retention and storage reporting, and redacted diagnostic ZIP exports. Browser
  exports use a JSON envelope to avoid download-manager interception of fetch.

- Opt-in monitoring failover: confirmed current-node failure triggers selection
  by baseline success rate, then P95, among fresh healthy monitored candidates.
  Fresh verification, membership/readback checks, durable switch audits and a
  restart-safe two-minute cooldown protect the operation. A persistent page
  switch enables it; pausing monitoring also pauses failover.

- Opt-in persistent monitoring: one plan per Controller, up to six node/target
  combinations, two-minute baseline sampling, faster current-node checks,
  shared scan concurrency, bounded request rates and seven-day raw retention.
- A monitoring page with health transitions, state-change events, coverage,
  recent baseline history and provisional/ready 24-hour HTTPS scores. Browser
  closure does not stop monitoring; pause/resume and service restart retain
  evidence. Monitoring selects a production node only when failure-triggered failover is explicitly enabled.
- Transactional sample/state/event persistence and slot deduplication;
  additional retests cannot replace failed baseline samples. Controller errors
  and skipped work remain unknown instead of being charged to node failure.

- Startup recovery marks unfinished scans as interrupted and pending switches
  as unknown; active/recent scans can be restored after a browser reload.
- Durable switch intents, idempotent request IDs, Controller readback and an
  explicit reconciliation action for unknown outcomes; audit write failures
  after switching are distinguished from a failed switch.
- Configurable scan/audit retention with storage-size reporting, hourly
  maintenance and confirmed manual cleanup. Unresolved operations and their
  scans are retained.
- A global probe concurrency budget, a concurrent-scan limit and duplicate-group
  admission checks; graceful shutdown cancels scans and waits for their cleanup.

- Two-stage stable scans: screen all eligible nodes, then refine the top K and
  the eligible current member, with explicit sample evidence and timestamps.
- Result expiry and a single-node retest action that requires a new manual
  confirmation before switching; optional per-service strict/region gates.
- A two-second shared discovery cache for catalog reads; scans, binding writes,
  and selector membership validation continue to use fresh Controller data.

- Project logo in both READMEs and a simplified radar-and-node browser favicon.
- MaaEnd-inspired community configuration: bilingual issue entry points,
  troubleshooting guidance, an Other issue form, EditorConfig, issue label
  initialization/classification, and categorized GitHub release notes.
- Embedded Vue 3 dashboard and Go HTTP API.
- Mihomo Selector, Provider, and eligible leaf-node discovery.
- Configurable region aliases and node overrides.
- Service-aware Probe Profiles with separate reachability, strict verification,
  restriction, region-verification, and transport-scope states.
- Bounded quick/stable scans with progress, batching, median, P95, jitter,
  success rate, and explainable score components.
- SQLite scan results and manual Selector-switch audit history.
- Optional isolated strict-verification and actual-egress routes, disabled by
  default.
- Conservative OpenWrt/iStoreOS `procd` deployment template and rollback guide.
- MIT license, security policy, contribution guide, Code of Conduct, issue
  forms, and pull-request template.
- Deterministic frontend-asset verification and a cross-platform process-level
  smoke test using the development-only Mihomo mock.
- GitHub CI with Go race tests, dependency and secret scans, process smoke, and
  clean `linux/amd64` and `linux/arm64` builds.
- Dependabot configuration and a public-repository-gated CodeQL workflow; the
  private personal repository does not claim unavailable GHAS evidence.
- English and Simplified Chinese README entry points with real fixture-backed UI
  screenshots.

### Changed

- Probe execution, isolated verification, selection and lifecycle management
  have dedicated backend modules; frontend scan sessions and discovery are
  separated from the workbench view.

- Strict verification now checks the highest-ranked candidates within its
  budget instead of skipping the entire scan when the budget is exceeded.
- Stable rankings put refined candidates before screening-only results;
  screening-only candidates require a retest before selection.

- Redesigned the scan workbench with compact configuration, live sorted rankings,
  persistent candidate details, and per-node selection with explicit confirmation.
  In-progress results are ranked immediately; switching remains restricted to
  completed scans and eligible nodes.
- Canonical Go module path is now `github.com/Uddoo/mihomo-smart-selector`.
- Default branch is now `main`.
- Public router examples require both a generated API token and a narrow
  trusted-CIDR allow-list by default.
- Local development documents explicit Go, Node.js, and pnpm versions instead
  of assuming an untracked project-local Go toolchain.

### Security

- Router token files are forced to mode `0600` before service startup.
- Non-loopback examples fail closed when the API token is missing.
- Gitleaks scans both reachable Git history and the working tree.
- Govulncheck and pnpm audit run in the repository verification contract.
- GitHub Actions use read-only repository permissions, non-persistent checkout
  credentials, fixed runner/tool versions, and full commit-SHA action pins.

[Unreleased]: https://github.com/Uddoo/mihomo-smart-selector/compare/v0.6.4...HEAD
[v0.6.4]: https://github.com/Uddoo/mihomo-smart-selector/compare/v0.6.3...v0.6.4
[v0.6.3]: https://github.com/Uddoo/mihomo-smart-selector/compare/v0.6.2...v0.6.3
[v0.6.2]: https://github.com/Uddoo/mihomo-smart-selector/compare/v0.6.1...v0.6.2
[v0.6.1]: https://github.com/Uddoo/mihomo-smart-selector/compare/v0.6.0...v0.6.1
[v0.6.0]: https://github.com/Uddoo/mihomo-smart-selector/compare/v0.5.0...v0.6.0
[v0.5.0]: https://github.com/Uddoo/mihomo-smart-selector/compare/v0.4.4...v0.5.0
[v0.4.4]: https://github.com/Uddoo/mihomo-smart-selector/compare/v0.4.3...v0.4.4
[v0.4.3]: https://github.com/Uddoo/mihomo-smart-selector/compare/v0.4.2...v0.4.3
[v0.4.2]: https://github.com/Uddoo/mihomo-smart-selector/compare/v0.4.1...v0.4.2
[v0.4.1]: https://github.com/Uddoo/mihomo-smart-selector/compare/v0.4.0...v0.4.1
[v0.4.0]: https://github.com/Uddoo/mihomo-smart-selector/compare/v0.3.1...v0.4.0
[v0.3.1]: https://github.com/Uddoo/mihomo-smart-selector/compare/v0.3.0...v0.3.1
[v0.3.0]: https://github.com/Uddoo/mihomo-smart-selector/compare/v0.2.0...v0.3.0
[v0.2.0]: https://github.com/Uddoo/mihomo-smart-selector/compare/v0.1.0...v0.2.0
[v0.1.0]: https://github.com/Uddoo/mihomo-smart-selector/compare/v0.1.0-rc.11...v0.1.0
[v0.1.0-rc.11]: https://github.com/Uddoo/mihomo-smart-selector/compare/v0.1.0-rc.9...v0.1.0-rc.11
[v0.1.0-rc.9]: https://github.com/Uddoo/mihomo-smart-selector/compare/v0.1.0-rc.8...v0.1.0-rc.9
[v0.1.0-rc.8]: https://github.com/Uddoo/mihomo-smart-selector/compare/v0.1.0-rc.7...v0.1.0-rc.8
[v0.1.0-rc.7]: https://github.com/Uddoo/mihomo-smart-selector/compare/v0.1.0-rc.5...v0.1.0-rc.7
[v0.1.0-rc.5]: https://github.com/Uddoo/mihomo-smart-selector/compare/v0.1.0-rc.4...v0.1.0-rc.5
[v0.1.0-rc.4]: https://github.com/Uddoo/mihomo-smart-selector/compare/v0.1.0-rc.3...v0.1.0-rc.4
[v0.1.0-rc.3]: https://github.com/Uddoo/mihomo-smart-selector/compare/v0.1.0-rc.2...v0.1.0-rc.3
[v0.1.0-rc.2]: https://github.com/Uddoo/mihomo-smart-selector/compare/v0.1.0-rc.1...v0.1.0-rc.2
[v0.1.0-rc.1]: https://github.com/Uddoo/mihomo-smart-selector/releases/tag/v0.1.0-rc.1
