# Marinara NPC Archivist

NPC Archivist is an experimental agent for [Marinara Engine](https://github.com/Pasta-Devs/Marinara-Engine). It reviews Roleplay history, summaries, activated lorebook entries, tracker continuity, and existing character cards, then proposes complete Character Card V2 records for established NPCs.

Nothing is saved without approval. Every proposal opens in an editable window where it can be created, regenerated, or rejected. Once approved, the NPC is automatically attached to the current chat.

## Features

- Conservative detection of recurring or meaningfully established NPCs
- Uses chat history, lorebooks, summaries, trackers, and existing cards
- Avoids known characters and duplicate card names
- Produces editable Character Card V2 proposals with grounding evidence
- Manual approval only
- Automatic AI avatar generation after approval, with a configurable image connection
- Automatically activates approved NPCs when they participate in the scene
- Automatically deactivates managed NPCs after they clearly leave, and reactivates them when they return
- Shows the current speaker's portrait beside attributed Roleplay dialogue
- Keeps spoken dialogue visually separate from narration, actions, and internal thoughts
- Never changes the participation of characters that NPC Archivist did not create
- Card creation remains successful if avatar generation fails
- Configurable cadence; the default is every 8 user/assistant messages

## Compatibility

- Marinara Engine 2.4.4 or newer
- Roleplay mode
- Requires both the agent package and the included Engine integration patch

## Repository layout

- `agent/` — package manifest, agent definition, prompt, and English metadata
- `artwork/` — NPC Archivist cover artwork
- `dist/` — ready-built agent package
- `patches/` — Marinara Engine integration patch
- `presets/` — optional Roleplay presets designed for NPC Archivist

## Installation for testing

1. Apply the patches in `patches/` in numeric order to a Marinara Engine checkout based on the compatible `staging` revision.
2. Build Marinara Engine with `pnpm install` and `pnpm check`.
3. Install `dist/npc-archivist-0.4.0.zip` as a local capability package.
4. Restart Marinara Engine.
5. Open a Roleplay chat and select **Chat Settings → Agents → Writer Agents → NPC Archivist**.
6. Choose a model connection and an image-generation connection. For a quick test, change the run interval from `8` to `1`.

This package is not yet part of the official Marinara Agents catalog. Keep a backup of `packages/server/data/capability-packages/installed.json` before manually changing a local installation.

## Clear-speaker Roleplay preset

Import `presets/immersive-rp-clear-speakers.json` from **Presets → Import preset** and select **Immersive RP - Clear Speakers** for a Roleplay chat. It keeps the player's Persona exclusively under user control, requires an exact speaker for every spoken line, and separates dialogue from narration, actions, and NPC thoughts. NPC Archivist-managed chats render valid speaker lines with the matching saved portrait.

## How it behaves

NPC Archivist returns at most three proposals per run. It skips incidental, unnamed, ambiguous, player-controlled, or already-carded characters. The generated card includes a reason and concise evidence so the user can judge whether the source material supports it. Approved NPCs remain stored in the library and attached to the chat; entering or leaving a scene only changes whether they are active participants.

## License

GNU Affero General Public License v3.0, matching Marinara Engine and Marinara Agents. See `LICENSE`.
