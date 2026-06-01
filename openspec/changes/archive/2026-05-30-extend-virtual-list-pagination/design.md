## Context

`VirtualList` has already been introduced as a virtualization primitive with fixed-size mode, dynamic-size mode, overscan, measurement, and prepend-preservation behavior. That foundation is sufficient for local data and synchronous list rendering, but backend-driven pagination introduces a different layer of coordination:

- the parent needs reliable signals about when more data is likely needed
- the component must avoid duplicate boundary triggers while requests are already in flight
- loading UI needs to appear inside the scroll experience instead of outside the list
- prepend-heavy async flows must remain stable even when newly added items are measured after insertion

The design constraint is that `VirtualList` must become easier to integrate with remote pagination without becoming responsible for fetching, caching, retrying, or owning API concepts such as cursors and endpoints.

This is therefore an extension of the existing `VirtualList` contract, not a new list component or a data-fetching abstraction.

## Goals / Non-Goals

**Goals:**
- Add boundary-aware signals for async append and prepend flows.
- Add explicit directional loading coordination so event emission remains stable during in-flight requests.
- Support loading UI at the start and end of the scroll experience.
- Preserve existing virtualization behavior while improving async prepend stability for dynamic-size content.
- Add key-based navigation support that fits remote data restoration and logical item targeting.

**Non-Goals:**
- Do not move remote fetching logic into `VirtualList`.
- Do not add cursor, page token, endpoint, retry, or error-recovery logic to the component API.
- Do not redesign the existing sizing architecture or replace the current virtualization core.
- Do not introduce a separate `InfiniteList` component in this change.

## Decisions

### 1. Keep remote loading outside the component and expose boundary-aware collaboration hooks

The component should remain a rendering and scroll-coordination primitive. It will expose signals such as:

- near-start opportunity
- near-end opportunity
- forward loading state
- backward loading state

It will not accept callback props like `fetchNextPage()` or transport-level pagination options.

This keeps the API consistent with the current design philosophy: the component owns rendering behavior and the parent owns data lifecycle.

Alternatives considered:
- Bake request callbacks into `VirtualList`: more convenient for simple demos, but couples the component to application data flow and makes loading/error semantics too opinionated.
- Create a separate wrapper component for infinite loading: useful eventually, but premature while the base `VirtualList` contract is still settling.

### 2. Use directional pagination state instead of one generic loading flag

The API should distinguish between:

- more data after current range
- more data before current range
- loading after current range
- loading before current range

This is preferred over a single `loading` or `hasMore` prop because remote pagination can be:

- append only
- prepend only
- bidirectional

Directional state also makes behavior unambiguous when both ends can load independently.

Alternatives considered:
- One combined `loading` and `hasMore`: simpler surface, but cannot describe realistic bidirectional history loading.
- A generic config object for pagination: expressive, but heavier than needed for the current component style.

### 3. Trigger load opportunities from overscanned range, not absolute edge reach

Boundary opportunity signals should be derived from the already-computed overscanned range:

- after-boundary trigger when `overscannedEndIndex` reaches `items.length - 1 - preloadAfter`
- before-boundary trigger when `overscannedStartIndex` reaches `preloadBefore`

Using the overscanned range is the right fit because it is already the component's effective render window. It also gives the parent time to request data before the user visually stalls at a hard edge.

Conceptually:

```text
actual visible window
    inside
overscanned render window
    inside
preload trigger threshold
```

Alternatives considered:
- Trigger only at absolute scroll top or bottom: too late for smooth pagination.
- Trigger from raw scroll offset distance: possible, but less aligned with the virtualization model and more sensitive to size-estimation noise.

### 4. Gate boundary trigger emission with a small directional state machine

The component should not emit repeated load signals on every scroll frame once the boundary threshold is crossed. For each direction, it should maintain a directional gate with states conceptually like:

- idle
- armed
- requested
- waiting-for-release

Suggested behavior:

- emit when threshold is crossed and the direction is armed
- stay blocked while the corresponding loading flag is true
- re-arm only after the list moves away from the threshold or the parent state changes such that a fresh request opportunity exists

This avoids duplicate event storms while keeping the component deterministic from props and scroll state.

Alternatives considered:
- Emit continuously and let the parent dedupe: simple internals, but noisy and easy to misuse.
- Emit once forever until data length changes: too brittle for retries, empty-page responses, and partial revalidation.

### 5. Render directional loading content as part of the scrollable inner layout

Loading UI for before/after directions should live inside the virtualized scroll experience rather than outside it. The component should support directional loading slots near the start and end boundaries.

The render structure should therefore evolve from:

```text
viewport
  -> inner(totalSize)
       -> virtual items
```

to:

```text
viewport
  -> inner(totalSize + loading segments if shown)
       -> loading-before segment
       -> virtual items
       -> loading-after segment
```

For fixed-size mode, the extra segment size can be static. For dynamic-size mode, the loading segment should use a configurable or default loading size to keep scroll math stable.

Alternatives considered:
- Render loading spinners outside the scroll container: easier, but visually detached and not suitable for history loading at the top.
- Treat loading rows as normal items injected by the parent: flexible, but pollutes caller data and makes built-in boundary logic harder to reason about.

### 6. Reserve directional loading space explicitly in layout calculations

To keep offsets predictable, loading segments should be represented explicitly in total-size calculations, not just overlayed visually.

That means the component should track:

- `beforeLoadingSize`
- `afterLoadingSize`

and include them when translating item positions.

Conceptually:

```text
totalLayoutSize =
  beforeLoadingSize +
  itemsMeasuredOrEstimatedSize +
  afterLoadingSize
```

This is especially important for async prepend because a visible top loading segment and newly inserted measured items can otherwise compete for the same anchor logic.

Alternatives considered:
- Absolutely overlay loading indicators without changing layout: visually simpler, but breaks the expectation that loading UI lives at the list edge and can confuse scroll anchoring.

### 7. Extend prepend preservation to account for async insertion plus later measurement correction

The current prepend preservation logic captures an anchor snapshot and restores it after insertion. With remote pagination, that needs to remain correct in two phases:

1. when new items are inserted using estimated or fixed sizes
2. when those newly inserted items are later measured and corrected

The design therefore keeps the current anchor model but broadens its use:

- capture anchor before prepend insertion
- restore after data insertion
- continue honoring the same anchor during subsequent dynamic measurement corrections affecting prepended content

This means prepend preservation and dynamic measurement correction should share the same logical anchor contract rather than being treated as separate features.

Alternatives considered:
- Preserve only during raw insertion and ignore later measurement changes: insufficient for realistic async dynamic content.
- Freeze measurement updates after prepend until scrolling stops: reduces jump risk, but delays layout convergence and complicates state.

### 8. Add key-based navigation as a first-class remote-list affordance

The existing `scrollToIndex` is not enough for remotely paginated workflows where logical item identity matters more than current array position. The component should therefore add key-based navigation behavior, such as `scrollToKey`, when the requested key exists in the current data.

This supports:

- restoring location after data refetch
- jumping to a known item inside a currently loaded page window
- working with stable logical records rather than volatile array positions

The first iteration should keep this behavior bounded to keys already present in the loaded list. It should not try to request missing pages automatically.

Alternatives considered:
- Keep only index-based navigation: insufficient for remote data restoration use cases.
- Make `scrollToKey` automatically request missing pages: crosses the boundary into data ownership.

## Risks / Trade-offs

- [Boundary triggers fire too often during jittery scrolling] → Gate directional emission and re-arm only after clear release conditions.
- [Directional loading slots distort offset calculations] → Model loading segments explicitly in layout math instead of overlaying them.
- [Dynamic prepend still jumps when estimates are poor] → Reuse the anchor-preservation model across both insertion and later measurement correction.
- [API surface grows too quickly] → Limit this change to directional loading, boundary signals, and key-based navigation; defer data-layer concepts.
- [Bidirectional state combinations become hard to reason about] → Keep forward and backward state fully separate in props, events, and internal trigger gates.
- [Consumers misuse boundary events as guaranteed fetch commands] → Document them as request opportunities and provide stronger load-more events only when gating conditions are satisfied.

## Migration Plan

This is an additive extension of `VirtualList`, so migration should be incremental:

1. Add the new directional props, events, slots, and key-based method without breaking the existing API.
2. Keep previous consumers unaffected when no pagination-related props are provided.
3. Add docs and demos showing append-only and prepend-history integration with parent-managed remote data.
4. Add tests for threshold crossing, duplicate suppression, directional loading slots, and async prepend stability.

Rollback is straightforward: the new API surface can be removed or ignored without affecting the core virtualization modes already in use.

## Open Questions

- Should the component expose both low-level boundary events and gated load-more events, or only the gated events?
- Should directional loading UI use one shared `loadingSize` prop or separate `loadingBeforeSize` / `loadingAfterSize` values?
- Should `scrollToKey` silently no-op when the key is not present, or return a boolean result to the caller?
- Is directional error-slot support part of this change, or should it wait until a later remote-data ergonomics pass?
