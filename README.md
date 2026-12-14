# Velora | Enterprise AI Hotel Concierge

![velora-enterprise-ai-concierge portfolio hero graphic](docs/hero.svg)


**Tenant-aware guest-service intelligence with grounded property-policy answers, citations and staff approval for consequential requests.**

![Velora | Enterprise AI Hotel Concierge — architecture overview](docs/overview.svg)

> **Engineering status:** Implemented and testable domain-level baseline. The banner depicts the intended workflow; API, external tool integrations, model-training pipelines and production deployment are not claimed unless explicitly implemented.

## At a glance

- Tenant-isolated policy lookup with deterministic evidence matching
- Refusal when evidence is insufficient
- Approval-first routing for bookings, cancellations and charges
- Node.js and Python implementations of the domain boundary

## How it works

```mermaid
flowchart LR
 A["Guest question"] --> B["Tenant policy retrieval"]
 B --> C["Evidence and action gate"]
 C --> D["Answer or staff review"]
```

## Implementation

| Layer | Technology | Status |
|---|---|---|
| Domain core | Python 3.10+ standard library | Implemented in [src/core.py](src/core.py) |
| Domain tests | Python unittest | Source included in [tests/test_core.py](tests/test_core.py) |
| Independent Node.js reference implementation | Node.js 20+ ESM | Implemented in [node/](node/) with `node:test` |
| Architecture and delivery plan | Mermaid and written ADR-style documentation | [Architecture](docs/architecture.md) |

### Run locally

```bash
python -m unittest discover -s tests -v
```

Node.js equivalent (no package installation needed):

```bash
cd node
npm test
```

## Next milestones

1. Introduce FastAPI or service adapters without coupling business rules to transport.
2. Add mocked integration contracts, observability, policy versioning and negative-path integration tests.
3. Benchmark on held-out synthetic or appropriately licensed data, reporting actual results and known limitations.
4. Harden security and conduct staged validation before any real-world deployment.

**Safety & IP:** Do not store credentials or sensitive customer / patient / financial records. Original code is all-rights-reserved ([LICENSE](LICENSE)).
