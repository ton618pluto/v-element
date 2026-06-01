## ADDED Requirements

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
