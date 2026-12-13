# WORNBOOK v4 — every card you play wears out: 24 cards, 9 enemies, 6 relics, 15 rooms, 1 boss

[![make.fun · best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/banggipalok-coder/wornbook-deck/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/banggipalok-coder/wornbook-deck/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

A roguelike deckbuilder built on one consequence law: **every card you play wears out.**

**v4 changes:** the cover frame is now the boss climax — the Binder at Room 14/15 with a pulsing boss aura, a giant 19-damage intent, a 126px damage number, and the wear law in-frame three ways (FRAYED Final Chapter in hand, a red "Final Chapter FRAYED — half effect!" alarm toast, and the combat log). Both fighters render larger with bigger HP bars, intent badge, and wear pips; the toast moved into the arena's empty band so it never covers a face or an intent. Gameplay, balance, and the wear law are unchanged from v3, and the `?test=1` suite still passes in full.

## The law

- Every card carries **Wear 0–3**. Playing a card adds **+1 Wear** to that copy, permanently for the run.
- At **Wear 2**, the card costs **+1 energy** to play (its cost orb turns red).
- At **Wear 3** the card is **FRAYED**: torn edges, a FRAYED stamp, and its effect is **halved**.
- **Campfires force a choice**: mend 2 cards back to Wear 0 **or** heal 30% of your max HP. Never both.
- The boss, **the Binder**, has a signature intent that **frays a card in your hand** (+1 Wear) — your best card may not survive the fight intact.

So the whole game is deck husbandry: spread your plays across copies, draft fresh cards to replace fraying ones, and decide at every campfire whether your deck or your body needs the fire more.

## How to play

- Traverse a branching map of **15 rooms** (combat, elite, campfire, event, treasure) ending in the Binder.
- Combat: draw 5 cards, **3 energy** per turn. Enemy **intents** are shown with icon + number (attack, block, strength, fray). Block absorbs damage; **Ember** burns the enemy every turn and decays.
- After each combat, bind **1 of 3** reward cards into your deck (or skip). Elites and treasure grant **relics**.
- Mouse: click cards, rooms, and choices. Keyboard: `1`–`9` plays a hand card, `Space`/`Enter` ends the turn, `1`–`3` picks a map room, `R` restarts after a run ends.
- Runs are seeded: open `game/index.html?seed=42` for a reproducible run. `?test=1` runs the built-in deterministic test suite.

## Honest inventory (true counts, enforced by the in-game test)

| Content | Count |
|---|---|
| Unique cards | **24** |
| Starter deck | **10 cards** (4 Slash, 3 Guard, Ember Dart, Heavy Swing, Brace) |
| Enemy types | **9** (Paper Moth, Ink Imp, Folded Hound, Bookmark Bat, Margin Wraith, Glue Golem, Quill Knight, Dogear Brute, Torn Scribe) |
| Boss | **1** — the Binder (108 HP, fray intent) |
| Relics | **6** (Brass Clasp, Wax Seal, Ribbon Marker, Iron Staple, Ember Lens, Mender's Kit) |
| Map rooms | **15** across 6 tiers, branching, boss last |
| Events | **3** two-choice events |

The `?test=1` suite proves: the map has 15 rooms and reaches the boss; wear increases on play; Wear 2 adds +1 energy; Frayed halves effects (13 → 6); campfire mending resets wear to 0; and a seeded auto-play bot wins combats, reaches the Binder alive, and wins full runs on 2 of 3 tested seeds.

## Run it

- Play offline: open `game/index.html` in desktop Chrome (no network, no external assets; all art is CSS/SVG/emoji, all sound is synthesized WebAudio).
- Or serve locally: `node serve.ts` → http://localhost:8080
- Build the make.fun dossier: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`

## Structure

```
main.ts                  entry program: copies game/ + screenshots/ to out/, writes dossier.json
serve.ts                 tiny local static server
shots.ts                 headless screenshot tool: renders ?shot= states at 1280x800 to JPEG
vendor/makefun-game.ts   make.fun game library (vendored unchanged)
game/index.html          the whole game: engine, UI, audio, tests, staged screenshots (?shot=)
screenshots/             01-cover (boss climax) · 02-map · 03-campfire · 04-elite
```

Screenshots are real renders of the game staged from seeded mid-run states via `?shot=cover|map|campfire|elite|boss` — the same code paths a player reaches.

All names, art, and sounds are original. MIT licensed — see `LICENSE`.
