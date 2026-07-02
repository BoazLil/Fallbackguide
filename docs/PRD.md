# PRD - Survivor LLM

## Summary

Survivor LLM is an off-grid-ready assistant for preparedness, homesteading, and survival scenarios. It prioritizes resilient local operation, practical guidance, and graceful degradation under low power, low bandwidth, and zero-connectivity conditions.

## Problem

Most AI assistants assume:

- reliable internet
- cloud inference
- abundant power
- short-lived consumer use

That breaks in field conditions. A survival-focused assistant must still be useful during outages, storms, remote travel, infrastructure failure, and long-term off-grid living.

## Primary Users

- Preppers and preparedness-minded households
- Homesteaders and smallholders
- Rural/off-grid operators
- Emergency response hobbyists and mutual-aid groups
- Expedition, overland, and remote-work users

## Core Jobs To Be Done

1. Answer survival and homestead questions without internet.
2. Turn large manuals into short actionable checklists.
3. Help troubleshoot water, power, food, shelter, and repair problems.
4. Maintain a local knowledge base tailored to the user's environment and gear.
5. Keep functioning in degraded conditions with clear confidence and fallback behavior.

## MVP Capabilities

### 1. Offline Q&A

- Local model inference
- Local document retrieval
- Explicit "what I know" vs "what I am inferring"

### 2. Field Guides

- Water purification
- Food storage and preservation
- First-aid reference
- Shelter/weather response
- Power system maintenance
- Gardening/livestock basics

### 3. Local Knowledge Packs

- PDFs, markdown, manuals, SOPs
- Personal notes
- Equipment inventories
- Property-specific procedures

### 4. Resilience Modes

- Full mode: local model + retrieval + optional sync
- Low-power mode: smaller model, shorter outputs
- Emergency mode: canned playbooks and compressed retrieval only

## Constraints

- Must remain useful with no internet
- Must run on consumer or prosumer local hardware
- Must expose power/storage tradeoffs clearly
- Must avoid pretending certainty for medical, electrical, or safety-critical advice

## Non-Goals For MVP

- General social chatbot positioning
- Heavy multi-user SaaS assumptions
- Always-on cloud dependency
- Fancy UI before the offline workflows are solid

## First Offline Workflows To Nail

1. "My well pump stopped working. Give me a safe troubleshooting flow."
2. "I have these pantry items. Build a 7-day low-fuel meal plan."
3. "Summarize this solar charge-controller manual into a field checklist."
4. "What should I do in the first 15 minutes after a grid outage?"

## Success Criteria

- Useful answers still available with Wi-Fi disabled
- Knowledge pack import works locally
- Emergency mode responds fast on constrained hardware
- Answers are structured, concise, and operational
