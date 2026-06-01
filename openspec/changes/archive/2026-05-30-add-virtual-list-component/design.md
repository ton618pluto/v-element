## Context

`v-element` currently has no virtualization primitive, so any list-heavy component would need to either render all items or reinvent range calculation and scroll offset management. This change introduces a reusable `VirtualList` component that can serve as a foundation for future list-like components without forcing those components to own complex scroll math.

The main technical constraint is that the component must support two sizing modes with very different runtime behavior:

- `fixed`: all items share one known size
- `dynamic`: item sizes are not known up front and must be estimated, measured, and corrected during scrolling

The design should keep these two paths under one public API while avoiding an implementation that becomes hard to reason about or too tightly coupled to a specific list item DOM structure.

## Goals / Non-Goals

**Goals:**
- Provide one `VirtualList` public API that supports both fixed-size and dynamic-size lists.
- Keep the component vertical-first and optimized for common list use cases rather than trying to solve every virtualization shape at once.
- Separate shared virtualization state from sizing-specific logic so future components can reuse the same mental model.
- Support stable item identity, range change notifications, and imperative scrolling methods.
- Make dynamic measurement robust enough for text-heavy and asynchronously sized content without exposing excessive configuration.

**Non-Goals:**
- Do not support two-dimensional virtualization or grid virtualization in this change.
- Do not support horizontal virtualization in the first iteration.
- Do not attempt to solve masonry layout, waterfall layout, or arbitrary multi-column packing.
- Do not introduce DOM recycling as a first-step optimization; the component will virtualize rendered range, not reuse a fixed node pool.
- Do not depend on an external virtualization library for the initial implementation.

## Decisions

### 1. Use a single public component with an explicit sizing strategy

The public API should use a discriminated sizing configuration such as:

- `sizing.mode = 'fixed'`
- `sizing.mode = 'dynamic'`

This is preferred over multiple loosely related props like `itemSize`, `estimateSize`, and `dynamic` because the sizing path is a primary architectural choice, not a minor option. A single component keeps the external mental model simple while still allowing the internal implementation to branch by sizing mode.

Alternatives considered:
- Separate `FixedVirtualList` and `DynamicVirtualList` components: simpler internals but fragments the API and makes later reuse by other components less consistent.
- Flat props with runtime validation: easier to start, but leads to ambiguous and mutually exclusive prop combinations.

### 2. Build around a shared virtualization core plus mode-specific sizing adapters

The internal model should be split into:

- shared scroll state
- shared visible range calculation contract
- shared rendering contract for visible items
- fixed-size adapter
- dynamic-size adapter

Conceptually:

```text
VirtualList
  -> viewport state
  -> range state
  -> item key resolution
  -> render window
  -> sizing adapter
       |- fixed math
       |- dynamic estimate/measure/correct
```

The shared core owns:
- current scroll offset
- viewport size
- overscan expansion
- visible range emission
- exposed methods like `scrollTo` and `scrollToIndex`

The sizing adapter owns:
- total content size
- index-to-offset calculation
- offset-to-index lookup
- cache invalidation rules

This split keeps the fixed path small while preventing the dynamic path from leaking measurement complexity into every part of the component.

Alternatives considered:
- One monolithic component state machine: lower upfront abstraction cost, but much harder to maintain once measurement and correction logic grows.
- Fully headless composable only: flexible, but too large a jump for the current component-library surface and documentation style.

### 3. Use a spacer-based render structure with translated visible items

The component should render:

- a scroll viewport
- one inner container sized to total list height
- only the visible items positioned by translated offset

Conceptually:

```text
viewport (overflow: auto; fixed height)
  -> inner (height = totalSize)
       -> item A at offsetY
       -> item B at offsetY
       -> item C at offsetY
```

This avoids rendering top and bottom spacer siblings that can complicate measurement in dynamic mode. It also aligns well with imperative scrolling and makes item offsets explicit.

Alternatives considered:
- Top spacer + visible items + bottom spacer: easier to explain, but offset math becomes less direct once item sizes are dynamic and corrections happen frequently.
- Absolute positioning without a dedicated total-size inner container: workable, but less intuitive for total scroll height ownership.

### 4. Fixed mode uses direct arithmetic and never measures DOM

For `fixed` mode:

- `itemSize` is required
- `totalSize = itemCount * itemSize`
- `startIndex = floor(scrollOffset / itemSize)`
- `endIndex` is derived from viewport size and overscan
- `offset = index * itemSize`

This path should avoid `ResizeObserver`, measurement refs, and cache mutation. It is the baseline implementation and should remain the simplest, most predictable mode.

Alternatives considered:
- Treat fixed mode as a special case of dynamic mode with constant estimate values: reduces code branching, but forces unnecessary abstraction and can hide performance regressions behind dynamic machinery.

### 5. Dynamic mode uses estimated size first, then measured size cache

For `dynamic` mode:

- each item resolves to a stable key via `itemKey`
- unknown items use `estimateSize`
- rendered items are measured through a provided measurement ref
- measured sizes are stored in a `sizeMap`
- offsets and total size are recalculated from measured values plus estimates for unknown rows

The first render should not block on exact height knowledge. Instead, it should assume a plausible size, render a window, measure actual DOM, then correct offsets and total size incrementally.

Conceptually:

```text
unknown item
  -> use estimateSize
  -> render
  -> measure DOM
  -> cache actual size
  -> recompute offsets
  -> correct scroll anchor if needed
```

This is the standard trade-off used by mature dynamic virtualization systems: fast first paint, followed by convergence toward accurate layout.

Alternatives considered:
- Pre-measure all items before first paint: incompatible with virtualization goals.
- Require caller-provided exact sizes for all dynamic items: simpler internals, but does not solve the intended use case.

### 6. Offset lookup in dynamic mode should use cached prefix data and binary search

Dynamic mode needs to answer two questions efficiently:

- given an index, what is the item offset?
- given a scroll offset, which item should be the first visible item?

The design should therefore maintain measurement-derived offset data that supports binary search. The exact structure can be either:

- a prefix-offset array rebuilt when needed
- a lazily recomputed measurements list

The important design choice is that dynamic mode must not scan all items linearly on every scroll event. The data structure can be refined during implementation, but the contract is logarithmic lookup for range start in ordinary scrolling.

Alternatives considered:
- Linear scan over sizes on every scroll: easier to write, but will not scale to large lists.
- More advanced indexed trees or Fenwick trees: potentially faster for frequent mid-list mutations, but too complex for the first version.

### 7. Measurement should be opt-in through slot-bound refs, with automatic observation in dynamic mode

Dynamic mode should expose a measurement ref through the default slot so the caller can attach it to the DOM element whose height actually represents the item.

This avoids forcing a rigid item wrapper shape and keeps the component usable with rich item content. When `observeResize` is enabled, `ResizeObserver` should watch measured items and update cached sizes when content changes after initial render.

Alternatives considered:
- Always measure the component's own outer wrapper: simpler API, but too brittle when users need internal padding, transitions, or custom wrappers.
- Manual `resizeItem()` only: explicit but too error-prone for common use cases.

### 8. Scroll correction in dynamic mode should preserve the visual anchor

When an already-rendered item above the viewport changes from estimated size to measured size, the total offsets below it shift. Without correction, the content appears to jump.

The design should therefore preserve the current visual anchor by adjusting scroll position when a size correction affects items above the current viewport. The anchor can be the first visible item and its intra-item offset.

Conceptually:

```text
before correction:
  anchor item = 120
  anchor offset inside item = 18px

after height corrections above item 120:
  recompute item 120 top
  set scrollTop so item 120 still appears at +18px
```

This is the core behavioral difference between a pleasant dynamic virtual list and one that visibly jitters.

Alternatives considered:
- Accept jumpy correction behavior: simpler, but undermines the point of supporting dynamic sizing.
- Freeze corrections during scroll and flush later: can reduce jitter, but risks stale layout and delayed inaccuracies.

### 9. Stable keys are mandatory for dynamic caching and recommended for all modes

`itemKey` should be treated as a required API input. Dynamic mode depends on stable identity for:

- measured size cache
- scroll restoration
- prepend preservation
- future scroll-to-key support

Using array index as implicit identity would make cache correctness dependent on data ordering, which is fragile for insertions, filtering, and live feeds.

Alternatives considered:
- Default to index if no key is provided: easy for demos, but dangerous as a library default.

### 10. Prepend-heavy scenarios should be supported by preserving relative viewport position

Some list experiences, especially chat or activity feeds, prepend items above the current viewport. The design should include an option to preserve visual scroll position when items are inserted above the current range.

The component should do this by comparing total measured height before and after prepend, then compensating scroll offset so the previously visible anchor remains stable.

This should be treated as an opt-in behavior because not every list expects prepend preservation.

Alternatives considered:
- Ignore prepend behavior in the first version: simpler, but leaves an important real-world virtual list case unsolved.

## Risks / Trade-offs

- [Dynamic size estimation is inaccurate] -> Use `estimateSize` as a required input in dynamic mode and document that better estimates reduce correction work.
- [ResizeObserver churn causes excessive updates] -> Batch measurement updates and ignore unchanged sizes.
- [Width changes invalidate cached heights] -> Re-measure visible dynamic items when container width changes.
- [Key instability corrupts size cache] -> Require `itemKey` and document that index-based identity is unsupported.
- [Dynamic mode complexity slows delivery] -> Keep fixed mode isolated and shippable first even if both are designed together.
- [Imperative scrolling to an unmeasured deep item is approximate] -> Document that dynamic mode may scroll by estimated offsets first and converge after measurement.
- [Large item count makes offset recomputation expensive] -> Start with cached prefix data and optimize only if profiling shows recalculation cost is material.

## Migration Plan

No runtime migration is required because this is a new component.

Implementation should proceed in stages:

1. Land the public API, documentation shape, and type definitions.
2. Implement fixed mode and its tests first.
3. Add dynamic mode with estimation, measurement, and correction logic.
4. Add prepend-preservation behavior and deeper scroll method coverage if still within scope.
5. Validate the component with docs examples that include both uniform rows and variable-height content.

Rollback is straightforward: the component can be removed from exports if the change is not ready for release, because no existing component contract is being modified.

## Open Questions

- Should the first version expose only `scrollToIndex`, or also `scrollToKey`?
- Should dynamic mode re-measure automatically on every width change, or only when `observeResize` is enabled?
- Is prepend preservation part of the first release scope, or should it be documented as a follow-up capability?
- Should future `VirtualTable` reuse the same core through a composable extracted from `VirtualList`, or should that remain an internal refactor later?
