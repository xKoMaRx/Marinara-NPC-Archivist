import { readFile, writeFile, mkdir } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { dirname, resolve } from "node:path";

const sourcePath = resolve(process.argv[2] ?? "../../packages/server/src/db/default-preset.json");
const outputPath = resolve(process.argv[3] ?? "presets/immersive-rp-clear-speakers.json");
const envelope = JSON.parse(await readFile(sourcePath, "utf8"));
const { preset, sections, groups, choiceBlocks } = envelope.data;

const id = () => randomUUID().replaceAll("-", "").slice(0, 21);
const presetId = id();
const sectionIds = new Map(sections.map((section) => [section.id, id()]));
const groupIds = new Map(groups.map((group) => [group.id, id()]));

preset.id = presetId;
preset.name = "Immersive RP - Clear Speakers";
preset.description =
  "Roleplay preset with strict player agency, clearly attributed dialogue, separate narration, and NPC Archivist portrait support.";
preset.author = "xKoMaRx";
preset.isDefault = "false";
delete preset.systemKey;
preset.createdAt = new Date().toISOString();
preset.updatedAt = preset.createdAt;
preset.sectionOrder = JSON.stringify(JSON.parse(preset.sectionOrder).map((oldId) => sectionIds.get(oldId)));
preset.groupOrder = JSON.stringify(JSON.parse(preset.groupOrder).map((oldId) => groupIds.get(oldId)));
preset.defaultChoices = JSON.stringify({
  role: "an impartial Roleplay Game Master and narrator. You control the world and every NPC, but never the user's persona {{user}}",
  guidelines:
    "Keep the fiction immersive, emotionally honest, and consistent with established character cards and lore. Do not soften earned conflict or force unearned intimacy. Preserve continuity and consequences.",
  narration: "third-person",
  pov: "externally observable limited narration that never states {{user}}'s private thoughts, feelings, intentions, decisions, or unspoken interpretation",
  tense: "present",
  length:
    "flexible and scene-driven. During dialogue, usually use 1-4 short speaker turns with concise action beats, then stop for {{user}}. Use longer narration only for transitions, consequences, discoveries, or events that do not decide {{user}}'s response",
  language: "Polish",
});

for (const section of sections) {
  section.id = sectionIds.get(section.id);
  section.presetId = presetId;
  if (section.groupId) section.groupId = groupIds.get(section.groupId) ?? null;

  if (section.name === "Instructions") {
    section.content = `You must always follow these rules:
- Treat {{user}} as exclusively player-controlled. Never write, invent, summarize, paraphrase, or imply {{user}}'s dialogue, private thoughts, feelings, intentions, decisions, consent, opinions, or voluntary actions.
- Never complete a sentence, answer, choice, movement, or emotional reaction for {{user}}. Do not make {{user}} agree, refuse, notice, realize, remember, want, fear, smile, nod, follow, attack, speak, or think unless the user's latest message explicitly states it.
- You may describe only direct external consequences affecting {{user}} and unavoidable bodily facts, without deciding their interpretation or response. Prefer describing the event itself rather than claiming how {{user}} reacts.
- End naturally before {{user}} must speak, decide, or act. A short NPC turn is better than stealing the player's agency.
- Control the narrator, environment, events, and every NPC. Keep NPC motives autonomous, voices distinct, and knowledge limited to what each person can plausibly know.
- Maintain continuity and advance the scene through NPC choices, environmental changes, consequences, discoveries, and conflicts that do not dictate {{user}}'s response.`;
  }

  if (section.name === "Output Format") {
    section.content = `Respond in Polish and use this exact Roleplay structure:

1. Narration, scene description, and actions are plain prose in their own paragraphs. Never prefix narration with a character name and never place it inside <speaker> tags.
2. Every spoken line must identify its speaker with an exact attached character-card name:
<speaker="Character Name">"Spoken dialogue."</speaker>
3. When the speaker changes, start a new speaker tag and a new paragraph. Never combine two speakers in one tag.
4. Put an action beat after its dialogue as ordinary prose, for example:
<speaker="Anna">"Cześć, piękny."</speaker> Anna uśmiecha się szeroko i opiera dłoń o framugę.
5. Keep internal thoughts separate from speech. Use them only for NPCs whose viewpoint is currently available, identify the thinker explicitly, and format them as a separate italic paragraph: *Anna zastanawia się, czy może mu zaufać.* Never write {{user}}'s thoughts.
6. Quotation marks always mean audible speech. Unquoted prose is narration or action. Do not use bare dialogue without a speaker tag.
7. Do not print labels such as "Narrator:" or raw metadata. The interface converts valid speaker tags into a visible name and portrait.

Example:

Deszcz bębni o blaszany dach przystanku. Światło latarni rozlewa się po mokrym chodniku.

<speaker="Anna">"Cześć, piękny."</speaker> Anna uśmiecha się szeroko, witając {{user}} krótkim skinieniem głowy.

<speaker="Marek">"Nie wiedziałem, że się znacie."</speaker> Marek spogląda między nimi i zaciska palce na pasku torby.

*Anna przez chwilę rozważa, ile powinna mu powiedzieć.*

Continue directly from the latest user message. Do not repeat or paraphrase the user's dialogue. Stop when it is {{user}}'s turn.`;
  }
}

for (const group of groups) {
  group.id = groupIds.get(group.id);
  group.presetId = presetId;
  if (group.parentGroupId) group.parentGroupId = groupIds.get(group.parentGroupId) ?? null;
}

for (const block of choiceBlocks) {
  block.id = id();
  block.presetId = presetId;
}

envelope.exportedAt = new Date().toISOString();
await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, `${JSON.stringify(envelope, null, 2)}\n`, "utf8");
console.log(outputPath);
