## 1. Component Setup

- [x] 1.1 Create the `src/components/VirtualList/` module structure with component entry, type definitions, style file, and export wiring
- [x] 1.2 Define the public `VirtualList` props, emits, slot props, and exposed method types based on the approved API and spec
- [x] 1.3 Add a basic documentation/demo page scaffold for `VirtualList` with placeholders for fixed and dynamic examples

## 2. Shared Virtualization Core

- [x] 2.1 Implement the shared viewport, scroll state, visible range state, and overscan calculation flow for a vertical virtual list
- [x] 2.2 Implement stable `itemKey` resolution and use it consistently in rendered item identity and internal virtualization state
- [x] 2.3 Implement the shared render structure with a scroll viewport, total-size inner container, and translated visible items
- [x] 2.4 Expose and type imperative methods for scrolling to an offset and index and retrieving current range information

## 3. Fixed-Size Mode

- [x] 3.1 Implement the fixed sizing adapter using direct arithmetic for total size, start index, end index, and item offset
- [x] 3.2 Connect fixed mode to the shared render pipeline without DOM measurement or dynamic-size cache behavior
- [x] 3.3 Add tests covering fixed-size rendering, overscan behavior, scroll range updates, and imperative scrolling

## 4. Dynamic-Size Mode

- [x] 4.1 Implement the dynamic sizing adapter with estimate-size fallback, measured-size cache, and recalculated offsets
- [x] 4.2 Implement measurement binding for slot content and wire it to `ResizeObserver`-based size updates when enabled
- [x] 4.3 Implement efficient offset lookup for dynamic mode using cached prefix data and binary-search-based range start resolution
- [x] 4.4 Implement scroll-anchor correction when measurements above the viewport change dynamic offsets
- [x] 4.5 Add tests covering estimated rendering, measured-size updates, dynamic range recalculation, and anchor-preserving correction

## 5. Slots, Events, and Empty States

- [x] 5.1 Implement default slot rendering with item, index, and measurement slot props for rendered virtual items
- [x] 5.2 Implement empty-slot rendering behavior when the items collection is empty
- [x] 5.3 Implement emitted `scroll` and `range-change` events with payloads matching the spec
- [x] 5.4 Add tests covering slot rendering, empty state, and emitted virtualization state changes

## 6. Prepend Preservation and Final Integration

- [x] 6.1 Implement optional prepend-preservation behavior that keeps visible content stable when items are inserted before the current range
- [x] 6.2 Add tests covering prepend-preservation enabled and disabled behavior
- [x] 6.3 Finalize docs examples for fixed-size and dynamic-size usage, including required `itemKey` guidance
- [x] 6.4 Verify component exports, documentation links, and the full test suite for the new `VirtualList` module
