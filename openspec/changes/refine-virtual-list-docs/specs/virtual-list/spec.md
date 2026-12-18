## ADDED Requirements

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
