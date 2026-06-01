## ADDED Requirements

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
