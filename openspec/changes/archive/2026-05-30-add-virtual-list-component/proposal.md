## Why

The component library is missing a virtualization primitive for rendering large collections efficiently. A dedicated `VirtualList` is needed now because upcoming list-heavy components and views will otherwise duplicate ad hoc scrolling logic or accept poor performance when item counts grow.

## What Changes

- Add a new `VirtualList` component for large vertical collections in the Vue component library.
- Support a fixed-size mode for uniformly sized items with predictable scroll math and low implementation cost.
- Support a dynamic-size mode for items with unknown or changing heights by combining estimated sizes with runtime measurement.
- Define a component API around `items`, `itemKey`, `height`, `overscan`, and an explicit sizing strategy instead of mixing multiple mutually exclusive props.
- Expose item rendering through slots and provide imperative scroll methods such as scrolling to an offset or item index.
- Define emitted events for scroll state and rendered range updates so higher-level components can integrate infinite loading, analytics, and debugging.
- Establish clear behavioral expectations for measurement, key stability, and scroll preservation in prepend-heavy scenarios such as chat or activity feeds.

## Capabilities

### New Capabilities
- `virtual-list`: Virtualized rendering for large vertical lists with both fixed-size and dynamic-size item strategies.

### Modified Capabilities
- None.

## Impact

- Adds a new component area under `src/components/VirtualList/` with component, types, styles, tests, and docs.
- Introduces a new public API surface in the library export for `VirtualList` and its related types.
- Requires design decisions around measurement, size caching, visible range calculation, and exposed scrolling methods.
- Will influence future component design for table, select, tree, and feed-like components that may build on the same virtualization concepts.
