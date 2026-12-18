# Change Log

## [v1.18.5](https://github.com/mongodb-js/vscode/releases/tag/v1.18.5) - 2026-12-15

## What's Changed

* fix: connection tree item ids change on every refresh VSCODE-911 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/1401
* fix: wait for the webview instead of a fixed delay VSCODE-913 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/1405

**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.18.4...v1.18.5


## [v1.18.4](https://github.com/mongodb-js/vscode/releases/tag/v1.18.4) - 2026-12-07

## What's Changed
* fix(connection): show server-provided notification text as plain text - by @dudaschar in https://github.com/mongodb-js/vscode/pull/1394
 

> [!WARNING]
> This release contains a fix for [CVE-2026-155000](https://vulnogram.org/seaview/?CVE-2026-155000) that affects all versions of VSCode Extension starting from 0.0.2.

**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.18.3...v1.18.4


## [v1.18.3](https://github.com/mongodb-js/vscode/releases/tag/v1.18.3) - 2026-11-12

## What's Changed
* fix: validate query result type before treating it as cursor metadata VSCODE-869 by @dudaschar in https://github.com/mongodb-js/vscode/pull/1388


**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.18.2...v1.18.3


## [v1.18.2](https://github.com/mongodb-js/vscode/releases/tag/v1.18.2) - 2026-11-12

## What's Changed
* chore: regenerate pnpm lock with updated dependencies VSCODE-839 by @dudaschar in https://github.com/mongodb-js/vscode/pull/1380
* chore: bump mongodb-js/oidc-plugin to 2.2.1 VSCODE-852 by @dudaschar in https://github.com/mongodb-js/vscode/pull/1381
* chore: override basic-ftp to ^6.2.1 VSCODE-831 by @dudaschar in https://github.com/mongodb-js/vscode/pull/1382
* chore: bump agent-skills submodule to v1.2.1 by @mongodb-devtools-bot[bot] in https://github.com/mongodb-js/vscode/pull/1384
* fix: validate playground exclude globs before matching VSCODE-832 by @dudaschar in https://github.com/mongodb-js/vscode/pull/1383
* chore: rename mongodb-data-service to @mongodb-js scope COMPASS-11197 by @ivandevp in https://github.com/mongodb-js/vscode/pull/1376
* test: add e2e tests for Windows manual-test cases by @dudaschar in https://github.com/mongodb-js/vscode/pull/1386
* fix: make saving edited documents work in the extension VSCODE-870 by @dudaschar in https://github.com/mongodb-js/vscode/pull/1387


**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.18.1...v1.18.2


## [v1.18.1](https://github.com/mongodb-js/vscode/releases/tag/v1.18.1) - 2026-11-06

Edit the release notes before publishing.

## What's Changed
* fix(snippets): switch Atlas Terraform template to service accounts and advanced_cluster by @xargom in https://github.com/mongodb-js/vscode/pull/1370
* chore: update CHANGELOG.md by @mongodb-devtools-bot[bot] in https://github.com/mongodb-js/vscode/pull/1371
* feat(parsing): sandboxed parsing COMPASS-11131 by @mabaasit in https://github.com/mongodb-js/vscode/pull/1373
* chore: rename mongodb-build-info to @mongodb-js scope COMPASS-11197 by @ivandevp in https://github.com/mongodb-js/vscode/pull/1374
* chore: snyk remediations VSCODE-784 by @kmruiz in https://github.com/mongodb-js/vscode/pull/1377
* chore: publish extension with OIDC trusted publishing VSCODE-784 by @kmruiz in https://github.com/mongodb-js/vscode/pull/1375


**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.18.0...v1.18.1


## [v1.18.0](https://github.com/mongodb-js/vscode/releases/tag/v1.18.0) - 2026-09-25

## What's Changed
* feat: deprecate the MongoDB Copilot participant VSCODE-816 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/1361
* fix: replace deprecated M2 shared-tier cluster with Flex cluster in Atlas Terraform template by @xargom in https://github.com/mongodb-js/vscode/pull/1363
* fix(mcp): scope settings to application where applicable VSCODE-800 by @ivandevp in https://github.com/mongodb-js/vscode/pull/1367
* fix(data-browser): validate messages arriving in the webview VSCODE-804 by @ivandevp in https://github.com/mongodb-js/vscode/pull/1366
* fix(data-browser): reject query operators in document ids VSCODE-805 by @ivandevp in https://github.com/mongodb-js/vscode/pull/1365
* fix(playground): don't build an operator docs link for a field name VSCODE-802 by @ivandevp in https://github.com/mongodb-js/vscode/pull/1364
* feat(connections): warn about connection string options outside of the shared policy VSCODE-821 by @ivandevp in https://github.com/mongodb-js/vscode/pull/1369

## New Contributors
* @xargom made their first contribution in https://github.com/mongodb-js/vscode/pull/1363

**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.17.1...v1.18.0


## [v1.17.1](https://github.com/mongodb-js/vscode/releases/tag/v1.17.1) - 2026-09-03

## What's Changed
* fix(launch-mongo-shell): quote connection string when launching via cmd VSCODE-796. Addresses [CVE-2026-84967](https://nvd.nist.gov/vuln/detail/cve-2026-84967)
* fix(connections): show redacted connection string in confirmation modal. Addresses [CVE-2026-84967](https://nvd.nist.gov/vuln/detail/cve-2026-84967)
* fix(connections): wrap the connection string in the confirmation modal VSCODE-820

## New Contributors
* @ivandevp made their first contribution in https://github.com/mongodb-js/vscode/pull/1356

**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.17.0...v1.17.1


## [v1.17.0](https://github.com/mongodb-js/vscode/releases/tag/v1.17.0) - 2026-08-27

## What's Changed
* chore(deps): bump @vscode/test-electron to v3.1.0 for binary resolution by @Anemy in https://github.com/mongodb-js/vscode/pull/1322
* chore: update mongodb-schema to use new published package COMPASS-10911 by @dudaschar in https://github.com/mongodb-js/vscode/pull/1325
* chore(deps): run pnpm install for lock file duplicate key by @Anemy in https://github.com/mongodb-js/vscode/pull/1327
* feat(playgrounds): remove export to language VSCODE-789 by @Anemy in https://github.com/mongodb-js/vscode/pull/1321
* feat: use ECR for signing image DEVPROD-34208 by @fetsko in https://github.com/mongodb-js/vscode/pull/1328
* fix(participant): copilot chat participant model not found error VSCODE-791 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/1332
* feat(data-browser): add setting to view documents in native VSCode editors VSCODE-776 by @Anemy in https://github.com/mongodb-js/vscode/pull/1311
* fix(shell): detect PowerShell 7 (pwsh) when launching the shell VSCODE-797 by @mongodb-sage-bot[bot] in https://github.com/mongodb-js/vscode/pull/1335
* chore(telemetry): track view format VSCODE-783 by @Anemy in https://github.com/mongodb-js/vscode/pull/1313
* chore(ci): skip changelog task if no prs, don't fail by @Anemy in https://github.com/mongodb-js/vscode/pull/1338
* chore(ci): pin actions and bump for node by @Anemy in https://github.com/mongodb-js/vscode/pull/1339
* fix(deps): bump query parser for code and dbref changes VSCODE-807 by @Anemy in https://github.com/mongodb-js/vscode/pull/1337
* build: sign vsix fails VSCODE-809 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/1342
* fix(deps): dedupe react dom VSCODE-810 by @Anemy in https://github.com/mongodb-js/vscode/pull/1344
* fix(deps): bump compass components to avoid dupes, fix file selection VSCODE-811 by @Anemy in https://github.com/mongodb-js/vscode/pull/1345
* chore(deps): remove unnecessary overrides in package.json by @Anemy in https://github.com/mongodb-js/vscode/pull/1348

## New Contributors
* @dudaschar made their first contribution in https://github.com/mongodb-js/vscode/pull/1325
* @fetsko made their first contribution in https://github.com/mongodb-js/vscode/pull/1328
* @mongodb-sage-bot[bot] made their first contribution in https://github.com/mongodb-js/vscode/pull/1335

**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.16.1...v1.17.0


## [v1.16.1](https://github.com/mongodb-js/vscode/releases/tag/v1.16.1) - 2026-07-14

Edit the release notes before publishing.

## What's Changed

* fix: pass telemetry status to MCP server VSCODE-763 by @nirinchev in https://github.com/mongodb-js/vscode/pull/1302
* fix: show error message if connection closed VSCODE-770 by @tculig in https://github.com/mongodb-js/vscode/pull/1299
* fix: With an empty collection we should show 0-0 instead of 1-1 VSCODE-771 by @tculig in https://github.com/mongodb-js/vscode/pull/1295
* fix: add the missing globals we use to the playground templates by @lerouxb in https://github.com/mongodb-js/vscode/pull/1306
* fix: undefined query should work like null query VSCODE-774 by @lerouxb in https://github.com/mongodb-js/vscode/pull/1307
* feat(mcp): deviceId in appName passed to embedded MCP server VSCODE-709 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/1309
* feat: guard remote code execution VSCODE-759 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/1310
* fix: device id drift between devtools products and altas cli COMPASS-10690 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/1316


**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.16.0...v1.16.1


## [v1.16.0](https://github.com/mongodb-js/vscode/releases/tag/v1.16.0) - 2026-03-28

## What's Changed
* feat: add skills VSCODE-766 by @nirinchev in https://github.com/mongodb-js/vscode/pull/1278
* fix(playgrounds): serialize error so it is shown VSCODE-769 by @Anemy in https://github.com/mongodb-js/vscode/pull/1289
* fix(data-browsing): show error when cannot deserialize EJSON VSCODE-768 by @Anemy in https://github.com/mongodb-js/vscode/pull/1292


**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.15.1...v1.16.0


## [v1.15.1](https://github.com/mongodb-js/vscode/releases/tag/v1.15.1) - 2026-03-09

## What's Changed
* fix: hide the total count rather than displaying N/A VSCODE-765 by @lerouxb in https://github.com/mongodb-js/vscode/pull/1276


**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.15.0...v1.15.1


## [v1.15.0](https://github.com/mongodb-js/vscode/releases/tag/v1.15.0) - 2026-03-09

## What's Changed

* a new data browser for viewing documents in a collection
 - list controls 
 - change sort order
 - change the number per page
 - paginate through results
 - insert document
 - delete documents
 - per document controls
 - copy to clipboard
 - edit document
 - clone document
 - delete document
* open playground cursor results in the new data browser with most of the same new list controls
* better document titles
* the default document format is now shell syntax (matching playgrounds, mongosh, compass, etc.)

**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.14.6...v1.15.0


## [v1.14.6](https://github.com/mongodb-js/vscode/releases/tag/v1.14.6) - 2026-01-15

## What's Changed

**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.14.5...v1.14.6


## [v1.14.5](https://github.com/mongodb-js/vscode/releases/tag/v1.14.5) - 2026-01-15


**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.14.4...v1.14.5


## [v1.14.4](https://github.com/mongodb-js/vscode/releases/tag/v1.14.4) - 2026-01-15

## What's Changed
* fix: remove copilot command from command palette VSCODE-718 by @Anemy in https://github.com/mongodb-js/vscode/pull/1204
* fix(settings): update shell and OIDC browser settings to be application scope VSCODE-726 by @Anemy in https://github.com/mongodb-js/vscode/pull/1211
* fix: update feedback forum links VSCODE-716 by @Anemy in https://github.com/mongodb-js/vscode/pull/1212

**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.14.3...v1.14.4


## [v1.14.3](https://github.com/mongodb-js/vscode/releases/tag/v1.14.3) - 2025-12-09

## What's Changed
* chore: Prompt user to connect when running a playground VSCODE-686 by @tculig in https://github.com/mongodb-js/vscode/pull/1185

## New Contributors
* @dlemstra made their first contribution in https://github.com/mongodb-js/vscode/pull/1158
* @tculig made their first contribution in https://github.com/mongodb-js/vscode/pull/1169

**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.14.2...v1.14.3


## [v1.14.2](https://github.com/mongodb-js/vscode/releases/tag/v1.14.2) - 2025-10-07

## What's Changed
* fix: snyk will now scan vscode project by @himanshusinghs in https://github.com/mongodb-js/vscode/pull/1136
* chore: update CHANGELOG.md by @mongodb-devtools-bot[bot] in https://github.com/mongodb-js/vscode/pull/1148
* chore: update mongodb-mcp-server to fix yargs-parser problem by @himanshusinghs in https://github.com/mongodb-js/vscode/pull/1153
* chore: disable snyk vuln ticket generation by @himanshusinghs in https://github.com/mongodb-js/vscode/pull/1154


**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.14.1...v1.14.2


## [v1.14.1](https://github.com/mongodb-js/vscode/releases/tag/v1.14.1) - 2025-10-06

## What's Changed
* chore: update CHANGELOG.md by @mongodb-devtools-bot[bot] in https://github.com/mongodb-js/vscode/pull/1121
* fix: add hosting_mode to mcp telemetry by @nirinchev in https://github.com/mongodb-js/vscode/pull/1134
* chore: update mongosh by @gagik in https://github.com/mongodb-js/vscode/pull/1130
* chore(deps-dev): bump mongodb-runner from 5.9.2 to 5.10.0 by @dependabot[bot] in https://github.com/mongodb-js/vscode/pull/1139
* chore(deps-dev): bump @mongodb-js/signing-utils from 0.4.0 to 0.4.3 by @dependabot[bot] in https://github.com/mongodb-js/vscode/pull/1141
* chore(deps-dev): bump @mongodb-js/oidc-mock-provider from 0.11.3 to 0.11.4 by @dependabot[bot] in https://github.com/mongodb-js/vscode/pull/1140
* fix: disable MCP auto start and instead request on first load and new connection attempts VSCODE-704 by @himanshusinghs in https://github.com/mongodb-js/vscode/pull/1132
* chore(deps): bump mongodb from 6.19.0 to 6.20.0 in the driver group by @dependabot[bot] in https://github.com/mongodb-js/vscode/pull/1142
* chore(deps): bump @mongodb-js/mongodb-ts-autocomplete from 0.4.7 to 0.4.8 by @dependabot[bot] in https://github.com/mongodb-js/vscode/pull/1143
* chore(deps): bump @mongodb-js/connection-info from 0.17.1 to 0.21.0 by @dependabot[bot] in https://github.com/mongodb-js/vscode/pull/1138
* chore: bump mongodb-mcp-server to 1.0.2 by @himanshusinghs in https://github.com/mongodb-js/vscode/pull/1146


**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.14.0...v1.14.1


## [v1.14.0](https://github.com/mongodb-js/vscode/releases/tag/v1.14.0) - 2025-09-16

## What's Changed
* chore: pin tests to run against 1.103.3 by @himanshusinghs in https://github.com/mongodb-js/vscode/pull/1118
* feat: integrate MongoDB MCP server with VSCode extension MCP-129 by @himanshusinghs in https://github.com/mongodb-js/vscode/pull/1115
* chore: fix for publish workflow asking npm cache by @himanshusinghs in https://github.com/mongodb-js/vscode/pull/1122
* chore: update CHANGELOG.md by @mongodb-devtools-bot[bot] in https://github.com/mongodb-js/vscode/pull/1068
* chore(deps): bump the compass group with 2 updates by @dependabot[bot] in https://github.com/mongodb-js/vscode/pull/1073
* chore: add codeowners VSCODE-687 by @nirinchev in https://github.com/mongodb-js/vscode/pull/1074
* chore(deps): bump the compass group with 4 updates by @dependabot[bot] in https://github.com/mongodb-js/vscode/pull/1075
* chore(deps-dev): bump mongodb-download-url from 1.5.7 to 1.6.0 by @dependabot[bot] in https://github.com/mongodb-js/vscode/pull/1076
* chore(deps-dev): bump mongodb-runner from 5.8.3 to 5.9.0 by @dependabot[bot] in https://github.com/mongodb-js/vscode/pull/1077
* chore(deps-dev): bump @mongodb-js/oidc-mock-provider from 0.10.3 to 0.11.0 by @dependabot[bot] in https://github.com/mongodb-js/vscode/pull/1078
* chore(deps): bump @mongodb-js/devtools-connect from 3.7.2 to 3.8.0 by @dependabot[bot] in https://github.com/mongodb-js/vscode/pull/1079
* chore(deps): bump @mongodb-js/device-id from 0.2.1 to 0.3.0 by @dependabot[bot] in https://github.com/mongodb-js/vscode/pull/1081
* chore(deps-dev): bump @mongodb-js/signing-utils from 0.3.9 to 0.4.0 by @dependabot[bot] in https://github.com/mongodb-js/vscode/pull/1082
* chore(deps): bump @mongodb-js/shell-bson-parser from 1.2.2 to 1.3.0 by @dependabot[bot] in https://github.com/mongodb-js/vscode/pull/1083
* chore(deps): bump mongodb-cloud-info from 2.1.7 to 2.2.0 by @dependabot[bot] in https://github.com/mongodb-js/vscode/pull/1084
* chore(deps-dev): bump @mongodb-js/sbom-tools from 0.7.4 to 0.8.1 by @dependabot[bot] in https://github.com/mongodb-js/vscode/pull/1088
* chore(deps-dev): bump @mongodb-js/oidc-plugin from 1.1.7 to 1.1.8 by @dependabot[bot] in https://github.com/mongodb-js/vscode/pull/1086
* chore(deps): bump the compass group with 6 updates by @dependabot[bot] in https://github.com/mongodb-js/vscode/pull/1085
* chore(deps): bump mongodb-query-parser from 4.3.2 to 4.4.0 by @dependabot[bot] in https://github.com/mongodb-js/vscode/pull/1080
* chore(deps): bump @mongodb-js/devtools-connect from 3.8.0 to 3.9.1 by @dependabot[bot] in https://github.com/mongodb-js/vscode/pull/1100
* chore(deps): bump the mongosh group across 1 directory with 13 updates by @dependabot[bot] in https://github.com/mongodb-js/vscode/pull/1103
* chore(deps-dev): bump mongodb-download-url from 1.6.0 to 1.6.2 by @dependabot[bot] in https://github.com/mongodb-js/vscode/pull/1102
* chore(deps): bump mongodb from 6.17.0 to 6.18.0 in the driver group by @dependabot[bot] in https://github.com/mongodb-js/vscode/pull/1104
* chore(deps-dev): bump @mongodb-js/mongodb-downloader from 0.4.0 to 0.4.2 by @dependabot[bot] in https://github.com/mongodb-js/vscode/pull/1096


**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.13.3...v1.14.0


## [v1.13.3](https://github.com/mongodb-js/vscode/releases/tag/v1.13.3) - 2025-06-09

## What's Changed
* chore: allow opting out of the welcome screen. This is mostly useful when including the extension in a preconfigured environment (e.g. Github Codespaces) where displaying the welcome screen is undesirable. VSCODE-697 by @nirinchev in https://github.com/mongodb-js/vscode/pull/1053

**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.13.2...v1.13.3


## [v1.13.2](https://github.com/mongodb-js/vscode/releases/tag/v1.13.2) - 2025-05-07

* chore(deps): bump the compass group with 3 updates by @dependabot in https://github.com/mongodb-js/vscode/pull/1035
* chore(deps): bump @mongodb-js/connection-info from 0.11.9 to 0.12.0 by @dependabot in https://github.com/mongodb-js/vscode/pull/1039
* chore: move device_id to common properties by @gagik in https://github.com/mongodb-js/vscode/pull/1038


**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.13.1...v1.13.2


## [v1.13.1](https://github.com/mongodb-js/vscode/releases/tag/v1.13.1) - 2025-05-06

## What's Changed
* chore(deps): bump mongodb-schema from 12.5.2 to 12.6.2 by @dependabot in https://github.com/mongodb-js/vscode/pull/1006
* chore(deps): bump the compass group with 6 updates by @dependabot in https://github.com/mongodb-js/vscode/pull/1007
* chore(deps): bump the mongosh group with 10 updates by @dependabot in https://github.com/mongodb-js/vscode/pull/1009
* chore(deps-dev): bump @mongodb-js/oidc-plugin from 1.1.6 to 1.1.7 by @dependabot in https://github.com/mongodb-js/vscode/pull/1032
* chore(deps): bump the mongosh group with 7 updates by @dependabot in https://github.com/mongodb-js/vscode/pull/1033

**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.13.0...v1.13.1


## [v1.13.0](https://github.com/mongodb-js/vscode/releases/tag/v1.13.0) - 2025-04-04

## What's Changed
* chore(telemetry): append user anonymousId & connectionId to appName passed to server COMPASS-8591 by @gagik in https://github.com/mongodb-js/vscode/pull/982
* feat: handle deep links to commands VSCODE-683 VSCODE-684 VSCODE-685 by @nirinchev in https://github.com/mongodb-js/vscode/pull/995

**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.12.1...v1.13.0


## [v1.12.1](https://github.com/mongodb-js/vscode/releases/tag/v1.12.1) - 2025-03-07

## What's Changed
* chore(deps): bump remaining driver, shell, compass deps VSCODE-680 by @addaleax in https://github.com/mongodb-js/vscode/pull/981
* fix: hide preset connections from the Remove Connection command VSCODE-674 by @gagik in https://github.com/mongodb-js/vscode/pull/969

**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.12.0...v1.12.1


## [v1.12.0](https://github.com/mongodb-js/vscode/releases/tag/v1.12.0) - 2025-01-30

## What's Changed
* feat(tree-explorer): add ability to set preset connections in settings.json VSCODE-665 by @gagik in https://github.com/mongodb-js/vscode/pull/909
* feat(participant): add disambiguation examples to answer MongoDB queries in Copilot by @GaurabAryal in https://github.com/mongodb-js/vscode/pull/911
* fix(playground): fix playground error when returning a function declaration VSCODE-669 by @nirinchev in https://github.com/mongodb-js/vscode/pull/925

**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.11.0...v1.12.0


## [v1.11.0](https://github.com/mongodb-js/vscode/releases/tag/v1.11.0) - 2024-12-11

## What's Changed
* feat(playground): add Generate Query with Copilot code lens in playgrounds VSCODE-650 by @gagik in https://github.com/mongodb-js/vscode/pull/881
* feat(copilot): optimize namespace for export to playground VSCODE-654 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/887
* feat(tree-explorer): add buttons to ask Copilot and create playgrounds from tree view VSCODE-651 by @gagik in https://github.com/mongodb-js/vscode/pull/890
* feat(participant): filter message history when it goes over maxInputTokens VSCODE-653 by @gagik in https://github.com/mongodb-js/vscode/pull/894
* feat(participant): remove in-app notification for participant VSCODE-662 by @gagik in https://github.com/mongodb-js/vscode/pull/899
* fix(connect): can not select files on the connection form VSCODE-658 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/898


**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.10.0...v1.11.0


## [v1.10.0](https://github.com/mongodb-js/vscode/releases/tag/v1.10.0) - 2024-11-25

## What's Changed
* feat(participant): export to a playground VSCODE-574 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/832
* fix: filter long and invalid prompts in future messages VSCODE-614 by @gagik in https://github.com/mongodb-js/vscode/pull/861
* feat(participant): use onChatParticipant for the activation event VSCODE-630 by @gagik in https://github.com/mongodb-js/vscode/pull/869
* feat(chat): automatically pick the database & collection if there exists only one VSCODE-610 by @gagik in https://github.com/mongodb-js/vscode/pull/863
* chore: add analytics url params to README VSCODE-637 by @Anemy in https://github.com/mongodb-js/vscode/pull/868
* feat(chat): show errors if there are issues when getting databases & collections to pick VSCODE-610 by @gagik in https://github.com/mongodb-js/vscode/pull/864
* feat(chat): filter namespace messages from history if it exists in metadata VSCODE-611 by @gagik in https://github.com/mongodb-js/vscode/pull/866
* feat(chat): prompt to connect when a disconnected user tries to run code from participant VSCODE-618 by @gagik in https://github.com/mongodb-js/vscode/pull/872
* feat(chat): include history from messages to docs chatbot VSCODE-632 by @gagik in https://github.com/mongodb-js/vscode/pull/871
* feat(chat): update schema assistant prompt to handle empty and short prompts better VSCODE-648 by @gagik in https://github.com/mongodb-js/vscode/pull/874
* feat(copilot): export to Language with Copilot VSCODE-573 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/870
* feat(copilot): optimize export with copilot experience VSCODE-655 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/880
* feat(participant): in-app notification to introduce users to copilot extension VSCODE-633 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/875
* fix: show export to language icon only when copilot is active VSCODE-655 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/882

## New Contributors
* @gagik made their first contribution in https://github.com/mongodb-js/vscode/pull/862

**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.9.3...v1.10.0


## [v1.9.3](https://github.com/mongodb-js/vscode/releases/tag/v1.9.3) - 2024-10-24

## What's Changed
* chore: Adapt message content access to latest vscode API VSCODE-640 by @nirinchev in https://github.com/mongodb-js/vscode/pull/857
* fix: Replace regex fragment matching with streaming KMP VSCODE-639 by @nirinchev in https://github.com/mongodb-js/vscode/pull/837

**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.9.2...v1.9.3


## [v1.9.2](https://github.com/mongodb-js/vscode/releases/tag/v1.9.2) - 2024-10-21

## What's Changed
* fix(chat): show empty docs msg, schema set msg content correctly VSCODE-628 by @Anemy in https://github.com/mongodb-js/vscode/pull/851
* chore(participant): move docs references after content VSCODE-629 by @Anemy in https://github.com/mongodb-js/vscode/pull/852
* fix: use new connection form by @paula-stacho in https://github.com/mongodb-js/vscode/pull/815
* chore(chat): update docs chatbot request headers VSCODE-634 by @Anemy in https://github.com/mongodb-js/vscode/pull/853
* chore: use the latest vsce that adds the chat-participant tag VSCODE-638 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/855


**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.9.1...v1.9.2


## [v1.9.1](https://github.com/mongodb-js/vscode/releases/tag/v1.9.1) - 2024-09-30

## What's Changed
* fix: remove enabledApiProposals from package.json VSCODE-631 by @Anemy in https://github.com/mongodb-js/vscode/pull/849


**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.9.0...v1.9.1


## [v1.9.0](https://github.com/mongodb-js/vscode/releases/tag/v1.9.0) - 2024-09-30

## What's Changed
* feat(chat): add VSCode Copilot chat participant VSCODE-528 in https://github.com/mongodb-js/vscode/pull/839

## New Contributors
* @nirinchev made their first contribution in https://github.com/mongodb-js/vscode/pull/813

**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.8.1...v1.9.0


## [v1.8.1](https://github.com/mongodb-js/vscode/releases/tag/v1.8.1) - 2024-09-02

## What's Changed
* fix: cannot find module electron VSCODE-598 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/799


**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.8.0...v1.8.1


## [v1.8.0](https://github.com/mongodb-js/vscode/releases/tag/v1.8.0) - 2024-08-29

## What's Changed
* feat: show survey VSCODE-562 by @paula-stacho in https://github.com/mongodb-js/vscode/pull/780
* fix(editors): don't show connect code lens on regular js files VSCODE-538 by @Anemy in https://github.com/mongodb-js/vscode/pull/789

**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.7.0...v1.8.0


## [v1.7.0](https://github.com/mongodb-js/vscode/releases/tag/v1.7.0) - 2024-08-01

## What's Changed
* feat(telemetry): update connection telemetry VSCODE-560 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/764
* refactor(telemetry): use resolved srv from topology VSCODE-563 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/765

**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.6.1...v1.7.0


## [v1.6.1](https://github.com/mongodb-js/vscode/releases/tag/v1.6.1) - 2024-07-15

## What's Changed
* fix: disconnect extension when server is closed VSCODE-536 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/734
* chore(deps): bump mongosh VSCODE-548 by @mabaasit in https://github.com/mongodb-js/vscode/pull/752
* fix: remove changelog from the bundle VSCODE-551 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/758

**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.6.0...v1.6.1


## [v1.6.0](https://github.com/mongodb-js/vscode/releases/tag/v1.6.0) - 2024-04-23

## What's Changed
* feat: add export to Rust and PHP VSCODE-411 by @paula-stacho in https://github.com/mongodb-js/vscode/pull/676
* chore(ci): sign using package by @mabaasit in https://github.com/mongodb-js/vscode/pull/678
* fix: include export mode when retrieving import statements VSCODE-440 by @paula-stacho in https://github.com/mongodb-js/vscode/pull/677
* fix: remove userId COMPASS-7608 by @paula-stacho in https://github.com/mongodb-js/vscode/pull/690
* feat: add changeActiveConnection command to palette by @benjlevesque in https://github.com/mongodb-js/vscode/pull/700
* feat: show simpler uuid format VSCODE-470 by @paula-stacho in https://github.com/mongodb-js/vscode/pull/701
* feat(playground): add support local require VSCODE-468 by @mabaasit in https://github.com/mongodb-js/vscode/pull/718

## New Contributors
* @paula-stacho made their first contribution in https://github.com/mongodb-js/vscode/pull/676
* @benjlevesque made their first contribution in https://github.com/mongodb-js/vscode/pull/700

**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.5.0...v1.6.0


## [v1.5.0](https://github.com/mongodb-js/vscode/releases/tag/v1.5.0) - 2024-01-24

## What's Changed
* VSCODE-505: stream support in UI by @shaketbaby in https://github.com/mongodb-js/vscode/pull/643
* feat(webview): use new connection form, remove old form VSCODE-491 by @Anemy in https://github.com/mongodb-js/vscode/pull/636
* fix: add explicit ordering for stream processor context menu actions by @pulkitkalra-mdb in https://github.com/mongodb-js/vscode/pull/654
* chore: close connection string input when opening form VSCODE-507 by @Anemy in https://github.com/mongodb-js/vscode/pull/656
* fix: ensure extension output populates ObjectIds in stream by @pulkitkalra-mdb in https://github.com/mongodb-js/vscode/pull/657
* feat(connect-form): add OIDC device auth flow with preference VSCODE-503 by @Anemy in https://github.com/mongodb-js/vscode/pull/658
* feat(connections): add edit connection context menu action VSCODE-406 by @Anemy in https://github.com/mongodb-js/vscode/pull/655
* chore(deps): update mongodb and devtools dependencies by @Anemy in https://github.com/mongodb-js/vscode/pull/662
* chore: cancel connection attempt when removing connection, update assert to expect in webview and connection controller tests by @Anemy in https://github.com/mongodb-js/vscode/pull/667

## New Contributors
* @pulkitkalra-mdb made their first contribution in https://github.com/mongodb-js/vscode/pull/654

**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.4.0...v1.5.0


## [v1.4.0](https://github.com/mongodb-js/vscode/releases/tag/v1.4.0) - 2024-01-09

## What's Changed
* feat: send logs to a LogOutputChannel VSCODE-429 by @baileympearson in https://github.com/mongodb-js/vscode/pull/616
* feat: enable language server logs to be opened as a log file VSCODE-429 by @baileympearson in https://github.com/mongodb-js/vscode/pull/618
* fix(explorer): auto-open connection when done connecting, fix auto open on delete VSCODE-325 VSCODE-398 by @Anemy in https://github.com/mongodb-js/vscode/pull/619
* feat: adds a new overview screen based on LeafyGreen components VSCODE-485 by @himanshusinghs in https://github.com/mongodb-js/vscode/pull/617
* chore(playground): codelens for active connection will inform about default connected database VSCODE-316 by @himanshusinghs in https://github.com/mongodb-js/vscode/pull/621
* feat(webview): use Compass' connection form in the new overview page VSCODE-488 by @Anemy in https://github.com/mongodb-js/vscode/pull/622
* chore(connections): remove keytar, keytar migration, and connection model migration VSCODE-499 by @Anemy in https://github.com/mongodb-js/vscode/pull/625
* chore: add connection storage, simplify connection controller and storage controller interfaces by @Anemy in https://github.com/mongodb-js/vscode/pull/627
* chore: update segment client VSCODE-498, VSCODE-501 by @mcasimir in https://github.com/mongodb-js/vscode/pull/626
* chore(ci): sign vsix file VSCODE-493 by @mcasimir in https://github.com/mongodb-js/vscode/pull/632
* feat(webview): update feature flag to always show new connection form VSCODE-490 by @Anemy in https://github.com/mongodb-js/vscode/pull/637
* feat: add OIDC auth support, enable in new form VSCODE-354 by @Anemy in https://github.com/mongodb-js/vscode/pull/630
* VSCODE-504: streams support in playgrounds by @shaketbaby in https://github.com/mongodb-js/vscode/pull/633

## New Contributors
* @baileympearson made their first contribution in https://github.com/mongodb-js/vscode/pull/616
* @shaketbaby made their first contribution in https://github.com/mongodb-js/vscode/pull/633

**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.3.1...v1.4.0


## [v1.3.1](https://github.com/mongodb-js/vscode/releases/tag/v1.3.1) - 2023-10-09

## What's Changed
* fix(playgrounds): stringify non-string types for playground output VSCODE-466 by @Anemy in https://github.com/mongodb-js/vscode/pull/590
* feat: update mongosh to 2.0.0 and driver to 6.0.0 VSCODE-453 by @addaleax in https://github.com/mongodb-js/vscode/pull/592
* feat(autocomplete): introduce $vectorSearch aggregation stage to 7.1 and 7.0.x COMPASS-7064 by @mcasimir in https://github.com/mongodb-js/vscode/pull/593
* fix: resolve SRV hostname before passing it to mongodb-cloud-info VSCODE-442 by @addaleax in https://github.com/mongodb-js/vscode/pull/594

**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.2.1...v1.3.1


## [v1.2.1](https://github.com/mongodb-js/vscode/releases/tag/v1.2.1) - 2023-08-23

## What's Changed
* chore: use consistent type imports VSCODE-410 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/579
* chore: start changelog PR from head, add manual trigger and build nightly by @mcasimir in https://github.com/mongodb-js/vscode/pull/580
* chore: update CHANGELOG.md by @github-actions in https://github.com/mongodb-js/vscode/pull/581
* fix: disable "Saved Connections Loaded" event by @alenakhineika in https://github.com/mongodb-js/vscode/pull/585
* fix: check secretStorageLocation instead of storageLocation by @alenakhineika in https://github.com/mongodb-js/vscode/pull/583

## New Contributors
* @github-actions made their first contribution in https://github.com/mongodb-js/vscode/pull/581

**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.2.0...v1.2.1


## [v1.2.0](https://github.com/mongodb-js/vscode/releases/tag/v1.2.0) - 2023-08-15

## What's Changed
* feat: added Export to Go support VSCODE-411 by @GaurabAryal in https://github.com/mongodb-js/vscode/pull/567
* chore: only load keytar during the migration process VSCODE-450 by @kmruiz in https://github.com/mongodb-js/vscode/pull/572
* fix: adopt dns result order changes VSCODE-458 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/575

## New Contributors
* @GaurabAryal made their first contribution in https://github.com/mongodb-js/vscode/pull/567
* @kmruiz made their first contribution in https://github.com/mongodb-js/vscode/pull/572

**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.1.0...v1.2.0


## [v1.1.0](https://github.com/mongodb-js/vscode/releases/tag/v1.1.0) - 2023-07-14

# Important Information
Starting with this release (v1.1.0), our Extension will use VS Code's SecretStorage api to store secrets for saved connections, instead of [Keytar](https://github.com/atom/node-keytar) which is now officially archived and not maintained anymore.

To dig deeper please feel free to follow the links mentioned below:
- [VS Code's announcement about removal of Keytar shim from VS Code](https://github.com/microsoft/vscode-discussions/discussions/662)
- [Issue created to remove the direct dependency on Keytar from our extension](https://github.com/mongodb-js/vscode/issues/546)

## What does this mean for our extension users?
- Nothing much, just update to the latest version of our extension. The extension itself will take care of restoring secrets from Keytar to SecretStorage.

---

### Change log
* chore(ci): truncate origins for vulnerability reports in jira by @mcasimir in https://github.com/mongodb-js/vscode/pull/547
* refactor: simplify constructor argument assignment VSCODE-441 by @Anemy in https://github.com/mongodb-js/vscode/pull/551
* chore: bump minor dependencies by @alenakhineika in https://github.com/mongodb-js/vscode/pull/553
* chore: added migration step to migrate keytar secrets to vscode SecretStorage - VSCODE-435 by @himanshusinghs in https://github.com/mongodb-js/vscode/pull/552
* feat(tree-explorer): sort dbs in the tree by name by @Anemy in https://github.com/mongodb-js/vscode/pull/488
* build(deps): bump json5 from 1.0.1 to 1.0.2 by @dependabot in https://github.com/mongodb-js/vscode/pull/463
* chore: update semver and a few other dependencies, removes unused code - VSCODE-436, VSCODE-437 by @Anemy in https://github.com/mongodb-js/vscode/pull/556
* chore: fix for ubuntu build failures by @himanshusinghs in https://github.com/mongodb-js/vscode/pull/561


**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.0.2...v1.1.0


## [v1.0.2](https://github.com/mongodb-js/vscode/releases/tag/v1.0.2) - 2023-06-21

## What's Changed
* feat: add autocomplete support for `$percentile`, `$median`, and `$$USER_ROLES` COMPASS-6780, COMPASS-6781 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/523
* chore: add new `utm` attributes to all mongodb links VSCODE-356 by @gribnoysup in https://github.com/mongodb-js/vscode/pull/526
* chore: bump mongosh and dataservice VSCODE-421 by @Anemy in https://github.com/mongodb-js/vscode/pull/528
* build(deps): bump `fast-xml-parser` and `@aws-sdk/credential-providers` by @dependabot in https://github.com/mongodb-js/vscode/pull/529
* chore(deps): bump `mongodb-cloud-info` to 2.0 for ipv6 support by @lerouxb in https://github.com/mongodb-js/vscode/pull/530
* Add `codeql` by @mcasimir in https://github.com/mongodb-js/vscode/pull/533
* docs: add testing matrix link and information to `CONTRIBUTING/Releasing` docs by @Anemy in https://github.com/mongodb-js/vscode/pull/531
* chore: add vulnerability scan VSCODE-424 by @mcasimir in https://github.com/mongodb-js/vscode/pull/532
* chore(ci): fix `create-jira-tickets` task by @mcasimir in https://github.com/mongodb-js/vscode/pull/534
* chore: update `mongodb-cloud-info` to v2.0.1 by @lerouxb in https://github.com/mongodb-js/vscode/pull/537
* chore(ci): fix failing jobs due to outdated actions by @mcasimir in https://github.com/mongodb-js/vscode/pull/535
* build: bump mongosh to 1.10.0 VSCODE-415 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/542
* test: run nightly tests against the latest VSCode VSCODE-340 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/543
* fix: disable playground loaded event VSCODE-432 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/545

## New Contributors
* @lerouxb made their first contribution in https://github.com/mongodb-js/vscode/pull/530

**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v1.0.1...v1.0.2


## [v1.0.1](https://github.com/mongodb-js/vscode/releases/tag/v1.0.1) - 2023-05-17

## What's Changed
* feat: add playground created telemetry event VSCODE-379 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/508
* fix: collection with dots in the name disappears from the suggestions list VSCODE-407 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/514
* feat: clear completions cache on Refresh action on the sidebar VSCODE-408 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/517
* refactor: remove columnstore indexes COMPASS-6783 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/522
* docs: README updates VSCODE-395 by @mmarcon in https://github.com/mongodb-js/vscode/pull/516
* fix(docs): remove br html tag in markdown, remove extra spacing by @Anemy in https://github.com/mongodb-js/vscode/pull/524


**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v0.11.1...v1.0.1


## [v0.11.1](https://github.com/mongodb-js/vscode/releases/tag/v0.11.1) - 2023-03-31

## What's Changed
* feat(playground): adds new Time-Series options for collection creation in playgrounds VSCODE-362 by @himanshusinghs in https://github.com/mongodb-js/vscode/pull/478
* feat(playground): makes the creation of Column Store indexes more visible in index creation template VSCODE-364 by @himanshusinghs in https://github.com/mongodb-js/vscode/pull/479
* feat(tree-explorer): add insert document context menu action VSCODE-367 by @Anemy in https://github.com/mongodb-js/vscode/pull/469
* feat(playgrounds): update playground template VSCODE-337 by @Anemy in https://github.com/mongodb-js/vscode/pull/470
* fix: make install-local script work VSCODE-310 by @Anemy in https://github.com/mongodb-js/vscode/pull/471
* feat: playgrounds in JS VSCODE-372 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/482
* feat: show MongoDB completion items before other JS completion VSCODE-382, VSCODE-385 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/490
* feat: suggest use and db commands VSCODE-380 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/491
* feat: add diagnostics feature to the language server VSCODE-375 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/493
* feat: extend playground completions VSCODE-376, VSCODE-381, VSCODE-389, VSCODE-390 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/497
* feat: provide shell methods completions after getCollection VSCODE-390 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/498
* feat: system variables and fields completion VSCODE-377, VSCODE-393 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/500
* feat: add links to MQL documentation VSCODE-387 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/501
* docs: document the semantic highlighting issue VSCODE-374 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/503
* fix: save documents from the tree view and do not reopen them for playground runs VSCODE-399, VSCODE-400 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/504

## New Contributors
* @himanshusinghs made their first contribution in https://github.com/mongodb-js/vscode/pull/467

**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v0.10.0...v0.11.1


## [v0.10.0](https://github.com/mongodb-js/vscode/releases/tag/v0.10.0) - 2023-01-12

## What's Changed
* feat(tree-explorer): Add open and copy document tree view context menu items VSCODE-348 by @Anemy in https://github.com/mongodb-js/vscode/pull/445
* feat(tree-explorer): add delete document context menu item VSCODE-349 by @Anemy in https://github.com/mongodb-js/vscode/pull/452
* fix(connections): improve disconnected action error messages by @Anemy in https://github.com/mongodb-js/vscode/pull/453
* feat(tree-explorer): add clone document context menu item to document item in tree explorer VSCODE-350 by @Anemy in https://github.com/mongodb-js/vscode/pull/458
* fix(playgrounds): handle out of memory playground worker VSCODE-269 by @Anemy in https://github.com/mongodb-js/vscode/pull/459
* chore(deps): bump mongosh to 1.6.2, driver to 4.13.0 VSCODE-357 by @Anemy in https://github.com/mongodb-js/vscode/pull/465


**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v0.9.5...v0.10.0


## [v0.9.5](https://github.com/mongodb-js/vscode/releases/tag/v0.9.5) - 2022-10-18

## Added

* feat: add command to generate objectid by @SethFalco in https://github.com/mongodb-js/vscode/pull/416
* feat: update MongoDB driver to ^4.10.0 VSCODE-342 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/439
* feat(playground): Add `clusteredIndex` option to createCollection playground template VSCODE-330 by @Anemy in https://github.com/mongodb-js/vscode/pull/409

## Fixed

* fix: correct order of enum docs by @SethFalco in https://github.com/mongodb-js/vscode/pull/426
* fix: export to language actions appear for regular playground results VSCODE-334 by @alenakhineika in https://github.com/mongodb-js/vscode/pull/434

## New Contributors
* @SethFalco made their first contribution in https://github.com/mongodb-js/vscode/pull/418

**Full Changelog**: https://github.com/mongodb-js/vscode/compare/v0.9.3...v0.9.5


## [v0.9.3](https://github.com/mongodb-js/vscode/releases/tag/v0.9.3) - 2022-04-26

## Fixed

- fix(shell): Fixed launching shell with SSH connections (VSCODE-327, #402)


## [v0.9.2](https://github.com/mongodb-js/vscode/releases/tag/v0.9.2) - 2022-03-08

## Changed

- Bumped our MongoDB node driver and mongosh dependencies (#385)
- Updated our connection logic to share the connection logic from mongosh (#390)
- Exposed export to Ruby as a language in the export to language feature (VSCODE-323, #391) 


## [v0.8.0](https://github.com/mongodb-js/vscode/releases/tag/v0.8.0) - 2022-01-19

### Changed

- Use new data service and connection model (VSCODE-297, #377)
- Use the connection-secrets module to protect all secrets (VSCODE-313). Addresses CVE-2021-32039 - Users with appropriate file access may be able to access unencrypted user credentials saved by MongoDB Extension for VS Code in a binary file. These credentials may be used by malicious attackers to perform unauthorized actions. This vulnerability affects all MongoDB Extension for VS Code including and prior to version 0.7.0.


## [v0.7.0](https://github.com/mongodb-js/vscode/releases/tag/v0.7.0) - 2021-12-01

### Added
- Added export to language for selected query content and aggregation content in playgrounds (VSCODE-296, #366)


## [v0.6.14](https://github.com/mongodb-js/vscode/releases/tag/v0.6.14) - 2021-10-25

### Added

- Added syntax support for new 5.1 features (VSCODE-306, VSCODE-305, VSCODE-304, VSCODE-302, #357, #359)

### Changed

- Updated MongoDB branding (VSCODE-297, #358)

### Fixed

- Fixed opening files with special characters in their _ids (VSCODE-276, #342)


## [v0.6.12](https://github.com/mongodb-js/vscode/releases/tag/v0.6.12) - 2021-10-04

### Changed

- Replaced code lenses with code actions for partially running playgrounds (VSCODE-247, #318)
- Updated the MongoDB driver to 4.1.2 and mongosh to 1.0.4 (VSCODE-270, #337)
- Updated the create collection time-series template to include granularity (VSCODE-292, #344)

### Fixed

- Fixed TLS/SSL files not resolving correctly when connecting with WSL(Windows Subsystem for Linux) (VSCODE-284, #343)
- Fixed playgrounds not loading SSL/TLS files correctly with new MongoDB node driver (VSCODE-292, #347)


## [v0.6.10](https://github.com/mongodb-js/vscode/releases/tag/v0.6.10) - 2021-07-27

### Fixed

- Removed extra newline character at the end of the link in the generated changelog (VSCODE-282, #332)
- Fixed image location referencing an incorrect branch in the generated VSCode marketplace README (VSCODE-281, #333)


## [v0.6.9](https://github.com/mongodb-js/vscode/releases/tag/v0.6.9) - 2021-07-27

### Fixed

- Fixed image locations in the published VSCode marketplace README resolving to an incorrect branch (VSCODE-281, #331)


## [v0.6.8](https://github.com/mongodb-js/vscode/releases/tag/v0.6.8) - 2021-07-27

### Added

- Added support for showing databases a user has permissions to when they cannot `listDatabases` (VSCODE-157, #317)

### Changed

- Updated code lenses in playgrounds to now appear at the end of a selection for partially running (#324)
- Update our CI release pipeline - this is the first automated release ✨ 


## [v0.6.0](https://github.com/mongodb-js/vscode/releases/tag/v0.6.0) - 2021-07-13

### Added

- Added icons for time-series collections (VSCODE-263, #296)
- Updated our mongosh dependency to 1.0.0 and MongoDB node driver to a fork of the 4.0.0 driver (VSCODE-264, #308)
- Added support for load balanced connections (#311)

### Changed

- Made mongosh the default shell when launching the shell from a saved connection (#306)
- Updated how collections and databases are created to use playgrounds instead of vscode inputs (VSCODE-262, #294)
- Updated how playgrounds are run to preserve focus on the editor when the results are shown (VSCODE-214, #290, #222)
- Updated the Atlas terraform snippet (#297)
- Updated the collections list to sort system collections to the end of the list (#298)

### Fixed

- Fixed showing an error when large files are shown in vscode which have tokenization disabled (VSCODE-250, #290)
- Fixed showing recently dropped collections and databases in the explorer (VSCODE-244, #288)


## [v0.5.0](https://github.com/mongodb-js/vscode/releases/tag/v0.5.0) - 2021-03-10

### Added

- Add documentation details to playground auto completion items (#267)

### Fixed

- Fix launching mongodb shell with ssl in bash (VSCODE-227, #270)


## [v0.4.2](https://github.com/mongodb-js/vscode/releases/tag/v0.4.2) - 2021-02-17

### Added

- Add icon to refresh collection documents list (#264)

### Changed

- Updated the Atlas link to have https (#259)


## [v0.4.1](https://github.com/mongodb-js/vscode/releases/tag/v0.4.1) - 2021-02-10

### Changed

- Updated the Atlas link in the overview page (#250)

### Fixed

- Fixed an issue with playground connectivity not defaulting the `directConnection` option to true (VSCODE-234, #255)
- Fixed an issue around showing an error while editing a playground file without an active MongoDB connection (VSCODE-231, #251)


## [v0.4.0](https://github.com/mongodb-js/vscode/releases/tag/v0.4.0) - 2021-01-25

### Added

- Added the ability to edit documents opened from the explorer panel (VSCODE-219, #226, #239)
- Added the ability to open and edit documents from playground results (VSCODE-222, #232)
- Added icons for connect and playground panel actions (VSCODE-179, #240)
- Added the ability to specify multiple hosts and ports in the connection form (VSCODE-208, #224)
- Added a feature where we show the overview page when the extension is first installed (VSCODE-167, #225)

### Changed

- Changed how we generate default connection names for new connections to better represent multiple hosts and ports, and srv records (VSCODE-221, #227)
- Changed how we show connectivity errors with the connection form (VSCODE-196, #217)

### Fixed

- Fix opening documents with a binary `_id` from the explorer panel (VSCODE-118, #220)
- Fixed playground log output panel to not display when a playground is open and when a playground is run and there was no log output (#234)
- Fixed code lenses for partial playground executions sometimes being missing (VSCODE-226, #243)


## [v0.3.0](https://github.com/mongodb-js/vscode/releases/tag/v0.3.0) - 2020-11-24

### Added

- Added a resources panel to the overview page (VSCODE-168, #208)
- Added a button to change currently connected connection name in overview page (VSCODE-189, #191)

### Changed

- Moved playground output to the editor, logs remain in the output section (VSCODE-177, #198)
- Playground results are now displayed in EJSON or text (VSCODE-203, #206)
- Connect commands route to overview page instead of directly to connection form (VSCODE-170, #210)
- Connection form shows in modal in overview page (VSCODE-173, #190)
- Index creation template now uses `createIndex` instead of `ensureIndex` (#205)

### Fixed

- Fix x509 username being required in connection string building and parsing (VSCODE-202, #203)
- Fix viewing documents Binary UUID _ids (VSCODE-118, #213)
- Fix opening mongodb shell on windows with git bash (VSCODE-200, #201)
- Fix opening mongodb shell on windows with an ssl file with a space in it (#201)
- Fix password encoding of connection strings when copying connection string and opening in mongodb shell (VSCODE-198, #207)

### Removed

- Removed custom font in overview page (#192)
- Removed sql pipeline stage operator (#211)


## [v0.2.1](https://github.com/mongodb-js/vscode/releases/tag/0.2.1) - 2020-10-20

### Added

- Added the ability to use print() and console.log() in playgrounds [#184](https://github.com/mongodb-js/vscode/pull/184)
- Added an overview page (more to come on this in future versions) [#178](https://github.com/mongodb-js/vscode/pull/178)
- Added a tooltip to fields in a collection's schema to show types found in the sampling for that field [#179](https://github.com/mongodb-js/vscode/pull/179)


## [v0.2.0](https://github.com/mongodb-js/vscode/releases/tag/v0.2.0) - 2020-10-01

### Added
- Added a Playgrounds panel that displays `.mongodb` playground files in the current VSCode workspace
- Added a setting to configure which folders and files are excluded from the playgrounds panel file searching
- Added a help and resources panel to the explorer with links to documentation and feedback portals
- Added a button to the indexes folder in the tree view which creates a playground prefilled with an index creation script
### Changed
- Updated our mongosh dependency to 0.4.2 to bring more functionality to playgrounds
### Fixed
- Fixed indexes expanded state caching in the connection explorer panel tree view


## [v0.1.1](https://github.com/mongodb-js/vscode/releases/tag/v0.1.1) - 2020-08-10

### Added

- Added a search for documents playground shortcut in the tree explorer view
- Added a copy field name right click action in a collection's schema in the tree explorer view
- Added a document count for a collection in the tree view (with hover tooltip for the full count)
- Added the ability to change the current connection when in an open playground file by using the codelens on the first line of the playground

### Changed

- Allow connecting to a new connection while already connecting to another connection
- Allow removing a new connection while it is connecting


## [v0.1.0](https://github.com/mongodb-js/vscode/releases/tag/v0.1.0) - 2020-07-16

### Added

- Added the ability to run partial playgrounds
- Added indexes to the explorer tree view

### Fixed

- Fixed an issue with the launch shell command in powershell
- Fixed an issue with the tree explorer freezing when double clicking an open schema


## [v0.0.4](https://github.com/mongodb-js/vscode/releases/tag/v0.0.4) - 2020-06-17

### Added

- Added `Launch MongoDB Shell` right click action for the active connection in the tree view

### Fixed

- Fixed an issue with connecting to ssl with the launch shell command
- Fixed an issue with the launch shell command on windows
- Fixed playgrounds not being able to run in WSL environments
- Updated our connection model dependency to pull in a fix for connection strings with `readPreferenceTags`

### Changed

- Connections in the tree view are now alphabetically sorted


## [v0.0.3](https://github.com/mongodb-js/vscode/releases/tag/v0.0.3) - 2020-05-26

### Added

- Added `require` support in playgrounds

### Fixed

- Fixed an issue with file pathing on SSL and SSH connections on windows
- Fixed an issue with connecting to mongodb through the shell while using SSH
- Fixed a connectivity issue with playgrounds and SSH connections
- Fixed an issue with having a babel config in a workspace root


## [v0.0.2](https://github.com/mongodb-js/vscode/releases/tag/v0.0.2) - 2020-05-13

This is the marketplace preview release of MongoDB for VS Code.

* MongoDB data explorer
* MongoDB Playgrounds
* Quick access to the MongoDB Shell

Take a look at [README.md](https://github.com/mongodb-js/vscode/blob/master/README.md) for an overview of the features.

This release can be found on the VS Code marketplace: https://marketplace.visualstudio.com/items?itemName=mongodb.mongodb-vscode


