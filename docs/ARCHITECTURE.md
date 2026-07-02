# Architecture - Survivor LLM

## Guiding Principle

Local-first beats cloud-first. Cloud features are optional augmentation, not a requirement for baseline usefulness.

## Proposed System Shape

### Local Runtime

- Inference engine for local models
- Retrieval layer over local knowledge packs
- Task orchestrator for prompts, routing, and response formatting
- Mode manager for normal, low-power, and emergency operation

### Knowledge Layer

- Bundled core survival corpus
- User-imported manuals and notes
- Structured local data such as inventories, maps, contacts, and maintenance logs
- Incremental indexing and re-indexing

### Interface Layer

- CLI first
- Simple local web UI second
- Mobile-friendly LAN access later

## Candidate Technical Stack

### Inference

- `llama.cpp` for maximum portability
- Ollama for easier local ops

### Retrieval

- Local embeddings store
- SQLite or lightweight local vector store
- Markdown/PDF/text ingestion pipeline

### App Layer

- Node/TypeScript control plane
- Small local API
- File-based project configuration

## Operating Modes

### Normal

- Preferred local model
- Full retrieval
- Longer answers

### Low-Power

- Smaller model
- Aggressive context trimming
- Short, checklist-oriented outputs

### Emergency

- Minimal compute
- Retrieval over compact field guides
- Prebuilt response templates for critical categories

## Safety Design

- Mark uncertainty clearly
- Separate sourced retrieval from model inference
- Highlight when advice touches medicine, electricity, fire, structural safety, or weapons
- Prefer checklists and escalation guidance over confident improvisation

## Early Data Model

- `knowledge/`
  - `core/`
  - `user/`
- `ops/`
  - device notes
  - deployment notes
  - backup procedures
- `state/`
  - indexes
  - manifests
  - cached summaries

## First Engineering Milestone

Build a local CLI that can:

1. ingest a folder of manuals
2. answer questions against that corpus
3. switch between normal and emergency modes
4. run without network access
