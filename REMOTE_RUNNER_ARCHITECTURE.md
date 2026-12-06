# Remote Git Build & Execution Architecture

## Purpose and boundary

This spec describes a future hosted execution system for the HomeLab Hub Android client without installing any software on household computers. Git repositories remain the source of truth; managed remote runners provide compute. The current Expo prototype does not implement repository authentication, build triggering, shell execution, provider calls, or sandbox provisioning.

## Proposed components

| Component | Responsibility |
| --- | --- |
| Android app | Authenticate user; link an allowed repository; configure workspace profile; submit explicit build/run intent; stream status/logs; download artifacts. Never hold long-lived provider/Git secrets in client code. |
| API gateway / control plane | Validate identity, tenant/role, request schema and policy; issue short-lived job IDs; expose status, cancellation and logs; enforce rate/concurrency quotas. |
| Git provider connector | OAuth app installation scoped to chosen repositories; fetch only pinned commit SHAs via provider APIs/webhooks; validate webhook signatures and permissions. Prefer read-only contents access; do not accept arbitrary clone credentials. |
| Scheduler / queue | Persist an immutable job envelope, deduplicate webhook or mobile retries, apply quotas, route to an isolated worker pool, and support bounded retries/cancellation. |
| Ephemeral runner | Start a clean, single-job sandbox (microVM or hardened OCI worker with user namespaces, seccomp, AppArmor/SELinux, capabilities dropped, no host mounts). Fetch pinned source, apply CPU/memory/disk/PID/time/network policy, execute only user-authorized build/test commands, upload declared outputs, then destroy the instance. |
| Artifact/log service | Store signed build outputs and bounded, redacted logs; use tenant-scoped object ACLs, short-lived download URLs, lifecycle deletion and audit records. |
| Secret broker | Keep user/provider secrets encrypted server-side, expose narrowly scoped values to one job at runtime, redact them from logs, and revoke/rotate on demand. The runner must not be able to read platform master keys. |
| AI provider proxy (optional) | Route calls to Claude, OpenRouter or Hugging Face via server-side credentials, model allowlist, user quotas, rate limits and content/log retention controls. Never pass provider keys to the mobile bundle or job unless an explicit job-scoped need exists. |

## Job flow

1. The user authorizes the app, links a repository through the Git provider's OAuth consent screen, and selects an exact repository, default branch and permitted workspace profile. Permissions are displayed before grant.
2. The user selects a commit/ref and an allowlisted build/test profile, reviews requested network access and resource caps, then explicitly confirms. The backend resolves the ref to an immutable commit SHA; it never builds a moving branch name alone.
3. The API validates ownership, policy, quotas and profile, writes an auditable job record, and enqueues it with an idempotency key. The client sees `queued`, then `preparing`, `running`, `uploading`, and a terminal state.
4. The worker receives only a signed, short-lived job envelope. It creates a fresh disposable sandbox, fetches the pinned commit via a short-lived Git installation token, mounts source read-only except the workspace, applies limits and network egress policy, and runs the reviewed profile in a non-root identity.
5. Logs are streamed as data, not interpreted as commands by the client; secrets are masked. Output files must match declared artifact rules, are scanned and stored outside the execution environment. The runner is destroyed on success, failure, timeout or cancellation.
6. The control plane records completion, resource use, commit SHA, image/profile digest and artifact hashes. The app presents logs and signed artifact links; any deployment requires a separate confirmation and deployment policy.

```mermaid
sequenceDiagram
    actor User
    participant App as Android App
    participant API as Control Plane
    participant Git as Git Provider
    participant Queue as Job Queue
    participant Runner as Ephemeral Sandbox
    participant Store as Logs & Artifacts
    User->>App: Select repo, commit, profile, limits
    App->>API: Submit build/run request + idempotency key
    API->>API: AuthZ, policy, quota, pin ref to SHA
    API->>Queue: Enqueue immutable job envelope
    API-->>App: jobId + queued status
    Queue->>Runner: Dispatch signed short-lived job
    Runner->>Git: Fetch exact SHA with scoped token
    Git-->>Runner: Source archive
    Runner->>Runner: Apply isolation, limits, egress policy; execute approved profile
    Runner->>Store: Bounded redacted logs + validated artifacts
    Runner-->>API: Terminal state + usage + hashes
    App->>API: Poll/subscribe job status and logs
    API-->>App: Status, redacted log chunks, artifact link
```

## Security requirements

- **Isolation:** Treat repository source and build scripts as hostile. Strongest default is one-job microVM isolation; if containers are used, require defense-in-depth (namespaces, seccomp, mandatory access control, read-only base, no privileged mode, no host Docker socket, no host paths, bounded tmpfs, cgroup limits, PID limit, wall-clock deadline).
- **Network:** Deny egress by default; allow only declared, approved destinations through an egress proxy. Block cloud metadata IP ranges, private control-plane ranges, DNS rebinding and arbitrary port scans. Any temporary internet access needs user-visible scope and audit.
- **Credentials:** Git read tokens are single-repo and short-lived; do not expose write scopes for builds. Never place OAuth refresh tokens in runner images or logs. Inject only per-job scoped secrets, scrub output, rotate on revoke. API/provider keys are encrypted with KMS-backed envelope encryption and accessible only to the credential service.
- **Authorization:** Tenant-bound object access; project/repository membership checks on every job/status/log/artifact operation; protect against cross-tenant IDs; require re-auth/step-up for deployment or destructive actions.
- **Supply chain:** Pin runner image and toolchain digests; verify provider webhooks/signatures; scan dependencies/artifacts; record provenance (commit SHA, workflow/profile digest, image digest, artifact hashes); reject untrusted artifact paths/symlinks and resource bombs.
- **Operations:** Per-user and per-tenant quotas, queue backpressure, audit trails, cancellation deadlines, bounded log size, retention/deletion controls, alerting, incident response, and regular sandbox escape testing.
- **Privacy:** Make repo grants, build retention, logs, artifacts, model-provider routing and network access discoverable; provide disconnect, revoke and delete controls.

## Data model and API sketch

Core records: `GitInstallation` (provider, account/repo scope, secret reference), `WorkspaceProfile` (immutable image/toolchain digest, permitted command profile, limits, network class), `Job` (owner, repo ID, commit SHA, profile digest, approval, status, timestamps, quota usage), `JobLogChunk` (ordered, redacted, short-retention text), `Artifact` (object key, digest, media type, scan state), `ProviderCredential` (provider, encrypted secret reference, owner, scopes, created/revoked timestamps), and `AuditEvent`.

Illustrative routes: `POST /v1/git/installations`, `GET /v1/git/repositories`, `POST /v1/workspaces`, `POST /v1/jobs`, `GET /v1/jobs/{jobId}`, `GET /v1/jobs/{jobId}/logs`, `POST /v1/jobs/{jobId}/cancel`, `GET /v1/jobs/{jobId}/artifacts`, `DELETE /v1/git/installations/{id}`, `PUT /v1/providers/{provider}/credential`. The API must use authenticated sessions, strict request validation, per-user rate limits, CSRF protections where cookie auth is used, and idempotency for job creation.

## Suggested delivery phases

1. **Repository browsing:** OAuth app connection, repository/commit listing, disconnect/revoke; no execution.
2. **Fixed build profiles:** Offer a small set of maintained build/test profiles; queue jobs to disposable runners; logs/status/cancel; no arbitrary shell input.
3. **Workspace images:** User selects from reviewed images and resource/network tiers; persistent storage remains disabled by default.
4. **Advanced execution:** Only after threat modeling and sandbox escape exercises, allow controlled custom build definitions or interactive terminals. Require stronger approval and isolate each session.
5. **Deployments and AI:** Separate deploy confirmation/approvals; provider proxy with user-level secrets and budgets. Never conflate AI settings with runner shell credentials.

## Explicit non-goals in current prototype

No local agents, IP/MAC discovery, home LAN execution, repo OAuth, Git clone/build, real terminal, container/VM runtime, secrets vault, AI API calls, or APK/AAB artifact. The sample hosts, codes, repository entries, workspace resource values and terminal transcript are illustrative only.
