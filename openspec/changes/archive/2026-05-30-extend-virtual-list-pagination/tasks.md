## 1. Pagination API Surface

- [x] 1.1 Extend `VirtualList` props and emits with directional pagination state such as before/after preload thresholds, loading flags, and has-more flags
- [x] 1.2 Add directional loading slot types and document the intended before/after loading render contract
- [x] 1.3 Extend the exposed `VirtualList` methods with key-based navigation support for items that already exist in the loaded dataset

## 2. Boundary Detection And Trigger Gating

- [x] 2.1 Implement before/after preload boundary detection from the overscanned visible range
- [x] 2.2 Add directional trigger gating so forward and backward load signals are not emitted repeatedly while the same boundary condition remains active
- [x] 2.3 Implement reset or re-arm behavior when the range moves away from the threshold or parent loading state changes

## 3. Directional Loading Layout

- [x] 3.1 Add rendering support for `loading-before` and `loading-after` content inside the virtual list scroll experience
- [x] 3.2 Include directional loading segment size in total layout and offset calculations so loading UI does not overlap item positioning
- [x] 3.3 Ensure fixed-size and dynamic-size modes both maintain stable range calculations when directional loading UI is shown

## 4. Async Prepend And Key-Based Navigation

- [x] 4.1 Update prepend-preservation flow so async prepended pages retain the previous visual anchor with the new directional loading layout
- [x] 4.2 Ensure dynamic measurement correction continues to preserve the same anchor after prepended items are measured
- [x] 4.3 Implement `scrollToKey` behavior for keys present in the current loaded data and align it with existing scroll alignment options

## 5. Verification And Demos

- [x] 5.1 Add unit tests for near-start and near-end pagination trigger behavior, including duplicate-trigger suppression while loading
- [x] 5.2 Add unit tests for directional loading slot rendering and layout stability in both fixed and dynamic modes
- [x] 5.3 Add unit tests for async prepend stability and key-based navigation behavior
- [x] 5.4 Add or update docs and local demos to show append-only remote loading and prepend-history loading integration patterns
