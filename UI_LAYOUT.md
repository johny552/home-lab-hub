# Mobile UI Layout

## Navigation

Four bottom tabs use fixed labels: **Lab**, **Workspaces**, **Sources**, **Settings**. The layout is designed for a narrow portrait phone, with safe areas, 16–20 dp side gutters, stacked panels, large thumb-sized actions, and scrollable content. The revised palette uses near-black surfaces, crisp white primary text, grey secondary text and a sharp yellow highlight for focus, key actions and warnings; headers and primary actions have stronger weight and contrast.

## Lab overview

Top bar: HomeLab Hub mark at left and profile affordance at right. Hero: “Your lab, in one view.” A full-width safe-mode banner immediately discloses that the app is in demo mode and commands are not running.

Computer section: stacked cards, one per machine. Each card shows a recognizable hostname, operating system, sample LAN address, explicit demo/offline state, and last-seen copy. A single add-computer action opens a future pairing-code concept; it must not scan the LAN or imply a real connection.

Workspace section: current workspace, runtime/container plan, and sample resource limits. “Open” navigates to a read-only terminal transcript marked demo-only. Commands are never submitted.

## Workspaces

Header explains isolated environments, followed by an isolation/safety disclosure. Cards show workspace name, operating system/image, planned isolation type, lifecycle state, CPU, memory and storage limits, then a terminal action. States are `DEMO`, `STOPPED`, or `PLANNED`; none means a running VM. A create action explains that real provisioning requires a remote runner. A terminal transcript clearly states that commands were not executed.

## Sources

Top-level note distinguishes source code from compute. Repository cards show name, sample Git URL, branch and `DEMO / Not connected` status. A simple add form accepts name and URL into temporary screen state; it does not authenticate, clone or trigger a build. Pairing concept shows an obviously invalid example code with explicit explanatory text and a future pairing help action.

## Settings

Provider picker includes Claude, OpenRouter and Hugging Face with provider-specific descriptive labels. A credential field may be used to preview input behavior but is labeled `NOT SAVED`; a clear button discards its temporary value. A warning says the prototype makes no provider request and not to paste production credentials. Additional policy cards describe future server-side credential storage, authenticated proxying and disabled command execution.

## Empty/error/interaction behavior

Each simulated control that could otherwise imply execution responds with a concise explanation that the action is unavailable. Repository entries added in the prototype remain in volatile screen state only. No fake success toast or “connected” state is shown. Long pages use native scrolling; interactive controls remain high contrast and touch targets comfortably exceed 40 dp.
