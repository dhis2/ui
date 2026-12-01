import { CustomDataProvider } from '@dhis2/app-runtime'
import { colors } from '@dhis2/ui-constants'
import React, { useEffect } from 'react'
import {
    createMatchSplitter,
    OuTree,
    OuTreeContainer,
    OuTreeList,
    OuTreeLoader,
    OuTreeMatchedText,
    OuTreeNodeLabel,
    OuTreeNodeStoreProvider,
    OuTreeNoResults,
    OuTreeProvider,
    OuTreeRetryNode,
    OuTreeRetrySkeleton,
    OuTreeRevealToggle,
    OuTreeRowContainer,
    OuTreeSearchInput,
    OuTreeSkeleton,
    OuTreeToggle,
    OuTreeVirtualRow,
    OuTreeVirtualSizer,
    type RenderLabel,
    useOuTreeActions,
    useOuTreeSearch,
} from './ou-tree'
import {
    InRow,
    createGistResolver,
    createTreeResolver,
    pahoOrgUnits,
} from './ou-tree/__fixtures__'
import { GIST_RESOURCE, TREE_RESOURCE } from './ou-tree/data'

const description = `
A replacement for \`OrganisationUnitTree\`, not exported from any package yet.
It renders browse mode as a virtualised list: only the visible rows are in
the DOM, rows are measured so a long name wraps and takes the space it needs,
and children load in pages, with skeleton rows where a page has not arrived.

The tree fills its box, so the box needs a height. The stories run over an
in-memory stand-in for the endpoint with 19,190 PAHO organisation units, in a
400px by 600px box. The stand-in answers after 1.5 seconds, so every loading
state can be seen; start Storybook with
\`STORYBOOK_OU_TREE_DELAY=<milliseconds>\` for another latency, 0 included
(the loading and errors story keeps at least one second).

\`renderLabel\` swaps the label slot and keeps the row's indent, toggle and
loader. It must be a stable function: define it outside the component or
memoise it.

Search is a separate input, \`OuTreeSearchInput\`, wired to the tree through
\`useOuTreeSearch\`; an app can use its own input through the hook. From two
characters, 300 milliseconds after the last keystroke, the tree prunes
itself to the matching units under their ancestors, pages of results
arriving as you scroll. A result has a background and the matched text in
bold; a quoted or wildcard term marks the whole name. The tree browses as
before: every node with children has its arrow, the matching branches open
on arrival and a result opens to all of its children. Hover an open node
with matching children for the eye that swaps them for all its children.
Clearing the input puts the tree back as it was.

The tree is one tab stop. Up and Down move the focused row, Home and End
jump, Right opens a node or steps into it, Left closes a node or steps out
to its parent, Enter toggles. Shift+Enter moves focus into the row's
controls, the arrow, the eye or a retry; Tab moves along them and then
out of the tree, Enter acts on one and Escape returns to the tree. A
control in a custom label calls \`useOuTreeRowControl\` and spreads its
\`controlProps\` to be reached the same way. A click focuses the row it lands in, and the arrow is the only
part of a row that toggles. From the search input, Down moves focus to
the tree and Escape clears the search.

A guide line is a branch: hover a segment or an open node's toggle and the
whole branch lights up; click it to close the branch. The focused row's
branch is lit while the tree has focus.

The \`Building block:\` stories show the pieces the tree is composed of, each
in each state, with no tree behind them.
`

export default {
    title: 'OuTree',
    component: OuTree,
    parameters: {
        componentSubtitle:
            'Virtualised, paged organisation unit tree (browse mode).',
        docs: { description: { component: description } },
    },
}

const AMR = 'nOsaOsg36TR'
const CAR = 'eFkh5oWtyud'
const BRAZIL = 'KIefFmlLBBF'
const MINAS_GERAIS = 'IsBNuUZU5zm'
const RIO_DE_JANEIRO = 'bZ3jYafKNhw'
const ARGENTINA = 'G1m9fXttEFw'
const COLOMBIA = 'V0f2N6oMsxs'
const PAHO_ROOTS = [AMR, CAR]

/**
 * The stand-in's latency in milliseconds: enough to see every loading
 * state in a demo, unless the environment says otherwise.
 */
const delay =
    process.env.STORYBOOK_OU_TREE_DELAY === undefined
        ? 1500
        : Number(process.env.STORYBOOK_OU_TREE_DELAY) || 0

const data = {
    [TREE_RESOURCE]: createTreeResolver({ ...pahoOrgUnits, delay }),
    [GIST_RESOURCE]: createGistResolver({ ...pahoOrgUnits, delay }),
}

/** The providers a tree needs, over the stand-in, and a bordered box. */
const Tree = ({
    data: treeData = data,
    children,
}: {
    data?: typeof data
    children: React.ReactNode
}) => (
    <CustomDataProvider data={treeData}>
        <OuTreeNodeStoreProvider>
            <div
                style={{
                    width: 400,
                    height: 600,
                    border: `1px solid ${colors.grey400}`,
                }}
            >
                {children}
            </div>
        </OuTreeNodeStoreProvider>
    </CustomDataProvider>
)

export const Default = () => (
    <Tree>
        <OuTree rootIds={PAHO_ROOTS} />
    </Tree>
)

export const InitiallyOpen = () => (
    <Tree>
        <OuTree
            rootIds={PAHO_ROOTS}
            initiallyOpen={[AMR, BRAZIL, MINAS_GERAIS]}
        />
    </Tree>
)

export const LongNames = () => (
    <Tree>
        <OuTree
            rootIds={PAHO_ROOTS}
            initiallyOpen={[AMR, ARGENTINA, COLOMBIA]}
        />
    </Tree>
)

const renderLabel: RenderLabel = ({ node }) => (
    <OuTreeNodeLabel>
        {node.leaf ? '• ' : ''}
        {node.displayName}
        <span style={{ color: colors.grey600 }}> L{node.level}</span>
    </OuTreeNodeLabel>
)

export const CustomLabel = () => (
    <Tree>
        <OuTree
            rootIds={PAHO_ROOTS}
            initiallyOpen={[AMR, BRAZIL]}
            renderLabel={renderLabel}
        />
    </Tree>
)

const slowData = {
    [TREE_RESOURCE]: createTreeResolver({
        ...pahoOrgUnits,
        delay: Math.max(delay, 1000),
        failChildrenPageWith: (parentId, page) => {
            if (parentId === MINAS_GERAIS && page === 3) {
                return new Error('Simulated failure of page 3')
            }
            return parentId === RIO_DE_JANEIRO && page === 1
                ? new Error('Simulated failure of page 1')
                : undefined
        },
    }),
    [GIST_RESOURCE]: createGistResolver({
        ...pahoOrgUnits,
        delay: Math.max(delay, 1000),
    }),
}

/**
 * Rio de Janeiro's first page fails, so it does not open: its row is a
 * retry button. Minas Gerais's third page fails: open it and scroll to the
 * retry skeletons.
 */
export const LoadingAndErrors = () => (
    <Tree data={slowData}>
        <OuTree
            rootIds={PAHO_ROOTS}
            initiallyOpen={[AMR, BRAZIL, RIO_DE_JANEIRO]}
        />
    </Tree>
)

const failingRootsData = {
    [TREE_RESOURCE]: createTreeResolver({ ...pahoOrgUnits, delay }),
    [GIST_RESOURCE]: createGistResolver({
        ...pahoOrgUnits,
        delay,
        failWith: () => new Error('Simulated failure'),
    }),
}

export const RootsFailed = () => (
    <Tree data={failingRootsData}>
        <OuTree rootIds={PAHO_ROOTS} />
    </Tree>
)

export const RightToLeft = () => (
    <Tree>
        <div dir="rtl" style={{ height: '100%' }}>
            <OuTree rootIds={PAHO_ROOTS} initiallyOpen={[AMR]} />
        </div>
    </Tree>
)

/** The search input above the list, the list filling the rest of the box. */
const SearchableTree = () => (
    <OuTreeProvider rootIds={PAHO_ROOTS}>
        <div
            style={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
            }}
        >
            <div style={{ padding: 8 }}>
                <OuTreeSearchInput />
            </div>
            <div style={{ flex: 1, minHeight: 0 }}>
                <OuTreeList />
            </div>
        </div>
    </OuTreeProvider>
)

/**
 * Try \`clin\`, \`san jos\`, \`"Rio de Janeiro"\` and \`san*\` (2,000 results,
 * paged as you scroll). Hover an open node with matching children for the
 * eye.
 */
export const Search = () => (
    <Tree>
        <SearchableTree />
    </Tree>
)

const failingSearchData = {
    [TREE_RESOURCE]: createTreeResolver({
        ...pahoOrgUnits,
        delay,
        failWith: (query) =>
            query.search !== undefined && query.page === 2
                ? new Error('Simulated failure of results page 2')
                : undefined,
    }),
    [GIST_RESOURCE]: createGistResolver({ ...pahoOrgUnits, delay }),
}

/** Page two of any search fails: search \`san\` and scroll to the retry skeletons. */
export const SearchFailing = () => (
    <Tree data={failingSearchData}>
        <SearchableTree />
    </Tree>
)

// Building blocks: each piece in each state, with no tree behind it.

const noop = () => undefined
const LONG_NAME = 'Archipielago de San Andres, Providencia y Santa Ca'

const Stack = ({ children }: { children: React.ReactNode }) => (
    <div
        style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
            padding: 16,
        }}
    >
        {children}
    </div>
)

const Captioned = ({
    caption,
    width,
    children,
}: {
    caption: string
    width?: number
    children: React.ReactNode
}) => (
    <div style={{ width }}>
        <div style={{ fontSize: 12, color: colors.grey600, marginBottom: 4 }}>
            {caption}
        </div>
        {children}
    </div>
)

export const Toggle = () => (
    <InRow>
        <Stack>
            <Captioned caption="closed">
                <OuTreeToggle open={false} onToggle={() => {}} />
            </Captioned>
            <Captioned caption="open">
                <OuTreeToggle open onToggle={() => {}} />
            </Captioned>
            <Captioned caption="leaf (the toggle's space, nothing in it)">
                <OuTreeToggle leaf />
            </Captioned>
        </Stack>
    </InRow>
)
Toggle.storyName = 'Building block: Toggle'

export const Loader = () => (
    <Stack>
        <Captioned caption="loader">
            <OuTreeLoader />
        </Captioned>
    </Stack>
)
Loader.storyName = 'Building block: Loader'

export const RetryNode = () => (
    <InRow>
        <Stack>
            <Captioned
                caption="a node whose children did not load (hover or focus for the sync icon)"
                width={240}
            >
                <OuTreeRowContainer depth={0}>
                    <OuTreeRetryNode onRetry={noop}>
                        <OuTreeNodeLabel>Rio de Janeiro</OuTreeNodeLabel>
                    </OuTreeRetryNode>
                </OuTreeRowContainer>
            </Captioned>
        </Stack>
    </InRow>
)
RetryNode.storyName = 'Building block: Retry node'

export const Skeleton = () => (
    <Stack>
        <Captioned caption="skeleton">
            <OuTreeSkeleton />
        </Captioned>
    </Stack>
)
Skeleton.storyName = 'Building block: Skeleton'

export const RetrySkeleton = () => (
    <InRow>
        <Stack>
            <Captioned caption="retry skeleton (hover or focus for the icon)">
                <OuTreeRetrySkeleton onRetry={noop} />
            </Captioned>
        </Stack>
    </InRow>
)
RetrySkeleton.storyName = 'Building block: Retry skeleton'

const neverAnswering = {
    [TREE_RESOURCE]: () => new Promise<never>(() => undefined),
    [GIST_RESOURCE]: () => new Promise<never>(() => undefined),
}

/** The providers a search input needs, without the tree's box. */
const SearchProviders = ({
    data: treeData = data,
    children,
}: {
    data?: typeof data
    children: React.ReactNode
}) => (
    <CustomDataProvider data={treeData}>
        <OuTreeNodeStoreProvider>
            <OuTreeProvider rootIds={PAHO_ROOTS}>{children}</OuTreeProvider>
        </OuTreeNodeStoreProvider>
    </CustomDataProvider>
)

/** Types a term into the tree's search on mount. */
const Typed = ({ value }: { value: string }) => {
    const { setTerm } = useOuTreeSearch()
    useEffect(() => setTerm(value), [setTerm, value])
    return null
}

/** Searches at once on mount, skipping the debounce. */
const Searched = ({ term }: { term: string }) => {
    const { search } = useOuTreeActions()
    useEffect(() => search(term), [search, term])
    return null
}

export const SearchInput = () => (
    <Stack>
        <Captioned caption="idle" width={240}>
            <SearchProviders>
                <OuTreeSearchInput />
            </SearchProviders>
        </Captioned>
        <Captioned caption="too short" width={240}>
            <SearchProviders>
                <Typed value="c" />
                <OuTreeSearchInput />
            </SearchProviders>
        </Captioned>
        <Captioned caption="loading" width={240}>
            <SearchProviders data={neverAnswering}>
                <Typed value="clin" />
                <Searched term="clin" />
                <OuTreeSearchInput />
            </SearchProviders>
        </Captioned>
    </Stack>
)
SearchInput.storyName = 'Building block: Search input'

/** The segments a search term's splitter cuts a label into. */
const segmentsOf = (term: string, text: string) =>
    createMatchSplitter(term)(text)

export const MatchedText = () => (
    <Stack>
        <Captioned caption="plain term `clin`">
            <OuTreeMatchedText
                segments={segmentsOf('clin', 'Hospital Clínico')}
            />
        </Captioned>
        <Captioned caption="accented term `CLÍN`">
            <OuTreeMatchedText
                segments={segmentsOf('CLÍN', 'Hospital Clinico')}
            />
        </Captioned>
        <Captioned caption="plain term `san`: every occurrence">
            <OuTreeMatchedText
                segments={segmentsOf('san', 'San Jose de San Martin')}
            />
        </Captioned>
        <Captioned caption={'quoted term `"Rio de Janeiro"`: the whole name'}>
            <OuTreeMatchedText
                segments={segmentsOf('"Rio de Janeiro"', 'Rio de Janeiro')}
            />
        </Captioned>
        <Captioned caption="wildcard term `san*`: the whole name">
            <OuTreeMatchedText segments={segmentsOf('san*', 'San José')} />
        </Captioned>
        <Captioned caption="miss (the server matched a translation, say): the name alone">
            <OuTreeMatchedText segments={segmentsOf('xyz', 'Rio de Janeiro')} />
        </Captioned>
        <Captioned caption="in a result label">
            <OuTreeNodeLabel result>
                <OuTreeMatchedText
                    segments={segmentsOf('clin', 'Hospital Clínico')}
                />
            </OuTreeNodeLabel>
        </Captioned>
    </Stack>
)
MatchedText.storyName = 'Building block: Matched text'

export const RevealToggle = () => (
    <InRow>
        <Stack>
            <Captioned
                caption="after the label of an open node with matching children; the row shows it while hovered or focused"
                width={240}
            >
                <OuTreeRowContainer depth={0}>
                    <OuTreeToggle leaf />
                    <OuTreeNodeLabel>Minas Gerais</OuTreeNodeLabel>
                    <OuTreeRevealToggle revealed={false} onToggle={noop} />
                </OuTreeRowContainer>
            </Captioned>
            <Captioned caption="revealed" width={240}>
                <OuTreeRowContainer depth={0}>
                    <OuTreeToggle leaf />
                    <OuTreeNodeLabel>Minas Gerais</OuTreeNodeLabel>
                    <OuTreeRevealToggle revealed onToggle={noop} />
                </OuTreeRowContainer>
            </Captioned>
            <Captioned caption="both, always visible (outside a row container)">
                <div style={{ display: 'flex', gap: 8 }}>
                    <OuTreeRevealToggle revealed={false} onToggle={noop} />
                    <OuTreeRevealToggle revealed onToggle={noop} />
                </div>
            </Captioned>
        </Stack>
    </InRow>
)
RevealToggle.storyName = 'Building block: Reveal toggle'

export const NoResults = () => (
    <Stack>
        <Captioned caption="no results" width={240}>
            <OuTreeNoResults />
        </Captioned>
    </Stack>
)
NoResults.storyName = 'Building block: No results'

export const NodeLabel = () => (
    <Stack>
        <Captioned caption="plain">
            <OuTreeNodeLabel>Central Province</OuTreeNodeLabel>
        </Captioned>
        <Captioned caption="wrapping in 160px">
            <div
                style={{
                    width: 160,
                    display: 'flex',
                    border: `1px dashed ${colors.grey400}`,
                }}
            >
                <OuTreeNodeLabel>{LONG_NAME}</OuTreeNodeLabel>
            </div>
        </Captioned>
    </Stack>
)
NodeLabel.storyName = 'Building block: Node label'

export const RowContainer = () => (
    <InRow>
        <Stack>
            <Captioned caption="depths 0 to 3, each with an open toggle and a label">
                {[0, 1, 2, 3].map((depth) => (
                    <OuTreeRowContainer key={depth} depth={depth}>
                        <OuTreeToggle open onToggle={() => {}} />
                        <OuTreeNodeLabel>Depth {depth}</OuTreeNodeLabel>
                    </OuTreeRowContainer>
                ))}
            </Captioned>
            <Captioned
                caption="depth 2 with a wrapped label, in 240px"
                width={240}
            >
                <OuTreeRowContainer depth={2}>
                    <OuTreeToggle open onToggle={() => {}} />
                    <OuTreeNodeLabel>{LONG_NAME}</OuTreeNodeLabel>
                </OuTreeRowContainer>
            </Captioned>
        </Stack>
    </InRow>
)
RowContainer.storyName = 'Building block: Row container'

export const Structure = () => (
    <Stack>
        <Captioned
            caption="container (120px tall) with a 240px sizer and two rows placed at 0 and 48"
            width={320}
        >
            <div
                style={{ height: 120, border: `1px dashed ${colors.grey400}` }}
            >
                <OuTreeContainer>
                    <OuTreeVirtualSizer height={240}>
                        {[0, 2].map((index) => (
                            <OuTreeVirtualRow
                                key={index}
                                item={{ index, start: index * 24, key: index }}
                                measureElement={noop}
                            >
                                <OuTreeRowContainer depth={0}>
                                    <OuTreeNodeLabel>
                                        Row {index}
                                    </OuTreeNodeLabel>
                                </OuTreeRowContainer>
                            </OuTreeVirtualRow>
                        ))}
                    </OuTreeVirtualSizer>
                </OuTreeContainer>
            </div>
        </Captioned>
    </Stack>
)
Structure.storyName = 'Building block: Structure'
