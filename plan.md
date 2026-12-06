# HomeLab Hub — Implementation Plan

## Agreed scope
Build an Android-first Expo/React Native control-app MVP. No computer agent will be installed or assumed. Git repositories are the source of project files; the app may present repository connection and workspace experiences but must clearly distinguish a repository from an execution environment. No arbitrary command will run on the phone, inside the app's managed API, or on the user's computer in this MVP. Real execution requires a separately authorized isolated runner (for example, CI or a secured remote sandbox) and is not represented as complete.

Provide an API-provider settings flow for Claude, OpenRouter, and Hugging Face. This MVP presents provider configuration and key-entry UX only; it must not hardcode secrets, place them in source control, or imply that a key is saved securely unless that storage behavior is implemented. Do not call provider APIs or persist API keys in this milestone.

The main deliverable is a polished, navigable product prototype with sample/demo state for host/repository inventory, pair-code concept, workspace/terminal transcript, sandbox policy controls, and provider configuration. Any simulated state is labeled as demo or not connected. Use a small, one-handed portrait flow and avoid destructive actions.

## Implementation approach
Use the existing fixed Expo Router / React Native / TypeScript / NativeWind starter, retaining its fixed ports and managed infrastructure. Build reusable React Native UI components and local, typed demo state; no new dependency unless required. The main landing screen communicates connected inventory and safe execution status. Additional screens/tabs expose Workspaces, Sources, and Settings. A repository connection screen collects/chooses a repository URL or provider placeholder without authenticating or cloning it. Pairing-code and sandbox controls are informative demo flows. A terminal-like workspace is a transcript/mock prompt with disabled or explicitly demo-only execution; never run entered text.

## Design
Three alternate visual directions (rare tail-probability estimates): cozy homelab workshop terminal (0.08); stark monochrome datacenter console (0.06); bright productivity dashboard (0.05). Choose **cozy homelab workshop terminal**: warm near-black surfaces, graphite panels, sharp acid-lime status accents, and restrained amber alerts; functional rather than gamer-neon.

- **Design Movement:** Tactile industrial control panel, with terminal cues softened for a personal home lab.
- **Core Principles:** Safe-by-default; transparent connectivity; high information density with clear hierarchy; comfortable thumb reach.
- **Color Philosophy:** Near-black surfaces and crisp white text define the interface; a single bright yellow highlight marks active focus, primary actions and warnings. Greys organize secondary information.
- **Layout Paradigm:** Vertical instrument-panel composition: status strip, a single lead action, then stacked host/workspace cards; bottom tabs for one-handed navigation.
- **Signature Elements:** Thin lime status rails; compact monospace chips for IDs/commands; outlined connection-state badges.
- **Interaction Philosophy:** Keep actions explicit and reversible; label demo states at the point of use; no command-submit affordance that could imply execution.
- **Animation:** Short, subtle opacity/height transitions; gentle status pulse only for demo-online items; honor reduced motion and do not animate terminal text as if executing.
- **Typography System:** System sans for interface, system monospace for IDs and command transcript; strong compact headings, tabular numerals for metrics.
- **Brand Essence:** A clear, safe control surface for a personal home lab; **grounded, capable, candid**.
- **Brand Voice:** Precise and practical. Example: “Your lab, in one view.” “Demo mode · no commands are running.”
- **Wordmark & Logo:** A simple lime outlined rack/house glyph, with three short horizontal rack slots and a small terminal prompt notch.
- **Signature Brand Color:** High-contrast yellow `#F5D64F` against near-black and white.

## Project structure
- `app/(tabs)/_layout.tsx`: Home, Workspaces, Sources, Settings tab navigation.
- `app/(tabs)/index.tsx`: Lab overview and high-signal status.
- `app/(tabs)/workspaces.tsx`: Workspace listing and terminal transcript/demo controls.
- `app/(tabs)/sources.tsx`: Git repository/source list, add-source UI, pairing-code concept.
- `app/(tabs)/settings.tsx`: Provider selection (Claude, OpenRouter, Hugging Face), security and sandbox explanation.
- `components/`: Shared branded cards, badges, buttons, and section headers as needed.
- `constants/`: Palette and typed sample data, if useful.
- `plan.md`, `TODO.md`: approved design/implementation decisions and outcome criteria.

## Dependencies and serving
Use existing Expo SDK/React Native/NativeWind packages only. Preserve the initialized managed database/server capabilities and the 8081 Metro plus 3000 API runtime declaration; they are not used to execute shell commands in this MVP. Keep all API credentials out of the client bundle and source. Use platform-native components, test type diagnostics and existing package checks, then expose the existing Expo Preview. An Android APK/AAB is a separate user-initiated Dashboard build; no APK is claimed until that process succeeds. Save finished work as a checkpoint on the managed canonical repository.
