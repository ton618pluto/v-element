# VirtualList Specification

## Purpose

Define the behavior of the `VirtualList` component for large vertical collections, including fixed-size virtualization, dynamic-size measurement, prepend preservation, and remote-pagination-friendly loading coordination.

## Requirements

### Requirement: VirtualList renders large collections through virtualization
The system SHALL provide a `VirtualList` component that renders only a visible subset of a vertical item collection while preserving the full scrollable size of the collection.

#### Scenario: Render visible subset from provided items
- **WHEN** a consumer renders `VirtualList` with a non-empty `items` array and a valid `height`
- **THEN** the component renders only the items required for the current viewport plus overscan

#### Scenario: Preserve full scrollable extent
- **WHEN** the component virtualizes a large collection
- **THEN** the scroll container still exposes a total scrollable height representing the full collection

### Requirement: VirtualList requires stable item identity
The system SHALL require an `itemKey` input that resolves a stable identity for each item so that virtualization state remains consistent across updates.

#### Scenario: Use stable identity for rendered items
- **WHEN** the consumer provides items that are inserted, removed, filtered, or reordered
- **THEN** the component uses `itemKey` rather than array index to track item identity

#### Scenario: Preserve virtualization state across data updates
- **WHEN** the same logical item remains in the collection after a data update
- **THEN** the component preserves item-associated virtualization state using the resolved key

### Requirement: VirtualList supports fixed-size virtualization
The system SHALL support a fixed sizing strategy for lists whose items share one known size.

#### Scenario: Render fixed-size list with required size input
- **WHEN** the consumer configures `sizing.mode` as `fixed`
- **THEN** the component requires a fixed item size to calculate visible range and total size

#### Scenario: Compute range from fixed-size math
- **WHEN** the user scrolls a fixed-size virtual list
- **THEN** the component updates the rendered range from scroll offset, viewport size, item size, and overscan without measuring item DOM

### Requirement: VirtualList supports dynamic-size virtualization
The system SHALL support a dynamic sizing strategy for lists whose item sizes are unknown or change after render.

#### Scenario: Use estimate size before measurement
- **WHEN** the consumer configures `sizing.mode` as `dynamic` and an item has not yet been measured
- **THEN** the component uses the configured estimated size for range calculation and total size

#### Scenario: Replace estimate with measured size
- **WHEN** a dynamic item is rendered and its measured size becomes available
- **THEN** the component updates its internal size cache and recalculates affected offsets and total size

### Requirement: VirtualList exposes measurement binding for dynamic items
The system SHALL provide a measurement binding in the default item slot so consumers can attach measurement to the DOM element that represents an item's rendered size.

#### Scenario: Consumer receives measurement ref
- **WHEN** the consumer renders a dynamic virtual list item through the default slot
- **THEN** the slot props include a measurement binding that can be attached to the item's DOM node

#### Scenario: Observe size changes after initial render
- **WHEN** dynamic item content changes size after initial render and resize observation is enabled
- **THEN** the component updates the measured size for that item and refreshes virtualization calculations

### Requirement: VirtualList preserves visible position during dynamic size correction
The system SHALL correct scroll position when dynamic size measurements change offsets above the current viewport so visible content does not jump unexpectedly.

#### Scenario: Correct anchor after measurement above viewport
- **WHEN** a measured size change occurs for one or more items before the first visible item
- **THEN** the component adjusts scroll position to preserve the user's current visual anchor

#### Scenario: Deep scroll remains usable before full measurement
- **WHEN** a consumer scrolls to a distant region in a dynamic list before all items have been measured
- **THEN** the component uses estimated offsets first and converges toward the correct layout after measurement

### Requirement: VirtualList emits virtualization state changes
The system SHALL emit events for scrolling and rendered range updates so consumers can integrate loading, analytics, and debugging behavior.

#### Scenario: Emit scroll state
- **WHEN** the scroll offset changes
- **THEN** the component emits a scroll event containing the current scroll offset and scrolling state

#### Scenario: Emit rendered range changes
- **WHEN** the visible or overscanned item range changes
- **THEN** the component emits a range-change event containing the current visible range and overscanned range

### Requirement: VirtualList exposes imperative scrolling methods
The system SHALL expose imperative methods for scrolling the virtual list programmatically.

#### Scenario: Scroll to offset
- **WHEN** a consumer calls the exposed method to scroll to an absolute offset
- **THEN** the component updates the scroll container to the requested offset

#### Scenario: Scroll to index
- **WHEN** a consumer calls the exposed method to scroll to a specific item index
- **THEN** the component scrolls the list so the requested item is brought into view according to the requested alignment behavior

### Requirement: VirtualList supports prepend-preservation behavior
The system SHALL support preserving the user's relative viewport position when items are inserted before the current visible range and prepend preservation is enabled.

#### Scenario: Preserve viewport on prepend
- **WHEN** new items are inserted before the currently visible range and prepend preservation is enabled
- **THEN** the component compensates scroll offset so the previously visible content remains in the same apparent position

#### Scenario: Do not force prepend preservation by default
- **WHEN** items are inserted before the current range and prepend preservation is not enabled
- **THEN** the component is not required to preserve the previous viewport position

### Requirement: VirtualList supports empty and slot-based item rendering
The system SHALL render items through slots and support an empty-state slot when there is no data to display.

#### Scenario: Render item through default slot
- **WHEN** the consumer provides a default slot for item rendering
- **THEN** each rendered virtual item uses that slot with item and index context

#### Scenario: Render empty state
- **WHEN** the `items` collection is empty and the consumer provides an empty slot
- **THEN** the component renders the empty slot instead of virtual item content

### Requirement: VirtualList supports boundary-aware pagination triggers
The system SHALL detect when the rendered range approaches the start or end of the list and expose boundary-aware pagination signals without performing remote requests directly.

#### Scenario: Signal near-end loading opportunity
- **WHEN** the rendered range approaches the configured after-boundary preload threshold
- **THEN** the component emits a forward-loading opportunity signal for the parent to decide whether to request the next page

#### Scenario: Signal near-start loading opportunity
- **WHEN** the rendered range approaches the configured before-boundary preload threshold
- **THEN** the component emits a backward-loading opportunity signal for the parent to decide whether to request the previous page

### Requirement: VirtualList coordinates pagination triggers with loading state
The system SHALL accept explicit loading-state and more-data-state inputs for both forward and backward pagination directions so duplicate pagination triggers are avoided.

#### Scenario: Suppress duplicate forward trigger while loading
- **WHEN** the component reaches the forward preload boundary while forward loading is already in progress
- **THEN** the component does not emit an additional forward load signal for the same loading window

#### Scenario: Suppress trigger when no more backward data exists
- **WHEN** the component reaches the backward preload boundary and the parent indicates there is no more data before the current list
- **THEN** the component does not emit a backward load signal

### Requirement: VirtualList supports directional loading UI inside the scroll experience
The system SHALL support separate loading presentation for content being fetched before or after the current list content.

#### Scenario: Render forward loading slot
- **WHEN** forward loading is active and the consumer provides a forward loading slot
- **THEN** the component renders the forward loading content inside the list scroll experience near the end boundary

#### Scenario: Render backward loading slot
- **WHEN** backward loading is active and the consumer provides a backward loading slot
- **THEN** the component renders the backward loading content inside the list scroll experience near the start boundary

### Requirement: VirtualList preserves pagination stability during async prepend
The system SHALL preserve the visible viewport position when asynchronously fetched items are prepended and prepend preservation is enabled, including when dynamic-size items are later measured.

#### Scenario: Preserve viewport after async prepend
- **WHEN** the parent prepends asynchronously fetched items before the current range and prepend preservation is enabled
- **THEN** the component keeps the previously visible content in the same apparent viewport position after the new items are inserted

#### Scenario: Preserve viewport after later measurement correction
- **WHEN** prepended dynamic-size items are initially estimated and later measured with different sizes
- **THEN** the component maintains the preserved visual anchor through measurement correction instead of jumping the viewport

### Requirement: VirtualList supports key-based remote navigation
The system SHALL support key-based navigation behavior suitable for remotely paginated data so consumers can restore or target logical items by stable identity.

#### Scenario: Scroll to item by key
- **WHEN** a consumer requests scrolling to a logical item by its stable key and that item is present in the current list data
- **THEN** the component scrolls the list so that item is brought into view according to the requested alignment behavior

#### Scenario: Preserve logical identity across page insertion
- **WHEN** async pagination inserts items before or after the current range
- **THEN** the component continues to track existing items by stable key rather than by array index

### Requirement: VirtualList provides Chinese-first usage documentation
The system SHALL provide `VirtualList` usage documentation in Chinese for user-facing sections of the component docs, including example section titles, example descriptions, attribute descriptions, event descriptions, slot descriptions, and exposed-method descriptions.

#### Scenario: Render Chinese usage guidance in component docs
- **WHEN** a user visits the `VirtualList` component documentation page
- **THEN** the visible usage guidance and API explanation on that page are presented in Chinese rather than placeholder-style English descriptions

#### Scenario: Keep preview metadata language consistent with the page
- **WHEN** the documentation page renders demo preview cards for fixed-size, dynamic-size, remote-append, and prepend-history examples
- **THEN** each preview card uses Chinese titles and Chinese descriptions consistent with the surrounding page content

### Requirement: VirtualList documentation demos use concise data volume
The system SHALL keep `VirtualList` documentation demo datasets at a concise scale that still demonstrates scrolling and virtualization behavior without relying on excessively long data sources.

#### Scenario: Fixed and dynamic demos remain scrollable without oversized datasets
- **WHEN** the fixed-size and dynamic-size demos are rendered in the documentation site
- **THEN** each demo uses a dataset of about 40 items so readers can observe virtualization behavior within a shorter document flow

#### Scenario: Async demos demonstrate loading with moderate dataset size
- **WHEN** the remote-append and prepend-history demos are rendered in the documentation site
- **THEN** the demos use initial item counts and page increments that keep the displayed data scale around 40 items while still allowing readers to trigger loading interactions
