# [10.23.0](https://github.com/dhis2/ui/compare/v10.22.0...v10.23.0) (2026-11-30)


### Features

* **select:** support icons on SimpleSingleSelect options (LIBS-878) ([#1793](https://github.com/dhis2/ui/issues/1793)) ([60d0a29](https://github.com/dhis2/ui/commit/60d0a291c3a6ac90f4b87323580df99242724ad7))

# [10.22.0](https://github.com/dhis2/ui/compare/v10.21.1...v10.22.0) (2026-11-24)


### Features

* **status-icon:** add aria-label prop for accessibility and update component logic ([#1781](https://github.com/dhis2/ui/issues/1781)) ([5e42c01](https://github.com/dhis2/ui/commit/5e42c01611f429d439ba0d95d0938905af82dac0))

## [10.21.1](https://github.com/dhis2/ui/compare/v10.21.0...v10.21.1) (2026-11-18)


### Bug Fixes

* **icons:** forward ariaLabel to the svg as aria-label ([#1791](https://github.com/dhis2/ui/issues/1791)) ([7be79f6](https://github.com/dhis2/ui/commit/7be79f685ee67c96636c168f633dae7d815e5a21)), closes [#1462](https://github.com/dhis2/ui/issues/1462)
* **select:** improve disabled state handling and accessibility ([#1789](https://github.com/dhis2/ui/issues/1789)) ([fe87063](https://github.com/dhis2/ui/commit/fe870638a60c44e45ae3c8dfffdf473f9f21a4ef))

# [10.21.0](https://github.com/dhis2/ui/compare/v10.20.0...v10.21.0) (2026-11-17)


### Features

* **notice-box:** enhance accessibility ([#1767](https://github.com/dhis2/ui/issues/1767)) ([4fe5133](https://github.com/dhis2/ui/commit/4fe51335c60ca8a941ea3e23d6479e4ca56633fa))

# [10.20.0](https://github.com/dhis2/ui/compare/v10.19.4...v10.20.0) (2026-10-22)


### Bug Fixes

* update tx config ([#1783](https://github.com/dhis2/ui/issues/1783)) ([6263472](https://github.com/dhis2/ui/commit/626347258bf7922683ac76e107e73b81973366cd))


### Features

* **alert:** enhance screen reader accessibility ([#1773](https://github.com/dhis2/ui/issues/1773)) ([df52325](https://github.com/dhis2/ui/commit/df52325653134b197a6d2b0eff439639fa445d2b))
* **segmented-control:** improve accessibility ([#1766](https://github.com/dhis2/ui/issues/1766)) ([700b934](https://github.com/dhis2/ui/commit/700b93476d5bb166bf9c4c5c923d5912b715519c))
* **selector-bar:** enhance focus management and interaction handling ([#1772](https://github.com/dhis2/ui/issues/1772)) ([24db729](https://github.com/dhis2/ui/commit/24db729ddf084e103442520751a115ca549a4483))

## [10.19.4](https://github.com/dhis2/ui/compare/v10.19.3...v10.19.4) (2026-10-19)


### Bug Fixes

* **select:** cancel pending resize handler on unmount (DHIS2-22294) ([#1778](https://github.com/dhis2/ui/issues/1778)) ([65b1498](https://github.com/dhis2/ui/commit/65b1498b474862de3ef3d8405e34817ed02de162))

## [10.19.3](https://github.com/dhis2/ui/compare/v10.19.2...v10.19.3) (2026-10-13)


### Bug Fixes

* **calendar:** bump multi-calendar-dates for DateTime fix ([#1776](https://github.com/dhis2/ui/issues/1776)) ([5551fa9](https://github.com/dhis2/ui/commit/5551fa945746cfc50db9a04b17666f11f1fcedd4))

## [10.19.2](https://github.com/dhis2/ui/compare/v10.19.1...v10.19.2) (2026-10-12)


### Bug Fixes

* update transifex config and prevent future issues ([#1774](https://github.com/dhis2/ui/issues/1774)) ([f8272ea](https://github.com/dhis2/ui/commit/f8272ea793e9608e15d63d31df243ae901b087e9))

## [10.19.1](https://github.com/dhis2/ui/compare/v10.19.0...v10.19.1) (2026-10-09)


### Bug Fixes

* tackle slowness of CalendarInput and Ethiopic calendar failures ([#1757](https://github.com/dhis2/ui/issues/1757)) ([6c8c74d](https://github.com/dhis2/ui/commit/6c8c74d8911c0db7d95431fd79a3c3ffd4292a07)), closes [#1753](https://github.com/dhis2/ui/issues/1753) [#1753](https://github.com/dhis2/ui/issues/1753) [#1744](https://github.com/dhis2/ui/issues/1744)
* trigger publish ([#1775](https://github.com/dhis2/ui/issues/1775)) ([4fcaae4](https://github.com/dhis2/ui/commit/4fcaae4e2b3dd6b6aab490f1d76691fc341aad86))

# [10.19.0](https://github.com/dhis2/ui/compare/v10.18.0...v10.19.0) (2026-09-28)


### Bug Fixes

* **transfer:** update initiallySelected options in DragAndDropWithDisabledOptions story ([74a83aa](https://github.com/dhis2/ui/commit/74a83aafecf511e0ecaeb84fb42b26ae0359233a))
* transfer drag and drop styles ([76834b7](https://github.com/dhis2/ui/commit/76834b75471c14bd16aa5fee4ded5e821b3a6371))
* **transfer:** disable dnd-kit's default drop animation side effect ([980e109](https://github.com/dhis2/ui/commit/980e1095f10a4ff91427cfcb27940fc85b1569d5))


### Features

* **transfer:** implement drag-n-drop functionality for transfer options ([e18e61f](https://github.com/dhis2/ui/commit/e18e61ff7f6982c1d485633309108dc0972e8877))

# [10.18.0](https://github.com/dhis2/ui/compare/v10.17.0...v10.18.0) (2026-09-25)


### Bug Fixes

* resolve the typescript peer conflict that breaks releases ([#1770](https://github.com/dhis2/ui/issues/1770)) ([9a0cd9d](https://github.com/dhis2/ui/commit/9a0cd9dcd7f9a372f868a2014971a600a388edcc))
* **notification-icon:** align badge text color with global shell ([e73cd57](https://github.com/dhis2/ui/commit/e73cd57317fd1e9a97a844dfd56f3571f2bcac3d))
* **notification-icon:** change background color to red500 for improved contrast ([660784a](https://github.com/dhis2/ui/commit/660784a2fdfd0cc8c723a2397931b95d346aeb48))
* **notification-icon:** enhance accessibility ([553b61d](https://github.com/dhis2/ui/commit/553b61d3e14437d712ffb2ceede675f401dfed98))
* **notification-icon:** update box-shadow color to match the header bar background ([86ed313](https://github.com/dhis2/ui/commit/86ed313a01a1a1a6234e62219f6e8d8779047dcf))


### Features

* support writing components in TypeScript, with a placeholder OuTree ([#1764](https://github.com/dhis2/ui/issues/1764)) ([47ac8f3](https://github.com/dhis2/ui/commit/47ac8f3a0d731b390e6629ffbd2a1bf86a736c8a))
* **header-bar:** add expandable notification dot indicator ([ffc9ac5](https://github.com/dhis2/ui/commit/ffc9ac57ac68544696b5255b5a84697dd8822515))
* **select:** add menuMinWidth and menuMaxWidth to SimpleSingleSelect ([2967f90](https://github.com/dhis2/ui/commit/2967f90a7254757869e28e9754117972b56e4533))

# [10.17.0](https://github.com/dhis2/ui/compare/v10.16.5...v10.17.0) (2026-07-20)


### Features

* **select:** flexibility in dropdown menu width ([#1744](https://github.com/dhis2/ui/issues/1744)) ([b721f9d](https://github.com/dhis2/ui/commit/b721f9d064f072877dddd1eb4009d2ae5ec5ac05))

## [10.16.5](https://github.com/dhis2/ui/compare/v10.16.4...v10.16.5) (2026-07-20)


### Bug Fixes

* sort root nodes unless opted out via suppressAlphabeticalSorting ([#1753](https://github.com/dhis2/ui/issues/1753)) ([43179d8](https://github.com/dhis2/ui/commit/43179d8caf33a44e2d24ac6b6fee93977db3d6ac))

## [10.16.4](https://github.com/dhis2/ui/compare/v10.16.3...v10.16.4) (2026-06-30)


### Bug Fixes

* update cli-app-scripts to 12.11.3 ([#1755](https://github.com/dhis2/ui/issues/1755)) ([08a752c](https://github.com/dhis2/ui/commit/08a752cc88be10b726ae62b9070cde80e327060c))

## [10.16.3](https://github.com/dhis2/ui/compare/v10.16.2...v10.16.3) (2026-06-11)


### Bug Fixes

* include source files in bundled UI library ([#1748](https://github.com/dhis2/ui/issues/1748)) ([e3fb77a](https://github.com/dhis2/ui/commit/e3fb77a8aa0afc5c54459404440da93126c4a792))

## [10.16.3-alpha.1](https://github.com/dhis2/ui/compare/v10.16.2...v10.16.3-alpha.1) (2026-06-10)


### Bug Fixes

* include source files in bundled UI library ([#1748](https://github.com/dhis2/ui/issues/1748)) ([e3fb77a](https://github.com/dhis2/ui/commit/e3fb77a8aa0afc5c54459404440da93126c4a792))

## [10.16.2](https://github.com/dhis2/ui/compare/v10.16.1...v10.16.2) (2026-06-02)


### Bug Fixes

* **select:** tab key handling for selectors ([#1747](https://github.com/dhis2/ui/issues/1747)) ([ddbb1b9](https://github.com/dhis2/ui/commit/ddbb1b9b5635ec0fb7e89704dd6f7bf4a9ae52af))

## [10.16.1](https://github.com/dhis2/ui/compare/v10.16.0...v10.16.1) (2026-05-29)


### Bug Fixes

* **select:** handle Tab key to close menu in Select component ([#1746](https://github.com/dhis2/ui/issues/1746)) ([1f77a51](https://github.com/dhis2/ui/commit/1f77a51b3ab4525f8e8502588dbf032c2e9880a8))

# [10.16.0](https://github.com/dhis2/ui/compare/v10.15.1...v10.16.0) (2026-05-26)


### Features

* **organisation-unit-tree:** add displayProperty prop to support shortname (DHIS2-21561) ([#1745](https://github.com/dhis2/ui/issues/1745)) ([447d3db](https://github.com/dhis2/ui/commit/447d3dbe4f6c4f8884841cdb6db72d35cef62f46))

## [10.15.1](https://github.com/dhis2/ui/compare/v10.15.0...v10.15.1) (2026-05-20)


### Bug Fixes

* **types:** add missing props to Calendar and CalendarInput types ([#1742](https://github.com/dhis2/ui/issues/1742)) ([6733f3c](https://github.com/dhis2/ui/commit/6733f3cc02c065a49400050fc93f1a941accea44))

# [10.15.0](https://github.com/dhis2/ui/compare/v10.14.0...v10.15.0) (2026-05-19)


### Features

* **notice-box:** dense variant, allow custom icon ([#1732](https://github.com/dhis2/ui/issues/1732)) ([a068264](https://github.com/dhis2/ui/commit/a06826489255624c8eae444b9a74f4cd7f1c497d))

# [10.14.0](https://github.com/dhis2/ui/compare/v10.13.1...v10.14.0) (2026-05-06)


### Bug Fixes

* **transfer:** handle incomplete regular expressions in filter [DHIS2-19573] ([#1740](https://github.com/dhis2/ui/issues/1740)) ([95b859e](https://github.com/dhis2/ui/commit/95b859eb5249558984479b89e4ce52a9e3112409))


### Features

* **transfer:** reorder improvements ([#1739](https://github.com/dhis2/ui/issues/1739)) ([8cab102](https://github.com/dhis2/ui/commit/8cab1026cf9cb608ae3bd822a063328a5b44a601))

## [10.13.1](https://github.com/dhis2/ui/compare/v10.13.0...v10.13.1) (2026-04-20)


### Bug Fixes

* **alert-bar:** visual design, animation adjustment ([#1738](https://github.com/dhis2/ui/issues/1738)) ([54f0160](https://github.com/dhis2/ui/commit/54f0160ebbc2651ab85b4af197163b16e8f79585))

# [10.13.0](https://github.com/dhis2/ui/compare/v10.12.13...v10.13.0) (2026-04-16)


### Features

* **multi-select:** add collapseSelectionAfter prop ([#1735](https://github.com/dhis2/ui/issues/1735)) ([fab1525](https://github.com/dhis2/ui/commit/fab15254375e8ba740a96d7a148a114cc12717ee))

## [10.12.13](https://github.com/dhis2/ui/compare/v10.12.12...v10.12.13) (2026-04-06)


### Bug Fixes

* add overflow to sharing dialog menu popup ([#1733](https://github.com/dhis2/ui/issues/1733)) ([d43b977](https://github.com/dhis2/ui/commit/d43b9778a402e399d43dda79e824eda73f574541))

## [10.12.12](https://github.com/dhis2/ui/compare/v10.12.11...v10.12.12) (2026-03-26)


### Bug Fixes

* **tooltip:** improve text wrapping in tooltip component ([f7d3f04](https://github.com/dhis2/ui/commit/f7d3f04e37b06da03e22e75c228c2fd339e172f1))

## [10.12.11](https://github.com/dhis2/ui/compare/v10.12.10...v10.12.11) (2026-03-01)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([fcccd88](https://github.com/dhis2/ui/commit/fcccd88948c5685db0d6b808a07a736277ec795f))

## [10.12.10](https://github.com/dhis2/ui/compare/v10.12.9...v10.12.10) (2026-02-20)


### Bug Fixes

* **simple-single-select:** move filter input field into trigger ([#1728](https://github.com/dhis2/ui/issues/1728)) ([d7d3f41](https://github.com/dhis2/ui/commit/d7d3f412a499ba5300974e82c54d2ef106ca96c6))

## [10.12.9](https://github.com/dhis2/ui/compare/v10.12.8...v10.12.9) (2026-02-19)


### Bug Fixes

* **tooltip:** add missing onBlur, onFocus props in type definition ([#1727](https://github.com/dhis2/ui/issues/1727)) ([a5be770](https://github.com/dhis2/ui/commit/a5be770cf203f1d0b512d6a5e7ff9b346e3606aa))

## [10.12.8](https://github.com/dhis2/ui/compare/v10.12.7...v10.12.8) (2026-02-15)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([e61d51e](https://github.com/dhis2/ui/commit/e61d51e6c4af73c7b6b2b40f15584b27e377da11))

## [10.12.7](https://github.com/dhis2/ui/compare/v10.12.6...v10.12.7) (2026-02-08)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([c1c937c](https://github.com/dhis2/ui/commit/c1c937c51b306850fe1d110246218d4f4142042d))

## [10.12.6](https://github.com/dhis2/ui/compare/v10.12.5...v10.12.6) (2026-01-30)


### Bug Fixes

* **simple-single-select:** clear selected option on ESC ([#1723](https://github.com/dhis2/ui/issues/1723)) ([65299b1](https://github.com/dhis2/ui/commit/65299b16f63f18f2e93b1dee2b8afc4b80426dd8))

## [10.12.5](https://github.com/dhis2/ui/compare/v10.12.4...v10.12.5) (2026-01-26)


### Bug Fixes

* export additional simple select types ([#1722](https://github.com/dhis2/ui/issues/1722)) ([6d016dc](https://github.com/dhis2/ui/commit/6d016dc184a171d6da47fffd709a726fc1a95286))

## [10.12.4](https://github.com/dhis2/ui/compare/v10.12.3...v10.12.4) (2026-01-22)


### Bug Fixes

* expose SimpleSingleSelectField ([#1721](https://github.com/dhis2/ui/issues/1721)) ([9c230a2](https://github.com/dhis2/ui/commit/9c230a28e49a0b165e4077a6a650782c8740ff9f))

## [10.12.3](https://github.com/dhis2/ui/compare/v10.12.2...v10.12.3) (2026-01-21)


### Bug Fixes

* make clear button untabbable ([#1718](https://github.com/dhis2/ui/issues/1718)) ([b619d49](https://github.com/dhis2/ui/commit/b619d49318b45229771df8f2f4be78f013b7be4a))

## [10.12.2](https://github.com/dhis2/ui/compare/v10.12.1...v10.12.2) (2026-01-20)


### Bug Fixes

* adjust transfer infinite loading demo path ([#1717](https://github.com/dhis2/ui/issues/1717)) ([cca6b95](https://github.com/dhis2/ui/commit/cca6b9565ab38db8329f5b28143c253c82f64de9))

## [10.12.1](https://github.com/dhis2/ui/compare/v10.12.0...v10.12.1) (2026-01-20)


### Bug Fixes

* repair broken CI pipeline by addressing unit tests that were timing out ([#1716](https://github.com/dhis2/ui/issues/1716)) ([10dfe83](https://github.com/dhis2/ui/commit/10dfe83285ab6d0942ce2ff218ccf850d5b72924))

# [10.12.0](https://github.com/dhis2/ui/compare/v10.11.0...v10.12.0) (2026-01-20)


### Features

* **transfer:** add `selectedOptionsLookup` prop and ensure `onEndReached` is called consistently ([#1715](https://github.com/dhis2/ui/issues/1715)) ([ff4efe6](https://github.com/dhis2/ui/commit/ff4efe6a00728314ad2836e8dab919c20c129a4a))

# [10.11.0](https://github.com/dhis2/ui/compare/v10.10.2...v10.11.0) (2025-12-22)


### Features

* add test for data only sharing modal ([c393a56](https://github.com/dhis2/ui/commit/c393a56102a0b3ba0d3ced29f16058eb2a8ef432))
* allow sharing dialog to only show data sharing ([56dc592](https://github.com/dhis2/ui/commit/56dc59278808ff31702f11c899d0990d0ec6b50f))
* allow shring disalog to only show data sharing and hide metadata sharing ([ef5d4b4](https://github.com/dhis2/ui/commit/ef5d4b4132d65ebc9c2e6cbebf8ca60e3ca646c1))

## [10.10.2](https://github.com/dhis2/ui/compare/v10.10.1...v10.10.2) (2025-12-17)


### Bug Fixes

* **SimpleSingleSelect:** update TS types, export and docs  ([#1713](https://github.com/dhis2/ui/issues/1713)) ([d3e7ed4](https://github.com/dhis2/ui/commit/d3e7ed4b581e04d4b5f61cbcffaaef4194b6c19b))

## [10.10.1](https://github.com/dhis2/ui/compare/v10.10.0...v10.10.1) (2025-12-16)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([bd30b86](https://github.com/dhis2/ui/commit/bd30b8654ce21c48ca192b8e235ecaf4c8512213))

# [10.10.0](https://github.com/dhis2/ui/compare/v10.9.2...v10.10.0) (2025-12-03)


### Features

* **select accessibility:** add < SimpleSingleSelect/> component ([#1620](https://github.com/dhis2/ui/issues/1620)) ([1edb1fa](https://github.com/dhis2/ui/commit/1edb1fa97a2d77b045d35f24a8937f7b8487c3c6))

## [10.9.2](https://github.com/dhis2/ui/compare/v10.9.1...v10.9.2) (2025-11-11)


### Bug Fixes

* **header-bar:** allow bypassing i18n logic ([#1708](https://github.com/dhis2/ui/issues/1708)) ([34c571c](https://github.com/dhis2/ui/commit/34c571c10ed78bf4803db26ac9ad4f88d61c5a46))

## [10.9.1](https://github.com/dhis2/ui/compare/v10.9.0...v10.9.1) (2025-09-18)


### Bug Fixes

* adjust type definitions to align with prop-types ([#1703](https://github.com/dhis2/ui/issues/1703)) ([a8fbf1d](https://github.com/dhis2/ui/commit/a8fbf1dfc15c9f5433649d76715031b1fb750a74))

# [10.9.0](https://github.com/dhis2/ui/compare/v10.8.2...v10.9.0) (2025-08-22)


### Features

* add program attribute icon size 16 ([#1702](https://github.com/dhis2/ui/issues/1702)) ([30943cf](https://github.com/dhis2/ui/commit/30943cf99477341a5e34da95b4b59bd698bad69d))

## [10.8.2](https://github.com/dhis2/ui/compare/v10.8.1...v10.8.2) (2025-07-29)


### Bug Fixes

* **icons:** add missing exports for icon types ([#1701](https://github.com/dhis2/ui/issues/1701)) ([6e20640](https://github.com/dhis2/ui/commit/6e20640ae8d6e4b631697205cc0e20a6f6bdd8fc))

## [10.8.1](https://github.com/dhis2/ui/compare/v10.8.0...v10.8.1) (2025-07-16)


### Bug Fixes

* add preventUsersFromRemovingMetadataWriteAccess to type def ([#1699](https://github.com/dhis2/ui/issues/1699)) ([e438803](https://github.com/dhis2/ui/commit/e4388036319e45abe90ce1a0e9331c0c42e9064d))

# [10.8.0](https://github.com/dhis2/ui/compare/v10.7.8...v10.8.0) (2025-07-16)


### Features

* sharing dialog prevent users from removing metadata write access [DHIS2-18430] ([#1694](https://github.com/dhis2/ui/issues/1694)) ([a267689](https://github.com/dhis2/ui/commit/a267689b3189c5ca867b126a5d7cd06f853f67c7))

## [10.7.8](https://github.com/dhis2/ui/compare/v10.7.7...v10.7.8) (2025-07-10)


### Bug Fixes

* **transfer:** allow any number for maxSelections prop ([#1698](https://github.com/dhis2/ui/issues/1698)) ([e87eebd](https://github.com/dhis2/ui/commit/e87eebdb5a2fc026fad98603ad48c66efb7cd955))

## [10.7.7](https://github.com/dhis2/ui/compare/v10.7.6...v10.7.7) (2025-07-03)


### Bug Fixes

* **select:** do not block event propagation unless needed ([#1696](https://github.com/dhis2/ui/issues/1696)) ([3dd6679](https://github.com/dhis2/ui/commit/3dd6679d74e0619fe1963ba006ad18a2ea4319c3))

## [10.7.6](https://github.com/dhis2/ui/compare/v10.7.5...v10.7.6) (2025-07-03)


### Bug Fixes

* calendar input onBlur in Safari ([#1697](https://github.com/dhis2/ui/issues/1697)) ([639ba79](https://github.com/dhis2/ui/commit/639ba794d51ddcdebfc6c9985cb562e9c44d736a))

## [10.7.5](https://github.com/dhis2/ui/compare/v10.7.4...v10.7.5) (2025-06-30)


### Bug Fixes

* upgrade react-popper and popperjs core to ensure react 18 compatability ([#1695](https://github.com/dhis2/ui/issues/1695)) ([2418bbc](https://github.com/dhis2/ui/commit/2418bbc0380198f9f5ed2b9c6931af2420421385))

## [10.7.4](https://github.com/dhis2/ui/compare/v10.7.3...v10.7.4) (2025-06-09)


### Bug Fixes

* ensure publishing docs ([#1692](https://github.com/dhis2/ui/issues/1692)) ([4ee19b8](https://github.com/dhis2/ui/commit/4ee19b8b100dff0c9fb445e734ccd6e84b0e7c0c))

## [10.7.3](https://github.com/dhis2/ui/compare/v10.7.2...v10.7.3) (2025-06-09)


### Bug Fixes

* bump multi-calendar-dates ([#1691](https://github.com/dhis2/ui/issues/1691)) ([5ac3347](https://github.com/dhis2/ui/commit/5ac3347c9b10625770394be81654b21ae85f9e1c))

## [10.7.2](https://github.com/dhis2/ui/compare/v10.7.1...v10.7.2) (2025-05-28)


### Bug Fixes

* trigger release ([e417220](https://github.com/dhis2/ui/commit/e41722024d7cec9056606d3f1825797b4fe9880f))

## [10.7.1](https://github.com/dhis2/ui/compare/v10.7.0...v10.7.1) (2025-05-21)


### Bug Fixes

* **header-bar:** profile menu title ([#1686](https://github.com/dhis2/ui/issues/1686)) ([8bc8da0](https://github.com/dhis2/ui/commit/8bc8da0b94d83fe396445290e66ebccd410d8ea5))

# [10.7.0](https://github.com/dhis2/ui/compare/v10.6.0...v10.7.0) (2025-05-19)


### Features

* **button:** add controlled component functionality to SplitButton ([#1685](https://github.com/dhis2/ui/issues/1685)) ([f027b0b](https://github.com/dhis2/ui/commit/f027b0b84bc4d0d5cb5b587d9007629caa768d52))

# [10.6.0](https://github.com/dhis2/ui/compare/v10.5.1...v10.6.0) (2025-05-05)


### Bug Fixes

* **button:** adjust dropdown arrow spacing for small buttons ([d80205a](https://github.com/dhis2/ui/commit/d80205a7414acd3a9e5a76ef8efd66ee4c84393a))
* **calendar:** use popover elevation constant ([1459551](https://github.com/dhis2/ui/commit/14595510ad8c5130029c81b8817db6192f4eb45b))
* **flyoutMenu:** use popover elevation constant ([11451be](https://github.com/dhis2/ui/commit/11451bef9612509055a0416389e966198fb06a28))
* **popover:** use popover elevation constant ([103020b](https://github.com/dhis2/ui/commit/103020b43c8399afaebb80dc1b9e1c0c706a3520))
* **select:** adjust padding and spacing ([67bdd29](https://github.com/dhis2/ui/commit/67bdd2977f4a0d0596f9556fce56ac109e1ae8c9))
* **select:** prevent clear icon from shrinking ([6e6d163](https://github.com/dhis2/ui/commit/6e6d1634b181bd49f845d37ad79e6e842e05ce1d))
* **select:** use popover elevation constant ([e47a530](https://github.com/dhis2/ui/commit/e47a530cae30653f64acafe9a1b3b6f86ebe8be1))
* **translations:** sync translations from transifex (master) ([90bffb1](https://github.com/dhis2/ui/commit/90bffb11b26fb8c172a014fc440d46514d814a02))


### Features

* **constants:** introduce popover elevation constant ([32fdb17](https://github.com/dhis2/ui/commit/32fdb1774124d40a7b358f0b614c51369e5fb762))

## [10.5.1](https://github.com/dhis2/ui/compare/v10.5.0...v10.5.1) (2025-03-18)


### Bug Fixes

* **input:** adjust icon prefix and clear button padding and position ([#1678](https://github.com/dhis2/ui/issues/1678)) ([0b144aa](https://github.com/dhis2/ui/commit/0b144aaa77ec28bda312fa78f86aa1846177e117))

# [10.5.0](https://github.com/dhis2/ui/compare/v10.4.0...v10.5.0) (2025-03-18)


### Features

* add datastore sharing dialog type ([#1677](https://github.com/dhis2/ui/issues/1677)) ([ef61920](https://github.com/dhis2/ui/commit/ef61920e26b9a38a8137619730d2fc2dbb54fbf7))

# [10.4.0](https://github.com/dhis2/ui/compare/v10.3.1...v10.4.0) (2025-03-12)


### Features

* add year month selector to calendar component ([#1663](https://github.com/dhis2/ui/issues/1663)) ([b643b16](https://github.com/dhis2/ui/commit/b643b16cf927bca885d67eb5113639abf71c1ebe))

## [10.3.1](https://github.com/dhis2/ui/compare/v10.3.0...v10.3.1) (2025-03-06)


### Bug Fixes

* **multiSelect:** adjust active item style ([48334db](https://github.com/dhis2/ui/commit/48334dbd7bb0d75b77408653049db8246d38d905))
* **singleSelect:** adjust active item style ([e11ccb6](https://github.com/dhis2/ui/commit/e11ccb64985bccfb396b07e6c8a7c2b9e1908ec7))

# [10.3.0](https://github.com/dhis2/ui/compare/v10.2.0...v10.3.0) (2025-02-26)


### Features

* **sharing-dialog:** allow sharing dashboards without cascading sharing ([#1674](https://github.com/dhis2/ui/issues/1674)) ([18af4f7](https://github.com/dhis2/ui/commit/18af4f7ba560b28fae2366258b17cdb73fab22f8))

# [10.2.0](https://github.com/dhis2/ui/compare/v10.1.13...v10.2.0) (2025-02-24)


### Features

* add dataStore to SharingDialog types ([#1664](https://github.com/dhis2/ui/issues/1664)) ([853f7e4](https://github.com/dhis2/ui/commit/853f7e4f358ae4a95582dd66d58e72c745e69870))

## [10.1.13](https://github.com/dhis2/ui/compare/v10.1.12...v10.1.13) (2025-02-16)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([94b01cc](https://github.com/dhis2/ui/commit/94b01cc3c8916bff26dd3424e09b6ce7aa7e98fa))

## [10.1.12](https://github.com/dhis2/ui/compare/v10.1.11...v10.1.12) (2025-02-09)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([0d45048](https://github.com/dhis2/ui/commit/0d4504855ae5a2e683950c0b62a1e448a9987e44))

## [10.1.11](https://github.com/dhis2/ui/compare/v10.1.10...v10.1.11) (2025-02-04)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([5af9182](https://github.com/dhis2/ui/commit/5af918224eebcf8996200f41e9f024342c8d1535))

## [10.1.10](https://github.com/dhis2/ui/compare/v10.1.9...v10.1.10) (2024-12-22)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([ab8e62e](https://github.com/dhis2/ui/commit/ab8e62ebc248abec13307e39988879c7f926bd76))

## [10.1.9](https://github.com/dhis2/ui/compare/v10.1.8...v10.1.9) (2024-12-18)


### Bug Fixes

* **transfer:** apply margin to first and last items, remove container padding ([7fbb161](https://github.com/dhis2/ui/commit/7fbb161fdffc9a9326e119c83ff4cf90a6f2ebab))
* **transfer:** use dense inputs for filtering ([e62f9e7](https://github.com/dhis2/ui/commit/e62f9e78982f8fa155779f147bea02894d55c5fc))

## [10.1.8](https://github.com/dhis2/ui/compare/v10.1.7...v10.1.8) (2024-12-08)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([7c24711](https://github.com/dhis2/ui/commit/7c24711ca2e07198fa513debf6792710b9034efb))

## [10.1.7](https://github.com/dhis2/ui/compare/v10.1.6...v10.1.7) (2024-12-05)


### Bug Fixes

* **deps:** remove testing-library from selector-bar prod deps ([#1648](https://github.com/dhis2/ui/issues/1648)) ([e8ea894](https://github.com/dhis2/ui/commit/e8ea894eb57d394b5d819e78f8b6700fc5b37205))

## [10.1.6](https://github.com/dhis2/ui/compare/v10.1.5...v10.1.6) (2024-12-03)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([6377b62](https://github.com/dhis2/ui/commit/6377b62bdfef810bb39b26c6dcd3d663d8da149b))

## [10.1.5](https://github.com/dhis2/ui/compare/v10.1.4...v10.1.5) (2024-12-02)


### Bug Fixes

* **types:** fix missing width type for input ([#1644](https://github.com/dhis2/ui/issues/1644)) ([15fa0f9](https://github.com/dhis2/ui/commit/15fa0f96528b74d568d05d374a2dfac7f6ba309a))

## [10.1.4](https://github.com/dhis2/ui/compare/v10.1.3...v10.1.4) (2024-11-28)


### Bug Fixes

* use flexbox instead of font-size to ensure the icon is centered ([#1643](https://github.com/dhis2/ui/issues/1643)) ([939f5fa](https://github.com/dhis2/ui/commit/939f5fad0861570ec0003dd893dc2bc28d4258e6))

## [10.1.3](https://github.com/dhis2/ui/compare/v10.1.2...v10.1.3) (2024-11-26)


### Bug Fixes

* add format only to calendar input and not for calendar types ([741fb6c](https://github.com/dhis2/ui/commit/741fb6c84f0ce29ae6a53729cf52a3c05750f80a))
* add format to calendar input props ([bbfbb56](https://github.com/dhis2/ui/commit/bbfbb561ffd9288eccbe37b66b5849c32a0694c0))

## [10.1.2](https://github.com/dhis2/ui/compare/v10.1.1...v10.1.2) (2024-11-26)


### Bug Fixes

* prevent prop-types error by making tabIndex an optional prop ([#1640](https://github.com/dhis2/ui/issues/1640)) ([b57b81c](https://github.com/dhis2/ui/commit/b57b81c190fe874a3318e45aac091b7a1418bd76))

## [10.1.1](https://github.com/dhis2/ui/compare/v10.1.0...v10.1.1) (2024-11-26)


### Bug Fixes

* **menu-item:** tweak active and focused styles ([#1639](https://github.com/dhis2/ui/issues/1639)) ([e6bf884](https://github.com/dhis2/ui/commit/e6bf8842622f2fc32692610877200a978c2ccd8d))

# [10.1.0](https://github.com/dhis2/ui/compare/v10.0.4...v10.1.0) (2024-11-25)


### Features

* **menu-item:** add ariaLabel prop to use if label prop is not a string ([#1638](https://github.com/dhis2/ui/issues/1638)) ([2c1c065](https://github.com/dhis2/ui/commit/2c1c065548841674cea1b6c3abf4da2e01de9083))

## [10.0.4](https://github.com/dhis2/ui/compare/v10.0.3...v10.0.4) (2024-11-25)


### Bug Fixes

* remove redundant wrapper object from onfocus and onblur callbacks ([#1637](https://github.com/dhis2/ui/issues/1637)) ([d259c09](https://github.com/dhis2/ui/commit/d259c097c70fd82568d28142162324c83706005d))

## [10.0.3](https://github.com/dhis2/ui/compare/v10.0.2...v10.0.3) (2024-11-25)


### Bug Fixes

* **calendar:** prevent handleBlur triggering on empty input focus ([#1636](https://github.com/dhis2/ui/issues/1636)) ([32b57bc](https://github.com/dhis2/ui/commit/32b57bc5b33f9c0380ec8d611b0d506b73b845fc))

## [10.0.2](https://github.com/dhis2/ui/compare/v10.0.1...v10.0.2) (2024-11-24)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([595cfba](https://github.com/dhis2/ui/commit/595cfba9ba2ff8784dc178b68d7797103002eee4))

## [10.0.1](https://github.com/dhis2/ui/compare/v10.0.0...v10.0.1) (2024-11-21)


### Bug Fixes

* bump multi-calendar library ([5c21525](https://github.com/dhis2/ui/commit/5c215253ba1131e68114558c1f3945453e96633b))

# [10.0.0](https://github.com/dhis2/ui/compare/v9.15.0...v10.0.0) (2024-11-21)


### Bug Fixes

* update calendar tests for react 18 ([98831a7](https://github.com/dhis2/ui/commit/98831a7ab25b43d3c9424b6e8fbca93b6009cb26))
* update testing-library for selector-bar ([893024d](https://github.com/dhis2/ui/commit/893024db1666610ffc0d6321ae8531f407e7da5e))
* **calendar:** fix minor type issues ([#1588](https://github.com/dhis2/ui/issues/1588)) ([21e60a6](https://github.com/dhis2/ui/commit/21e60a6a275ab5cc4a1048e4dfb53183a4f92bd3))
* **calendar:** stop extra call to validation when choosing from picker ([#1623](https://github.com/dhis2/ui/issues/1623)) ([a1786d5](https://github.com/dhis2/ui/commit/a1786d593f9c3f2cac79dc6f657fa65c71d57690))
* **calendar-input:** trigger onFocus if passed ([#1622](https://github.com/dhis2/ui/issues/1622)) ([293505d](https://github.com/dhis2/ui/commit/293505d6376c57a4cef453096b791137c619ca7e))
* bump multi calendar library version in calendar ([#1566](https://github.com/dhis2/ui/issues/1566)) ([d205016](https://github.com/dhis2/ui/commit/d205016ae9f51eb286007762d99549325199cedc))
* bump multi calendar library version in calendar component  ([#1576](https://github.com/dhis2/ui/issues/1576)) ([5f2b13d](https://github.com/dhis2/ui/commit/5f2b13dc3abfd2396c83c39fb399d3c7e0d1dffe))
* bump multi-calendar library ([#1615](https://github.com/dhis2/ui/issues/1615)) ([238de1f](https://github.com/dhis2/ui/commit/238de1f30e4b7bbfe40127ed35e9661ff1543a26))
* bump multi-calendar library ([#1618](https://github.com/dhis2/ui/issues/1618)) ([769c7ae](https://github.com/dhis2/ui/commit/769c7aee5fee159d9eb8eb67cb869ee87367f7fd))
* clear button and arrow alignment issues ([#1609](https://github.com/dhis2/ui/issues/1609)) ([ba0b657](https://github.com/dhis2/ui/commit/ba0b657a798c8f538ee025144d579d862bbd583a))
* stories for calendar validation ([#1616](https://github.com/dhis2/ui/issues/1616)) ([c00a2d6](https://github.com/dhis2/ui/commit/c00a2d62b85c686acb4fc0ad6aea39d839940ee9))
* update multi-calendar library ([6aa01cc](https://github.com/dhis2/ui/commit/6aa01cc9fd0cde91fd8d20716b132fe6518476e9))
* update yarn.lock after deduping ([5c24b02](https://github.com/dhis2/ui/commit/5c24b02782c2e9c530ec857669ba51ff3e5f3768))


### Features

* add aria attributes to loaders ([#1449](https://github.com/dhis2/ui/issues/1449)) ([2832584](https://github.com/dhis2/ui/commit/28325848aac6e1c5244b7a48ed5d8951a0cfa1d3))
* calendar input to work with react final form ([827c3f8](https://github.com/dhis2/ui/commit/827c3f853d24d08b9d1952c72149fc3359ffc34a))
* memorize calendar container component to improve perfromance ([#1575](https://github.com/dhis2/ui/issues/1575)) ([0d00a19](https://github.com/dhis2/ui/commit/0d00a19663147b24acc0513aa8958d630ffed94c))
* merge branch master into branch ([0577074](https://github.com/dhis2/ui/commit/05770745cbe17b8b059162d19fd66cb73eb7dad6))
* merge master into alpha ([7afecf9](https://github.com/dhis2/ui/commit/7afecf9121d573bc96f58f8bb89215440036c970))
* splitButton accessibility improvements ([#1458](https://github.com/dhis2/ui/issues/1458)) ([51a1b14](https://github.com/dhis2/ui/commit/51a1b149ae720703339dc36edc88de70c6798bf8))
* support editable input | min & max dates | dd-mm-yyyy format in CalendarInput ([#1504](https://github.com/dhis2/ui/issues/1504)) ([99a78f5](https://github.com/dhis2/ui/commit/99a78f5caec83529af26a11a2dd4d93fface30b4))
* use alpha of multi calendar library ([0c6b966](https://github.com/dhis2/ui/commit/0c6b966fca18912e88a13c6822ec68b46208e99a))
* verify date input only on blur on calendar input, close calendar popup on blur as well ([d8b0d1c](https://github.com/dhis2/ui/commit/d8b0d1cd2fd93a88413f0f73ad216783e6dd3ff7))
* **tooltip:** accessibility improvements for tooltip ([#1463](https://github.com/dhis2/ui/issues/1463)) ([f11eabb](https://github.com/dhis2/ui/commit/f11eabb87309efdb6e1d961a461002cdc76664b1))


### Reverts

* Revert "feat(selectionBar): accessibility improvements for SelectionBar (#1475)" ([54498fb](https://github.com/dhis2/ui/commit/54498fbdd8cec448c891855b72691d5613c83a47)), closes [#1475](https://github.com/dhis2/ui/issues/1475)


### BREAKING CHANGES

* multi-calendar hook no longer returns Temporal date

* fix: failing test

# [10.0.0-alpha.8](https://github.com/dhis2/ui/compare/v10.0.0-alpha.7...v10.0.0-alpha.8) (2024-11-21)


### Bug Fixes

* peer dependency issue with npm publish ([#1628](https://github.com/dhis2/ui/issues/1628)) ([1319654](https://github.com/dhis2/ui/commit/13196549eb2450d33d3debcbfa68d0321f8c6358))
* update calendar tests for react 18 ([98831a7](https://github.com/dhis2/ui/commit/98831a7ab25b43d3c9424b6e8fbca93b6009cb26))
* update testing-library for selector-bar ([893024d](https://github.com/dhis2/ui/commit/893024db1666610ffc0d6321ae8531f407e7da5e))
* **translations:** sync translations from transifex (master) ([d89ce94](https://github.com/dhis2/ui/commit/d89ce946b7145851a5c39ede8a4cbbaaa60411ca))
* **translations:** sync translations from transifex (master) ([7f22330](https://github.com/dhis2/ui/commit/7f22330ddfd1af2ac6e0199f4df78abf695200a2))


### Features

* add data sharing to sharing dialog [LIBS-677] ([#1629](https://github.com/dhis2/ui/issues/1629)) ([7e15c7f](https://github.com/dhis2/ui/commit/7e15c7f19becf6fc6657270a3f1ef94d8a48f048))
* make input field clearable and add prefix icon ([#1619](https://github.com/dhis2/ui/issues/1619)) ([7f87fb4](https://github.com/dhis2/ui/commit/7f87fb4ece42e1ba63143369dcefa1c33c65040f))
* update react peer dependency to react@18 ([#1624](https://github.com/dhis2/ui/issues/1624)) ([5d3c2a4](https://github.com/dhis2/ui/commit/5d3c2a4f6fc4683354a5af3d8ec2f8bfd88169f5))

# [10.0.0-alpha.7](https://github.com/dhis2/ui/compare/v10.0.0-alpha.6...v10.0.0-alpha.7) (2024-11-14)


### Bug Fixes

* **sharing-dialog:** add 'route' to SharingType type ([#1617](https://github.com/dhis2/ui/issues/1617)) ([1d9664a](https://github.com/dhis2/ui/commit/1d9664a80410f8ea6a8a4a4a7c3f6acc36a74587))
* revert "fix: select-field not showing in correct place" ([#1614](https://github.com/dhis2/ui/issues/1614)) ([c83de6b](https://github.com/dhis2/ui/commit/c83de6b0a8993ac16a87a3351ec96ff1aa43151b))
* **translations:** sync translations from transifex (master) ([491bf04](https://github.com/dhis2/ui/commit/491bf0477e8990e591b32ebfb32e6837f5e563b3))
* update default props to JS default params ([#1598](https://github.com/dhis2/ui/issues/1598)) ([20e343f](https://github.com/dhis2/ui/commit/20e343fc9e34570dcd8678ddb449d48c5b62a140))


### Features

* merge branch master into branch ([0577074](https://github.com/dhis2/ui/commit/05770745cbe17b8b059162d19fd66cb73eb7dad6))
* **icons:** add link-off icons ([e72be1e](https://github.com/dhis2/ui/commit/e72be1ec672fd16072a33ec057ccc3413713abeb))

# [9.12.0](https://github.com/dhis2/ui/compare/v9.11.8...v9.12.0) (2024-10-29)


### Features

* **icons:** add link-off icons ([e72be1e](https://github.com/dhis2/ui/commit/e72be1ec672fd16072a33ec057ccc3413713abeb))

## [9.11.8](https://github.com/dhis2/ui/compare/v9.11.7...v9.11.8) (2024-10-15)


### Bug Fixes

* **sharing-dialog:** add 'route' to SharingType type ([#1617](https://github.com/dhis2/ui/issues/1617)) ([1d9664a](https://github.com/dhis2/ui/commit/1d9664a80410f8ea6a8a4a4a7c3f6acc36a74587))

## [9.11.7](https://github.com/dhis2/ui/compare/v9.11.6...v9.11.7) (2024-10-01)


### Bug Fixes

* revert "fix: select-field not showing in correct place" ([#1614](https://github.com/dhis2/ui/issues/1614)) ([c83de6b](https://github.com/dhis2/ui/commit/c83de6b0a8993ac16a87a3351ec96ff1aa43151b))

## [9.11.6](https://github.com/dhis2/ui/compare/v9.11.5...v9.11.6) (2024-09-29)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([491bf04](https://github.com/dhis2/ui/commit/491bf0477e8990e591b32ebfb32e6837f5e563b3))

## [9.11.5](https://github.com/dhis2/ui/compare/v9.11.4...v9.11.5) (2024-09-26)


### Bug Fixes

* update default props to JS default params ([#1598](https://github.com/dhis2/ui/issues/1598)) ([20e343f](https://github.com/dhis2/ui/commit/20e343fc9e34570dcd8678ddb449d48c5b62a140))

# [10.0.0-alpha.6](https://github.com/dhis2/ui/compare/v10.0.0-alpha.5...v10.0.0-alpha.6) (2024-10-29)


### Bug Fixes

* **calendar:** stop extra call to validation when choosing from picker ([#1623](https://github.com/dhis2/ui/issues/1623)) ([a1786d5](https://github.com/dhis2/ui/commit/a1786d593f9c3f2cac79dc6f657fa65c71d57690))

# [10.0.0-alpha.5](https://github.com/dhis2/ui/compare/v10.0.0-alpha.4...v10.0.0-alpha.5) (2024-10-21)


### Bug Fixes

* **calendar-input:** trigger onFocus if passed ([#1622](https://github.com/dhis2/ui/issues/1622)) ([293505d](https://github.com/dhis2/ui/commit/293505d6376c57a4cef453096b791137c619ca7e))

# [10.0.0-alpha.4](https://github.com/dhis2/ui/compare/v10.0.0-alpha.3...v10.0.0-alpha.4) (2024-10-11)


### Bug Fixes

* bump multi-calendar library ([#1618](https://github.com/dhis2/ui/issues/1618)) ([769c7ae](https://github.com/dhis2/ui/commit/769c7aee5fee159d9eb8eb67cb869ee87367f7fd))

# [10.0.0-alpha.3](https://github.com/dhis2/ui/compare/v10.0.0-alpha.2...v10.0.0-alpha.3) (2024-10-09)


### Bug Fixes

* **calendar:** fix minor type issues ([#1588](https://github.com/dhis2/ui/issues/1588)) ([21e60a6](https://github.com/dhis2/ui/commit/21e60a6a275ab5cc4a1048e4dfb53183a4f92bd3))

# [10.0.0-alpha.2](https://github.com/dhis2/ui/compare/v10.0.0-alpha.1...v10.0.0-alpha.2) (2024-10-07)


### Bug Fixes

* stories for calendar validation ([#1616](https://github.com/dhis2/ui/issues/1616)) ([c00a2d6](https://github.com/dhis2/ui/commit/c00a2d62b85c686acb4fc0ad6aea39d839940ee9))

# [10.0.0-alpha.1](https://github.com/dhis2/ui/compare/v9.12.0-alpha.4...v10.0.0-alpha.1) (2024-10-04)


### Bug Fixes

* bump multi-calendar library ([#1615](https://github.com/dhis2/ui/issues/1615)) ([238de1f](https://github.com/dhis2/ui/commit/238de1f30e4b7bbfe40127ed35e9661ff1543a26))


### BREAKING CHANGES

* multi-calendar hook no longer returns Temporal date

* fix: failing test

# [9.12.0-alpha.4](https://github.com/dhis2/ui/compare/v9.12.0-alpha.3...v9.12.0-alpha.4) (2024-09-27)


### Bug Fixes

* clear button and arrow alignment issues ([#1609](https://github.com/dhis2/ui/issues/1609)) ([ba0b657](https://github.com/dhis2/ui/commit/ba0b657a798c8f538ee025144d579d862bbd583a))

# [9.12.0-alpha.3](https://github.com/dhis2/ui/compare/v9.12.0-alpha.2...v9.12.0-alpha.3) (2024-09-26)


### Features

* calendar input to work with react final form ([827c3f8](https://github.com/dhis2/ui/commit/827c3f853d24d08b9d1952c72149fc3359ffc34a))

# [9.12.0-alpha.2](https://github.com/dhis2/ui/compare/v9.12.0-alpha.1...v9.12.0-alpha.2) (2024-09-24)


### Bug Fixes

* update multi-calendar library ([6aa01cc](https://github.com/dhis2/ui/commit/6aa01cc9fd0cde91fd8d20716b132fe6518476e9))

# [9.12.0-alpha.1](https://github.com/dhis2/ui/compare/v9.11.4...v9.12.0-alpha.1) (2024-09-23)


### Bug Fixes

* bump multi calendar library version in calendar ([#1566](https://github.com/dhis2/ui/issues/1566)) ([d205016](https://github.com/dhis2/ui/commit/d205016ae9f51eb286007762d99549325199cedc))
* bump multi calendar library version in calendar component  ([#1576](https://github.com/dhis2/ui/issues/1576)) ([5f2b13d](https://github.com/dhis2/ui/commit/5f2b13dc3abfd2396c83c39fb399d3c7e0d1dffe))
* update yarn.lock after deduping ([5c24b02](https://github.com/dhis2/ui/commit/5c24b02782c2e9c530ec857669ba51ff3e5f3768))


### Features

* add aria attributes to loaders ([#1449](https://github.com/dhis2/ui/issues/1449)) ([2832584](https://github.com/dhis2/ui/commit/28325848aac6e1c5244b7a48ed5d8951a0cfa1d3))
* memorize calendar container component to improve perfromance ([#1575](https://github.com/dhis2/ui/issues/1575)) ([0d00a19](https://github.com/dhis2/ui/commit/0d00a19663147b24acc0513aa8958d630ffed94c))
* merge master into alpha ([7afecf9](https://github.com/dhis2/ui/commit/7afecf9121d573bc96f58f8bb89215440036c970))
* splitButton accessibility improvements ([#1458](https://github.com/dhis2/ui/issues/1458)) ([51a1b14](https://github.com/dhis2/ui/commit/51a1b149ae720703339dc36edc88de70c6798bf8))
* support editable input | min & max dates | dd-mm-yyyy format in CalendarInput ([#1504](https://github.com/dhis2/ui/issues/1504)) ([99a78f5](https://github.com/dhis2/ui/commit/99a78f5caec83529af26a11a2dd4d93fface30b4))
* use alpha of multi calendar library ([0c6b966](https://github.com/dhis2/ui/commit/0c6b966fca18912e88a13c6822ec68b46208e99a))
* verify date input only on blur on calendar input, close calendar popup on blur as well ([d8b0d1c](https://github.com/dhis2/ui/commit/d8b0d1cd2fd93a88413f0f73ad216783e6dd3ff7))
* **tooltip:** accessibility improvements for tooltip ([#1463](https://github.com/dhis2/ui/issues/1463)) ([f11eabb](https://github.com/dhis2/ui/commit/f11eabb87309efdb6e1d961a461002cdc76664b1))


### Reverts

* Revert "feat(selectionBar): accessibility improvements for SelectionBar (#1475)" ([54498fb](https://github.com/dhis2/ui/commit/54498fbdd8cec448c891855b72691d5613c83a47)), closes [#1475](https://github.com/dhis2/ui/issues/1475)

## [9.11.4](https://github.com/dhis2/ui/compare/v9.11.3...v9.11.4) (2024-09-10)


### Bug Fixes

* circular dependency in input-field ([#1590](https://github.com/dhis2/ui/issues/1590)) ([bcd0f41](https://github.com/dhis2/ui/commit/bcd0f41f3ba583c5ce23af316a61709e4f90b93a))

## [9.11.3](https://github.com/dhis2/ui/compare/v9.11.2...v9.11.3) (2024-08-21)


### Bug Fixes

* select-field not showing in correct place ([#1400](https://github.com/dhis2/ui/issues/1400)) ([d97d640](https://github.com/dhis2/ui/commit/d97d640f92c1c42dbc92e46771b6a58870add895))

## [9.11.2](https://github.com/dhis2/ui/compare/v9.11.1...v9.11.2) (2024-08-18)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([2f82be2](https://github.com/dhis2/ui/commit/2f82be21006c25b40b3d4e29f479a2c7ee0bd2fa))
* **translations:** sync translations from transifex (master) ([e8b0559](https://github.com/dhis2/ui/commit/e8b05595730f02fdf58e12eb58daf346fc66ffd8))

## [9.11.1](https://github.com/dhis2/ui/compare/v9.11.0...v9.11.1) (2024-08-08)


### Bug Fixes

* fix publishing to npm ([#1577](https://github.com/dhis2/ui/issues/1577)) ([1889a7b](https://github.com/dhis2/ui/commit/1889a7baf0ad1b6709272be61094da80cad65fe1))
* get rid of storybook references in docs ([1904b17](https://github.com/dhis2/ui/commit/1904b172bfde066a17a0edf82c196959ba35c8bb))
* get storybook 8 working ([8c6be62](https://github.com/dhis2/ui/commit/8c6be62c2df9261109df12e51c7dc2339b59eedf))
* issue with production build not loading some dependent modules ([5060c61](https://github.com/dhis2/ui/commit/5060c6143e3788895ab4282ba7dc84283d62bae8))
* pin react version in resolution ([#1573](https://github.com/dhis2/ui/issues/1573)) ([46cdd79](https://github.com/dhis2/ui/commit/46cdd79c27b28d69eb8e5d72a6946376961ba670))
* resolve react version ([#1567](https://github.com/dhis2/ui/issues/1567)) ([c18a73d](https://github.com/dhis2/ui/commit/c18a73d71a1a59e4229adae2f964e06041eaab8b))
* **calendar:** pin temporal dependency to version 0.4.3 due to breaking changes ([3b5a586](https://github.com/dhis2/ui/commit/3b5a58614eb6992469d5c5d74aa19aa225fb2b1c))

# [9.11.0](https://github.com/dhis2/ui/compare/v9.10.3...v9.11.0) (2024-07-29)


### Features

* implement accessible flyout menu and handle submenus ([#1495](https://github.com/dhis2/ui/issues/1495)) ([73d1f7e](https://github.com/dhis2/ui/commit/73d1f7e062ad393a156b3b439b590c5927f0fc9d))

## [9.10.3](https://github.com/dhis2/ui/compare/v9.10.2...v9.10.3) (2024-07-24)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([b7d3ec6](https://github.com/dhis2/ui/commit/b7d3ec6a91d7fd54c9220364c678f71c9daa14eb))

## [9.10.2](https://github.com/dhis2/ui/compare/v9.10.1...v9.10.2) (2024-07-15)


### Bug Fixes

* **icon types:** export IconSubtract16 & IconSubtract24 ([5237c66](https://github.com/dhis2/ui/commit/5237c66ffa372ca79eb28c55369cefc7d4eab327))
* **menu item types:** make suffix prop optional ([c059fde](https://github.com/dhis2/ui/commit/c059fde8e511c21c8540a418833a98b2f868eb6e))
* **modal types:** accept ReactNodes as children ([bc59cf7](https://github.com/dhis2/ui/commit/bc59cf769d24ac66061b78424db0732f164ce387))
* **tag types:** accept ReactNodes as children ([c093a14](https://github.com/dhis2/ui/commit/c093a14988da636a88bc9ce2c5e7589a5a7e8f80))

## [9.10.1](https://github.com/dhis2/ui/compare/v9.10.0...v9.10.1) (2024-07-04)


### Bug Fixes

* **selectorbar:** handle components other than SelectorBarItem correctly as children ([#1534](https://github.com/dhis2/ui/issues/1534)) ([7c78ac7](https://github.com/dhis2/ui/commit/7c78ac729b763e1c230d50828cc2728f0ed360e7))
* do not hijack input when inside a menu ([#1551](https://github.com/dhis2/ui/issues/1551)) ([7a27d3d](https://github.com/dhis2/ui/commit/7a27d3df5e4812ee01a3c2a9b1d69a3bab1ce96e))

# [9.10.0](https://github.com/dhis2/ui/compare/v9.9.1...v9.10.0) (2024-07-03)


### Features

* **menu:** memoise menu's childrenToRender function and add valid role checks ([#1539](https://github.com/dhis2/ui/issues/1539)) ([bddbdae](https://github.com/dhis2/ui/commit/bddbdaeb63180b80a4352a256e7916ab75f633e9))
* **TabBar:** accessibility improvements for TabBar & Tab ([#1468](https://github.com/dhis2/ui/issues/1468)) ([b095f5a](https://github.com/dhis2/ui/commit/b095f5a90688b7e95338622137c71b2305fd9fe7))

## [9.9.1](https://github.com/dhis2/ui/compare/v9.9.0...v9.9.1) (2024-07-02)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([#1532](https://github.com/dhis2/ui/issues/1532)) ([bb15173](https://github.com/dhis2/ui/commit/bb151732970dee94d0431d379373fbb369776346))

# [9.9.0](https://github.com/dhis2/ui/compare/v9.8.10...v9.9.0) (2024-07-02)


### Features

* **menu:** add aria-attributes and roles to menu and its components ([#1514](https://github.com/dhis2/ui/issues/1514)) ([54b816c](https://github.com/dhis2/ui/commit/54b816c8ac28ef74ac628130994c9c8fadf9d178))
* **menu:** add keyboard accessibility to menus ([#1533](https://github.com/dhis2/ui/issues/1533)) ([235a71e](https://github.com/dhis2/ui/commit/235a71e92d41c35b84e61407adfbfa53b3513d4e))

## [9.8.10](https://github.com/dhis2/ui/compare/v9.8.9...v9.8.10) (2024-07-01)


### Bug Fixes

* **LIBS-629:** bump library to use Nepali script when 'ne' locale passed ([6546572](https://github.com/dhis2/ui/commit/6546572ea30d8faed53728cb8b005da0445326d4))

## [9.8.9](https://github.com/dhis2/ui/compare/v9.8.8...v9.8.9) (2024-06-20)


### Bug Fixes

* update @dhis2/multi-calendar-dates ([#1525](https://github.com/dhis2/ui/issues/1525)) ([cf5d39d](https://github.com/dhis2/ui/commit/cf5d39d2b9898958e6e3c359d1062f16b2011778))

## [9.8.8](https://github.com/dhis2/ui/compare/v9.8.7...v9.8.8) (2024-06-20)


### Bug Fixes

* i18n wrap pick a date ([#1531](https://github.com/dhis2/ui/issues/1531)) ([4e4a43d](https://github.com/dhis2/ui/commit/4e4a43db24342300c4db94ac497d1a381c50dab2))

## [9.8.7](https://github.com/dhis2/ui/compare/v9.8.6...v9.8.7) (2024-06-20)


### Bug Fixes

* **split-button:** stop swallowing key down events ([22d43bc](https://github.com/dhis2/ui/commit/22d43bc54ee5be5fc6b17400ac7b4a518051dfe7))

## [9.8.6](https://github.com/dhis2/ui/compare/v9.8.5...v9.8.6) (2024-06-20)


### Bug Fixes

* add aggregate data exchange to sharing dialog type prop's type ([d3b5486](https://github.com/dhis2/ui/commit/d3b54860337913be53ed25cbb72a0710787fdd28))
* add all possible sharing dialog type prop's types ([43210cb](https://github.com/dhis2/ui/commit/43210cb1f7df6e903f86ad8f5a4d93471704a28b))
* restrict dialog types to only sharable and restrict type of sharing type ([1748809](https://github.com/dhis2/ui/commit/1748809b093ebefefc01db2e4054d61b039fcd52))

## [9.8.5](https://github.com/dhis2/ui/compare/v9.8.4...v9.8.5) (2024-06-19)


### Bug Fixes

* **modal:** dont swallow keyDown events ([d4a0c44](https://github.com/dhis2/ui/commit/d4a0c44bcd3892f46510eae0c16c977681f8069f))

## [9.8.4](https://github.com/dhis2/ui/compare/v9.8.3...v9.8.4) (2024-06-19)


### Bug Fixes

* **drop-down:** dont swallow keyDown events unless its esc and open ([#1529](https://github.com/dhis2/ui/issues/1529)) ([bdb8eff](https://github.com/dhis2/ui/commit/bdb8eff1c34f1352ce27130584bcf2f442b9e6d5))

## [9.8.3](https://github.com/dhis2/ui/compare/v9.8.2...v9.8.3) (2024-06-16)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([5f7f65a](https://github.com/dhis2/ui/commit/5f7f65a01bb0819a5794e1ce10550b283a9b3c0e))

## [9.8.2](https://github.com/dhis2/ui/compare/v9.8.1...v9.8.2) (2024-06-14)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([0dfb475](https://github.com/dhis2/ui/commit/0dfb4754c0d0d13f54a499b7a589633b877fe2a7))

## [9.8.1](https://github.com/dhis2/ui/compare/v9.8.0...v9.8.1) (2024-06-09)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([ca3f6bf](https://github.com/dhis2/ui/commit/ca3f6bf6f46d1fcac88eafe2a62e80d03861b693))

# [9.8.0](https://github.com/dhis2/ui/compare/v9.7.0...v9.8.0) (2024-06-06)


### Features

* add data test prop to sharing dialog ([5a1d81d](https://github.com/dhis2/ui/commit/5a1d81d769e48487c922fb3bc6e12b31f58cdd9a))

# [9.7.0](https://github.com/dhis2/ui/compare/v9.6.0...v9.7.0) (2024-06-03)


### Bug Fixes

* **Tooltip:** add missing tabIndex ([389e61a](https://github.com/dhis2/ui/commit/389e61aa40f46180045005be09ef295adfae65e7))


### Features

* splitButton accessibility improvements ([#1458](https://github.com/dhis2/ui/issues/1458)) ([8370915](https://github.com/dhis2/ui/commit/8370915eb91252a501ef6c1acb6ed40a26160b5a))
* **tooltip:** accessibility improvements for tooltip ([#1463](https://github.com/dhis2/ui/issues/1463)) ([9afcfdf](https://github.com/dhis2/ui/commit/9afcfdf4b6b13e927351364d29d63a774bb1cfa1))
* add aria attributes to loaders ([#1449](https://github.com/dhis2/ui/issues/1449)) ([aaa60fb](https://github.com/dhis2/ui/commit/aaa60fbd5b4d83f5ede5d3f98db182099af49134))
* add optional aria-label prop to switch component ([bf9927a](https://github.com/dhis2/ui/commit/bf9927a204d56e688ee64cbff021e249f7f94b5e))

# [9.6.0](https://github.com/dhis2/ui/compare/v9.5.0...v9.6.0) (2024-06-03)


### Features

* accessibility on dropdown button ([#1460](https://github.com/dhis2/ui/issues/1460)) ([51750ea](https://github.com/dhis2/ui/commit/51750ea88450d587066127d0bf7592494234bca4))
* **selectionBar:** accessibility improvements for SelectionBar ([#1475](https://github.com/dhis2/ui/issues/1475)) ([b43882c](https://github.com/dhis2/ui/commit/b43882c93e7c4dc0b514560f2a1ee37bb2bad72f))

# [9.5.0](https://github.com/dhis2/ui/compare/v9.4.9...v9.5.0) (2024-05-29)


### Features

* **FileListItem:** accessibility improvements for FileListItem ([#1474](https://github.com/dhis2/ui/issues/1474)) ([b5d5e2d](https://github.com/dhis2/ui/commit/b5d5e2d5b050206ff66da4b0864912ac1f517ede))

## [9.4.9](https://github.com/dhis2/ui/compare/v9.4.8...v9.4.9) (2024-05-27)


### Bug Fixes

* **button:** fix prop types for button ([9e9ba33](https://github.com/dhis2/ui/commit/9e9ba33c5dffd7490b72eaa77f65d565b4ef42ba))
* **types:** update button props to follow best practices ([9c9ff02](https://github.com/dhis2/ui/commit/9c9ff02bfb2b52b842f7ce0d6050342063fd6d3f))

## [9.4.8](https://github.com/dhis2/ui/compare/v9.4.7...v9.4.8) (2024-05-26)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([b84d585](https://github.com/dhis2/ui/commit/b84d58557e13f122dce7c65fc52e1a5017012e93))

## [9.4.7](https://github.com/dhis2/ui/compare/v9.4.6...v9.4.7) (2024-05-19)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([157bc54](https://github.com/dhis2/ui/commit/157bc54f4c755fc5de5b22426cf0f3e4efed3d86))

## [9.4.6](https://github.com/dhis2/ui/compare/v9.4.5...v9.4.6) (2024-05-10)


### Bug Fixes

* li key to be unique ([7de6dc5](https://github.com/dhis2/ui/commit/7de6dc5b805abee8f3ff8538ba5f0414e8240802))

## [9.4.5](https://github.com/dhis2/ui/compare/v9.4.4...v9.4.5) (2024-05-10)


### Bug Fixes

* upgrade @dhis2/cypress-commands and @dhis2/cypress-plugins to 10.0.5 ([c7bcc68](https://github.com/dhis2/ui/commit/c7bcc68a5d9496a53f7e8933d1f48699f403a8cb))
* use npm version 6 for semantic release action in publish step ([#1499](https://github.com/dhis2/ui/issues/1499)) ([4d4fb40](https://github.com/dhis2/ui/commit/4d4fb40afd945ad3f78c943e24c3ed702cd4ce31))
* **translations:** sync translations from transifex (master) ([0bf3520](https://github.com/dhis2/ui/commit/0bf352080cbd58c292325c1adf1c4cb6e840423f))

## [9.4.4](https://github.com/dhis2/ui/compare/v9.4.3...v9.4.4) (2024-04-09)


### Bug Fixes

* **deps:** upgrade @dhis2/multi-calendar-dates for relaxed peer deps fix ([#1472](https://github.com/dhis2/ui/issues/1472)) ([5d743fc](https://github.com/dhis2/ui/commit/5d743fccc2f68a8e5a5078b02aa25e6c679772be))

## [9.4.3](https://github.com/dhis2/ui/compare/v9.4.2...v9.4.3) (2024-03-19)


### Bug Fixes

* **select:** adjust clear button ([367f04c](https://github.com/dhis2/ui/commit/367f04c8d89d6eda101647b18c6f2a4fc30979ad))

## [9.4.2](https://github.com/dhis2/ui/compare/v9.4.1...v9.4.2) (2024-03-07)


### Bug Fixes

* force a new release ([ba66677](https://github.com/dhis2/ui/commit/ba666771c5efec00626ad91294ae1bc303cee7c8))

## [9.4.1](https://github.com/dhis2/ui/compare/v9.4.0...v9.4.1) (2024-02-28)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([4091c9d](https://github.com/dhis2/ui/commit/4091c9d489724424f9581a600374da6d71939f33))

# [9.4.0](https://github.com/dhis2/ui/compare/v9.3.0...v9.4.0) (2024-02-16)


### Features

* add rtl support for ui components ([#1452](https://github.com/dhis2/ui/issues/1452)) ([19bffac](https://github.com/dhis2/ui/commit/19bffacafb1f6963a648736e165e82757705fbad))

# [9.4.0-alpha.2](https://github.com/dhis2/ui/compare/v9.4.0-alpha.1...v9.4.0-alpha.2) (2024-02-16)


### Bug Fixes

* clean up from pr review ([#1456](https://github.com/dhis2/ui/issues/1456)) ([ced3e26](https://github.com/dhis2/ui/commit/ced3e26c90b586995706cfe14f5beda215e58f57))

# [9.4.0-alpha.1](https://github.com/dhis2/ui/compare/v9.3.0...v9.4.0-alpha.1) (2024-02-14)


### Bug Fixes

* rtl cleanup ([#1450](https://github.com/dhis2/ui/issues/1450)) ([5f6761f](https://github.com/dhis2/ui/commit/5f6761f8b6154dc9d9b44b226d3562f4035cf536))


### Features

* rtl support for components [LIBS-525] ([#1448](https://github.com/dhis2/ui/issues/1448)) ([d8b5fec](https://github.com/dhis2/ui/commit/d8b5feccd4b20aa17c10f6fa9315e40daa03902a))

# [9.3.0](https://github.com/dhis2/ui/compare/v9.2.0...v9.3.0) (2024-02-13)


### Features

* update accessibility in button component ([0a015c7](https://github.com/dhis2/ui/commit/0a015c7fe9115edcaa5126daca0ef65f092c925e))

# [9.3.0-alpha.2](https://github.com/dhis2/ui/compare/v9.3.0-alpha.1...v9.3.0-alpha.2) (2024-02-13)


### Bug Fixes

* rtl cleanup ([#1450](https://github.com/dhis2/ui/issues/1450)) ([5f6761f](https://github.com/dhis2/ui/commit/5f6761f8b6154dc9d9b44b226d3562f4035cf536))

# [9.3.0-alpha.1](https://github.com/dhis2/ui/compare/v9.2.0...v9.3.0-alpha.1) (2024-02-08)


### Features

* rtl support for components [LIBS-525] ([#1448](https://github.com/dhis2/ui/issues/1448)) ([d8b5fec](https://github.com/dhis2/ui/commit/d8b5feccd4b20aa17c10f6fa9315e40daa03902a))

# [9.2.0](https://github.com/dhis2/ui/compare/v9.1.2...v9.2.0) (2024-01-11)


### Features

* **icons:** add visualization outlier table icon ([6c6dae9](https://github.com/dhis2/ui/commit/6c6dae9ccd9e43b3862aac518ebabf0784d178ed))

## [9.1.2](https://github.com/dhis2/ui/compare/v9.1.1...v9.1.2) (2024-01-11)


### Bug Fixes

* **segmented-control:** add aria-label prop ([cce94e0](https://github.com/dhis2/ui/commit/cce94e01ce27f00f0002fa7f617f63546909aa3a))
* **segmented-control:** adjust design ([558973f](https://github.com/dhis2/ui/commit/558973f51a0bf60d0d406072f60b36d7c2d1fb71))
* **segmented-control:** use semantic markup ([5fd90a0](https://github.com/dhis2/ui/commit/5fd90a05557b0ab650f38d788cc04331519fc953))

## [9.1.1](https://github.com/dhis2/ui/compare/v9.1.0...v9.1.1) (2023-12-24)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([866ce3e](https://github.com/dhis2/ui/commit/866ce3eb16845c5fbea6a0efac3b84b0e7d1146c))

# [9.1.0](https://github.com/dhis2/ui/compare/v9.0.1...v9.1.0) (2023-12-21)


### Features

* **LIBS-539:** forward data-row props to allow handling dom events ([a293b16](https://github.com/dhis2/ui/commit/a293b16c82d8f69797eed73c3d028b8bcd4a668d))

## [9.0.1](https://github.com/dhis2/ui/compare/v9.0.0...v9.0.1) (2023-12-11)


### Bug Fixes

* **alertbar action:** prevent text wrapping ([f51f45d](https://github.com/dhis2/ui/commit/f51f45d0dcda7c78b61cef66d34cbe24e4a5e206))

# [9.0.0](https://github.com/dhis2/ui/compare/v8.16.0...v9.0.0) (2023-12-08)


### Bug Fixes

* **constants:** remove buttonVariantProptype from constants ([#1436](https://github.com/dhis2/ui/issues/1436)) ([d4dc535](https://github.com/dhis2/ui/commit/d4dc5350ac4254feb7a4e0c1aa4a55113845e247))
* **package:** include types in exports field ([e16036b](https://github.com/dhis2/ui/commit/e16036b6c4fc32f702fe0e677f7bd4598c258fd5))
* **types:** add type declarations for components ([#1399](https://github.com/dhis2/ui/issues/1399)) ([d3e74c5](https://github.com/dhis2/ui/commit/d3e74c572f30f383e94868c66ff4c767a68c97dc))
* **types:** minor type fixes ([#1434](https://github.com/dhis2/ui/issues/1434)) [skip release] ([5e1068d](https://github.com/dhis2/ui/commit/5e1068d5ce6be0e52bee1d98ace752b1bf08f683))
* minor type fixes ([#1416](https://github.com/dhis2/ui/issues/1416)) ([71f4537](https://github.com/dhis2/ui/commit/71f4537098bd9869a4903127a5ccde78f64a8c7f))


### Features

* **types:** add types for forms collection ([#1415](https://github.com/dhis2/ui/issues/1415)) ([2e9d91a](https://github.com/dhis2/ui/commit/2e9d91a688f4d60ae2107f1b9ef9b26fecb53585))


### BREAKING CHANGES

* **constants:** `buttonVariantPropType` has been removed from constants.
This is mostly intended for internal use, but was part of the public API.

# [9.0.0-alpha.2](https://github.com/dhis2/ui/compare/v9.0.0-alpha.1...v9.0.0-alpha.2) (2023-12-08)


### Features

* **menu-item:** add suffix prop ([77cd949](https://github.com/dhis2/ui/commit/77cd94953cf8c14b21373c53d055a8f8ed68110d))

# [8.16.0](https://github.com/dhis2/ui/compare/v8.15.1...v8.16.0) (2023-12-07)


### Features

* **menu-item:** add suffix prop ([77cd949](https://github.com/dhis2/ui/commit/77cd94953cf8c14b21373c53d055a8f8ed68110d))

## [8.15.1](https://github.com/dhis2/ui/compare/v8.15.0...v8.15.1) (2023-11-28)


### Bug Fixes

* **prop-type:** fix deprecation of buttonVariantPropType ([#1433](https://github.com/dhis2/ui/issues/1433)) ([81644a8](https://github.com/dhis2/ui/commit/81644a8e54cf7a4f29ff33536029df6e2bad9437))

# [8.15.0](https://github.com/dhis2/ui/compare/v8.14.13...v8.15.0) (2023-11-27)


### Features

* **button:** destructive secondary variant ([b72a04a](https://github.com/dhis2/ui/commit/b72a04a93cfb08180c030a94b8ad6008f3084bcf))

## [8.14.13](https://github.com/dhis2/ui/compare/v8.14.12...v8.14.13) (2023-11-26)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([cefd956](https://github.com/dhis2/ui/commit/cefd956826c7ab12c16b30f90e3c9c494f3c682a))

## [8.14.12](https://github.com/dhis2/ui/compare/v8.14.11...v8.14.12) (2023-11-22)


### Bug Fixes

* republish to fix broken release ([d503a51](https://github.com/dhis2/ui/commit/d503a51258c308b33875716e680278a9095ef86f))
* trigger publish ([323a9dc](https://github.com/dhis2/ui/commit/323a9dc1037c138690e24bc2203076f654cc3c04))

## [8.14.11](https://github.com/dhis2/ui/compare/v8.14.10...v8.14.11) (2023-11-17)


### Bug Fixes

* **button:** adjust small variant icon usage ([5fd8d29](https://github.com/dhis2/ui/commit/5fd8d29ae2ccc9fbc4a9c8ef06a4fc9dbf6eb518))

## [8.14.10](https://github.com/dhis2/ui/compare/v8.14.9...v8.14.10) (2023-11-05)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([f7cc472](https://github.com/dhis2/ui/commit/f7cc4726949384d9e6e7739a39565f51d9dcf286))

## [8.14.9](https://github.com/dhis2/ui/compare/v8.14.8...v8.14.9) (2023-10-10)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([7ea15fe](https://github.com/dhis2/ui/commit/7ea15feb4dfe7e21bef2cbca93b1159ddb6b8960))

## [8.14.8](https://github.com/dhis2/ui/compare/v8.14.7...v8.14.8) (2023-10-05)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([fb22f68](https://github.com/dhis2/ui/commit/fb22f682f36a1347eecfbdbc65bb32ed30d7d7fe))

## [8.14.7](https://github.com/dhis2/ui/compare/v8.14.6...v8.14.7) (2023-10-03)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([071453c](https://github.com/dhis2/ui/commit/071453c5570fa61461a01310e65ca2061b64a80d))

## [8.14.6](https://github.com/dhis2/ui/compare/v8.14.5...v8.14.6) (2023-10-02)


### Bug Fixes

* **portal:** get default mount node at execution time ([20ab2ca](https://github.com/dhis2/ui/commit/20ab2cacb84c0f704d6cbb18000b035ce581446c))

## [8.14.5](https://github.com/dhis2/ui/compare/v8.14.4...v8.14.5) (2023-09-23)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([4a8b0b3](https://github.com/dhis2/ui/commit/4a8b0b3135347c474cbc0a37bc155a83e16e2713))

## [8.14.4](https://github.com/dhis2/ui/compare/v8.14.3...v8.14.4) (2023-09-15)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([ac1b242](https://github.com/dhis2/ui/commit/ac1b2425b04d1e269dc8d05396d97a98bb37e882))

## [8.14.3](https://github.com/dhis2/ui/compare/v8.14.2...v8.14.3) (2023-09-14)


### Bug Fixes

* **pagination:** add row padding on small screens and demo stories ([b373859](https://github.com/dhis2/ui/commit/b37385931645dbae98108c850ec384e8a8f6e03c))

## [8.14.2](https://github.com/dhis2/ui/compare/v8.14.1...v8.14.2) (2023-09-14)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([28e0da7](https://github.com/dhis2/ui/commit/28e0da7dfca340ad7c4e9a3e7ebe4150decb3d82))

## [8.14.1](https://github.com/dhis2/ui/compare/v8.14.0...v8.14.1) (2023-09-11)


### Bug Fixes

* pass through props for DataTableCell ([589c573](https://github.com/dhis2/ui/commit/589c573d9f8dbca5e83236d9a5f0ed022bb847ec))

# [8.14.0](https://github.com/dhis2/ui/compare/v8.13.15...v8.14.0) (2023-08-09)


### Features

* singleselect, noticebox rtl ([#1320](https://github.com/dhis2/ui/issues/1320)) ([ea066c1](https://github.com/dhis2/ui/commit/ea066c13aec64c249b74a66833f44700a9a43b79))

## [8.13.15](https://github.com/dhis2/ui/compare/v8.13.14...v8.13.15) (2023-08-01)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([d87ba1a](https://github.com/dhis2/ui/commit/d87ba1a9f07b718031bc8ce0dd2c38d7fbd8f0fa))

## [8.13.14](https://github.com/dhis2/ui/compare/v8.13.13...v8.13.14) (2023-07-18)


### Bug Fixes

* **transfer:** ensure selected is an array ([40559d7](https://github.com/dhis2/ui/commit/40559d7017cb40f239330fec23724e6531fac427))

## [8.13.13](https://github.com/dhis2/ui/compare/v8.13.12...v8.13.13) (2023-06-29)


### Bug Fixes

* **input:** adjust padding ([936f3ef](https://github.com/dhis2/ui/commit/936f3ef2b8da3944a1ef78f267bd8a0d592a6926))
* **input:** force maximum height ([ae31398](https://github.com/dhis2/ui/commit/ae313982367190c7cb67e8ade95bbbe15362ff08))
* **select:** adjust inner shadow ([a49b032](https://github.com/dhis2/ui/commit/a49b032398a01d63a2594c1f3d25ad841ce7c0cb))
* **select:** adjust padding ([115d3eb](https://github.com/dhis2/ui/commit/115d3eb0fa88e5ed0ce21c8d423ff3bbfd9d2604))
* **textarea:** adjust styling ([ef5d838](https://github.com/dhis2/ui/commit/ef5d83832d578d46594af79289ab333ff8747a6e))

## [8.13.12](https://github.com/dhis2/ui/compare/v8.13.11...v8.13.12) (2023-06-29)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([b1e9762](https://github.com/dhis2/ui/commit/b1e97625ddaa7c26bc2e2e7a50a34c3b36496cc6))

## [8.13.11](https://github.com/dhis2/ui/compare/v8.13.10...v8.13.11) (2023-06-22)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([2ec86ff](https://github.com/dhis2/ui/commit/2ec86fff56ce7b22f14704ea40f4f4359240d766))

## [8.13.10](https://github.com/dhis2/ui/compare/v8.13.9...v8.13.10) (2023-06-17)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([83fa191](https://github.com/dhis2/ui/commit/83fa191350a7d6b89e107316dc671c7833279385))

## [8.13.9](https://github.com/dhis2/ui/compare/v8.13.8...v8.13.9) (2023-06-16)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([582dd20](https://github.com/dhis2/ui/commit/582dd20bc93a3cb8700e86ac6901c88752f6cf97))

## [8.13.8](https://github.com/dhis2/ui/compare/v8.13.7...v8.13.8) (2023-06-15)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([bc1675b](https://github.com/dhis2/ui/commit/bc1675bed069dc6694a9e6c7d305a7cc9e57bf09))

## [8.13.7](https://github.com/dhis2/ui/compare/v8.13.6...v8.13.7) (2023-06-13)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([5a27a32](https://github.com/dhis2/ui/commit/5a27a32b130a0d54e0c80fc91bfad2b342d244ad))

## [8.13.6](https://github.com/dhis2/ui/compare/v8.13.5...v8.13.6) (2023-05-28)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([25a0eed](https://github.com/dhis2/ui/commit/25a0eedf557574a8056b2ffabfe4a868715af727))

## [8.13.5](https://github.com/dhis2/ui/compare/v8.13.4...v8.13.5) (2023-05-27)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([d1ad531](https://github.com/dhis2/ui/commit/d1ad531427fcd86e60bfb18b9b7326807121827b))

## [8.13.4](https://github.com/dhis2/ui/compare/v8.13.3...v8.13.4) (2023-05-25)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([ed31724](https://github.com/dhis2/ui/commit/ed317246e70644d8bc17cd50fb71926693424453))

## [8.13.3](https://github.com/dhis2/ui/compare/v8.13.2...v8.13.3) (2023-05-24)


### Bug Fixes

* **headerbar:** improve clickable area interactions ([07fc0fe](https://github.com/dhis2/ui/commit/07fc0fe64715be744177035550e221665a563afc))

## [8.13.2](https://github.com/dhis2/ui/compare/v8.13.1...v8.13.2) (2023-05-24)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([d7c7a27](https://github.com/dhis2/ui/commit/d7c7a278a254269be682a70767e8c4321229fddb))

## [8.13.1](https://github.com/dhis2/ui/compare/v8.13.0...v8.13.1) (2023-05-23)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([5fe8056](https://github.com/dhis2/ui/commit/5fe8056bc08efa790e1dbe0a6969059aa9e5ea3b))

# [8.13.0](https://github.com/dhis2/ui/compare/v8.12.4...v8.13.0) (2023-04-20)


### Features

* add dataTest prop to icons ([#1251](https://github.com/dhis2/ui/issues/1251)) ([d472773](https://github.com/dhis2/ui/commit/d472773a32aca85c131f3638bf8deb0e2f462030))

## [8.12.4](https://github.com/dhis2/ui/compare/v8.12.3...v8.12.4) (2023-03-21)


### Bug Fixes

* **organisation-unit-tree:** silence static query warning ([#1249](https://github.com/dhis2/ui/issues/1249)) ([22343b3](https://github.com/dhis2/ui/commit/22343b3d1b908567010c014065bcfae20f0ab018))

## [8.12.3](https://github.com/dhis2/ui/compare/v8.12.2...v8.12.3) (2023-03-17)


### Bug Fixes

* use connection status in headerbar [LIBS-315] ([#1246](https://github.com/dhis2/ui/issues/1246)) ([d5e4db7](https://github.com/dhis2/ui/commit/d5e4db7112485021353e3f0423bca1c0531be5f8))

## [8.12.2](https://github.com/dhis2/ui/compare/v8.12.1...v8.12.2) (2023-03-09)


### Bug Fixes

* bump multi-calendar library to fix bug with Ethiopian calendar ([08e3ed5](https://github.com/dhis2/ui/commit/08e3ed5c8d5ffa76550355debb754ba618df55ee))
* remove ERA1 from ethiopic dates ([be79660](https://github.com/dhis2/ui/commit/be79660b50a73e0f37f1460f1196645cbd1d2880))

## [8.12.1](https://github.com/dhis2/ui/compare/v8.12.0...v8.12.1) (2023-03-02)


### Bug Fixes

* **calendar:** adjust cursor on day cell hover ([cf0af31](https://github.com/dhis2/ui/commit/cf0af3126812a377af9e9e290a2171c3a93f51a3))
* **calendar:** adjust month and year button styling ([27f7da2](https://github.com/dhis2/ui/commit/27f7da20c3a8f2a28d1c345c61bcbc29d3149b2b))
* **calendar:** adjust styling of today date ([0d38ce7](https://github.com/dhis2/ui/commit/0d38ce7cba8760165737a1c4fbcf7d3c2e6e9acf))
* **calendar:** day cell active style ([292edac](https://github.com/dhis2/ui/commit/292edac6ffcff66c29ffa14ac766a9e3c493f202))
* **calendar:** use default cursor on month and year ([74bdf40](https://github.com/dhis2/ui/commit/74bdf4070aae8b5ace4054b3f6f3369bc48d69c1))
* **multi-select:** fix margin types for chips ([2586abb](https://github.com/dhis2/ui/commit/2586abb3e48bb566eb1adad20bfbfdc21b8cf740))

# [8.12.0](https://github.com/dhis2/ui/compare/v8.11.2...v8.12.0) (2023-02-28)


### Features

* allow clearing a calendar input ([#1241](https://github.com/dhis2/ui/issues/1241)) ([c6d13db](https://github.com/dhis2/ui/commit/c6d13db08c9bb0ae2413a5e78a9b5d688f7b9e46))

## [8.11.2](https://github.com/dhis2/ui/compare/v8.11.1...v8.11.2) (2023-02-22)


### Bug Fixes

* **multi-select:** add gap to chips ([#1215](https://github.com/dhis2/ui/issues/1215)) ([61a392b](https://github.com/dhis2/ui/commit/61a392b6195d463d7d59d0354757a3de1cd545ca))

## [8.11.1](https://github.com/dhis2/ui/compare/v8.11.0...v8.11.1) (2023-02-20)


### Bug Fixes

* update wrong propTypes ([#1239](https://github.com/dhis2/ui/issues/1239)) ([3840523](https://github.com/dhis2/ui/commit/38405230a75e9cb8c1cc11a661e999a16fe88084))

# [8.11.0](https://github.com/dhis2/ui/compare/v8.10.1...v8.11.0) (2023-02-15)


### Bug Fixes

* **noticebox:** adjust spacing for components with only a title or message ([5f8be90](https://github.com/dhis2/ui/commit/5f8be9069089281b7b2e9a26df65ff586dca452a))


### Features

* **noticebox:** add valid component style ([6546241](https://github.com/dhis2/ui/commit/65462413e6e757fd46822833f86d5ba2d039eee2))

## [8.10.1](https://github.com/dhis2/ui/compare/v8.10.0...v8.10.1) (2023-02-14)


### Bug Fixes

* bump multi-calendar-dates to avoid jest error ([9cdd320](https://github.com/dhis2/ui/commit/9cdd32015eae9f361860ada2637d1a38af50ed30))

# [8.10.0](https://github.com/dhis2/ui/compare/v8.9.0...v8.10.0) (2023-02-08)


### Features

* **select:** use selection value as a label as fallback in production ([#1231](https://github.com/dhis2/ui/issues/1231)) ([6495112](https://github.com/dhis2/ui/commit/6495112d6508911dbaf2596bc9e1612346e78db7))

# [8.9.0](https://github.com/dhis2/ui/compare/v8.8.0...v8.9.0) (2023-02-06)


### Features

* **icons:** subtract icon ([703d6e3](https://github.com/dhis2/ui/commit/703d6e3e2a4df75007805efedd5021cca6343693))

# [8.8.0](https://github.com/dhis2/ui/compare/v8.7.7...v8.8.0) (2023-02-02)


### Features

* add multi-calendar component ([#1162](https://github.com/dhis2/ui/issues/1162)) ([9ce851e](https://github.com/dhis2/ui/commit/9ce851e773735dd644a3a5ecf8e3de7b96f331ca))

## [8.7.7](https://github.com/dhis2/ui/compare/v8.7.6...v8.7.7) (2023-01-16)


### Bug Fixes

* **node:** adjust toggle style and interaction ([d34f307](https://github.com/dhis2/ui/commit/d34f3076e6bb51f98989918c574a11a19c3ebf29))

## [8.7.6](https://github.com/dhis2/ui/compare/v8.7.5...v8.7.6) (2022-12-08)


### Bug Fixes

* import locales [LIBS-372] ([#1179](https://github.com/dhis2/ui/issues/1179)) ([e1f595d](https://github.com/dhis2/ui/commit/e1f595dfb703b156f1b051ff35053f9244890a2f))

## [8.7.5](https://github.com/dhis2/ui/compare/v8.7.4...v8.7.5) (2022-12-03)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([a1d7fb2](https://github.com/dhis2/ui/commit/a1d7fb214a5ed7ac61028416790bfc4b615f0d53))

## [8.7.4](https://github.com/dhis2/ui/compare/v8.7.3...v8.7.4) (2022-12-01)


### Bug Fixes

* wrap app names ([#1191](https://github.com/dhis2/ui/issues/1191)) ([bce7377](https://github.com/dhis2/ui/commit/bce7377a2e01b2dbf97330e70d70904744ed2923))

## [8.7.3](https://github.com/dhis2/ui/compare/v8.7.2...v8.7.3) (2022-11-29)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([ec25e9b](https://github.com/dhis2/ui/commit/ec25e9b7a2f0fce98d4b15615a8fa70f8ee822d6))

## [8.7.2](https://github.com/dhis2/ui/compare/v8.7.1...v8.7.2) (2022-11-24)


### Bug Fixes

* **field:** reduce padding between label and content ([f5397d7](https://github.com/dhis2/ui/commit/f5397d71375b7ad75ae61b21b74973705933b763))
* **help:** remove help cursor on hover ([0f0b331](https://github.com/dhis2/ui/commit/0f0b331c1467a8972d36b010b73abbe8f1b13206))
* **input:** adjust inner shadow style ([5315626](https://github.com/dhis2/ui/commit/5315626c9a6805351252c92743f6e07ee0be9335))
* **label:** apply default color ([0d81e7b](https://github.com/dhis2/ui/commit/0d81e7bbe5ca73cfb55d3d54c55a3c703b20e234))

## [8.7.1](https://github.com/dhis2/ui/compare/v8.7.0...v8.7.1) (2022-11-24)


### Bug Fixes

* **checkbox:** adjust visual style, label size ([efb762c](https://github.com/dhis2/ui/commit/efb762cde6a04a106eb3eac6f9cda4f9445f5630))
* **menu:** adjust visual styles ([5cd52ef](https://github.com/dhis2/ui/commit/5cd52efd58424a6bbeb5efe8838fd65814814f9b))
* **menu-item:** apply correct styles to parent menu items ([7a40054](https://github.com/dhis2/ui/commit/7a400547421385f8d83bb224f84a6e75132b9b21))
* **radio:** adjust visual style, label size ([a411e55](https://github.com/dhis2/ui/commit/a411e550763a7b23bfb4b1b3a5b966f1a1942e8c))
* **switch:** adjust label font size ([6848f09](https://github.com/dhis2/ui/commit/6848f094e74f649bbada73b182c3586fcd6a1b30))

# [8.7.0](https://github.com/dhis2/ui/compare/v8.6.4...v8.7.0) (2022-11-23)


### Features

* **selection-bar-item:** [LIBS-371] display only and clear selection callback  ([#1187](https://github.com/dhis2/ui/issues/1187)) ([d741959](https://github.com/dhis2/ui/commit/d741959d337f627837b9504e406065b9d6c94906))

## [8.6.4](https://github.com/dhis2/ui/compare/v8.6.3...v8.6.4) (2022-11-17)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([fb28912](https://github.com/dhis2/ui/commit/fb2891274ac5d7c1c1bb13c46906ee5085b76315))

## [8.6.3](https://github.com/dhis2/ui/compare/v8.6.2...v8.6.3) (2022-11-16)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([86207ae](https://github.com/dhis2/ui/commit/86207ae6dc7de3069f8ec2a825f84c6304331160))

## [8.6.2](https://github.com/dhis2/ui/compare/v8.6.1...v8.6.2) (2022-11-08)


### Bug Fixes

* **sharing-dialog:** variable initialization error [LIBS-375] ([#1177](https://github.com/dhis2/ui/issues/1177)) ([38c4a8d](https://github.com/dhis2/ui/commit/38c4a8dfacbaf2631ba9738901034355a7522a66))

## [8.6.1](https://github.com/dhis2/ui/compare/v8.6.0...v8.6.1) (2022-10-26)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([e87f2fc](https://github.com/dhis2/ui/commit/e87f2fccfdf85a0b0d2e5b209fedab9cdefdb6da))

# [8.6.0](https://github.com/dhis2/ui/compare/v8.5.4...v8.6.0) (2022-10-21)


### Features

* **headerbar:** online/offline status messaging ([#1163](https://github.com/dhis2/ui/issues/1163)) ([ecde1e2](https://github.com/dhis2/ui/commit/ecde1e28feac498f48996f9c7a31bb1454a7d33d))

## [8.5.4](https://github.com/dhis2/ui/compare/v8.5.3...v8.5.4) (2022-10-20)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([af399cc](https://github.com/dhis2/ui/commit/af399cce51555e9e875c3c3ef65687732f63682a))

## [8.5.3](https://github.com/dhis2/ui/compare/v8.5.2...v8.5.3) (2022-10-10)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([82898ff](https://github.com/dhis2/ui/commit/82898ff3bf14d130efdffe9033719e91385d38c4))

## [8.5.2](https://github.com/dhis2/ui/compare/v8.5.1...v8.5.2) (2022-10-08)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([e5893e0](https://github.com/dhis2/ui/commit/e5893e0f4b62b92239b01ec30e4505b50b62b892))

## [8.5.1](https://github.com/dhis2/ui/compare/v8.5.0...v8.5.1) (2022-10-07)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([f47e357](https://github.com/dhis2/ui/commit/f47e3579be514fe77e8af46af1023973cf251b8f))

# [8.5.0](https://github.com/dhis2/ui/compare/v8.4.17...v8.5.0) (2022-10-06)


### Features

* show version debug info and update notification in profile menu [LIBS-176] [LIBS-344] ([#1153](https://github.com/dhis2/ui/issues/1153)) ([9e23f18](https://github.com/dhis2/ui/commit/9e23f18d479497aec8c46d272d2754cefae5e147))

## [8.4.17](https://github.com/dhis2/ui/compare/v8.4.16...v8.4.17) (2022-09-28)


### Bug Fixes

* **forms:** allow usernames to contain single hyphens ([#1155](https://github.com/dhis2/ui/issues/1155)) ([907a916](https://github.com/dhis2/ui/commit/907a91697191654ca59c5333bc6150e483448853))

## [8.4.16](https://github.com/dhis2/ui/compare/v8.4.15...v8.4.16) (2022-09-20)


### Bug Fixes

* **flyout-menu:** ensure div scrolls when setting a max height or width ([#1152](https://github.com/dhis2/ui/issues/1152)) ([fab0cd3](https://github.com/dhis2/ui/commit/fab0cd39fe3c390becfe48c678526283707b7456))

## [8.4.15](https://github.com/dhis2/ui/compare/v8.4.14...v8.4.15) (2022-09-08)


### Bug Fixes

* **release:** publish new version to fix broken release ([c05adeb](https://github.com/dhis2/ui/commit/c05adeb2d1c87070eb0f28f50d4f23b72fbea8f5))

## [8.4.14](https://github.com/dhis2/ui/compare/v8.4.13...v8.4.14) (2022-09-07)


### Bug Fixes

* **selection-bar:** change menu alignment ([76da1a7](https://github.com/dhis2/ui/commit/76da1a70302318434ce6b1f7b57d0110ccbb8816))

## [8.4.13](https://github.com/dhis2/ui/compare/v8.4.12...v8.4.13) (2022-09-05)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([9e8d539](https://github.com/dhis2/ui/commit/9e8d539de2badee17a3fbb9fdf5f348787463010))

## [8.4.12](https://github.com/dhis2/ui/compare/v8.4.11...v8.4.12) (2022-08-26)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([2c6ac00](https://github.com/dhis2/ui/commit/2c6ac00d0728ca7cd60170f3733470cbdf3d53e6))

## [8.4.11](https://github.com/dhis2/ui/compare/v8.4.10...v8.4.11) (2022-08-24)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([bb67bec](https://github.com/dhis2/ui/commit/bb67bec4c37ead5bc506c08941bd07b61015c669))

## [8.4.10](https://github.com/dhis2/ui/compare/v8.4.9...v8.4.10) (2022-08-22)


### Bug Fixes

* **tab:** update hover style ([0a0653c](https://github.com/dhis2/ui/commit/0a0653c6e976b8c1fd8ccbaef3409fd918ae7b20))

## [8.4.9](https://github.com/dhis2/ui/compare/v8.4.8...v8.4.9) (2022-08-20)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([2aff81d](https://github.com/dhis2/ui/commit/2aff81d0bdaf0c3a7937674ce6451f415c415b8a))

## [8.4.8](https://github.com/dhis2/ui/compare/v8.4.7...v8.4.8) (2022-08-19)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([dc24bbd](https://github.com/dhis2/ui/commit/dc24bbdc73e831d873fb812628a27090b482b5db))

## [8.4.7](https://github.com/dhis2/ui/compare/v8.4.6...v8.4.7) (2022-08-17)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([65eb8dc](https://github.com/dhis2/ui/commit/65eb8dc7890a7677ee67829bafb84c34e6c1eb4b))

## [8.4.6](https://github.com/dhis2/ui/compare/v8.4.5...v8.4.6) (2022-08-04)


### Bug Fixes

* update usages of grey600 in docs and icons ([ad7eca2](https://github.com/dhis2/ui/commit/ad7eca2ecdab42cf4d3d5c90fd8f97e325454a71))
* **constants:** adjust grey600 color for AA contrast compliance at small sizes ([7e31ffa](https://github.com/dhis2/ui/commit/7e31ffa8139ac433ccdcc09f773847e00fd7a707))
* **input:** use ui color for placeholder text ([b35d8f9](https://github.com/dhis2/ui/commit/b35d8f92d186b0a2e5256443639c1735623ab0eb))

## [8.4.5](https://github.com/dhis2/ui/compare/v8.4.4...v8.4.5) (2022-07-12)


### Bug Fixes

* **validators:** ensure integer validator rejects any decimal separator ([060705b](https://github.com/dhis2/ui/commit/060705b362eb93b41fbc516044906fe945795b6a))

## [8.4.4](https://github.com/dhis2/ui/compare/v8.4.3...v8.4.4) (2022-06-28)


### Bug Fixes

* **forms:** allow upper case characters in dhis2 user name ([#1115](https://github.com/dhis2/ui/issues/1115)) ([7471697](https://github.com/dhis2/ui/commit/7471697769774dfb143ef6268b5ec68eca54153d))

## [8.4.3](https://github.com/dhis2/ui/compare/v8.4.2...v8.4.3) (2022-06-24)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([9cd0ebd](https://github.com/dhis2/ui/commit/9cd0ebd3552974157b7ab4747dbfac91bc73fb8a))

## [8.4.2](https://github.com/dhis2/ui/compare/v8.4.1...v8.4.2) (2022-06-13)


### Bug Fixes

* **forms:** provide a clearer error message if username is invalid ([#1102](https://github.com/dhis2/ui/issues/1102)) ([586d825](https://github.com/dhis2/ui/commit/586d825c3e96949e40176d3e32c6402cf9ce1f06))

## [8.4.1](https://github.com/dhis2/ui/compare/v8.4.0...v8.4.1) (2022-05-31)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([6a10328](https://github.com/dhis2/ui/commit/6a103286c38fa25ff05b477f003d88f624caeeef))

# [8.4.0](https://github.com/dhis2/ui/compare/v8.3.1...v8.4.0) (2022-05-27)


### Features

* **button:** add onKeyDown prop ([b41b1de](https://github.com/dhis2/ui/commit/b41b1de6bfc0e359f670d00fee5bc0d11c815aa3))
* **checkbox:** add onKeyDown prop ([34f2278](https://github.com/dhis2/ui/commit/34f22782c8a2c0a4fc3cd7e7dd3f53632c3094a8))
* **checkbox field:** add onKeyDown prop ([bb8ad04](https://github.com/dhis2/ui/commit/bb8ad04543af43e37dda3c0792e4b278afb81b42))
* **file input:** add onKeyDown prop ([07ddfef](https://github.com/dhis2/ui/commit/07ddfef2ec1de1e0d5dd1e6231b54b2ec4e25d96))
* **file input field:** add onKeyDown prop ([ef6c89b](https://github.com/dhis2/ui/commit/ef6c89bfddf8e89941a6e5fb51089052da8fd309))
* **file input field with list:** add onKeyDown prop ([e0629ec](https://github.com/dhis2/ui/commit/e0629ecfc72a59e14f187b06e576113fd562af71))
* **input:** add onKeyDown prop ([c132535](https://github.com/dhis2/ui/commit/c132535a031f25c4d6937e2dd853d2bd68a2d3a3))
* **input field:** add onKeyDown prop ([d5fdfb2](https://github.com/dhis2/ui/commit/d5fdfb2b46766a71d9e23d84f685a7d8a308abe0))
* **multi select:** add onKeyDown prop ([187a168](https://github.com/dhis2/ui/commit/187a168277388e88ba30fc7c2807fc3032240020))
* **multi select field:** add onKeyDown prop ([cdbf3dc](https://github.com/dhis2/ui/commit/cdbf3dcace70ffe5d0cdba5b05b5cb75a4a768e5))
* **radio:** add onKeyDown prop ([40f133e](https://github.com/dhis2/ui/commit/40f133efcc10d70a8399f6bd92353fd53b14e0a5))
* **select:** add onKeyDown prop ([8fb7a82](https://github.com/dhis2/ui/commit/8fb7a82650ad3a7d89be1a4cf12771e13c188471))
* **single select:** add onKeyDown prop ([1fb1bf8](https://github.com/dhis2/ui/commit/1fb1bf824ea918c6a1f6409487016334e30e1b7c))
* **single select field:** add onKeyDown prop ([420e2e2](https://github.com/dhis2/ui/commit/420e2e2b809735feb5343b533c3f98f2d619cfd1))
* **switch:** add onKeyDown prop ([3b3ad3a](https://github.com/dhis2/ui/commit/3b3ad3a867358303c7aef499f4b4f4ed4df04702))
* **switch field:** add onKeyDown prop ([d065a11](https://github.com/dhis2/ui/commit/d065a112bc7a1433b0250b7f8129022e8f8dc0af))
* **text area:** add onKeyDown prop ([5c510d7](https://github.com/dhis2/ui/commit/5c510d79b7014d3ad6632e3eb26505861aebb91e))
* **text area field:** add onKeyDown prop ([678769c](https://github.com/dhis2/ui/commit/678769ce4aa0cb253c08a4200a54294981898c4a))

## [8.3.1](https://github.com/dhis2/ui/compare/v8.3.0...v8.3.1) (2022-05-27)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([764625f](https://github.com/dhis2/ui/commit/764625f0b22493d571295fd55112860d5ea55744))

# [8.3.0](https://github.com/dhis2/ui/compare/v8.2.6...v8.3.0) (2022-05-25)


### Features

* **data-table-cell:** add background-color prop ([#1069](https://github.com/dhis2/ui/issues/1069)) ([e3fba97](https://github.com/dhis2/ui/commit/e3fba974c59f5a3426082755754ee41907bca2ce))
* **layer:** add `onBackdropClick` prop ([#1060](https://github.com/dhis2/ui/issues/1060)) ([4c2bc69](https://github.com/dhis2/ui/commit/4c2bc69b39cd097d22353dd666bb72c2c8eba265))

## [8.2.6](https://github.com/dhis2/ui/compare/v8.2.5...v8.2.6) (2022-05-24)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([731be44](https://github.com/dhis2/ui/commit/731be44b95208d84974369f18c6fb0e762476c63))

## [8.2.5](https://github.com/dhis2/ui/compare/v8.2.4...v8.2.5) (2022-05-09)


### Bug Fixes

* correct api reference, show changelog ([#1055](https://github.com/dhis2/ui/issues/1055)) ([00d1a2b](https://github.com/dhis2/ui/commit/00d1a2b0e08a418403cf7640bd879d6826b88b95))

## [8.2.4](https://github.com/dhis2/ui/compare/v8.2.3...v8.2.4) (2022-04-26)


### Bug Fixes

* increase prefix spacing so icon is closer to the option text ([d500e11](https://github.com/dhis2/ui/commit/d500e11c56cd6bf0d89df180245d20442f50d5ff))

## [8.2.3](https://github.com/dhis2/ui/compare/v8.2.2...v8.2.3) (2022-04-26)


### Bug Fixes

* always reserve a 16 x 16 area for selected option icons ([779b423](https://github.com/dhis2/ui/commit/779b423971acf49a592912bc835bf599942a1d4b))

## [8.2.2](https://github.com/dhis2/ui/compare/v8.2.1...v8.2.2) (2022-04-22)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([409ccdb](https://github.com/dhis2/ui/commit/409ccdb3cd0abdefa5da197b9da2fea469eaa23c))

## [8.2.1](https://github.com/dhis2/ui/compare/v8.2.0...v8.2.1) (2022-04-21)


### Bug Fixes

* **modal:** restore scroll styles ([#1041](https://github.com/dhis2/ui/issues/1041)) ([a4bfbd0](https://github.com/dhis2/ui/commit/a4bfbd09163796a9fd76101fe3a4c5544ed7e494))

# [8.2.0](https://github.com/dhis2/ui/compare/v8.1.11...v8.2.0) (2022-04-14)


### Features

* **pagination:** disable navigation elements ([#1027](https://github.com/dhis2/ui/issues/1027)) ([09472fd](https://github.com/dhis2/ui/commit/09472fd64761d29500393dc6ee542d0aa2cbb33c))

## [8.1.11](https://github.com/dhis2/ui/compare/v8.1.10...v8.1.11) (2022-04-07)


### Bug Fixes

* do not pass name to input so we don't get duplicate ids on the page ([#1010](https://github.com/dhis2/ui/issues/1010)) ([7c74b5b](https://github.com/dhis2/ui/commit/7c74b5bd8c2081c76c306c495258fdbaad941537))

## [8.1.10](https://github.com/dhis2/ui/compare/v8.1.9...v8.1.10) (2022-04-06)


### Bug Fixes

* support eventVisualization and interpretation types TECH-1037 ([#1007](https://github.com/dhis2/ui/issues/1007)) ([e06fac3](https://github.com/dhis2/ui/commit/e06fac375e1d84fa93852cd0c0eb83b486b9fc26))

## [8.1.9](https://github.com/dhis2/ui/compare/v8.1.8...v8.1.9) (2022-03-29)


### Bug Fixes

* **modal:** avoid double scrollbar by setting child max-w/h to 100% ([#1013](https://github.com/dhis2/ui/issues/1013)) ([69ae137](https://github.com/dhis2/ui/commit/69ae1372176558d106b91740963288e618c96f25))

## [8.1.8](https://github.com/dhis2/ui/compare/v8.1.7...v8.1.8) (2022-03-26)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([e47549f](https://github.com/dhis2/ui/commit/e47549fd12584f3313f717ffcf84b0a4b1ca58c6))

## [8.1.7](https://github.com/dhis2/ui/compare/v8.1.6...v8.1.7) (2022-03-19)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([a07d5af](https://github.com/dhis2/ui/commit/a07d5afd50405771b4afee0d4c4af24a723f7ddb))

## [8.1.6](https://github.com/dhis2/ui/compare/v8.1.5...v8.1.6) (2022-03-16)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([7302b61](https://github.com/dhis2/ui/commit/7302b6132a04f7f958ab2825c0993438cc64f77c))

## [8.1.5](https://github.com/dhis2/ui/compare/v8.1.4...v8.1.5) (2022-03-15)


### Bug Fixes

* **pagination:** hide page select when only 1 page or too many pages ([#1003](https://github.com/dhis2/ui/issues/1003)) ([22054c4](https://github.com/dhis2/ui/commit/22054c4d9c2f329196c792e2e219b540e4532ea7))

## [8.1.4](https://github.com/dhis2/ui/compare/v8.1.3...v8.1.4) (2022-03-15)


### Bug Fixes

* **sharing-dialog:** prevent extra request and render of autocompletion list after selection ([#1004](https://github.com/dhis2/ui/issues/1004)) ([d3cc684](https://github.com/dhis2/ui/commit/d3cc68402ec102647a819be9a4af8405ac69a4ca))

## [8.1.3](https://github.com/dhis2/ui/compare/v8.1.2...v8.1.3) (2022-03-09)


### Bug Fixes

* **SharingDialog:** clear search field once access is granted, fix style ([#1002](https://github.com/dhis2/ui/issues/1002)) ([6d1ef66](https://github.com/dhis2/ui/commit/6d1ef66d0312b1ca59dcd5b4ae04113572406b34))

## [8.1.2](https://github.com/dhis2/ui/compare/v8.1.1...v8.1.2) (2022-03-08)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([5fa2f5f](https://github.com/dhis2/ui/commit/5fa2f5fc51be1b1e0ff2772135f7a58c8b0591c8))

## [8.1.1](https://github.com/dhis2/ui/compare/v8.1.0...v8.1.1) (2022-03-06)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([8ee6d2a](https://github.com/dhis2/ui/commit/8ee6d2af567b9cf4ead0339383fcca168d96aa66))

# [8.1.0](https://github.com/dhis2/ui/compare/v8.0.2...v8.1.0) (2022-03-02)


### Features

* **pagination:** add support for pagers without a total ([#999](https://github.com/dhis2/ui/issues/999)) ([3af2e1d](https://github.com/dhis2/ui/commit/3af2e1dc462e74bb6cd9146b80cb2d72f775ef8b))

## [8.0.2](https://github.com/dhis2/ui/compare/v8.0.1...v8.0.2) (2022-03-01)


### Bug Fixes

* **transfer:** change TransferOption label-proptype to node ([85a5330](https://github.com/dhis2/ui/commit/85a5330f40c42da9de344214e7025aa09545e72f))

## [8.0.1](https://github.com/dhis2/ui/compare/v8.0.0...v8.0.1) (2022-03-01)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([7c0bf71](https://github.com/dhis2/ui/commit/7c0bf71c465f44cc9f6bdcc46724884e962cdb1b))

# [8.0.0](https://github.com/dhis2/ui/compare/v7.16.3...v8.0.0) (2022-02-28)


### Bug Fixes

* **org unit node:** use correct value of useOrgData hook retVal ([b322c71](https://github.com/dhis2/ui/commit/b322c7142d2c66dcfe6858aa6a47790b60b04082))


### Features

* **org unit tree:** load children when expanding org unit to save bandwidth ([b5a9215](https://github.com/dhis2/ui/commit/b5a9215d6d8e35bf25edf10ddb9b748cda1cae37))


### BREAKING CHANGES

* **org unit tree:** The payload and behavior of the `onChildrenLoaded` prop
have changed slightly! Previously the callback would be called for every
child that's been loaded. Now the callback will be called once with the
node that has the children, so fewer calls but with a payload with an
org unit one level above of what would be that case before this change.

## [7.16.3](https://github.com/dhis2/ui/compare/v7.16.2...v7.16.3) (2022-02-24)


### Bug Fixes

* **button:** remove transitions ([#992](https://github.com/dhis2/ui/issues/992)) ([04b124e](https://github.com/dhis2/ui/commit/04b124e8db4c45b90c86932ebf196a96471de743))

## [7.16.2](https://github.com/dhis2/ui/compare/v7.16.1...v7.16.2) (2022-02-15)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([b96f448](https://github.com/dhis2/ui/commit/b96f4485004c0a8bba9e828ae2d07a0a8f27b577))

## [7.16.1](https://github.com/dhis2/ui/compare/v7.16.0...v7.16.1) (2022-02-08)


### Bug Fixes

* **select:** don't render circular loader as flex item in order to preserve dimensions ([#977](https://github.com/dhis2/ui/issues/977)) ([1b5288a](https://github.com/dhis2/ui/commit/1b5288a80ab7f3b6fa0f7c2eca2603d6b7619de6))

# [7.16.0](https://github.com/dhis2/ui/compare/v7.15.1...v7.16.0) (2022-02-07)


### Features

* **icons:** add pivot table, linelist icons ([c179000](https://github.com/dhis2/ui/commit/c179000f01e5340db0532c3fcfb0f267f78c814a))

## [7.15.1](https://github.com/dhis2/ui/compare/v7.15.0...v7.15.1) (2022-02-01)


### Bug Fixes

* **select:** reduce selected option chip margins ([0141235](https://github.com/dhis2/ui/commit/014123572bc4ffa3e60b1ad2bb6dddf32488eb3b))

# [7.15.0](https://github.com/dhis2/ui/compare/v7.14.3...v7.15.0) (2022-01-31)


### Features

* **chip:** allow custom margins ([713f65c](https://github.com/dhis2/ui/commit/713f65c529bf67b915cfe0e4b6de056b2b722588))

## [7.14.3](https://github.com/dhis2/ui/compare/v7.14.2...v7.14.3) (2022-01-27)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([e612cbe](https://github.com/dhis2/ui/commit/e612cbe2296f444f38d6d28cafed738f709b7fbe))

## [7.14.2](https://github.com/dhis2/ui/compare/v7.14.1...v7.14.2) (2022-01-20)


### Bug Fixes

* **status-icon:** only apply margin between input and status icon if icon rendered ([#941](https://github.com/dhis2/ui/issues/941)) ([3f23cc5](https://github.com/dhis2/ui/commit/3f23cc541e52ed02e4846dadb7a8e54baa92aef6))

## [7.14.1](https://github.com/dhis2/ui/compare/v7.14.0...v7.14.1) (2022-01-20)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([2e3a406](https://github.com/dhis2/ui/commit/2e3a406b2c71a0489d84b0e23f33a46730936d8e))

# [7.14.0](https://github.com/dhis2/ui/compare/v7.13.0...v7.14.0) (2022-01-17)


### Features

* **selector bar:** add missing className props ([b5a24f1](https://github.com/dhis2/ui/commit/b5a24f10e06b23ec1d30c284838efeccab04ea2f))
* **selector bar:** add missing data test props ([6479c7b](https://github.com/dhis2/ui/commit/6479c7b8fa6c052e46b578a9a1474d814bdedd88))

# [7.13.0](https://github.com/dhis2/ui/compare/v7.12.2...v7.13.0) (2022-01-13)


### Features

* **org unit tree:** expose &lt;RootError /&gt; & &lt;RootLoading /&gt; ([5198c96](https://github.com/dhis2/ui/commit/5198c96e9ae75b505e8904854b93b794d138b507))

## [7.12.2](https://github.com/dhis2/ui/compare/v7.12.1...v7.12.2) (2022-01-13)


### Bug Fixes

* further reduce size ([14df26b](https://github.com/dhis2/ui/commit/14df26b70e8515624860bb862c3c641653522fd3))
* reduce size of date/time icon in Chrome ([f1e8985](https://github.com/dhis2/ui/commit/f1e8985e15080651bdc05f6f9332f13b8050109e))
* reduce size of date/time icon in Chrome (LIBS-212) [#921](https://github.com/dhis2/ui/issues/921) ([54de53c](https://github.com/dhis2/ui/commit/54de53cf77b6ebe73b87780e4f47d53c46977185))

## [7.12.1](https://github.com/dhis2/ui/compare/v7.12.0...v7.12.1) (2022-01-13)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([14e9037](https://github.com/dhis2/ui/commit/14e9037de9c74d9b933584f0c1a5bf031a5c7312))

# [7.12.0](https://github.com/dhis2/ui/compare/v7.11.4...v7.12.0) (2022-01-12)


### Features

* **data-table:** configurable sort icon button title ([#922](https://github.com/dhis2/ui/issues/922)) ([806a7ca](https://github.com/dhis2/ui/commit/806a7ca53ff57ead17ce3455020b4251e007a34c))

## [7.11.4](https://github.com/dhis2/ui/compare/v7.11.3...v7.11.4) (2022-01-11)


### Bug Fixes

* remove focus outline from disabled select components ([#916](https://github.com/dhis2/ui/issues/916)) ([b85bdae](https://github.com/dhis2/ui/commit/b85bdae1facad06c04c0ca1efc0c57a936fceabe))

## [7.11.3](https://github.com/dhis2/ui/compare/v7.11.2...v7.11.3) (2022-01-11)


### Bug Fixes

* **forms:** update username regex to match 2.38 backend ([#914](https://github.com/dhis2/ui/issues/914)) ([f497bb0](https://github.com/dhis2/ui/commit/f497bb0c290e71725d66a5db9cd8f93bec46622a))

## [7.11.2](https://github.com/dhis2/ui/compare/v7.11.1...v7.11.2) (2022-01-07)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([c9091e9](https://github.com/dhis2/ui/commit/c9091e981fa0e2d61cee4e2cf05cb68eb84392c4))

## [7.11.1](https://github.com/dhis2/ui/compare/v7.11.0...v7.11.1) (2021-12-21)


### Bug Fixes

* **alert-bar:** prevent cutoff on small screens ([490a6fa](https://github.com/dhis2/ui/commit/490a6fa70c90da49aaa8df15ab35de56c00c29c9))

# [7.11.0](https://github.com/dhis2/ui/compare/v7.10.5...v7.11.0) (2021-12-21)


### Bug Fixes

* change close button position, add focus style ([d1147bf](https://github.com/dhis2/ui/commit/d1147bf620119f38ef6e6bf403d630ce043ee7fa))


### Features

* **modal:** add close button to nonblocking modals ([885182b](https://github.com/dhis2/ui/commit/885182b9f41e0acb5a16ea3f949f6902f578cce3))

## [7.10.5](https://github.com/dhis2/ui/compare/v7.10.4...v7.10.5) (2021-12-20)


### Bug Fixes

* **button:** focus style ([b6594d1](https://github.com/dhis2/ui/commit/b6594d1cdb22fbdf120b5b95d5cd225384773f61))
* **checkbox:** focus style ([bb56aaa](https://github.com/dhis2/ui/commit/bb56aaa1c796fcb9e46610e03883f1ddb86c4504))
* **input:** focus style ([70651f8](https://github.com/dhis2/ui/commit/70651f8383780f1f9476761937efbfad07116065))
* **radio:** focus style ([91a18fa](https://github.com/dhis2/ui/commit/91a18fa262a99535986bf0406162128be733da29))
* **segmented-control:** focus style ([dcd5e7d](https://github.com/dhis2/ui/commit/dcd5e7dc1e111020ccf10253a7b7a512bdcc178a))
* **select:** focus style ([3568d6c](https://github.com/dhis2/ui/commit/3568d6cefa9c2af70d23145442e6eb4681a67644))
* **switch:** focus style ([1c4e782](https://github.com/dhis2/ui/commit/1c4e7828a1c7d8d70388d146d4932d1634a2e3aa))
* **textarea:** focus style ([0e2f414](https://github.com/dhis2/ui/commit/0e2f414baaf5bb5c74e957fead3104fb0be85d57))

## [7.10.4](https://github.com/dhis2/ui/compare/v7.10.3...v7.10.4) (2021-12-11)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([4a9ca44](https://github.com/dhis2/ui/commit/4a9ca44d2b719a93e6f544aba52dfa1b7645baed))

## [7.10.3](https://github.com/dhis2/ui/compare/v7.10.2...v7.10.3) (2021-12-10)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([ba2fcee](https://github.com/dhis2/ui/commit/ba2fcee7cb34ec9eb5dabbc278dd4aedbcecd8d1))

## [7.10.2](https://github.com/dhis2/ui/compare/v7.10.1...v7.10.2) (2021-12-09)


### Bug Fixes

* **selector bar:** add to ui collection ([6093f7a](https://github.com/dhis2/ui/commit/6093f7a3497e3441eea45dc19cbb2ccf1ba023c5))

## [7.10.1](https://github.com/dhis2/ui/compare/v7.10.0...v7.10.1) (2021-12-09)


### Bug Fixes

* **button:** secondary button contrast ([4ce00ac](https://github.com/dhis2/ui/commit/4ce00ac46e0195d89cfbd5acc00c445ebfd15ecf))

# [7.10.0](https://github.com/dhis2/ui/compare/v7.9.1...v7.10.0) (2021-12-08)


### Bug Fixes

* **selection-bar-item:** wrap children in card ([c15415b](https://github.com/dhis2/ui/commit/c15415bf8df6ef7337de918a24171adba019729b))
* use popper and custom offset ([f493bb5](https://github.com/dhis2/ui/commit/f493bb53f89d4697370fa4ee7f4ae537e7330450))
* **selection-bar:** address double border issue ([4cf8f75](https://github.com/dhis2/ui/commit/4cf8f75d9cfe329984057dc5da6e927bae87c93f))
* **selector bar item:** ensure that component always has a right-side border ([de2325d](https://github.com/dhis2/ui/commit/de2325d9ddefa37b8b0f8fdfcf7958d1d60ee2ec))


### Features

* **context selection:** add components & stories ([80f34d3](https://github.com/dhis2/ui/commit/80f34d38f540677c955b4c4aac06e0e1b2f9d40f))

## [7.9.1](https://github.com/dhis2/ui/compare/v7.9.0...v7.9.1) (2021-12-06)


### Bug Fixes

* **modal:** reduce spacing between elements ([7390a9c](https://github.com/dhis2/ui/commit/7390a9cf2bf536a5edce3cf4772f9fd21a2d437e))

# [7.9.0](https://github.com/dhis2/ui/compare/v7.8.1...v7.9.0) (2021-12-06)


### Features

* **dropdown-button:** add controlled mode ([#865](https://github.com/dhis2/ui/issues/865)) ([41a3671](https://github.com/dhis2/ui/commit/41a36716f8c2b347ef787c2baaf63dca295e346f))

## [7.8.1](https://github.com/dhis2/ui/compare/v7.8.0...v7.8.1) (2021-11-28)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([c3f343b](https://github.com/dhis2/ui/commit/c3f343b6b4031dc1775510e593291fbd9b123f61))

# [7.8.0](https://github.com/dhis2/ui/compare/v7.7.10...v7.8.0) (2021-11-26)


### Bug Fixes

* **button:** adjust button-strip margin between buttons ([a1fbf65](https://github.com/dhis2/ui/commit/a1fbf6503d508305c70e9c1c92362fa684c95518))


### Features

* **modal:** constrain fluidity to viewport ([f68dc08](https://github.com/dhis2/ui/commit/f68dc08e92e33048aabe58714079c2703097f1bd))
* **modal:** implement dynamic dimension via fluid prop ([1bbaf09](https://github.com/dhis2/ui/commit/1bbaf09b020ad14c0e242f5a63237ce1284125de))

## [7.7.10](https://github.com/dhis2/ui/compare/v7.7.9...v7.7.10) (2021-11-26)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([81d3966](https://github.com/dhis2/ui/commit/81d39667fb61ebaf92af2da028ce093107da2336))

## [7.7.9](https://github.com/dhis2/ui/compare/v7.7.8...v7.7.9) (2021-11-25)


### Bug Fixes

* **sharing-dialog:** use number for countable entities ([6185f5f](https://github.com/dhis2/ui/commit/6185f5f691ae924b69f493e64f36775771ce52ea))

## [7.7.8](https://github.com/dhis2/ui/compare/v7.7.7...v7.7.8) (2021-11-25)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([48f6cb2](https://github.com/dhis2/ui/commit/48f6cb2240f2da1594076b5220ba5ff3ebdcdc2f))

## [7.7.7](https://github.com/dhis2/ui/compare/v7.7.6...v7.7.7) (2021-11-24)


### Bug Fixes

* **sharing-dialog:** fall back to visualization for undefined type ([59c02d8](https://github.com/dhis2/ui/commit/59c02d85ab6ad93886510a634948b34709e09ec9))

## [7.7.6](https://github.com/dhis2/ui/compare/v7.7.5...v7.7.6) (2021-11-24)


### Bug Fixes

* **noop:** trigger patch release ([ed46049](https://github.com/dhis2/ui/commit/ed46049e6911f0c6d2dd81a400296aa1c49f1744))
* **sharing-dialog:** update sharing dialog to match new app-runtime conventions ([#770](https://github.com/dhis2/ui/issues/770)) ([09b335b](https://github.com/dhis2/ui/commit/09b335b7ab6c74113ef40e02055052ab74e5b119))

## [7.7.5](https://github.com/dhis2/ui/compare/v7.7.4...v7.7.5) (2021-11-19)


### Bug Fixes

* **tooltip:** increase readability ([1fa6a49](https://github.com/dhis2/ui/commit/1fa6a49173131118e528351e8c765af95d4aeb89))
* **tooltip:** reduce default close delay ([122f045](https://github.com/dhis2/ui/commit/122f04586c34668b5504da5e7096fc6b992d1e84))

## [7.7.4](https://github.com/dhis2/ui/compare/v7.7.3...v7.7.4) (2021-11-17)


### Bug Fixes

* **tooltip:** clear timeouts when unmounting ([#847](https://github.com/dhis2/ui/issues/847)) ([8762fa8](https://github.com/dhis2/ui/commit/8762fa8059f7f26ea51ee480a5d9587653408ace))

## [7.7.3](https://github.com/dhis2/ui/compare/v7.7.2...v7.7.3) (2021-11-16)


### Bug Fixes

* handle sub-unit as root unit handling ([c8be3e7](https://github.com/dhis2/ui/commit/c8be3e7413b854bd1637489e9a6857ffce6a1564))

## [7.7.2](https://github.com/dhis2/ui/compare/v7.7.1...v7.7.2) (2021-11-15)


### Bug Fixes

* **card:** use elevation constant ([0ad7fa1](https://github.com/dhis2/ui/commit/0ad7fa1b5cf2a1c4ab7db622b98ba7c98825654e))
* **select:** adjust menu style ([44bb18a](https://github.com/dhis2/ui/commit/44bb18a137506fa066be52420e7d16c133384973))

## [7.7.1](https://github.com/dhis2/ui/compare/v7.7.0...v7.7.1) (2021-11-10)


### Bug Fixes

* **segmented-control:** export SegmentedControl from ui collection ([#840](https://github.com/dhis2/ui/issues/840)) ([21322d7](https://github.com/dhis2/ui/commit/21322d72b9fd8a66b07b80ecdb37ab94cadec451))

# [7.7.0](https://github.com/dhis2/ui/compare/v7.6.2...v7.7.0) (2021-11-10)


### Features

* **segmented-control:** add SegmentedControl component ([#831](https://github.com/dhis2/ui/issues/831)) ([f6a42c2](https://github.com/dhis2/ui/commit/f6a42c23025543546d3506b5d6932bc52a9af7c4))

## [7.6.2](https://github.com/dhis2/ui/compare/v7.6.1...v7.6.2) (2021-11-10)


### Bug Fixes

* **menu:** adjust flyout background elevation and style ([6e68dc5](https://github.com/dhis2/ui/commit/6e68dc544b95007cc019c44f0cfcd3feb4e1f347))

## [7.6.1](https://github.com/dhis2/ui/compare/v7.6.0...v7.6.1) (2021-11-10)


### Bug Fixes

* **user-avatar:** use correct hex value for 0.8 background opacity ([#837](https://github.com/dhis2/ui/issues/837)) ([b72f449](https://github.com/dhis2/ui/commit/b72f44975c71a5ada28009ff4c98f1e0525d8baf))

# [7.6.0](https://github.com/dhis2/ui/compare/v7.5.0...v7.6.0) (2021-11-09)


### Features

* user-avatar component ([#830](https://github.com/dhis2/ui/issues/830)) ([222e21f](https://github.com/dhis2/ui/commit/222e21f93a8b0482f94ff6e499ce8b7cdd380824))

# [7.5.0](https://github.com/dhis2/ui/compare/v7.4.6...v7.5.0) (2021-11-08)


### Features

* **icons:** text formatting icons ([3d7826f](https://github.com/dhis2/ui/commit/3d7826fbf5bb43d3112dd8f37debed4ba6c26306))

## [7.4.6](https://github.com/dhis2/ui/compare/v7.4.5...v7.4.6) (2021-11-03)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([9a5c0b0](https://github.com/dhis2/ui/commit/9a5c0b09d3dbac7bebf8bbd86af296330c6ea200))

## [7.4.5](https://github.com/dhis2/ui/compare/v7.4.4...v7.4.5) (2021-10-29)


### Bug Fixes

* **input:** adjust read-only style ([a22fe52](https://github.com/dhis2/ui/commit/a22fe52327b7fa64ab303e502a166c6a88f62407))

## [7.4.4](https://github.com/dhis2/ui/compare/v7.4.3...v7.4.4) (2021-10-29)


### Bug Fixes

* **modal:** use correct title color ([bc1da82](https://github.com/dhis2/ui/commit/bc1da82b23b494f83d756e2cc6af2aaaad3db0ee))

## [7.4.3](https://github.com/dhis2/ui/compare/v7.4.2...v7.4.3) (2021-10-28)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([d57612f](https://github.com/dhis2/ui/commit/d57612f94d395e56aec86f9c93b0b1d63a4dcd76))

## [7.4.2](https://github.com/dhis2/ui/compare/v7.4.1...v7.4.2) (2021-10-27)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([db10c35](https://github.com/dhis2/ui/commit/db10c3549db17fe10f853a3577666b26360c5eca))

## [7.4.1](https://github.com/dhis2/ui/compare/v7.4.0...v7.4.1) (2021-10-13)


### Bug Fixes

* **input:** add autoComplete prop to Input and InputField ([#810](https://github.com/dhis2/ui/issues/810)) ([fe80e88](https://github.com/dhis2/ui/commit/fe80e88ddafc1748a1e45f4072a375fdf4255e02))

# [7.4.0](https://github.com/dhis2/ui/compare/v7.3.0...v7.4.0) (2021-10-13)


### Features

* **org unit tree:** add option to control expanded paths ([#798](https://github.com/dhis2/ui/issues/798)) ([cbb2314](https://github.com/dhis2/ui/commit/cbb23146ab23a292dcf71b2796bb583d808f7174))

# [7.3.0](https://github.com/dhis2/ui/compare/v7.2.8...v7.3.0) (2021-10-13)


### Features

* **table:** loading state for DataTableBody ([#800](https://github.com/dhis2/ui/issues/800)) ([dbae161](https://github.com/dhis2/ui/commit/dbae161fe8e4a3554f9851fc6fd51b7778c9db22))

## [7.2.8](https://github.com/dhis2/ui/compare/v7.2.7...v7.2.8) (2021-10-07)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([4cc50ab](https://github.com/dhis2/ui/commit/4cc50ab451fd2613753873bd4ef6c8f09caa9419))

## [7.2.7](https://github.com/dhis2/ui/compare/v7.2.6...v7.2.7) (2021-10-06)


### Bug Fixes

* **data-table:** use padding instead of fixed cell heights ([#771](https://github.com/dhis2/ui/issues/771)) ([01e9d2f](https://github.com/dhis2/ui/commit/01e9d2fc59abfee2035635e07c9ad85b0baf1c80))

## [7.2.6](https://github.com/dhis2/ui/compare/v7.2.5...v7.2.6) (2021-10-06)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([f3deca1](https://github.com/dhis2/ui/commit/f3deca1de287becbd7608a2118f32fd18941b75a))

## [7.2.5](https://github.com/dhis2/ui/compare/v7.2.4...v7.2.5) (2021-10-03)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([cdf17b4](https://github.com/dhis2/ui/commit/cdf17b4f40c024de6caa1400b4b53c918c5b1bbe))

## [7.2.4](https://github.com/dhis2/ui/compare/v7.2.3...v7.2.4) (2021-10-02)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([197bb3a](https://github.com/dhis2/ui/commit/197bb3a29e567f896dcf597594db3e315ca1d80d))

## [7.2.3](https://github.com/dhis2/ui/compare/v7.2.2...v7.2.3) (2021-10-01)


### Bug Fixes

* sharing dialog text improvements ([#772](https://github.com/dhis2/ui/issues/772)) ([ef16df2](https://github.com/dhis2/ui/commit/ef16df246b2eed1363dcc63d650b4218344971d9))

## [7.2.2](https://github.com/dhis2/ui/compare/v7.2.1...v7.2.2) (2021-10-01)


### Bug Fixes

* sharing-dialog - enable internationalization and improve text for cascade sharing ([#768](https://github.com/dhis2/ui/issues/768)) ([2775a4e](https://github.com/dhis2/ui/commit/2775a4e6a8785632e872bf59363e18926fb34f4b))

## [7.2.1](https://github.com/dhis2/ui/compare/v7.2.0...v7.2.1) (2021-09-22)


### Bug Fixes

* remove External users from sharing dialog ([129b71e](https://github.com/dhis2/ui/commit/129b71e5aa140a2202b6d658a2dfbb64c7c4d6cf))

# [7.2.0](https://github.com/dhis2/ui/compare/v7.1.1...v7.2.0) (2021-09-21)

Note: this release has updated this library's version of @dhis2/prop-types to version 3. We've seen apps that implicitly rely on the version of @dhis2/prop-types shipped with this library. Since our internal upgrade to @dhis2/prop-types@3 is a major version upgrade your app could break if you update to this version and haven't explicitly installed a version of @dhis2/prop-types for your app. Make sure that if your app is using @dhis2/prop-types it's listed in your app's package.json before updating to this version of @dhis2/ui.

### Features

* **pagination:** add hidePageSummary prop and story for custom summary ([#753](https://github.com/dhis2/ui/issues/753)) ([23c14e7](https://github.com/dhis2/ui/commit/23c14e7a8761167d583caaf54d2e81c2ae8bf23c))

## [7.1.1](https://github.com/dhis2/ui/compare/v7.1.0...v7.1.1) (2021-09-20)


### Bug Fixes

* **deps:** update cli-app-scripts ([32afc2c](https://github.com/dhis2/ui/commit/32afc2ce4efe087d3b8713031e838768356790ee))

# [7.1.0](https://github.com/dhis2/ui/compare/v7.0.1...v7.1.0) (2021-09-17)


### Features

* **header-bar:** clear sensitive caches on logout ([#740](https://github.com/dhis2/ui/issues/740)) ([b9e6c0c](https://github.com/dhis2/ui/commit/b9e6c0ca4d08ca03642932377f40866407961410))

## [7.0.1](https://github.com/dhis2/ui/compare/v7.0.0...v7.0.1) (2021-09-17)


### Bug Fixes

* **storybook:** add react-scripts to workspace root ([d2c12bb](https://github.com/dhis2/ui/commit/d2c12bb5e832d9b95da5cdd997f6467d570d38ff))

# [7.0.0](https://github.com/dhis2/ui/compare/v6.24.2...v7.0.0) (2021-09-15)


### Code Refactoring

* remove ui-core and ui-widgets ([#742](https://github.com/dhis2/ui/issues/742)) ([cfa3609](https://github.com/dhis2/ui/commit/cfa360967b868e04f900d679f022d7767e9f48d7))


### BREAKING CHANGES

* Removes @dhis2/ui-core and @dhis2/ui-widgets.
Please use @dhis2/ui as your main entry-point in apps.

## [6.24.2](https://github.com/dhis2/ui/compare/v6.24.1...v6.24.2) (2021-09-14)


### Bug Fixes

* **deps:** correct dependabot update error ([c68f41f](https://github.com/dhis2/ui/commit/c68f41f06aa45b291a4e6d0945853aa908079c75))

## [6.24.1](https://github.com/dhis2/ui/compare/v6.24.0...v6.24.1) (2021-09-14)


### Bug Fixes

* **deps:** bump styled-jsx from 3.4.4 to 4.0.1 ([#724](https://github.com/dhis2/ui/issues/724)) ([9513422](https://github.com/dhis2/ui/commit/95134229ba209f46283b2e6d154eec95d5776ed9))

# [6.24.0](https://github.com/dhis2/ui/compare/v6.23.5...v6.24.0) (2021-09-13)


### Features

* **button:** consistent focus styles ([8b1dd2e](https://github.com/dhis2/ui/commit/8b1dd2e7558d62e4dd535d04d27c04fe0c2aa2d2))
* **checkbox:** consistent focus styles ([5ab51bd](https://github.com/dhis2/ui/commit/5ab51bd9519e066bf4fd853372b62307ec267304))
* **file-input:** consistent focus styles ([5045342](https://github.com/dhis2/ui/commit/5045342c760e51ef400daa6e662d17a02f7b6458))
* **input:** consistent focus styles ([bfeb69e](https://github.com/dhis2/ui/commit/bfeb69e77e7f425d0d4b22e6194b8f1e9bcddc12))
* **menu:** consistent focus styles ([dd50f43](https://github.com/dhis2/ui/commit/dd50f439d385421741d86dd2214842fcbce84b0d))
* **radio:** consistent focus styles ([708be8c](https://github.com/dhis2/ui/commit/708be8cde871f5bdefa85a41332de6961b54b602))
* **select:** consistent focus styles ([7009aa1](https://github.com/dhis2/ui/commit/7009aa135f802430f6024702943281f9f3e06cf1))
* **switch:** consistent focus styles ([b808192](https://github.com/dhis2/ui/commit/b80819236620ec23cf43df22539b158cd4d702c0))
* **tab:** consistent focus styles ([917a275](https://github.com/dhis2/ui/commit/917a27589de1ba5db3a1dc003fc449e2fa9c3324))
* **text-area:** consistent focus styles ([3b1ccf6](https://github.com/dhis2/ui/commit/3b1ccf6b139a8c5e56b71811437808e8809547d2))
* **theme:** add focus theme color ([b74ae99](https://github.com/dhis2/ui/commit/b74ae9919ffeb8c187d68d4ce83e802007513d5b))

## [6.23.5](https://github.com/dhis2/ui/compare/v6.23.4...v6.23.5) (2021-09-06)


### Bug Fixes

* avoid remounting components ([91ce18f](https://github.com/dhis2/ui/commit/91ce18fefd9a1f5704db6fd9cbe3996b464a4ee2))
* unescape object title ([dd9e15c](https://github.com/dhis2/ui/commit/dd9e15c7844baf92fac459e1ec26500a7470bff2))

## [6.23.4](https://github.com/dhis2/ui/compare/v6.23.3...v6.23.4) (2021-09-05)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([d052310](https://github.com/dhis2/ui/commit/d052310d63e0ea71620328e4ca58fd198bd73318))

## [6.23.3](https://github.com/dhis2/ui/compare/v6.23.2...v6.23.3) (2021-09-04)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([a07579f](https://github.com/dhis2/ui/commit/a07579f6bf27e80c85ca48b60ac12c8231cba12b))

## [6.23.2](https://github.com/dhis2/ui/compare/v6.23.1...v6.23.2) (2021-09-03)


### Bug Fixes

* **header-bar:** make online status text unselectable ([#731](https://github.com/dhis2/ui/issues/731)) ([80efc26](https://github.com/dhis2/ui/commit/80efc260fecdb47d7c552c9be2e1b8bb7adb0897))

## [6.23.1](https://github.com/dhis2/ui/compare/v6.23.0...v6.23.1) (2021-09-03)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([374ba64](https://github.com/dhis2/ui/commit/374ba640a92750a4e3b60f8f59ba9c39c7438d7d))

# [6.23.0](https://github.com/dhis2/ui/compare/v6.22.1...v6.23.0) (2021-09-02)


### Bug Fixes

* **sharing-dialog:** prevent search field remount and focus loss ([#729](https://github.com/dhis2/ui/issues/729)) ([2dc471b](https://github.com/dhis2/ui/commit/2dc471bda56dbc4a07960def4aa6ea352128df65))


### Features

* expose portal component from ui ([cdd000d](https://github.com/dhis2/ui/commit/cdd000dedcbf2ab165165a0869d9cf235c37b0bd))

## [6.22.1](https://github.com/dhis2/ui/compare/v6.22.0...v6.22.1) (2021-09-02)


### Bug Fixes

* **sharing-dialog:** use iframe for primary story  ([#727](https://github.com/dhis2/ui/issues/727)) ([adf0ce3](https://github.com/dhis2/ui/commit/adf0ce3269962aa9654f517b8b0ccbf49824eae0))

# [6.22.0](https://github.com/dhis2/ui/compare/v6.21.0...v6.22.0) (2021-09-02)


### Features

* **header-bar:** add 'Last online' info if configured ([610eb6d](https://github.com/dhis2/ui/commit/610eb6db1a16c3c7bd878439fb443a9cc800de8c))
* **header-bar:** also show online status by showOnlineStatus config ([9739fa3](https://github.com/dhis2/ui/commit/9739fa3f7a38bb8cb0f9c3d965f5f185dca90c8a))

# [6.21.0](https://github.com/dhis2/ui/compare/v6.20.0...v6.21.0) (2021-09-02)


### Features

* **tab bar:** add scroll button auto-hiding feature (LIBS-211) ([00dda5d](https://github.com/dhis2/ui/commit/00dda5d90c26dff2d10979798d9ef9508bfd3d5c))
* **tab bar:** add scroll button auto-hiding feature (LIBS-211) ([7834be1](https://github.com/dhis2/ui/commit/7834be1537d3791a81798b0bc3d37bce212933da))

# [6.20.0](https://github.com/dhis2/ui/compare/v6.19.1...v6.20.0) (2021-08-31)


### Bug Fixes

* fix info and explanation strings and use pluralisation ([295836a](https://github.com/dhis2/ui/commit/295836a64be54c1bb86dcfe6fe2080145b41121c))
* **release:** trigger release ([adbca7e](https://github.com/dhis2/ui/commit/adbca7e8bf73fa2c196cf629c019c4983da91bca))
* add remove for user/groups ([c2149d9](https://github.com/dhis2/ui/commit/c2149d940b9fb7ae01dc3106b0570ebd8c076c49))
* add stories for dashboard cascading sharing ([e4251fe](https://github.com/dhis2/ui/commit/e4251fef9f9f4495b1eae43ab6392cc564feddf4))
* fix crash when an access string contains data settings ([f9ca3e5](https://github.com/dhis2/ui/commit/f9ca3e5b54065999630b04357abc064fb1afc392))
* fix i18n string interpolation ([752b641](https://github.com/dhis2/ui/commit/752b641f823af58b9a5987789b3ddd2605b32053))
* fix i18n.t usage ([bf02805](https://github.com/dhis2/ui/commit/bf02805c44564fbea99868a433a498c96f8e8f11))
* fix icons while waiting for ui-icons to be released ([bcf4c22](https://github.com/dhis2/ui/commit/bcf4c22bae294fdac0dab36169ce3f629836d66c))
* fix import ([da9f35e](https://github.com/dhis2/ui/commit/da9f35e5d36ffbd37a3ad3d813becc3c5a4e658d))
* fix imports ([725b6f9](https://github.com/dhis2/ui/commit/725b6f9e2c8b32aec5eb5200c334207e342bc4c7))
* fix imports after merging alpha ([91f6737](https://github.com/dhis2/ui/commit/91f67377707736399c2e84f16f8c94216fc50395))
* fix prop types ([374ca57](https://github.com/dhis2/ui/commit/374ca5782a25587762e65eab6c9941b504597ade))
* fix prop types ([a00b1ea](https://github.com/dhis2/ui/commit/a00b1ea115e753a9703b082fbd700879d36077be))
* fix wrong boolean default for view and edit access ([919a287](https://github.com/dhis2/ui/commit/919a287600ae313d1a01da7f067a115c9e35f679))
* implement disabled access select (external/public) ([4938603](https://github.com/dhis2/ui/commit/4938603fa8e6eb271955d32c5a52d02c2311d970))
* implement latest design ([f3f5040](https://github.com/dhis2/ui/commit/f3f50404c33c59a26f947eb4b594992b40a190af))
* make clear the type of access as per latest design ([1b0ada7](https://github.com/dhis2/ui/commit/1b0ada7fb070491baf94d6daf18e148f79800be9))
* minor text correction ([9d91931](https://github.com/dhis2/ui/commit/9d9193110b32ccdcc71c8eef41f4ca49ba54ce45))
* pass label for the search input ([2d8ceb8](https://github.com/dhis2/ui/commit/2d8ceb8e7b1b233e2d80641510831262a29f6b83))
* prevent access-before-initialisation storybook errors ([#414](https://github.com/dhis2/ui/issues/414)) ([da68680](https://github.com/dhis2/ui/commit/da6868071f9e95b582bc907f72cae99d0b12244f))
* use fixed version for [@dhis2-ui](https://github.com/dhis2-ui) dependencies ([6d89ba4](https://github.com/dhis2/ui/commit/6d89ba48a205c33c3e63c1d2e69da73ecd99ac74))
* use the callback format for error handling ([15550cc](https://github.com/dhis2/ui/commit/15550ccf64093310c78c499f479a11182c998835))


### Features

* **ui:** expose SharingDialog from @dhis2/ui ([d842c23](https://github.com/dhis2/ui/commit/d842c2311124f3ebd0d30067e221a116982e1bb2))
* Add DHIS2 Sharing Dialog ([758bb10](https://github.com/dhis2/ui/commit/758bb10d2eba47f2722b10fa99326b8139ce3a22))
* implement cascade sharing for dashboard TECH-274 ([b1f7fcd](https://github.com/dhis2/ui/commit/b1f7fcda4add3c3bc883d17f89c683dc2e6911b0))
* implement cascading sharing for dashboards ([efff245](https://github.com/dhis2/ui/commit/efff245105c51947376c65c8bcb34809dede98c5))
* offline mode, form interaction is disabled ([0bc3d3b](https://github.com/dhis2/ui/commit/0bc3d3bf8519a17478c96f43f7eef00565758616))
* search as you type for user/groups ([5fd447c](https://github.com/dhis2/ui/commit/5fd447c32a034fe626326c1942524367d90d1bb1))

# [6.20.0-alpha.3](https://github.com/dhis2/ui/compare/v6.20.0-alpha.2...v6.20.0-alpha.3) (2021-08-31)


### Features

* offline mode, form interaction is disabled ([0bc3d3b](https://github.com/dhis2/ui/commit/0bc3d3bf8519a17478c96f43f7eef00565758616))

# [6.20.0-alpha.2](https://github.com/dhis2/ui/compare/v6.20.0-alpha.1...v6.20.0-alpha.2) (2021-08-31)


### Bug Fixes

* fix info and explanation strings and use pluralisation ([295836a](https://github.com/dhis2/ui/commit/295836a64be54c1bb86dcfe6fe2080145b41121c))

# [6.20.0-alpha.1](https://github.com/dhis2/ui/compare/v6.19.1...v6.20.0-alpha.1) (2021-08-31)


### Bug Fixes

* **release:** trigger release ([adbca7e](https://github.com/dhis2/ui/commit/adbca7e8bf73fa2c196cf629c019c4983da91bca))
* add remove for user/groups ([c2149d9](https://github.com/dhis2/ui/commit/c2149d940b9fb7ae01dc3106b0570ebd8c076c49))
* add stories for dashboard cascading sharing ([e4251fe](https://github.com/dhis2/ui/commit/e4251fef9f9f4495b1eae43ab6392cc564feddf4))
* fix crash when an access string contains data settings ([f9ca3e5](https://github.com/dhis2/ui/commit/f9ca3e5b54065999630b04357abc064fb1afc392))
* fix i18n string interpolation ([752b641](https://github.com/dhis2/ui/commit/752b641f823af58b9a5987789b3ddd2605b32053))
* fix i18n.t usage ([bf02805](https://github.com/dhis2/ui/commit/bf02805c44564fbea99868a433a498c96f8e8f11))
* fix icons while waiting for ui-icons to be released ([bcf4c22](https://github.com/dhis2/ui/commit/bcf4c22bae294fdac0dab36169ce3f629836d66c))
* fix import ([da9f35e](https://github.com/dhis2/ui/commit/da9f35e5d36ffbd37a3ad3d813becc3c5a4e658d))
* fix imports ([725b6f9](https://github.com/dhis2/ui/commit/725b6f9e2c8b32aec5eb5200c334207e342bc4c7))
* fix imports after merging alpha ([91f6737](https://github.com/dhis2/ui/commit/91f67377707736399c2e84f16f8c94216fc50395))
* fix prop types ([374ca57](https://github.com/dhis2/ui/commit/374ca5782a25587762e65eab6c9941b504597ade))
* fix prop types ([a00b1ea](https://github.com/dhis2/ui/commit/a00b1ea115e753a9703b082fbd700879d36077be))
* fix wrong boolean default for view and edit access ([919a287](https://github.com/dhis2/ui/commit/919a287600ae313d1a01da7f067a115c9e35f679))
* implement disabled access select (external/public) ([4938603](https://github.com/dhis2/ui/commit/4938603fa8e6eb271955d32c5a52d02c2311d970))
* implement latest design ([f3f5040](https://github.com/dhis2/ui/commit/f3f50404c33c59a26f947eb4b594992b40a190af))
* make clear the type of access as per latest design ([1b0ada7](https://github.com/dhis2/ui/commit/1b0ada7fb070491baf94d6daf18e148f79800be9))
* minor text correction ([9d91931](https://github.com/dhis2/ui/commit/9d9193110b32ccdcc71c8eef41f4ca49ba54ce45))
* pass label for the search input ([2d8ceb8](https://github.com/dhis2/ui/commit/2d8ceb8e7b1b233e2d80641510831262a29f6b83))
* prevent access-before-initialisation storybook errors ([#414](https://github.com/dhis2/ui/issues/414)) ([da68680](https://github.com/dhis2/ui/commit/da6868071f9e95b582bc907f72cae99d0b12244f))
* use fixed version for [@dhis2-ui](https://github.com/dhis2-ui) dependencies ([6d89ba4](https://github.com/dhis2/ui/commit/6d89ba48a205c33c3e63c1d2e69da73ecd99ac74))
* use the callback format for error handling ([15550cc](https://github.com/dhis2/ui/commit/15550ccf64093310c78c499f479a11182c998835))


### Features

* Add DHIS2 Sharing Dialog ([758bb10](https://github.com/dhis2/ui/commit/758bb10d2eba47f2722b10fa99326b8139ce3a22))
* implement cascade sharing for dashboard TECH-274 ([b1f7fcd](https://github.com/dhis2/ui/commit/b1f7fcda4add3c3bc883d17f89c683dc2e6911b0))
* implement cascading sharing for dashboards ([efff245](https://github.com/dhis2/ui/commit/efff245105c51947376c65c8bcb34809dede98c5))
* search as you type for user/groups ([5fd447c](https://github.com/dhis2/ui/commit/5fd447c32a034fe626326c1942524367d90d1bb1))

## [6.19.1](https://github.com/dhis2/ui/compare/v6.19.0...v6.19.1) (2021-08-31)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([64eea86](https://github.com/dhis2/ui/commit/64eea865ea617731ab88c6fcc113441c3a54e5d8))

# [6.19.0](https://github.com/dhis2/ui/compare/v6.18.1...v6.19.0) (2021-08-30)


### Features

* **headerbar:** add online status indicator ([#715](https://github.com/dhis2/ui/issues/715)) ([0454a74](https://github.com/dhis2/ui/commit/0454a74e4b47060a2d2a8ab1d075c2c43f58b927))

## [6.18.1](https://github.com/dhis2/ui/compare/v6.18.0...v6.18.1) (2021-08-24)


### Bug Fixes

* **button:** remove z-index from border style ([19c9f38](https://github.com/dhis2/ui/commit/19c9f38c922c5c5ba03051fe34ace937ba44f2f4))
* **split-button:** allow focus border to overflow siblings ([4734b8b](https://github.com/dhis2/ui/commit/4734b8ba0544e61f0dfdf547e6840d84c5b22726))

# [6.18.0](https://github.com/dhis2/ui/compare/v6.17.0...v6.18.0) (2021-08-24)


### Bug Fixes

* **tooltip:** remove `tag` from defaultProps ([#712](https://github.com/dhis2/ui/issues/712)) ([211a53c](https://github.com/dhis2/ui/commit/211a53cb96f9645bbf3bc15b2c714453634ae3df))


### Features

* **portal:** introduce component ([54b9595](https://github.com/dhis2/ui/commit/54b9595435e2f6bb8895c6838f532e721330e3fe))

# [6.17.0](https://github.com/dhis2/ui/compare/v6.16.0...v6.17.0) (2021-08-18)


### Bug Fixes

* **file input:** use ui-icons and ui loader ([6704e0c](https://github.com/dhis2/ui/commit/6704e0c08bad5427b118c9230573934d342afe32))
* **organisation-unit-tree:** adjust circular loader size in loading state ([b466541](https://github.com/dhis2/ui/commit/b4665417a7ddc9bb12add2313b6c359185a3516e))


### Features

* **alert bar:** increase clickable area for dismiss action, add hover state ([fb8c0d7](https://github.com/dhis2/ui/commit/fb8c0d70e9c5314141dd6e6ece552a639fa26578))
* **loader:** linear loader inverted style ([e02182a](https://github.com/dhis2/ui/commit/e02182ae6fd46359407d06f1020806d93bbcd59d))

# [6.16.0](https://github.com/dhis2/ui/compare/v6.15.2...v6.16.0) (2021-08-17)


### Features

* **header-bar:** adjust notification badge placement ([ece1405](https://github.com/dhis2/ui/commit/ece14050b6094d41cbfa9da57b74f919153a5404))

## [6.15.2](https://github.com/dhis2/ui/compare/v6.15.1...v6.15.2) (2021-08-12)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([c176c6e](https://github.com/dhis2/ui/commit/c176c6e2cd090f77269381856de3397cb0c3e173))

## [6.15.1](https://github.com/dhis2/ui/compare/v6.15.0...v6.15.1) (2021-08-10)


### Bug Fixes

* **organisation-unit-tree:** change behaviour of renderNodeLabel so that return value is label contents instead of label component ([#696](https://github.com/dhis2/ui/issues/696)) ([c2ce614](https://github.com/dhis2/ui/commit/c2ce614d2155a0512bb7f54b7c05d16fcb97d717))

# [6.15.0](https://github.com/dhis2/ui/compare/v6.14.0...v6.15.0) (2021-08-10)


### Features

* **button:** Loading state ([41dd627](https://github.com/dhis2/ui/commit/41dd627957589be7de04082b90582a0dff19b4b9))

# [6.14.0](https://github.com/dhis2/ui/compare/v6.13.0...v6.14.0) (2021-08-10)


### Bug Fixes

* **icons:** adjust fill for scatter-16 icon ([66ae902](https://github.com/dhis2/ui/commit/66ae902fd03af3fc2bfcf85a06ed33841753c9d6))


### Features

* **icons:** checkmark-circle icon ([a2262a6](https://github.com/dhis2/ui/commit/a2262a6d454ee06bc95653e5138c916a3477779d))

# [6.13.0](https://github.com/dhis2/ui/compare/v6.12.0...v6.13.0) (2021-08-06)


### Features

* **org unit tree:** allow node label customization (LIBS-203) ([#679](https://github.com/dhis2/ui/issues/679)) ([394010d](https://github.com/dhis2/ui/commit/394010d43241b46dd7652b1c125e08d6838cfbb8))

# [6.12.0](https://github.com/dhis2/ui/compare/v6.11.0...v6.12.0) (2021-07-21)


### Features

* **elevations:** adjust elevation styles and documentation ([02c7e1b](https://github.com/dhis2/ui/commit/02c7e1b13439e2a27ae6dbf5a1a09ddc51e4810c))

# [6.11.0](https://github.com/dhis2/ui/compare/v6.10.6...v6.11.0) (2021-07-21)


### Features

* **loader:** update loader styles and sizes, add invert mode ([d62d323](https://github.com/dhis2/ui/commit/d62d32315c55dd99dfa541ce6233c26803219a9a))

## [6.10.6](https://github.com/dhis2/ui/compare/v6.10.5...v6.10.6) (2021-07-14)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([5287af6](https://github.com/dhis2/ui/commit/5287af682c41e7d3b8a5887cf231e6a4d8083a8b))

## [6.10.5](https://github.com/dhis2/ui/compare/v6.10.4...v6.10.5) (2021-07-06)


### Bug Fixes

* **tag:** support 16px icons ([#659](https://github.com/dhis2/ui/issues/659)) ([67c0817](https://github.com/dhis2/ui/commit/67c0817e017467a632bffbcc0906bea01163b5c0))

## [6.10.4](https://github.com/dhis2/ui/compare/v6.10.3...v6.10.4) (2021-06-29)


### Bug Fixes

* Add default value for options ([221a4c7](https://github.com/dhis2/ui/commit/221a4c7fde97f2976fa0c5eeb50b38cb2f432b4f))

## [6.10.3](https://github.com/dhis2/ui/compare/v6.10.2...v6.10.3) (2021-06-29)


### Bug Fixes

* **translations:** sync translations from transifex (master) ([916abfd](https://github.com/dhis2/ui/commit/916abfd2725fdfb669670618b102767271dd7f72))

## [6.10.2](https://github.com/dhis2/ui/compare/v6.10.1...v6.10.2) (2021-06-23)


### Bug Fixes

* handle filtering in organisation unit tree when units' children have not yet been loaded ([e21ae4a](https://github.com/dhis2/ui/commit/e21ae4ace1ba8931dd7a5eb0d96ab4f828efe07c))

## [6.10.1](https://github.com/dhis2/ui/compare/v6.10.0...v6.10.1) (2021-06-23)


### Bug Fixes

* **pagination:** make onPageChange and onPageSizeChange optional ([#642](https://github.com/dhis2/ui/issues/642)) ([c7bff40](https://github.com/dhis2/ui/commit/c7bff40d759f0d024b4c821878826091cec3f332))

# [6.10.0](https://github.com/dhis2/ui/compare/v6.9.2...v6.10.0) (2021-06-22)


### Bug Fixes

* **field:** bundle field-set and field-group in field ([3fcf1e8](https://github.com/dhis2/ui/commit/3fcf1e8d46ba585a5bfb3ac14cf7f7423f78591b))
* **icons:** clean up icon use and migration to ui-icons ([5a3f7e5](https://github.com/dhis2/ui/commit/5a3f7e5dbf7390846f38ac05d62e321325ba8778))
* **menu-item:** do not call event.preventDefault() in onClick handler if href prop is set and user is holding meta/alt/ctrl/shift key ([390ca0f](https://github.com/dhis2/ui/commit/390ca0f1d4bc26e7ce4e12495dafaf09c2a4e76e))
* **modal:** clean up internal structure ([2dec7d3](https://github.com/dhis2/ui/commit/2dec7d32e71c1e132e569b2290b478f4b25ab025))


### Features

* release new internal structure ([ed81f13](https://github.com/dhis2/ui/commit/ed81f13aea80ab8d804f2d22e4b564c84781a7f6))

# [6.10.0-alpha.5](https://github.com/dhis2/ui/compare/v6.10.0-alpha.4...v6.10.0-alpha.5) (2021-06-21)


### Bug Fixes

* **modal:** clean up internal structure ([2dec7d3](https://github.com/dhis2/ui/commit/2dec7d32e71c1e132e569b2290b478f4b25ab025))

# [6.10.0-alpha.4](https://github.com/dhis2/ui/compare/v6.10.0-alpha.3...v6.10.0-alpha.4) (2021-06-21)


### Bug Fixes

* **menu-item:** do not call event.preventDefault() in onClick handler if href prop is set and user is holding meta/alt/ctrl/shift key ([390ca0f](https://github.com/dhis2/ui/commit/390ca0f1d4bc26e7ce4e12495dafaf09c2a4e76e))
* **menu-item:** do not call event.preventDefault() in onClick handler if href prop is set and user is holding meta/alt/ctrl/shift key ([#631](https://github.com/dhis2/ui/issues/631)) ([0b4fe8f](https://github.com/dhis2/ui/commit/0b4fe8f7732681d34becf2f6e0aa0cdd1a214e2a))

### Bug Fixes

* **field:** bundle field-set and field-group in field ([3fcf1e8](https://github.com/dhis2/ui/commit/3fcf1e8d46ba585a5bfb3ac14cf7f7423f78591b))

## [6.9.2](https://github.com/dhis2/ui/compare/v6.9.1...v6.9.2) (2021-06-18)

### Bug Fixes

* **menu-item:** do not call event.preventDefault() in onClick handler if href prop is set and user is holding meta/alt/ctrl/shift key ([#631](https://github.com/dhis2/ui/issues/631)) ([0b4fe8f](https://github.com/dhis2/ui/commit/0b4fe8f7732681d34becf2f6e0aa0cdd1a214e2a))

### Features

* release new internal structure ([ed81f13](https://github.com/dhis2/ui/commit/ed81f13aea80ab8d804f2d22e4b564c84781a7f6))

## [6.9.1](https://github.com/dhis2/ui/compare/v6.9.0...v6.9.1) (2021-06-15)

### Bug Fixes

* **header-bar:** make email prop optional as in user schema ([#628](https://github.com/dhis2/ui/issues/628)) ([40dc785](https://github.com/dhis2/ui/commit/40dc7851f968510b73cc535c61203bfeffb8b073))

# [6.9.0](https://github.com/dhis2/ui/compare/v6.8.1...v6.9.0) (2021-06-03)


### Features

* **tag:** add prop to control max width ([a929ae0](https://github.com/dhis2/ui/commit/a929ae03e8cec2f2d29d7794c3dbc8be88a7adfc))

## [6.8.1](https://github.com/dhis2/ui/compare/v6.8.0...v6.8.1) (2021-06-03)


### Bug Fixes

* **table:** exclude data-table internal table elements stories ([#615](https://github.com/dhis2/ui/issues/615)) ([e0b33e4](https://github.com/dhis2/ui/commit/e0b33e4d35138f913c7002e5e430aaba2397a0f9))

# [6.8.0](https://github.com/dhis2/ui/compare/v6.7.0...v6.8.0) (2021-06-03)


### Features

* **alert-bar:** add hidden prop and refactor to function component ([#614](https://github.com/dhis2/ui/issues/614)) ([b9e9faa](https://github.com/dhis2/ui/commit/b9e9faadf3a097e03a8cdcf528d1a612aeb79c10))
* introduce data-table components ([#463](https://github.com/dhis2/ui/issues/463)) ([daf21d4](https://github.com/dhis2/ui/commit/daf21d4095d87300b2ae14837a126021b21f0c3e))

# [6.7.0](https://github.com/dhis2/ui/compare/v6.6.3...v6.7.0) (2021-05-26)


### Features

* **modal:** add "hide" prop ([7d68a08](https://github.com/dhis2/ui/commit/7d68a0843cdf963f6337157c20ebd59746052db0))

## [6.6.3](https://github.com/dhis2/ui/compare/v6.6.2...v6.6.3) (2021-05-26)


### Bug Fixes

* **chip:** change prop types so they accept any content ([8628508](https://github.com/dhis2/ui/commit/8628508c5fca25f7926cc7b156f9728e6591caeb))

## [6.6.2](https://github.com/dhis2/ui/compare/v6.6.1...v6.6.2) (2021-04-20)


### Bug Fixes

* **dropdown button:** adjust dropdown default position ([35d2687](https://github.com/dhis2/ui/commit/35d2687669d66dcf5fe91b2a56a6ea595435364a))

## [6.6.1](https://github.com/dhis2/ui/compare/v6.6.0...v6.6.1) (2021-04-13)


### Bug Fixes

* pass buttonLabel prop to FileInputField correctly ([#573](https://github.com/dhis2/ui/issues/573)) ([e4423db](https://github.com/dhis2/ui/commit/e4423db9a2853fa605f20b57d908b69d1f629355))

# [6.6.0](https://github.com/dhis2/ui/compare/v6.5.7...v6.6.0) (2021-03-24)


### Bug Fixes

* **checkbox:** make checkbox accessible ([33b3079](https://github.com/dhis2/ui/commit/33b3079c7d5e8c58f98f089a06ce96a58aebc6f2))
* **radio:** make radio accessible ([e4b9dbf](https://github.com/dhis2/ui/commit/e4b9dbfbef2b3bd1a6b6f15e09a2529a8c32b8fd))
* **switch:** make switch accessible ([9924cc0](https://github.com/dhis2/ui/commit/9924cc0049d7d0054052acdc3172fa6975f344a5))


### Features

* **input:** add role attribute for input component ([895dfbc](https://github.com/dhis2/ui/commit/895dfbc41dd2bb4370c39f3b22c9dffb8104b717))

## [6.5.7](https://github.com/dhis2/ui/compare/v6.5.6...v6.5.7) (2021-03-24)


### Bug Fixes

* **modal:** add ARIA dialog role to modals ([#545](https://github.com/dhis2/ui/issues/545)) ([80d448a](https://github.com/dhis2/ui/commit/80d448a7420fe437419108150a636fc5fae21e01))

## [6.5.7](https://github.com/dhis2/ui/compare/v6.5.6...v6.5.7) (2021-03-22)


### Bug Fixes

* **modal:** add ARIA dialog role to modals ([#545](https://github.com/dhis2/ui/issues/545)) ([80d448a](https://github.com/dhis2/ui/commit/80d448a7420fe437419108150a636fc5fae21e01))

## [6.5.6](https://github.com/dhis2/ui/compare/v6.5.5...v6.5.6) (2021-03-19)


### Bug Fixes

* **select:** set z-index to 1 on FilterInput used by selects ([#547](https://github.com/dhis2/ui/issues/547)) ([1a54efc](https://github.com/dhis2/ui/commit/1a54efc65b85911dfc90bff1dddb37b0a1e58386))

## [6.5.5](https://github.com/dhis2/ui/compare/v6.5.4...v6.5.5) (2021-03-11)


### Bug Fixes

* enforce min w and h to keep circle shape on small screens ([141cc53](https://github.com/dhis2/ui/commit/141cc53162763a3412ae8c1bb56a5c487ec2f201))

## [6.5.4](https://github.com/dhis2/ui/compare/v6.5.3...v6.5.4) (2021-03-11)


### Bug Fixes

* update LinearLoader story text ([#541](https://github.com/dhis2/ui/issues/541)) ([96e1134](https://github.com/dhis2/ui/commit/96e1134639fa57bbf5f3d1152e0724b0d5626149))

## [6.5.3](https://github.com/dhis2/ui/compare/v6.5.2...v6.5.3) (2021-03-05)


### Bug Fixes

* **profilemenu:** fetch helpPageLink from system settings ([#531](https://github.com/dhis2/ui/issues/531)) ([c9ded20](https://github.com/dhis2/ui/commit/c9ded201185f8623cd4113a44f85cc284d1cb5b7))

## [6.5.2](https://github.com/dhis2/ui/compare/v6.5.1...v6.5.2) (2021-03-05)


### Bug Fixes

* **help:** accessible colors for help text statuses ([fd63bc0](https://github.com/dhis2/ui/commit/fd63bc08616ea57bbc3e897a07b958288a4aa47f))

## [6.5.1](https://github.com/dhis2/ui/compare/v6.5.0...v6.5.1) (2021-03-01)


### Bug Fixes

* **modal:** correctly close modal when clicked above or below (LIBS-127) ([#522](https://github.com/dhis2/ui/issues/522)) ([d63baf7](https://github.com/dhis2/ui/commit/d63baf77de6de302e0f4f38793c008a3ce083359))

# [6.5.0](https://github.com/dhis2/ui/compare/v6.4.1...v6.5.0) (2021-02-25)


### Features

* **input:** add props for native max, min, step attributes ([739bfc9](https://github.com/dhis2/ui/commit/739bfc9673952a3d417de34465c43e4d69f0c45b))
* **input-field:** add props for native max, min, step attr.'s ([8e7e25f](https://github.com/dhis2/ui/commit/8e7e25f406574631c55bd16a4a7e604dec917612))

## [6.4.1](https://github.com/dhis2/ui/compare/v6.4.0...v6.4.1) (2021-02-24)


### Bug Fixes

* **tooltip:** configure open and close delays via prop (LIBS-126) ([#511](https://github.com/dhis2/ui/issues/511)) ([c572603](https://github.com/dhis2/ui/commit/c57260331e676f9d4c3d124636449b23ace0d710))

# [6.4.0](https://github.com/dhis2/ui/compare/v6.3.0...v6.4.0) (2021-02-24)


### Features

* **table:** add role attributes for table components ([8c6c700](https://github.com/dhis2/ui/commit/8c6c700cb330ef84bd79343c10e5765d2d966a0d))

# [6.3.0](https://github.com/dhis2/ui/compare/v6.2.3...v6.3.0) (2021-02-24)


### Bug Fixes

* **icons:** adjust IconBlock16, IconBlock24 alignment ([a79fc27](https://github.com/dhis2/ui/commit/a79fc27e454d397a8ed46ffd298339e4f0554e9b))
* **icons:** adjust IconClock16 alignment ([debdbf1](https://github.com/dhis2/ui/commit/debdbf175a67345510d794732d4142eb302097ef))


### Features

* **icons:** add IconClockHistory16, IconClockHistory24 ([b2e23dc](https://github.com/dhis2/ui/commit/b2e23dc93af926144904bc20d507a6738f0b7d3a))

## [6.2.3](https://github.com/dhis2/ui/compare/v6.2.2...v6.2.3) (2021-02-18)


### Bug Fixes

* always load i18next from locales/index to ensure translation strings are loaded (LIBS-120) ([#510](https://github.com/dhis2/ui/issues/510)) ([78e1ebe](https://github.com/dhis2/ui/commit/78e1ebec6fd68a139c3c2d10ce1415aeea796ae2))

## [6.2.2](https://github.com/dhis2/ui/compare/v6.2.1...v6.2.2) (2021-02-10)


### Bug Fixes

* **select:** update menu width when opening ([#501](https://github.com/dhis2/ui/issues/501)) ([c5ef0a7](https://github.com/dhis2/ui/commit/c5ef0a70fea678a0d2e924ca50e30e8a0c1c8dfc))

## [6.2.1](https://github.com/dhis2/ui/compare/v6.2.0...v6.2.1) (2021-02-05)


### Bug Fixes

* hide tooltips when reference is hidden ([#484](https://github.com/dhis2/ui/issues/484)) ([f283447](https://github.com/dhis2/ui/commit/f2834470f97332ea1882885f7b0b061a5de97b71))

# [6.2.0](https://github.com/dhis2/ui/compare/v6.1.7...v6.2.0) (2021-02-04)


### Features

* **icons:** dimension type 16px icons ([912a00d](https://github.com/dhis2/ui/commit/912a00d1c7877416162e32ea022c10c5c40ffc3e))

## [6.1.7](https://github.com/dhis2/ui/compare/v6.1.6...v6.1.7) (2021-02-02)


### Bug Fixes

* add outline to tab component when focused ([#482](https://github.com/dhis2/ui/issues/482)) ([4af504b](https://github.com/dhis2/ui/commit/4af504b7e4d2eee074a9c3efa95966b8ff31a079))

## [6.1.6](https://github.com/dhis2/ui/compare/v6.1.5...v6.1.6) (2021-01-27)


### Bug Fixes

* **header bar:** enforce size of 36px in header bar and 48px in profile menu for ImageIcon and TextIcon ([#465](https://github.com/dhis2/ui/issues/465)) ([787484a](https://github.com/dhis2/ui/commit/787484abba0dc8aaec48697497119a0b6e91b247))

## [6.1.5](https://github.com/dhis2/ui/compare/v6.1.4...v6.1.5) (2021-01-22)


### Bug Fixes

* **headerbar:** specify HeaderBar /api/me query fields required ([#464](https://github.com/dhis2/ui/issues/464)) ([fda8653](https://github.com/dhis2/ui/commit/fda865384c924ca05886977ff7bcc6e7011e8f1b))

## [6.1.4](https://github.com/dhis2/ui/compare/v6.1.3...v6.1.4) (2021-01-20)


### Bug Fixes

* **transfer:** move from decorator to Component Story Format for Transfer stories ([#461](https://github.com/dhis2/ui/issues/461)) ([b6c0bac](https://github.com/dhis2/ui/commit/b6c0bacff5769c0b12fdeee01fc0e9e6ad8305fc))

## [6.1.3](https://github.com/dhis2/ui/compare/v6.1.2...v6.1.3) (2021-01-14)


### Bug Fixes

* **headerbar:** use &lt;div&gt; instead of &lt;p&gt; for user avatar initials ([#460](https://github.com/dhis2/ui/issues/460)) ([a8f25d9](https://github.com/dhis2/ui/commit/a8f25d95fb31441497f98b635b780964069b03bb))

## [6.1.2](https://github.com/dhis2/ui/compare/v6.1.1...v6.1.2) (2021-01-11)


### Bug Fixes

* **icons:** add missing prop-types dependency ([fd7a448](https://github.com/dhis2/ui/commit/fd7a4488156be3224369060bc7fe936c4f2c1a25))
* **icons:** add missing react peer dependencies ([a7971fb](https://github.com/dhis2/ui/commit/a7971fb1f5cd115b673765ddd327d2132fc47b50))

## [6.1.1](https://github.com/dhis2/ui/compare/v6.1.0...v6.1.1) (2021-01-11)


### Bug Fixes

* **button:** pass name prop to button element ([c584b21](https://github.com/dhis2/ui/commit/c584b21121940c3095821b601c4cd07e101111f6))

# [6.1.0](https://github.com/dhis2/ui/compare/v6.0.2...v6.1.0) (2021-01-05)


### Features

* **ui-icons:** add visualization type icons in 24px ([1ae3876](https://github.com/dhis2/ui/commit/1ae3876e5e522569bda42cfae8f32a0cbbca416a))

## [6.0.2](https://github.com/dhis2/ui/compare/v6.0.1...v6.0.2) (2020-12-17)


### Bug Fixes

* **npm:** add consistent per-package readme ([e07fc7c](https://github.com/dhis2/ui/commit/e07fc7c76319186f6bd6e13062fb1d6e226d99db))
* **npm:** add homepage field to packages ([7cc5652](https://github.com/dhis2/ui/commit/7cc565245f9253a9eb50f1a80837bacd9d14a9ba))
* **npm:** remove outdated or superseded files ([100d04a](https://github.com/dhis2/ui/commit/100d04aca42e2ba151eb61c7f9d5c0978424e1b5))

## [6.0.1](https://github.com/dhis2/ui/compare/v6.0.0...v6.0.1) (2020-12-15)


### Bug Fixes

* **core:** fix circular dependencies ([#411](https://github.com/dhis2/ui/issues/411)) ([342f114](https://github.com/dhis2/ui/commit/342f1149c1a7905ac414e9f3a5adaeb73d36d117))

# [6.0.0](https://github.com/dhis2/ui/compare/v5.7.8...v6.0.0) (2020-12-10)


### Bug Fixes

* **ui-icons:** change world-16 icon color to black ([10790d3](https://github.com/dhis2/ui/commit/10790d3131477232cebe940bc601cc8e78134fd5))
* **ui-icons:** fix svg fill colors ([6d040fb](https://github.com/dhis2/ui/commit/6d040fbc7b7081f096f74e7e92972e78eb820972))


### Code Refactoring

* **ui-icons:** remove legacy icons ([d39857b](https://github.com/dhis2/ui/commit/d39857b91130b50099c38db91960c50317ac8ca0))


### Features

* **ui-icons:** add new icons ([e1a994e](https://github.com/dhis2/ui/commit/e1a994ed30e3ebbbca97d7a6dafff76e1e77b3ae))


### BREAKING CHANGES

* **ui-icons:** the existing ui-icons have been removed. These were
mostly meant for internal use. The components that have been removed
are: Account, Apps, ArrowDown, ArrowUp, AttachFile, CancelOutline,
Cancel, CheckboxRegular, CheckboxDense, ChevronRight, ChevronLeft,
Close, Email, Empty, Exit, FileUpload, FolderClosed, FolderOpen, Help,
Info, Message, RadioRegular, RadioDense, Settings, Single, Valid,
Warning, Info, Loading, StatusIcon, SwitchRegular and Upload. Please
ensure that you are not depending on these components before upgrading.

## [5.7.8](https://github.com/dhis2/ui/compare/v5.7.7...v5.7.8) (2020-11-27)


### Bug Fixes

* **IntersectionDetector:** use mixed export prop-types style ([6b18d8f](https://github.com/dhis2/ui/commit/6b18d8ffe58ab717f96224b462a45c467ec1b0d7))

## [5.7.7](https://github.com/dhis2/ui/compare/v5.7.6...v5.7.7) (2020-11-18)


### Bug Fixes

* use helpLink from settings end-point ([e2a1ac6](https://github.com/dhis2/ui/commit/e2a1ac6dbbd4b43331896678f0e8ca9e758f6a81))

## [5.7.6](https://github.com/dhis2/ui/compare/v5.7.5...v5.7.6) (2020-11-17)


### Bug Fixes

* **popover:** attach portal to current layer root ([e187ebf](https://github.com/dhis2/ui/commit/e187ebf7ddb9c656822f3ac9c7089e7e380f7573))

## [5.7.5](https://github.com/dhis2/ui/compare/v5.7.4...v5.7.5) (2020-11-17)


### Bug Fixes

* **headerbar:** adjust focus styles for accessibility ([ac85384](https://github.com/dhis2/ui/commit/ac85384f7a75d7d385bb7003837340d7afbc0f4b))
* **headerbar:** allow keyboard focus on apps drawer trigger ([16c847b](https://github.com/dhis2/ui/commit/16c847b89ad61d6982e299ed00d52f13f9b7c2cd))

## [5.7.4](https://github.com/dhis2/ui/compare/v5.7.3...v5.7.4) (2020-11-13)


### Bug Fixes

* cut release to finish jira migration ([ddf3bf4](https://github.com/dhis2/ui/commit/ddf3bf4f376a81cc4bed2cbf34931c60feb8434d))

## [5.7.3](https://github.com/dhis2/ui/compare/v5.7.2...v5.7.3) (2020-10-29)


### Bug Fixes

* **split-button:** adjust test and add demo story ([3b36404](https://github.com/dhis2/ui/commit/3b364048a6eb70a0eccb8bae36103d32258e7d06))
* **split-button:** stop showing icon in right button ([ec34e40](https://github.com/dhis2/ui/commit/ec34e404287b3a4ab2c24d400edae1404d70a04a))

## [5.7.2](https://github.com/dhis2/ui/compare/v5.7.1...v5.7.2) (2020-09-29)


### Bug Fixes

* **alertbar:** skip init on component update ([a6171a4](https://github.com/dhis2/ui/commit/a6171a4c42e6b0b27646c9d41440a5ab457cc69c))

## [5.7.1](https://github.com/dhis2/ui/compare/v5.7.0...v5.7.1) (2020-09-28)


### Bug Fixes

* **button:** adjust icon button sizes ([d811515](https://github.com/dhis2/ui/commit/d811515f63a580a3702f449b489e1e722cfcf33b))

# [5.7.0](https://github.com/dhis2/ui/compare/v5.6.2...v5.7.0) (2020-09-24)


### Features

* **orgunittree:** sort org units alphabetically ([1273d76](https://github.com/dhis2/ui/commit/1273d76e69e0cb12dd26c36980d1de26aeb0356c))
* **orgunittree:** sort org units alphabetically ([36c0369](https://github.com/dhis2/ui/commit/36c03698f38bc18b6acffb5c447e108d1e384fdb))

## [5.6.2](https://github.com/dhis2/ui/compare/v5.6.1...v5.6.2) (2020-09-23)


### Bug Fixes

* **input field ff:** forward type property of Field component ([a90ae09](https://github.com/dhis2/ui/commit/a90ae099306e6801d99f799ed5f15924dd7d97ae))
* **input field ff:** forward type property of Field component ([855e93c](https://github.com/dhis2/ui/commit/855e93c94609831047812b176d4227925a01bf75))

## [5.6.1](https://github.com/dhis2/ui/compare/v5.6.0...v5.6.1) (2020-09-21)


### Bug Fixes

* **menu:** stop using child's dense prop to set value of hideDivider ([162924d](https://github.com/dhis2/ui/commit/162924db1e41ee3db10263c8d16dcabf8fda39df))

# [5.6.0](https://github.com/dhis2/ui/compare/v5.5.11...v5.6.0) (2020-09-17)


### Features

* introduce pagination component with unit-tests, docs and demo ([d309081](https://github.com/dhis2/ui/commit/d30908113b80719d7f3a7603c20c59e811484163))

## [5.5.11](https://github.com/dhis2/ui/compare/v5.5.10...v5.5.11) (2020-09-17)


### Bug Fixes

* use &gt; as ns separator for translation with : ([f52499d](https://github.com/dhis2/ui/commit/f52499dc0fbca8d612be72251087e2b2ae4639ac))

## [5.5.10](https://github.com/dhis2/ui/compare/v5.5.9...v5.5.10) (2020-09-17)


### Bug Fixes

* **button:** adjust disabled styles ([0001fd0](https://github.com/dhis2/ui/commit/0001fd002cf7fde3a9a7625c224d61f0d1064126))

## [5.5.9](https://github.com/dhis2/ui/compare/v5.5.8...v5.5.9) (2020-09-16)


### Bug Fixes

* remove name property for select field labels ([b993e27](https://github.com/dhis2/ui/commit/b993e27a5733afdde29d9bce131addfeb8603574))

## [5.5.8](https://github.com/dhis2/ui/compare/v5.5.7...v5.5.8) (2020-09-16)


### Bug Fixes

* **intersection detector:** remove observer state variabe and condition ([3fc4637](https://github.com/dhis2/ui/commit/3fc4637029da277eef0e8d7049f64ba44f73aa85))
* **transfer:** make inifinite loading work when selecting options ([#257](https://github.com/dhis2/ui/issues/257)) ([04f0884](https://github.com/dhis2/ui/commit/04f0884dff80c35230f57d7a4c870aae5c68fe34))

## [5.5.7](https://github.com/dhis2/ui/compare/v5.5.6...v5.5.7) (2020-09-16)


### Bug Fixes

* use white background color for textarea instead of transparent ([e8c8f9d](https://github.com/dhis2/ui/commit/e8c8f9d766135d34cddea7fad5dd08c6dbc5418f))

## [5.5.6](https://github.com/dhis2/ui/compare/v5.5.5...v5.5.6) (2020-09-15)


### Bug Fixes

* add background to transfer option containers ([a0fa81f](https://github.com/dhis2/ui/commit/a0fa81fe8c6c9d743bfce27b0c0a07d7ed62c093))

## [5.5.5](https://github.com/dhis2/ui/compare/v5.5.4...v5.5.5) (2020-09-07)


### Bug Fixes

* **checkbox:** set label position to relative ([6f48565](https://github.com/dhis2/ui/commit/6f4856525e382aea0b1963f848ae5364ae811e50))

## [5.5.4](https://github.com/dhis2/ui/compare/v5.5.3...v5.5.4) (2020-09-07)


### Bug Fixes

* stop using css transform for centering modal and centered-content ([2b326d0](https://github.com/dhis2/ui/commit/2b326d09c82db78a5abc5341c73fecfebf60e8b2))

## [5.5.3](https://github.com/dhis2/ui/compare/v5.5.2...v5.5.3) (2020-08-31)


### Bug Fixes

* **menu-item:** make sure onClick is undefined when disabled ([1bcd1f8](https://github.com/dhis2/ui/commit/1bcd1f8117cf2afb928bc50984f8611f701f5d65))

## [5.5.2](https://github.com/dhis2/ui/compare/v5.5.1...v5.5.2) (2020-08-24)


### Bug Fixes

* **radio:** no margin if no label ([5cae414](https://github.com/dhis2/ui/commit/5cae414c8381ddf5fba260803fabb05e43952acc))

## [5.5.1](https://github.com/dhis2/ui/compare/v5.5.0...v5.5.1) (2020-08-20)


### Bug Fixes

* **transfer:** pass correct "selected" value to renderOption call ([96c19db](https://github.com/dhis2/ui/commit/96c19dbedbec8b468fb832157c298ff3339f737d))
* **transfer:** pass correct selected value to renderOption ([5cc0242](https://github.com/dhis2/ui/commit/5cc0242d952807ffee8d4fa288c821b82d604551))

# [5.5.0](https://github.com/dhis2/ui/compare/v5.4.2...v5.5.0) (2020-08-14)


### Features

* **transfer:** add loading props ([ce6fa84](https://github.com/dhis2/ui/commit/ce6fa8465f5e7763a1a99846246f754d6ed5fb1e))
* **transfer:** add onSourceEndReached & onPickedEndReached callbacks ([2a51e79](https://github.com/dhis2/ui/commit/2a51e79f147b0355531dae8a2d1c6c3cc1dfd74f))
* **transfer:** add requested improvements ([5ccddf3](https://github.com/dhis2/ui/commit/5ccddf3bf816b9c23d37d45ae37b33bf75c6d7a5))
* **transfer:** allow filtering the picked options ([479c091](https://github.com/dhis2/ui/commit/479c091652c8378476d758683dddd68dedc9ce15))

## [5.4.2](https://github.com/dhis2/ui/compare/v5.4.1...v5.4.2) (2020-08-14)


### Bug Fixes

* **radio:** position: relative on label to fix modal jumps ([c8a2671](https://github.com/dhis2/ui/commit/c8a26712e5d703a64fc10c6a806d7fdbd3da74f1))

## [5.4.1](https://github.com/dhis2/ui/compare/v5.4.0...v5.4.1) (2020-08-13)


### Bug Fixes

* **button:** add disabled style for toggled button ([626f88d](https://github.com/dhis2/ui/commit/626f88dc9e1d20e0cca23ea6df930bd8c71b80cc))
* **button:** minor style changes for toggled-button ([f2542a1](https://github.com/dhis2/ui/commit/f2542a1ef8aa302ecaff33d7e27730c732e46419))

# [5.4.0](https://github.com/dhis2/ui/compare/v5.3.3...v5.4.0) (2020-08-12)


### Features

* **togglebutton:** add toggled as button prop ([cf79513](https://github.com/dhis2/ui/commit/cf79513017614fd4717c6a3f4249dcd6fb4ed3e7))

## [5.3.3](https://github.com/dhis2/ui/compare/v5.3.2...v5.3.3) (2020-08-11)


### Bug Fixes

* move internal and singleton dependencies to peerDependencies ([7e8a827](https://github.com/dhis2/ui/commit/7e8a827d6ad0de7d810e4e643fa6f3a6f801e540))

## [5.3.2](https://github.com/dhis2/ui/compare/v5.3.1...v5.3.2) (2020-08-11)


### Bug Fixes

* remove margin of first child conditionally for correct alignment ([d212ced](https://github.com/dhis2/ui/commit/d212ced73920062a06c7b43f91b9589549239387))
* **button strip:** allow everything as children ([db6a725](https://github.com/dhis2/ui/commit/db6a7259168cd858cc801223aa47951f947ea6df))
* **button strip:** ensure spacing by wrapping children with div ([82532f2](https://github.com/dhis2/ui/commit/82532f2f384153f2f69b972bf7e6fc918ce80445))
* **button strip:** remove margin of first child for correct alignment ([a2b5c2e](https://github.com/dhis2/ui/commit/a2b5c2e18917021ff485c4f6cc4145af79759a18))

## [5.3.1](https://github.com/dhis2/ui/compare/v5.3.0...v5.3.1) (2020-08-10)


### Bug Fixes

* **button:** reduce small button icon only padding ([92d7058](https://github.com/dhis2/ui/commit/92d70588d3274271f6169d6da1356d69e0e0a228))

# [5.3.0](https://github.com/dhis2/ui/compare/v5.2.0...v5.3.0) (2020-07-28)


### Features

* **intersectiondetector:** add component ([4d96be1](https://github.com/dhis2/ui/commit/4d96be19a9330dc403af1cb65615f2aa55c6b7c0))

# [5.2.0](https://github.com/dhis2/ui/compare/v5.1.3...v5.2.0) (2020-07-23)


### Features

* **table:** add alternateRowBgColor prop (default: true) (TECH-416) ([c33168f](https://github.com/dhis2/ui/commit/c33168fd90f1e8967bb194e931eed094f824eb5a))
* **table:** add alternateRowBgColor prop (default: true) (TECH-416) ([fec8008](https://github.com/dhis2/ui/commit/fec8008029f228dd7b1b4ae9cd0c5417e7bc28e8))

## [5.1.3](https://github.com/dhis2/ui/compare/v5.1.2...v5.1.3) (2020-07-23)


### Bug Fixes

* **button:** fix padding of icon only button & don't use ButtonBase ([39564cc](https://github.com/dhis2/ui/commit/39564cc5d42235598e57b7bc0dd0a1657d8fec06))
* **button:** use correct padding when displaying only the icon ([a2445b9](https://github.com/dhis2/ui/commit/a2445b90646f9b0737636d87b59347c4b8ca45f9))

## [5.1.2](https://github.com/dhis2/ui/compare/v5.1.1...v5.1.2) (2020-07-10)


### Bug Fixes

* add prop selected to renderOption ([4a61df0](https://github.com/dhis2/ui/commit/4a61df0f8c752e5f07ad0a2dc57d2c8369aff2ef))

## [5.1.1](https://github.com/dhis2/ui/compare/v5.1.0...v5.1.1) (2020-07-10)


### Bug Fixes

* add prop placeholder to Filter and filterPlaceholder to Transfer ([388b556](https://github.com/dhis2/ui/commit/388b55686ff91e6c132b8f06e2fa86fcdbf9ef00))
* add prop rightHeader to Transfer ([f9a1042](https://github.com/dhis2/ui/commit/f9a1042fb495effa3444792fc1db9f0b43f73bbb))

# [5.1.0](https://github.com/dhis2/ui/compare/v5.0.7...v5.1.0) (2020-07-09)


### Features

* **organisation-unit-tree:** include displayName in onChange payload ([23f0eed](https://github.com/dhis2/ui/commit/23f0eedc17d9f28b8694b670a25271f9a917f881))

## [5.0.7](https://github.com/dhis2/ui/compare/v5.0.6...v5.0.7) (2020-07-02)


### Bug Fixes

* **switch:** use input value for value instead of checked prop ([65c6406](https://github.com/dhis2/ui/commit/65c64067e5ddef49f22f4c08ed898c0daf9e3482))

## [5.0.6](https://github.com/dhis2/ui/compare/v5.0.5...v5.0.6) (2020-07-02)


### Bug Fixes

* **switchfield:** use correct prop-type for value prop ([05576c2](https://github.com/dhis2/ui/commit/05576c2a4c9d96eaefac90fab5de7ed8912dad8e))

## [5.0.5](https://github.com/dhis2/ui/compare/v5.0.4...v5.0.5) (2020-06-24)


### Bug Fixes

* **box:** add missing semicolon to fix styles not being applied ([2ea7ca0](https://github.com/dhis2/ui/commit/2ea7ca0a07fcb8ccbff7316c0c6169e9e29e53f7))

## [5.0.4](https://github.com/dhis2/ui/compare/v5.0.3...v5.0.4) (2020-06-23)


### Bug Fixes

* **select:** check if select has been mounted before accessing ref ([d1d70cb](https://github.com/dhis2/ui/commit/d1d70cba311729b52ae2bf13b49bf2882156b4f4))

## [5.0.3](https://github.com/dhis2/ui/compare/v5.0.2...v5.0.3) (2020-06-10)


### Bug Fixes

* **modal:** add max height and width so Modal become scrollable ([61bf5b8](https://github.com/dhis2/ui/commit/61bf5b8457bdb4d4647b4d0c74aa75a78deb54ff))

## [5.0.2](https://github.com/dhis2/ui/compare/v5.0.1...v5.0.2) (2020-06-09)


### Bug Fixes

* **popper:** use correct sharedPropType name for reference prop ([262ac0a](https://github.com/dhis2/ui/commit/262ac0aa62bd134b8346250ade027ceba1bc9982))

## [5.0.1](https://github.com/dhis2/ui/compare/v5.0.0...v5.0.1) (2020-06-03)


### Bug Fixes

* **headerbar:** hide app links from unprivileged users ([7d12f40](https://github.com/dhis2/ui/commit/7d12f40aad13e28768befadb63939d10334eb6c2))
* **headerbar:** hide app links from unprivileged users ([4cf5ed8](https://github.com/dhis2/ui/commit/4cf5ed8f74fee26aacbc3f2d3d4af7fde8649416))
* **headerbar:** prevent error if authorities is not an array ([ecd1ba4](https://github.com/dhis2/ui/commit/ecd1ba4201cf70f767a87af2772d13b36349a0ef))

# [5.0.0](https://github.com/dhis2/ui/compare/v4.0.0...v5.0.0) (2020-05-28)


### Bug Fixes

* **headerbar:** correctly select and use user locale and application title text ([1c9d055](https://github.com/dhis2/ui/commit/1c9d055e735f6e32706b91e4f75d8be6e6096860))
* **headerbar:** escape regex special chars in search ([2f11c96](https://github.com/dhis2/ui/commit/2f11c96d27398a612ce80beeb52046255d4f8776))
* **field:** fix prop-type warning ([d55d049](https://github.com/dhis2/ui/commit/d55d0495e20590820e331d251642e528cea30add))
* **icons:** add missing icon file ([de0a157](https://github.com/dhis2/ui/commit/de0a1578ad70d127a184868f54d53723acedd29c))
* **popover:** fix arrow rotation ([880395b](https://github.com/dhis2/ui/commit/880395b7631a62281b66aced1a7044d70ed6c878))
* **field:** no top margin if no label for field ([a2d0bad](https://github.com/dhis2/ui/commit/a2d0badea9e384d9047dc2f05a2a0705249a4561))
* **noticebox:** add missing export ([ec2a739](https://github.com/dhis2/ui/commit/ec2a739d19215196b148459f1b00d6d627aa1d10))
* **prop-types:** add missing dhis2 prop-types for ui-icons ([c207524](https://github.com/dhis2/ui/commit/c2075240b70c39ccc380d2817b387911a29cebc5))
* **select:** debounce menu width measurement ([0e17c59](https://github.com/dhis2/ui/commit/0e17c598e1e82d40c5145e5135007bffe507200f))
* **widgets:** add translated default texts ([c85342d](https://github.com/dhis2/ui/commit/c85342df741a960cd44a8f53a9a250be9e56d7f1))
* **forms:** display submit errors ([9f74e89](https://github.com/dhis2/ui/commit/9f74e897f9ee60ae121b05e1442ff356aff9468a))
* **forms:** update final-form to fix setstate warning ([1bc62b9](https://github.com/dhis2/ui/commit/1bc62b9dc0d2215fc60f3cdacd2304f7a09730d3))
* **createnumberrange:** update number range validation error to match actual bounds ([646f782](https://github.com/dhis2/ui/commit/646f782e7dbbc6bb2da4340d76ce55c7d5ab25db))


### Code Refactoring

* **transfer:** align with select & monorepo structure ([c15477d](https://github.com/dhis2/ui/commit/c15477dcaa582fc059dab35adfc24a19527b7f0c)), closes [#50](https://github.com/dhis2/ui/issues/50)
* **transfer:** align with select & monorepo structure ([d50f960](https://github.com/dhis2/ui/commit/d50f960a675941d8052bae473003895c837a737a))
* **layering:** layers and overlay components ([24ead4c](https://github.com/dhis2/ui/commit/24ead4c31a650cfedf3221a5086baf911ea1e544))
* **menu:** make menu click-based and reorganise related components ([a8b26a0](https://github.com/dhis2/ui/commit/a8b26a0984f892ec9ea61a2c40bb6226e66903a9))
* **forms:** move to more explicit final-form api ([a76da00](https://github.com/dhis2/ui/commit/a76da00bffed6e1a7fce2a6a29505ae58ea0db52))
* **popover:** rename popover prop ([f7d5c20](https://github.com/dhis2/ui/commit/f7d5c20dd111789fa7230aa0f84eeaf0487df4be))
* **checkboxfield:** move to ui-widgets ([d979d96](https://github.com/dhis2/ui/commit/d979d96010347d7f22fe40b8af126f9901f5230c))
* **core:** add forward refs to base components ([699b194](https://github.com/dhis2/ui/commit/699b1945e83f6551d34137b9a650a580a0918d53))
* **core:** move fields to widgets ([3b763fa](https://github.com/dhis2/ui/commit/3b763fa8b3f1d36b8090cf037dd2d4135ca1d56c))
* **core:** reimplement Field ([fbdafb8](https://github.com/dhis2/ui/commit/fbdafb800eb2033ad9b673350243bdc0d49a8f02))
* **forms:** namespace final-form and react-final-form re-exports ([c59e0bb](https://github.com/dhis2/ui/commit/c59e0bb50ddb82a6c79589727a15483b98b45261))
* **select:** use string based selection in multi- and single-select ([e3627a4](https://github.com/dhis2/ui/commit/e3627a479577a7bbd3d78e86f5fbf93e2ca57971))
* **fileinputfield:** move to ui-widgets ([6059625](https://github.com/dhis2/ui/commit/6059625a46329858e5cc9180ff837d1f3474c796))
* **fileinputfieldwithlist:** move to ui-widgets ([a512f00](https://github.com/dhis2/ui/commit/a512f007e4716f925502216824ad9a8ac925f2f8))
* **inputfield:** move to ui-widgets ([50d9009](https://github.com/dhis2/ui/commit/50d9009b5c6fa5effdbcb67fed985f0a87c1cac0))
* **multiselectfield:** move to ui-widgets ([c3d42ad](https://github.com/dhis2/ui/commit/c3d42ad495eae9858b946dfc8acaa4027febacf7))
* **singleselectfield:** move to ui-widgets ([e09c70c](https://github.com/dhis2/ui/commit/e09c70cb6a15cd28d28f93a2e11f2c68b7033774))
* **switchfield:** move to ui-widgets ([2baa52a](https://github.com/dhis2/ui/commit/2baa52a0048818312d0fd3f6b0591341615d604b))
* **textareafield:** move to ui-widgets ([3ef63da](https://github.com/dhis2/ui/commit/3ef63da69ce5c377a298d9b2af55bac567495e08))
* **togglegroupfield:** migrate to ui-widgets ([db55448](https://github.com/dhis2/ui/commit/db55448e4aa50d98eafe3d21cefd3b89439b66be))
* **ui:** list breaking changes ([7ceddf0](https://github.com/dhis2/ui/commit/7ceddf087562e04f70116a9d6ff696ae416cfd59))
* **forms:** rename form components ([7479f613](https://github.com/dhis2/ui/commit/7479f6135a2a695a85c0d93d7841729d738767ef))


### Features

* **constants:** export constants as well ([51c2eb0](https://github.com/dhis2/ui/commit/51c2eb0b62fdb222708b8a08c13d1aab0192a2b6))
* **noticebox:** add noticebox component ([357ef6d](https://github.com/dhis2/ui/commit/357ef6d45e739d53cf1cef7933ed121259016f54))
* **constants:** move and expose the common proptypes ([1bb0f9d](https://github.com/dhis2/ui/commit/1bb0f9d42077bc204923ecd502225c5fa5da3c3a))
* **forms:** integrate @dhis2/ui-forms ([af49144](https://github.com/dhis2/ui/commit/af49144e20c5b01197e01472c6514129d2abce6f))
* **ui:** expose @dhis2/ui-forms through metapackage ([88a3782](https://github.com/dhis2/ui/commit/88a3782db4f337e80079824138f76cc5b5c4a6b1))


### BREAKING CHANGES

* **transfer:** The Transfer component now expects options to be passed in as objects, not as children. Custom components can be provided via the optionComponent prop for all options or via the component property on an individual option.
* **transfer:** The Transfer component now expects strings as selected values instead of option objects.
* **transfer:** The Transfer component is now part of `widgets`
* **popover:** The Popover's `onBackdropClick` prop has been renamed to `onClickOutside`
* **menu:** MenuList was renamed to Menu
* **menu:** Menu was renamed to FlyoutMenu
* **menu:** The sub-menus now open on click instead of hover
* **menu:** We have introduced a dedicated `MenuDivider` and `MenuSectionHeader`
* **menu:** To create sub-menus, you can now add MenuItems directly under a parent MenuItem, no need to wrap them in a Menu/FlyoutMenu anymore
* **core:** Relocate all *Field components to @dhis2/ui-widgets. They can be accessed from `@dhis2/ui` using named exports.
* **core:** Field has been reimplemented to compose a field control, it now adds the Label, Help, Validation components instead of being a simple div wrapper, which allows us to avoid the code duplication in each *Field component.
* **core:** ToggleGroup has been removed. Use a FieldSet for grouping form controls.
* **togglegroupfield:** ToggleGroupField has been renamed to FieldSetField, which adds the necessary Label, Help, and Validation components to an entire group of components.
* **field:** Field now provides a composition to provide all necessary things for a *Field component.
* **radiogroup:** RadioGroup has been deleted.
* **checkboxgroup:** CheckboxGroup has been deleted.
* **checkboxgroupcontrol:** CheckboxGroupControl has been deleted.
* **radiogroupcontrol:** RadioGroupControl has been deleted.
* **forms:** final-form and react-final-form exports are now re-exported under the named exports FinalForm and ReactFinalForm respectively.
* **layering:** We changed the set of components used to produce various types of overlays: `Layer` is an overlay component that fills the entire screen/page. Besides that it is also a key component to stack various components on top of one another. `ComponentCover` is a similar component that only fills its parent, provided that has a non-static position. Both the `Layer` and the `ComponentCover` accept an `onClick` and a `translucent` prop. `CenterContent` is a component that does exactly what it says on the tin. It also has a `position` prop which can be used to vertically align the content at the `top`, `middle` (default), or `bottom`. These new components replace the `Backdrop` and the `ScreenCover`, which had a slightly unclear scope and have now been removed. The `Layer` uses the `LayerContext` internally to control the stacking logic. This context has also been exposed via the `useLayerContext` hook, which can be used to append portals to the current layer-node.
* **singleselect:** SingleSelect selection is now a string instead of an object with a value and label property
* **multiselect:** MultiSelect selection is now an array of strings instead of an array of objects with a value and label property
* **core:** base components can hold a ref.
* **forms:** Postfix all the `@dhis2/ui-forms` components with 'FieldFF' to avoid conflicts with the base components in `@dhis2/ui-core` and `@dhis2/ui-widgets`, since all components are now exported in `@dhis2/ui`. The FF stands for final-form, clarifying that the component is tied to final-form and making the relation with our regular Field components more clear. So, for example, instead of the regular `<Input />` we used to export from `ui-forms` we now have `<InputFieldFF />`
* **widgets:** The `<FieldSetField />` component has been renamed to `<FieldGroup />`
* **forms:** The `<GroupControl />` component has been renamed to `<FieldGroupFF />`
* **textareafield:** Import path changes from @dhis2/ui-core to @dhis2/ui or @dhis2/ui-widgets.
* **switchfield:** Import path for SwichField changes from @dhis2/ui-core to @dhis2/ui or @dhis2/ui-widgets.
* **singleselectfield:** Import path for SingleSelectField changes from @dhis2/ui-core to @dhis2/ui or @dhis2/ui-widgets.
* **multiselectfield:** MultiSelectField import path changes from @dhis2/ui-core to @dhis2/ui-widgets or @dhis2/ui
* **inputfield:** Move InputField from ui-core to ui-widgets, new import path at @dhis2/ui-widgets or @dhis2/ui.
* **fileinputfieldwithlist:** Move FileInputFieldWithList from ui-core to ui-widgets, new import from @dhis2/ui-widgets or @dhis2/ui.
* **fileinputfield:** Move FileInputField from ui-core to ui-widgets. New import path from '@dhis2/ui-widgets' or '@dhis2/ui'.
* **checkboxfield:** CheckboxField has moved from ui-core to ui-widgets.
* **togglegroupfield:** move the ToggleGroupField component from ui-core to ui-widgets.
* **ui:** Rename the Constrictor component to Box, which is shorter and thus easier to type. This also expands the capabilities of Box to make it more Box-like.
* **ui:** Replace SwitchGroupField, RadioGroupField, CheckboxGroupField with ToggleGroupField.
* **ui:** Replace SwitchGroup, RadioGroup, CheckboxGroup with ToggleGroup.
* **ui:** The exports: colors, theme, layers, spacers, spacersNum, and elevations, have been moved from @dhis2/ui-core to @dhis2/ui-constants for better code reuse.

# [5.0.0-alpha.21](https://github.com/dhis2/ui/compare/v5.0.0-alpha.20...v5.0.0-alpha.21) (2020-05-28)


### Bug Fixes

* correctly select and use user locale and application title text ([1c9d055](https://github.com/dhis2/ui/commit/1c9d055e735f6e32706b91e4f75d8be6e6096860))
* escape regex special chars in search ([2f11c96](https://github.com/dhis2/ui/commit/2f11c96d27398a612ce80beeb52046255d4f8776))

# [5.0.0-alpha.20](https://github.com/dhis2/ui/compare/v5.0.0-alpha.19...v5.0.0-alpha.20) (2020-05-28)


### Code Refactoring

* **transfer:** align with select & monorepo structure ([c15477d](https://github.com/dhis2/ui/commit/c15477dcaa582fc059dab35adfc24a19527b7f0c)), closes [#50](https://github.com/dhis2/ui/issues/50)
* **transfer:** align with select & monorepo structure ([d50f960](https://github.com/dhis2/ui/commit/d50f960a675941d8052bae473003895c837a737a))


### BREAKING CHANGES

* **transfer:** The Transfer component now expects options to be passed in as objects, not as children. Custom components can be provided via the optionComponent prop for all options or via the component property on an individual option.
* **transfer:** The Transfer component now expects strings as selected
values instead of option objects.
* **transfer:** The Transfer component is now part of widgets
* **transfer:** The Transfer component now expects strings as selected
values instead of option objects.
* **transfer:** The Transfer component is now part of `widgets`

# [5.0.0-alpha.19](https://github.com/dhis2/ui/compare/v5.0.0-alpha.18...v5.0.0-alpha.19) (2020-05-26)


### Bug Fixes

* **popover:** fix arrow rotation ([880395b](https://github.com/dhis2/ui/commit/880395b7631a62281b66aced1a7044d70ed6c878))
* fix improper merge resolution ([0daeffb](https://github.com/dhis2/ui/commit/0daeffb88f0e3791352f25945f442a0d6b3624e6))


### Code Refactoring

* rename popover prop ([f7d5c20](https://github.com/dhis2/ui/commit/f7d5c20dd111789fa7230aa0f84eeaf0487df4be))


### BREAKING CHANGES

* The Popover's `onBackdropClick` prop has been renamed to `onClickOutside`

# [5.0.0-alpha.18](https://github.com/dhis2/ui/compare/v5.0.0-alpha.17...v5.0.0-alpha.18) (2020-05-26)


### Code Refactoring

* make menu click-based and reorganise related components ([a8b26a0](https://github.com/dhis2/ui/commit/a8b26a0984f892ec9ea61a2c40bb6226e66903a9))


### BREAKING CHANGES

* Fully overhauled Menu and related components:
- MenuList was renamed to Menu
- Menu was renamed to FlyoutMenu
- The sub-menus now open on click instead of hover
- We have introduced a dedicated `MenuDivider` and `MenuSectionHeader`
- To create sub-menus, you can now add MenuItems directly under a parent MenuItem, no need to wrap them in a Menu/FlyoutMenu anymore

# [5.0.0-alpha.17](https://github.com/dhis2/ui/compare/v5.0.0-alpha.16...v5.0.0-alpha.17) (2020-05-20)


### Bug Fixes

* **select:** debounce menu width measurement ([0e17c59](https://github.com/dhis2/ui/commit/0e17c598e1e82d40c5145e5135007bffe507200f))

# [5.0.0-alpha.16](https://github.com/dhis2/ui/compare/v5.0.0-alpha.15...v5.0.0-alpha.16) (2020-05-20)


### Bug Fixes

* **widgets:** add translated default texts ([c85342d](https://github.com/dhis2/ui/commit/c85342df741a960cd44a8f53a9a250be9e56d7f1))

# [5.0.0-alpha.15](https://github.com/dhis2/ui/compare/v5.0.0-alpha.14...v5.0.0-alpha.15) (2020-05-19)


### Features

* **constants:** export constants as well ([51c2eb0](https://github.com/dhis2/ui/commit/51c2eb0b62fdb222708b8a08c13d1aab0192a2b6))

# [5.0.0-alpha.14](https://github.com/dhis2/ui/compare/v5.0.0-alpha.13...v5.0.0-alpha.14) (2020-04-30)


### Bug Fixes

* **prop-types:** add missing dhis2 prop-types for ui-icons ([c207524](https://github.com/dhis2/ui/commit/c2075240b70c39ccc380d2817b387911a29cebc5))

# [5.0.0-alpha.13](https://github.com/dhis2/ui/compare/v5.0.0-alpha.12...v5.0.0-alpha.13) (2020-04-30)


### Bug Fixes

* **noticebox:** add missing export ([ec2a739](https://github.com/dhis2/ui/commit/ec2a739d19215196b148459f1b00d6d627aa1d10))

# [5.0.0-alpha.12](https://github.com/dhis2/ui/compare/v5.0.0-alpha.11...v5.0.0-alpha.12) (2020-04-30)


### Bug Fixes

* **field:** fix prop-type warning ([d55d049](https://github.com/dhis2/ui/commit/d55d0495e20590820e331d251642e528cea30add))

# [5.0.0-alpha.11](https://github.com/dhis2/ui/compare/v5.0.0-alpha.10...v5.0.0-alpha.11) (2020-04-29)


### Bug Fixes

* **core:** no top margin if no label for field ([a2d0bad](https://github.com/dhis2/ui/commit/a2d0badea9e384d9047dc2f05a2a0705249a4561))


### Code Refactoring

* **core:** move fields to widgets ([3b763fa](https://github.com/dhis2/ui/commit/3b763fa8b3f1d36b8090cf037dd2d4135ca1d56c))
* **core:** reimplement Field ([fbdafb8](https://github.com/dhis2/ui/commit/fbdafb800eb2033ad9b673350243bdc0d49a8f02))
* move to more explicit final-form api ([a76da00](https://github.com/dhis2/ui/commit/a76da00bffed6e1a7fce2a6a29505ae58ea0db52))


### BREAKING CHANGES

* **core:** Relocate all *Field components to @dhis2/ui-widgets.
They can be accessed from `@dhis2/ui` using named exports.
* **core:** Field has been reimplemented to compose a field
control, it now adds the Label, Help, Validation components instead of
being a simple div wrapper, which allows us to avoid the code
duplication in each *Field component.
* **core:** ToggleGroup has been removed. Use a FieldSet for
grouping form controls.

BREKING CHANGE: ToggleGroupField has been renamed to FieldSetField,
which adds the necessary Label, Help, and Validation components to an
entire group of components.
* Field now provides a composition to provide all
necessary things for a *Field component.
* RadioGroup has been deleted.
* CheckboxGroup has been deleted.
* CheckboxGroupControl has been deleted.
* RadioGroupControl has been deleted.

# [5.0.0-alpha.10](https://github.com/dhis2/ui/compare/v5.0.0-alpha.9...v5.0.0-alpha.10) (2020-04-23)


### Code Refactoring

* **forms:** namespace final-form and react-final-form re-exports ([c59e0bb](https://github.com/dhis2/ui/commit/c59e0bb50ddb82a6c79589727a15483b98b45261))


### BREAKING CHANGES

* **forms:** final-form and react-final-form exports are now re-exported under the named exports FinalForm and ReactFinalForm respectively.

# [5.0.0-alpha.9](https://github.com/dhis2/ui/compare/v5.0.0-alpha.8...v5.0.0-alpha.9) (2020-04-23)


### Bug Fixes

* display submit errors ([9f74e89](https://github.com/dhis2/ui/commit/9f74e897f9ee60ae121b05e1442ff356aff9468a))

# [5.0.0-alpha.8](https://github.com/dhis2/ui/compare/v5.0.0-alpha.7...v5.0.0-alpha.8) (2020-04-22)


### Bug Fixes

* update number range validation error to match actual bounds ([646f782](https://github.com/dhis2/ui/commit/646f782e7dbbc6bb2da4340d76ce55c7d5ab25db))

# [5.0.0-alpha.7](https://github.com/dhis2/ui/compare/v5.0.0-alpha.6...v5.0.0-alpha.7) (2020-04-22)


### Bug Fixes

* update final-form to fix setstate warning ([1bc62b9](https://github.com/dhis2/ui/commit/1bc62b9dc0d2215fc60f3cdacd2304f7a09730d3))

# [5.0.0-alpha.6](https://github.com/dhis2/ui/compare/v5.0.0-alpha.5...v5.0.0-alpha.6) (2020-04-20)


### Bug Fixes

* **icons:** add missing icon file ([de0a157](https://github.com/dhis2/ui/commit/de0a1578ad70d127a184868f54d53723acedd29c))

# [5.0.0-alpha.5](https://github.com/dhis2/ui/compare/v5.0.0-alpha.4...v5.0.0-alpha.5) (2020-04-16)

### Code Refactoring

* layers and overlay components ([24ead4c](https://github.com/dhis2/ui/commit/24ead4c31a650cfedf3221a5086baf911ea1e544))


### BREAKING CHANGES

* These new components replace the `Backdrop` and the `ScreenCover`, which had a slightly unclear scope and have now been removed.

# [5.0.0-alpha.4](https://github.com/dhis2/ui/compare/v5.0.0-alpha.3...v5.0.0-alpha.4) (2020-04-08)


### Features

* add noticebox component ([357ef6d](https://github.com/dhis2/ui/commit/357ef6d45e739d53cf1cef7933ed121259016f54))

# [5.0.0-alpha.3](https://github.com/dhis2/ui/compare/v5.0.0-alpha.2...v5.0.0-alpha.3) (2020-04-01)


### Code Refactoring

* use string based selection in multi- and single-select ([e3627a4](https://github.com/dhis2/ui/commit/e3627a479577a7bbd3d78e86f5fbf93e2ca57971))


### BREAKING CHANGES

* - SingleSelect selection is now a string instead of an object with a value and label property
- MultiSelect selection is now an array of strings instead of an array of objects with a value and label property

# [5.0.0-alpha.2](https://github.com/dhis2/ui/compare/v5.0.0-alpha.1...v5.0.0-alpha.2) (2020-03-24)


### Code Refactoring

* **core:** add forward refs to base components ([699b194](https://github.com/dhis2/ui/commit/699b1945e83f6551d34137b9a650a580a0918d53))
* move all core components to widgets ([d6f8a7b](https://github.com/dhis2/ui/commit/d6f8a7b0a379e27a4a0a38968efc2514c3938be5))


### BREAKING CHANGES

* **core:** base components can hold a ref.
* All @dhis2/ui-core exports have been migrated to
@dhis2/ui-widgets.

# [5.0.0-alpha.1](https://github.com/dhis2/ui/compare/v4.0.0...v5.0.0-alpha.1) (2020-03-19)


### Bug Fixes

* **root:** update repourl ([7e6eedc](https://github.com/dhis2/ui/commit/7e6eedc9e9048cc98b04a5d25e76b7471249310c))


### Code Refactoring

* **checkboxfield:** move to ui-widgets ([d979d96](https://github.com/dhis2/ui/commit/d979d96010347d7f22fe40b8af126f9901f5230c))
* **fileinputfield:** move to ui-widgets ([6059625](https://github.com/dhis2/ui/commit/6059625a46329858e5cc9180ff837d1f3474c796))
* **fileinputfieldwithlist:** move to ui-widgets ([a512f00](https://github.com/dhis2/ui/commit/a512f007e4716f925502216824ad9a8ac925f2f8))
* **forms:** add suffix 'Control' ([06896ea](https://github.com/dhis2/ui/commit/06896eadc63dc0aaadfd3d06081e224d4eea5fef))
* **inputfield:** move to ui-widgets ([50d9009](https://github.com/dhis2/ui/commit/50d9009b5c6fa5effdbcb67fed985f0a87c1cac0))
* **multiselectfield:** move to ui-widgets ([c3d42ad](https://github.com/dhis2/ui/commit/c3d42ad495eae9858b946dfc8acaa4027febacf7))
* **singleselectfield:** move to ui-widgets ([e09c70c](https://github.com/dhis2/ui/commit/e09c70cb6a15cd28d28f93a2e11f2c68b7033774))
* **switchfield:** move to ui-widgets ([2baa52a](https://github.com/dhis2/ui/commit/2baa52a0048818312d0fd3f6b0591341615d604b))
* **textareafield:** move to ui-widgets ([3ef63da](https://github.com/dhis2/ui/commit/3ef63da69ce5c377a298d9b2af55bac567495e08))
* **togglegroupfield:** migrate to ui-widgets ([db55448](https://github.com/dhis2/ui/commit/db55448e4aa50d98eafe3d21cefd3b89439b66be))
* **ui:** list breaking changes ([7ceddf0](https://github.com/dhis2/ui/commit/7ceddf087562e04f70116a9d6ff696ae416cfd59))


### Features

* **constants:** move and expose the common proptypes ([1bb0f9d](https://github.com/dhis2/ui/commit/1bb0f9d42077bc204923ecd502225c5fa5da3c3a))
* **forms:** integrate @dhis2/ui-forms ([af49144](https://github.com/dhis2/ui/commit/af49144e20c5b01197e01472c6514129d2abce6f))
* **ui:** expose @dhis2/ui-forms through metapackage ([88a3782](https://github.com/dhis2/ui/commit/88a3782db4f337e80079824138f76cc5b5c4a6b1))


### BREAKING CHANGES

* **forms:** Postfix all the @dhis2/ui-forms components with
'Control' to avoid conflicts with the base components in @dhis2/ui-core
and @dhis2/ui-widgets, since all components are now exported in
@dhis2/ui.
* **textareafield:** Import path changes from @dhis2/ui-core to
@dhis2/ui or @dhis2/ui-widgets.
* **switchfield:** Import path for SwichField changes from @dhis2/ui-core
to @dhis2/ui or @dhis2/ui-widgets.
* **singleselectfield:** Import path for SingleSelectField changes from
@dhis2/ui-core to @dhis2/ui or @dhis2/ui-widgets.
* **multiselectfield:** MultiSelectField import path changes from
@dhis2/ui-core to @dhis2/ui-widgets or @dhis2/ui
* **inputfield:** Move InputField from ui-core to ui-widgets, new import
path at @dhis2/ui-widgets or @dhis2/ui.
* **fileinputfieldwithlist:** Move FileInputFieldWithList from ui-core to ui-widgets,
new import from @dhis2/ui-widgets or @dhis2/ui.
* **fileinputfield:** Move FileInputField from ui-core to ui-widgets. New
import path from '@dhis2/ui-widgets' or '@dhis2/ui'.
* **checkboxfield:** CheckboxField has moved from ui-core to ui-widgets.
* **togglegroupfield:** move the ToggleGroupField component from ui-core to
ui-widgets.
* **ui:** Rename the Constrictor component to Box, which is
shorter and thus easier to type. This also expands the capabilities of
Box to make it more Box-like.
* **ui:** Replace SwitchGroupField, RadioGroupField,
CheckboxGroupField with ToggleGroupField.
* **ui:** Replace SwitchGroup, RadioGroup, CheckboxGroup with
ToggleGroup.
* **ui:** The exports: colors, theme, layers, spacers,
spacersNum, and elevations, have been moved from @dhis2/ui-core to
@dhis2/ui-constants for better code reuse.
