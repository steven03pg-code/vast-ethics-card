# Changelog

All notable changes to the **Vast AVA Waitlist Mini-App** will be documented in this file. This project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.3.4] — 2026-05-22
### Added
- **Decoupled Dual-Channel Word Overrides**: Fully decoupled the granular entrance (`intro-`) and exit (`outro-`) transition channels. Created separate select menus in the Smart Transition Director UI and updated the storyboard serialization and schema (`pronounOutro`, `verbOutro`, `anchorOutro`, `linkerOutro`, and `wheelOutro`) to support complete and persistent control over both arriving and departing kinetics.
- **Precision Subpixel Layout Stability**: Replaced layout width calculations with fractional `getBoundingClientRect().width` measurements on `.word-prefix`, ignoring absolute off-screen translated pronouns to completely eliminate horizontal subpixel layout jitter or jumping of `"are Vast"` during swaps.
- **Smart Presets Preservation for Exit Channels**: Refactored `setStepOutro()` smart presets mapping to correctly bind defaults to the exit channels (`pronounOutro`, `verbOutro`, `anchorOutro`, etc.) without destructive overwrites or layout snaps.

## [1.3.3] — 2026-05-22
### Added
- **Stationary (Word Overrides) Transition**: Re-engineered the pronoun swap transition (previously "Inline Pronoun Swap") to completely disable transitions on `.word-prefix-wrapper` and `.word-prefix`. This makes `"are Vast"` perfectly static and 100% stationary, resolving any layout jitter or horizontal shifting.
- **Double-Text Overlap Ghosting Resolved**: Engineered `"Seamless Shift"` transition to instantly hide the leaving `"Vast"` wordmark (`opacity: 0 !important; transition: none !important;`) at the exact start of the transition, letting the entering slide's `"Vast"` (`.anim-anchor-slide-seamless`) execute the entire seamless slide. This eliminates visual overlap, bolding, or jitter.
- **Non-Destructive Smart Presets Preservation**: Wrapped transition preset assignments in safe wrappers so that they only apply defaults to unconfigured or default fields, fully preserving customized word overrides during storyboard scrubs and timeline updates.

## [1.3.2] — 2026-05-22
### Added
- **Inline Pronoun Swap Transition**: Developed `device-intro-inline-swap` and `device-outro-inline-swap` which hold slide containers completely stationary while executing custom vertical roll keyframes (`hfRollUpIn`, `hfRollUpOut`) specifically on the active/inactive pronouns. This keeps the rest of the text fully static and jitter-free.
- **Seamless Shift & Reveal Transition**: Implemented `device-outro-seamless-shift` and `device-intro-seamless-shift` which synchronize leaving slide layout collapses with entering slide staggered expansions. This dynamically reorganizes the sentence structure to slide "Vast" smoothly from right-of-center to left-of-center without layout snaps or flashes.

### Fixed
- **Transition Editor Scoping Crash**: Fixed a critical JavaScript ReferenceError scoping bug inside `goToStep(index)` where the `selectedIntro` variable was declared block-scoped within the `if (activeSlide)` block, but accessed globally during telemetry updates. Resolving this scoping bug restored full functionality to the Storyboard selector highlights, timeline player, transition speed monitors, and the Smart Transition Director inspector panel.

## [1.3.0] — 2026-05-22
### Added
- **Vertical Stack Bento Grid Realignment**: Redesigned the entire studio layout, moving from a multi-column split sidebar to a vertical scrolling flow. Created a widescreen 3-column Bento grid control center positioned directly below a centered spotlight preview area to maximize preview canvas visibility and optimize desktop display.
- **Multi-Slide Stage Architecture**: Re-architected the phone canvas preview from a single shared-DOM state machine to a dynamic multi-slide system, placing every storyboard frame into its own isolated `.slide-item` container inside `#slides-wrapper`.
- **Concurrent Transition Engine**: Programmed the timeline player to execute slide-level entrance animations on the arriving active slide and exit animations on the leaving slide simultaneously, eliminating layout snaps, element flashes, and resolving the anchor text vanishing issue.
- **Scoped DOM Selections**: Upgraded the javascript logic to run queries scoped within `activeSlide` and `leavingSlide` (e.g. `activeSlide.querySelector()`) to avoid state-bleeding or indexing conflicts across separate slides.

## [1.2.6] — 2026-05-22
### Added
- **Dual-Channel Transition Choreography (Intro & Outro)**: Upgraded the brand motion timeline to independently configure the entrance (Intro) and departure (Outro) kinetics of every single frame in the storyboard. Both animations execute simultaneously during cross-sequence step transitions.
- **Smart Dual-Inspector Interface**: Redesigned the transition sidebar module to present two distinct, contextually-curated visual selection grids—🟢 *Entrance Dynamics (Intro)* and 🔴 *Exit Dynamics (Outro)*.
- **Flicker-Free Reflow & Repaint Guard**: Programmed browser reflow-forcing operations (`device.offsetHeight`) during the step player cleanup sequence, ensuring keyframe styles restart deterministically without jumping, layout snaps, or styling conflicts.
- **Portability & Schema Safety**: Upgraded state loading/import engines to serialize separate `selectedIntro` and `selectedOutro` settings. Implemented clean backward-compatibility mapping legacy `selectedTransition` arrays automatically into `selectedIntro`.
- **Dual Telemetry Dashboard**: Expanded the Live visual dashboard to show active Intro and Outro presets in real-time.

## [1.2.5] — 2026-05-22
### Added
- **Session Persistence Engine (`localStorage`)**: Persists all motion timing sliders, custom word lists, storyboard sequencing layouts, lockup slogan variants, and transition choices locally across browser reloads.
- **Storyboard Portability (JSON Export & Import)**: Engineered visual button triggers to export the current studio configurations as a `.json` file, and import configurations instantly with live validation.
- **Smart Context-Aware Transitions**: Programmed a contextual frame analysis engine that reads preceding/active sequence items and generates 3 tailored transition override choices per frame.
- **Advanced Transition Overrides**: Integrated 9 high-performance CSS transition states under `#device` including 3D flip rolls (`.transition-rotate-flip`), Elastic springs, Slam reverses, and vertical drop-fades.
- **Responsive React Hero Alignment**: Expanded the waitlist page (`src/pages/VastPage.tsx`) text box container size to `6em` and added `whitespace-nowrap` to eliminate word cropping or line wrapping.

### Fixed
- **Slider Drag Sync I/O**: Shifted `localStorage` sync from slider `oninput` events to `onchange` (drag releases) to optimize browser rendering and CPU performance during tuning.

---

## [1.2.4] — 2026-05-22
### Added
- **Dynamic Visual Storyboard Director**: Converted the static 6-step brand motion loop in `public/animation_concept.html` into a fully customizable storyboard. Users can now append new frames of any type (Vast Intro, "you are" Prefix, "we are" Prefix, Collision Slam, Word Wheel, and Final Lockup) to create custom visual narratives (e.g. re-introducing frames or loops).
- **Interactive Sidebar Storyboard Editor**: Built a high-end sidebar widget with badges, frame descriptions, and reordering (Up/Down) controls to manage custom storyboard frames. Includes a premium auto-scroll micro-interaction that smoothly scrolls active frames into focus within the sidebar list.
- **Dynamic Autoplay Sequencer**: Upgraded the state timeline and Word Wheel completion hook to progress dynamically through the storyboard array indices and frame types, resolving any static bounds or out-of-order execution issues.
- **Flicker-Free Dynamic Swaps**: Refactored the state transition engine to dynamically look up previous and current step types in the custom sequence, guaranteeing smooth prefix box swaps and preventing flashing or sudden zero-width collapses.

### Changed
- **Dynamic Stepper Buttons**: Refactored the manual control buttons (`F1` - `F6`) to be drawn dynamically in accordance with the user's custom storyboard length.

---

## [1.2.3] — 2026-05-22
### Added
- **High-Fidelity Sandbox Timing Sliders**: Decoupled the single motion speed control in `public/animation_concept.html` into four specialized sliders: *F1-F3 Intro Transition*, *F4 Collision Slam*, *Wheel Word Cycle Rate*, and *Final Word Pause Duration*, giving complete creative authority over the pace of each individual animation segment.
- **Dynamic Word List Customizer**: Built a live sidebar widget in `public/animation_concept.html` to add or delete words from the scrolling brand values list, updating both the sidebar editor and phone canvas in real-time.
- **Autosizing Word Track Container**: Programmed a dynamic width measurement engine using `getBoundingClientRect().width` on child `.wheel-word` elements, completely eliminating horizontal layout clipping regardless of custom word length.
- **Enhanced Telemetry Display**: Expanded the metrics dashboard to display active tick rates and pause durations reactively.

---

## [1.2.2] — 2026-05-22
### Added
- **Global Hyperframes Skill**: Authored and deployed the physical `hyperframes` skill to Steven's Command Center (`/Users/steven/App Build/Skills/Global/hyperframes/SKILL.md`), documenting timing directives (`data-start`, `data-duration`), deterministic capturing pipelines, and visual CLI rendering parameters.
- **Automatic Workspace Sync**: Symlinked `.agent/skills` to Steven's Command Center (`/Users/steven/App Build/Skills/Global`) in the repository root, allowing the local project to instantly sync and leverage all global skills.

### Fixed
- **Hero Text Cycler Baseline Alignment**: Fixed a severe baseline alignment and clipping bug in the `"Vast is..."` hero animation loop inside `src/pages/VastPage.tsx`. Replaced the static pixel-based (`h-[40px] w-[140px]`) inline-block element with a relative, responsive em-based (`h-[1.1em] w-[4.5em] align-middle`) flex layout, completely resolving vertical text misalignment and layout box crops.
- **Directional Scroll-Up Physics**: Upgraded the brand value cycle transitions in React to utilize premium directional scroll-up physics (words roll up and fade out to the top, while the next candidate slides in from the bottom).

---

## [1.2.1] — 2026-05-22
### Added
- **Selected Easing Curve Inheritance**: Dynamically linked the word wheel's tick transition to the active easing curve selected in the Timing & Easing panel, guaranteeing perfect stylistic unity across the studio preview.

### Changed
- **Horizontal Push Choreography**: Replaced the vertical noun slide-ups between `"you"` and `"we"` with physical left-to-right translations, matching the user's choreographed "push in from the left side" animation language.
- **Amplified Push Intensity**: Increased the slide-in starting threshold of the `"you are"` / `"we are"` prefix from `translateX(-40px)` to `translateX(-120px)` to build strong horizontal visual momentum.
- **Physical Collision Impact**: Magnified the collision slam of `"Vast"` (State 4) from `translateX(-1.3em)` to `translateX(-2.5em)` and increased the prefix knockout translation to `translateX(-350px)`.
- **Decelerating Rolodex Pace**: Optimized the word wheel tick duration to 90% of base timing (~450ms) to ensure scrolling brand nouns are comfortable and satisfying to read.

### Fixed
- **Prefix Curtain Clipping**: Patched the right-to-left vertical text crop during State 4's collision by keeping prefix overflow `visible` during the wrapper's collapse window.
- **Flicker-Free Word Swapping**: Configured a `prevStep` state tracker inside `goToStep` to identify swaps between `"you are"` and `"we are"` (States 2 and 3), transitioning the prefix wrapper width smoothly without jumping to `0px` or flickering.
- **Word Wheel Absolute Layout Bug**: Patched a critical CSS layout bug where the absolutely positioned word track gave the parent `.wheel-container` a `0px` auto-width footprint, causing the scrolling brand nouns to be hidden. Explicitly transitioned and set the `width` to `6.0em` when active.

---

## [1.2.0] — 2026-05-22
### Added
- **High-Fidelity Motion Timeline**: Upgraded the interactive brand motion loop inside `public/animation_concept.html` from a rigid `setInterval` driver to a state-specific `setTimeout` dynamic timeline.
- **Physical Collision Mechanics**: Orchestrated high-impact collision physics in State 4 (Knock Out). The `"Vast"` wordmark slams to the left (`translateX(-1.3em)`) using a high-velocity curve, physically throwing the `"we are"` prefix out of the frame (`translateX(-180px)`) as its container collapses.
- **Upgraded Mechanical Rolodex**: Re-engineered the word wheel to utilize an energetic bouncy scroll-transition (`cubic-bezier(0.34, 1.56, 0.64, 1)`) with custom mechanical ticks (300ms), cycling through all words sequentially and landing decisively on `"next"` with a premium pause (1250ms) before dissolving.
- **Manual Storyboard Override**: Added an override function (`manualGoTo()`) that automatically pauses the playback timeline when manual frame buttons (`F1` - `F6`) are selected, allowing designers to inspect individual state compositions comfortably.
- **Unified Spacing & Layout Spacers**: Fixed `"Vastishonest"` text squishing by adding flex horizontal margins (`0.25em`) around the linker `"is"` and implementing `max-width` transitions to dynamically size inline components.

### Changed
- **Typographic Safe Areas**: Optimized composition font sizes across different presets (`2.0rem` on 9:16 Reels, `2.8rem` on 1:1 Post, `3.6rem` on Desktop/Mini-App) and reduced Reels padding to `1.5rem`, completely eliminating horizontal text clipping and overflow.

---

## [1.1.0] — 2026-05-21
### Fixed
- **Mobile Safari Double-Click Fix**: Resolved a critical interaction bug where mobile Safari required double-tapping option checkboxes. Restructured nested label structures to flat, clean sibling layout elements.
- **Click Target Clickability**: Applied native `appearance: none` styles and explicit `htmlFor` / `id` bindings to checkbox inputs to optimize instantaneous touch responses across all iOS and Android devices.
- **CSS Scope Leak Isolation**: Isolated waitlist CSS overrides by narrowing form-wrapper checkbox reset selectors, preventing unintended layout shifts across the core card page.

### Added
- **Notion Direct Lead Ingestion**: Connected the waitlist submission pipeline directly to the Notion CRM database, establishing automated real-time client ingestion.
- **Waitlist Form Enrichment**: Added optional form fields (`Affiliation` and `Other Socials`) in `VastPage.tsx` to collect additional developer and community background data upon sign-up.

---

## [1.0.1] — 2026-05-20
### Added
- **Multi-Channel Contact Card Options**: Integrated real-time phone dialer, Telegram chat, and WhatsApp chat links directly into the AVA contact card component.
- **iOS-style Quick Save Prompts**: Created a prominent, high-fidelity alert prompt detailing visual instructions for saving the AVA card to a mobile home screen.
- **Founder Brand Section**: Restored the founder profile section and photo directly on the waitlist completion screen.

### Changed
- **Copy Compliance**: Revised the "Designed to give back" pledge on the waitlist page to use a flexible "portion" structure rather than a locked-in static percentage.
- **Demo Switcher Accentuation**: Polished card layout options to present the "About Vast" demo switcher prominently in the main body.

### Fixed
- **JSX Nesting Resolution**: Patched a minor JSX tag hierarchy bug by restoring a missing division closure inside the waitlist form.

---

## [1.0.0] — 2026-05-20
### Added
- **AVA Waitlist Mini-App Core**: Created the premium, highly interactive Vast AVA waitlist mobile-first React application featuring customized editorial typography (Outfit + Instrument Serif Italic).
- **Serverless Cloudflare Backend**: Built and deployed the serverless backend worker (`vast-form-handler`) to handle secure CORS headers, robust JSON payload validation, and waitlist routing.
- **Dynamic QR Code Generation**: Programmed a custom QR code utility leveraging the `VITE_CARD_URL` environment variable for quick offline onboarding.

---

[1.3.0]: https://github.com/steven03pg-code/vast-ava-mini-app/compare/v1.2.6...v1.3.0
[1.2.6]: https://github.com/steven03pg-code/vast-ava-mini-app/compare/v1.2.5...v1.2.6
[1.2.5]: https://github.com/steven03pg-code/vast-ava-mini-app/compare/v1.2.4...v1.2.5
[1.2.4]: https://github.com/steven03pg-code/vast-ava-mini-app/compare/v1.2.3...v1.2.4
[1.2.3]: https://github.com/steven03pg-code/vast-ava-mini-app/compare/v1.2.2...v1.2.3
[1.2.2]: https://github.com/steven03pg-code/vast-ava-mini-app/compare/v1.2.1...v1.2.2
[1.2.1]: https://github.com/steven03pg-code/vast-ava-mini-app/compare/v1.2.0...v1.2.1
[1.2.0]: https://github.com/steven03pg-code/vast-ava-mini-app/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/steven03pg-code/vast-ava-mini-app/compare/v1.0.1...v1.1.0
[1.0.1]: https://github.com/steven03pg-code/vast-ava-mini-app/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/steven03pg-code/vast-ava-mini-app/releases/tag/v1.0.0
