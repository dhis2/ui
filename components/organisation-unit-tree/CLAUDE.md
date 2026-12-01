# @dhis2-ui/organisation-unit-tree

This package holds two components side by side:

- `OrganisationUnitTree` — the current component, in **JavaScript**
  (`src/organisation-unit-tree/`, `src/organisation-unit-node/` and friends).
- `OuTree` — its replacement, in **TypeScript** (`src/ou-tree/`). It renders
  browse mode and search mode as a virtualised list that looks
  like `OrganisationUnitTree`.
  `src/ou-tree/data/` is the endpoint types and the tree API (the tree
  endpoint, its `<id>/children` resource and gist), `src/ou-tree/node-store/`
  the app-wide node store with paged children per parent and the results
  pages, `src/ou-tree/search/` the matcher the client shares with the
  stand-in and the match range for highlighting, `src/ou-tree/tree/` the
  per-tree state, providers and hooks, `src/ou-tree/list/` the virtualised
  list, the row pieces and the default rows, and `src/ou-tree/__fixtures__/`
  a temporary in-memory stand-in for the endpoint with a PAHO fixture, for
  tests and stories.

The rest of this repository is JavaScript. The TypeScript conventions below apply
to `.ts`/`.tsx` files only; do not apply them to the JavaScript sources here or
in other packages.

## Conventions

- **Relative imports of TypeScript modules carry NO extension**, from JavaScript
  and TypeScript files alike, and a barrel is imported by its directory:
  `import { OuTree } from './ou-tree'` resolves to `ou-tree/index.ts`.
  JavaScript modules keep their `.js` extension and name `index.js`, as the
  web standards require. Enforced by `import/extensions` in the root
  `eslint.config.mjs`.

    Writing `./ou-tree/index.js` instead would name the compiled output rather
    than a file on disk. TypeScript resolves that, but eslint-plugin-import, Jest
    and webpack do not. Consequence to know about: `build/es` therefore carries
    extensionless specifiers for these imports, which Node's _native_ ESM loader
    rejects — fine for apps that bundle, and `exports.require` routes Node to the
    CJS build.

- **TypeScript cannot import the JavaScript sources in this package.** The root
  `tsconfig.json` has no `allowJs`, so under `strict` a relative import of a `.js`
  file is an error (TS7016). Other `@dhis2-ui/*` packages are fine: they ship
  type declarations.

    To share a JavaScript module with `OuTree`, **port it to TypeScript in place**:
    rename it to `.ts`/`.tsx`, add a props interface (keeping `propTypes` is
    optional; they still check JavaScript callers at runtime), and drop the `.js`
    extension from the existing imports of it. Both components then import the
    same file.

    A sidecar `.d.ts` next to an unchanged `.js` file is an acceptable stopgap.
    Babel compiles it to an empty `.d.js` in `build/`, which is harmless. Do not
    add `allowJs`: it needs changes to the root `tsconfig.json`, the `typecheck`
    script and `scripts/build-types.js`.

- **Type-only re-exports must use `export type`.** `isolatedModules` is on because
  Babel compiles file-by-file; a plain `export { SomeType }` compiles to a runtime
  import of a value that does not exist.
- **`src/index.js` is the module boundary.** Import from a subcomponent's index,
  never reach past it into its internals.
- **Published types come from two places.** `types/index.d.ts` is hand-written for
  the JavaScript components and re-exports the declarations `scripts/build-types.js`
  generates into `build/types/` for the TypeScript ones. A new public TypeScript
  export needs a line there too, e.g.
  `export { OuTree } from '../build/types/ou-tree'`.
- **Styles are styled-jsx** (`<style jsx>`), not CSS modules. It only type-checks
  because of `typings/styled-jsx.d.ts` at the repo root.
- **TypeScript test files import `@testing-library/jest-dom` directly**, for the
  types behind `toBeInTheDocument` and friends. The repo's Jest setup already
  loads it at runtime, but that setup file is not part of the TypeScript program.
- **This package has no TypeScript config of its own.** Checking is global
  (root `tsconfig.json`, `yarn typecheck`). Declaration emit is per package,
  because each package publishes its own types, and
  `scripts/build-types.js` does it — reading the compiler options from the
  root config so they cannot drift from the ones used to check.
- **Combine className values with `cx` from `classnames`**, not template literals.
- **Colors, spacers and elevations come from `@dhis2/ui-constants`**, not literals.
- **`fixtures/paho-org-units.json` is generated**, by
  `scripts/derive-ou-tree-fixture.js` from a PAHO metadata export that is not
  in the repo. It sits outside `src/` so it is not published, and it is
  excluded from Prettier. Regenerate rather than hand-edit.
- **Paging names say which kind they mean.** Browse mode pages a parent's
  children (`requestChildrenPage`, `CHILDREN_PAGE_SIZE`, the
  `children-skeleton` and `children-error` rows); search mode pages
  results (`requestResultsPage`, `retryResultsPage`, `RESULTS_PAGE_SIZE`,
  the `result-skeleton` and `result-error` rows). Nothing is called just
  "page".
- **Any search resets the tree, and so does clearing one.** `search(term)`
  replaces the whole search state and empties the open set; `clearSearch`
  restores `initiallyOpen`. Result pages are requested in order, one at a
  time, when a `result-skeleton` row or the last received result's row is
  in range (results arrive in tree order, so a revealed node's children
  from later pages always come after it); a late answer for another term
  is dropped. The pruned tree (`tree/pruned-tree.ts`) is built from the
  results and their paths only, appended in arrival order, from the given
  roots the store has. `setSearchInput` trims, gates by `SEARCH_MIN_LENGTH`
  and debounces by `SEARCH_DEBOUNCE_MS` (`tree/search-constants.ts`);
  `search` skips both.
- **The tree browses the same in both modes.** One open set serves both.
  In search mode a node with matching children (`hasMatchingChildren`,
  children on the way to a result) opens when the page that places it
  arrives, unless the user closed it, and shows its matching children; a
  result without any opens to all of its children, which marks it revealed
  (`isRevealed`), so a later page placing a result under it does not
  narrow the list. The eye (`toggleRevealed`) swaps an open node's
  matching children for all of them and back; revealing opens the node,
  and closing keeps the reveal. A revealed node keeps its matching
  children until its first page is loaded, through a failure too, so
  nothing vanishes while the complete list loads. A pruned-tree node
  keeps its view wherever it is listed, under a revealed ancestor
  included.
- **Highlighting is client-side** (`search/match-segments.ts`):
  `createMatchSplitter(term)` does the per-term work once and returns a
  splitter that cuts a label into plain and matched segments, every
  occurrence of the term. The tree builds one per search and exposes it
  through `useOuTreeMatchSplitter` and `renderLabel`'s `splitMatches`;
  `OuTreeMatchedText` renders segments and computes nothing. It
  reproduces the stand-in's matching, so it can miss what the server
  matched (a translation, say); the result background on the label marks
  a result either way.
- **Pieces take plain props and read nothing from the tree**, and the glue
  carries no styles. The rows (`OuTreeNodeRow`, `OuTreeRow`,
  `OuTreeErrorRow`, `OuTreeSkeletonRow`), `OuTreeNodeToggle`,
  `OuTreeRootsRows`, `OuTreeList` and `OuTree` are the glue over hooks and
  pieces; `OuTreeContainer`, `OuTreeVirtualSizer` and `OuTreeVirtualRow`
  are the list's structural pieces. Every piece puts the `dataTest` it is
  given on its element unchanged; the glue composes the suffixes
  (`${dataTest}-row`, `-toggle`, `-toggle-space`, `-label`, `-loader`,
  `-retry`, `-skeleton`, `-match`, `-reveal`, `-no-results`, `-search`),
  default `dhis2-uicore-outree`; `data-row-kind` names the row's kind
  (`node`, `children-skeleton`, `children-error`, `result-skeleton`,
  `result-error`). The retry controls and
  the eye are buttons that are the tooltip's reference:
  `OuTreeRetrySkeleton` is itself the bar, `OuTreeRetryNode` is a failed
  node's row body around the label slot, and `OuTreeRevealToggle` sits
  after the label of an open node with matching children, marked
  `data-hover-only`, which the row container shows in CSS while the row
  is hovered or focused; row hover is not state. The guide segments and
  the toggle report their hover through `useHoverReport`, which also
  reports the leave an unmount owes: an element removed under the
  pointer, the arrow behind the loader or a row scrolled out, fires no
  pointerleave. A row takes no click of its
  own: the container does (`useOuTreeClick`), focusing the row the click
  landed in and then the tree, from an entered control too; a row's
  actions are its controls. The arrow (`OuTreeToggle`) is a button like
  the eye and the retries; the label is a plain span until selection
  gives it something to do, inside `OuTreeLabelSlot`, an element with no
  box of its own that names the row (`aria-labelledby`), so no control's
  name gets into the row's. A failed node's retry button is named by what
  it does, "Could not load children. Retry", and describes its row
  (`aria-describedby`). Those controls take `useOuTreeRowControl`'s
  mouse-down guard, so a click leaves DOM focus on the tree.
  `OuTreeSearchInput` is glue (an `InputField` over `useOuTreeSearch`,
  with `role="searchbox"`), not part of `OuTree`; an app with its own
  input uses the hook. In Storybook the pieces are the
  `Building block:` stories of the `OuTree` entry, after the tree's own.
- **Focus is tree state and the container holds DOM focus.** The tree is
  one tab stop: `OuTreeContainer` has `tabIndex=0`, a name (`ariaLabel`,
  "Organisation units" unless given, or `ariaLabelledBy`), and names the
  focused row through `aria-activedescendant`, since rows scroll out of
  the DOM under virtualisation; the focused row itself stays rendered
  wherever the viewport is (`useOuTreeVirtualRows`'s `rangeExtractor`),
  so the id always resolves, and focus arriving on the container scrolls
  it into view. A click focuses its row before the container, so the
  focus handler reads the focused row live (`getFocusedIndex` on the
  actions). The focused row is kept by key (`focusedKey`)
  with its last index as the fallback when the key is gone;
  `useOuTreeNode` exposes `isFocused`, `useOuTreeRowFocused(key)` serves
  the other rows, and `useOuTreeRowElementId(key)` gives a row its element
  id from the provider's `treeId`. `isFocused` is the ring, and the ring
  is the keyboard's, as on a button: the glue sets `focusVisible` true on
  a key and false on a pointer (the container's pointer-down, and the
  click hook after it focuses), so a click focuses its row with no ring. The treeview moves (`focusNext`,
  `focusPrevious`, `focusFirst`, `focusLast`, `focusParent`, `focusChild`)
  return the new index so the glue can scroll to it. `useOuTreeKeyboard`
  maps the keys: Up, Down, Home and End move; Right opens or steps into;
  Left closes or steps out; Enter toggles; Shift+Enter moves DOM focus into
  the row's first control (`aria-keyshortcuts` says so on rows that have
  one), Tab moves along the row's controls and then out of the tree,
  Enter and Space act on the control, which keeps focus, Escape returns
  to the tree. Inner focus is tree state (`tree/row-controls.ts`, wrapped
  by the tree state): the focused row plus the entered control. A control
  is an element that calls `useOuTreeRowControl` and spreads its
  `controlProps` (`tabIndex=-1`, the mouse-down guard, a ref): the arrow,
  the eye, the retry buttons, and whatever a custom label renders that
  way. The hook registers the element with its row (the rows provide
  their key through `OuTreeRowKeyProvider`), unregisters on unmount, and
  enters the control when focus arrives on it from outside the keys;
  the registry reads a row's controls in DOM order when a move asks,
  disabled ones left out, since controls mount late (the eye, the arrow
  after the loader). DOM focus follows the state: an entered control
  focuses itself in an effect, a key that leaves the row (Escape, a
  move, Tab past the ends, where the browser's Tab then goes on from the
  container, out of the tree) focuses the container at once, and the
  container takes focus back in an effect when the entered control went
  away (the arrow behind the loader), which drops focus on the page body
  without a blur. Losing the tree's focus ends inner focus. The roots' retry is tabbable and not a row
  control, so Tab and Enter on it are the browser's. Space on a row is
  reserved for
  selection. Every row is a `treeitem`: skeleton rows busy
  and labelled "Loading", error rows labelled by their retry. A row
  under a parent says its place among the siblings (`aria-posinset` of
  `aria-setsize`, from the row): the slot count once page one arrived in
  browse mode, the matching children in search mode, where the size is
  `-1` until every result arrived; result placeholders have none. In the
  search input, Down moves focus to the tree (through the provider's focus
  target, `useOuTreeFocusTarget`) and Escape clears.
- **A guide line is a branch, and lights up as one.** Each indent segment
  belongs to the ancestor at its level (`Guide`, a row key and a level;
  an open node's toggle line is its own guide). The pointer over a
  segment or a toggle (`setHoveredGuide`) lights the segment at that
  level on every row of the ancestor's subtree and the ancestor's toggle
  line, in `grey500` like the old tree; without a pointer, the focused
  row's parent branch is lit while the tree has focus. A click on a lit
  segment closes that branch and focuses its ancestor (`closeGuideBranch`),
  the old tree's click on the line; the keyboard gets there with Left
  repeated. Rows read `useOuTreeRowGuide(key)` for `litLevel`,
  `isGuideAncestor` and the row container's `onGuideHover` and
  `onGuideClick`; the row container paints the segment and takes its
  click, which does not reach the tree container.
- **A failed first page means the node did not open.** `isOpen` is false
  while a node's children status is `failed`, unless the node has
  matching children, which it keeps listing; either way the row's body
  is an `OuTreeRetryNode` button around the label slot that calls `open`,
  which requests page one again. There is no separate retry action on a
  node.
- **List tests mock the virtualiser**, as jsdom has no layout:
  `jest.mock('@tanstack/react-virtual', () => jest.requireActual('<path>/__fixtures__/virtualizer-mock'))`.
  Import the mock file directly; it uses the `jest` global, so it is not in
  the fixtures index that stories import.
- **`renderLabel` is the one customisation convenience.** It replaces the
  label slot of a node row and keeps the row's chrome, the eye included. It
  must be a stable function, or the memoised rows re-render. It gets
  `isResult`, `searchTerm` and `splitMatches`, so a custom label can use
  `OuTreeNodeLabel`'s `result` and `OuTreeMatchedText`, or the segments
  themselves, for its own styling. While the node's children
  failed to load, the slot sits inside the row's retry button, so a label
  with its own control there is batch 5's problem to solve with the row's
  focus model.
- **Rows are one tree's view of a position; the store's objects are
  shared.** A node row is kind, id, depth, view and its place among its
  siblings (`posInSet`, `setSize`), nothing from the store: the row
  component reads the node, its children status and whether it is a
  result through `useOuTreeNode`. `flattenRows` rebuilds the rows on
  every change and reuses the previous build's object for a row that
  would render the same (`rendersTheSame`: key, depth, view and place
  for a node), so memoised rows skip and the virtualiser keeps its
  measurements.
- **Use `useOuTreeActions` in components that act on the tree but must not
  re-render when it changes**, such as rows; `useOuTree` subscribes to every
  change.
- **A broken contract throws; it is never dropped, defaulted or warned
  about.** When the backend or the store violates an invariant the code
  relies on (a result without its root or ancestors, a listed id the
  store does not hold), throw an `Error` naming the ids and the contract.
  A silent fallback draws a tree that looks right and is not, which comes
  back as a vague bug report years later; a throw in a fetch handler
  surfaces in the console and in error reporting, leaves that page
  `loading`, and does not crash the app. Fallbacks are only for input the
  tree is specified to tolerate, such as a root id the user cannot see.
- **One `OuTreeNodeStoreProvider` per app.** Every tree shares its store; a
  tree without it throws. It holds one store per `shortName` value.

## Commands

- `yarn typecheck` from the repo root — type-checking is global, like linting: one
  run covers every package. Babel strips types without checking them, so a green
  test run says nothing about type correctness. CI runs this in the lint job.
- `yarn workspace @dhis2-ui/organisation-unit-tree test` — Jest.
- `yarn workspace @dhis2-ui/organisation-unit-tree build` — Babel build plus
  declaration emit to `build/types/`.
- `yarn workspace @dhis2-ui/organisation-unit-tree d2-app-scripts i18n extract` —
  run after adding or changing any `i18n.t(...)` string, and commit the updated
  `i18n/en.pot`.
- From the repo root: `yarn setup` once, then `yarn start` for Storybook.
  The `OuTree` stories' stand-in answers after 1500 milliseconds, so the
  Netlify preview demos every loading state;
  `STORYBOOK_OU_TREE_DELAY=<milliseconds>` sets another latency, 0 included.

## Status

`OuTree` renders browse mode and search mode, operable from the keyboard,
and is reachable through its stories. It is
deliberately **not exported**, neither from this package's `src/index.js` nor
from `@dhis2/ui`, because this package is published. Exporting it is a separate, deliberate change:
add it to `src/index.js` and `types/index.d.ts` here, and to
`collections/ui/src/index.js`. The `collections/ui` types re-export this package
with `export *`, so they pick it up on their own — and would advertise it in
`@dhis2/ui` even if the runtime export were left out.
