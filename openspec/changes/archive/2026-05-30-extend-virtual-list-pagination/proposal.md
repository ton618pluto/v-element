## Why

The current `VirtualList` implementation is suitable as a virtualization primitive, but it is still too low-level for common backend-driven list scenarios such as infinite scroll, bidirectional history loading, and async pagination with loading states. The component needs a clearer contract for cooperating with remote data fetching without taking over the data layer itself.

## What Changes

- Extend `VirtualList` with pagination-friendly boundary awareness for data loaded asynchronously from a backend.
- Add explicit API support for detecting and reacting to loading opportunities before the user reaches the absolute start or end of the list.
- Add state inputs for forward and backward loading so the component can coordinate rendering and event emission without duplicating requests.
- Add loading-related slots near the start and end of the list so remote-loading UI can live inside the scroll experience.
- Add scrolling and anchoring APIs that better support key-based navigation and prepend-heavy remote data flows.
- Clarify how prepend preservation, dynamic measurement, and async page insertion should behave together.
- Keep data fetching outside the component; `VirtualList` will expose better signals and hooks, not perform requests directly.

## Capabilities

### New Capabilities
- None.

### Modified Capabilities
- `virtual-list`: Extend the virtual list contract with remote-pagination-friendly boundary events, loading coordination inputs, and loading slot support for async append and prepend flows.

## Impact

- Updates the existing `virtual-list` spec rather than introducing a separate component capability.
- Expands the public API of `VirtualList` with pagination-oriented props, events, slots, and possibly additional exposed methods.
- Requires implementation changes in range monitoring, boundary-trigger logic, and prepend/dynamic-size coordination.
- Adds new tests and demos for backend-style infinite loading, including append and prepend scenarios.
