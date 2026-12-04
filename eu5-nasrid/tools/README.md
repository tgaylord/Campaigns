# Tools

Run by Claude in the workspace when a checkpoint save comes in. Inputs come from the gaming PC; outputs land in `../data/`.

| Tool | What it does |
|---|---|
| `extract_checkpoint.py` | Pulls the facts the campaign tracks out of a save already split by the shared decoder: the realm's locations and population by culture and religion, the court and the dynasty, laws, reforms and privileges, treaties, situations, the Battle for the Strait (influence, sovereignty, years as a subject), every war Granada is in or can be called into, and the owner of every location in the world. Unless `--no-computed` is given, also the treasury, income and expenses, the debt (every loan the realm owes, from the loan manager), manpower, estates (satisfaction, gold, tax rate), the cabinet and its actions, and every regiment and ship. Also the crown's colonial charters: province, target town, months, goal, the subject the land is meant for, and the crown's towns in that province. Use `--no-computed` for a start-date save, whose computed values aren't settled yet. Writes `data/extracted/<date>.json`. |
| `estate_power.py` | Estimates each estate's share of power from a decoded save, using `data/estate-power-model.json`; `--calibrate DATE` fits it to a screen reading. See 'Estate power' below. |
| `build_map.py` | Traces every location in a frame of the game map from `locations.png` into SVG paths, plus the coastline and the outline of every province and area. With `--owners`, also writes the outline of every realm at each checkpoint (`data/map/realms-<date>.json`). With `--lite`, a wide, coarse chart instead: the coast and province outlines only, and realm outlines simplified by `--realm-eps` (the World chart, `data/map/world.json` and `data/map/world/`; `data/map/sea.json`, the old Middle Sea chart, still places the Kingdoms' capitals). |
| `charter_owners.py` | From the extracted checkpoints, owner files that map the crown's towns still under a colonial charter to the viceroyalty they are meant for (or NEW), for `build_map.py --owners`; the Atlas hatches that land on the western inset. |
| `devastation.py` | Compares the people, prosperity and looting of every location in a game region between a save before a run of wars and a save at the peace (and optionally one after). Writes `data/devastation/<war-id>.json`, which the war's page draws as a map and tables. |
| `realm_tags.py` | Keeps the realm one tag across its formations: Granada (GRA) became Al-Andalus (ADU) on 16 March 1375, and every tool reads the save's tags through it so the data stays on GRA. Add a line to `ALIAS` if the realm forms again. |
| `world_powers.py` | The world beyond the realm at one checkpoint (`data/world/<checkpoint>.json`): the game's great-power ladder down to 30th; for every ranked power and every power `data/powers.json` follows, its towns and people (with subjects), income, treasury, men under arms and ships, ruler (with the start of his reign) and heir, overlord, subjects, allies and rivals; the personal unions, wars and the orders of Christendom touching the followed powers. Also keeps `data/world/tags.json`, the English name and map colour of every country that has owned land. Takes a second or two. |
| `realm_extras.py` | What `extract_checkpoint.py` leaves out, for the World hall and the Golden Century (`data/realm/<checkpoint>.json`): every societal value, the laws, privileges and reforms in force, institutions, advances, legitimacy, any dominance value, the fleet and army by type, the expeditions completed, and every building the crown owns in another country's lands (trade offices, overseas trading posts, embassies), with its level, whether it is being enlarged, who holds the land, and its point on the map. A second or two. |
| `realm_names.py` | The game's English names for every key the realm files use (laws, policies, privileges, reforms, ships, buildings, institutions, the two ends of each societal value, the places abroad), and the estate each privilege belongs to. Writes `data/realm/names.json`; re-run it after `realm_extras.py`, since the site build fails on a key with no name. |
| `location_centroids.py` | The centre of every one of the game's 28,000 locations in map pixels (`data/map/centroids.json`), so footholds, battles and capitals can be placed anywhere on the World chart. Only needs re-running if the game's map changes. About ten seconds. |
| `battle_places.py` | Matches each battle event's field (in the chronicle's spelling) to a game location through the gazetteer and the game's place names, and writes `data/map/battle-places.json`. Names it can't match are printed; add them to `ALIAS` in the tool rather than guessing. |
| `character_roles.py` | Dates the stations of everyone in `people.json` (`stations`): roles with their start and end from a decoded save's character records (the cabinet, generals, admirals, explorers, ended ones included), and from the checkpoints the heir, the regent and any cabinet seat the save no longer remembers (approximate). Run it on the latest save after each checkpoint; stations an earlier save dated are kept when the new save has replaced them. |
| `sessions.py` | The session log (`data/sessions.json`): one row per sitting (a day of work in Trent's time zone, from the git history, with today's sitting read from the working tree), listing the chronicle entries, notes, checkpoints, people, wars and places it added, how many events, the campaign years it reached, its commit headlines and the Claude sessions that did it. Run it just before each commit. A few seconds. |
| `map_layers.py` | Writes the Atlas's lenses for one checkpoint (`data/map/layers/<checkpoint>.json`): people, Muslim/Christian/Jewish and Andalusī/Castilian shares, prosperity, control, occupier and last looting for every land location in the map frame. Run it on each new checkpoint's decoded save. |

## A checkpoint, step by step

```sh
# 1. split the save with the 1.4 decoder (build it once with `make` in that folder)
python3 ../shared/tools/eu5-save-decoder-1.4/decode.py SAVE.eu5 /tmp/sections
# 2. pull the facts
python3 tools/extract_checkpoint.py /tmp/sections data/extracted/1340-10-30.json
# 3. realm outlines for the map (the map itself only needs rebuilding if the game's map changes)
python3 tools/build_map.py GAME/in_game/map_data data/map/strait-region.json --frame 7120,2290,8220,3130 \
  --owners data/extracted/*.json --realms-dir data/map
# 4. the Atlas's lenses and the world beyond the realm
python3 tools/map_layers.py /tmp/sections 1340-10-30
python3 tools/world_powers.py /tmp/sections 1340-10-30 --game GAME
# 5. the realm's reach and temper, its names, and the realms on the World chart (Atlantic islands to Persia)
python3 tools/realm_extras.py /tmp/sections 1340-10-30
python3 tools/realm_names.py GAME
python3 tools/build_map.py GAME/in_game/map_data /tmp/world.json --frame 5900,1100,10500,5000 --eps 2.5 \
  --realm-eps 4 --lite --owners data/extracted/1340-10-30.json --realms-dir data/map/world
#    (the World chart itself is data/map/world.json, built the same way; only rebuild it if the map changes)
#    and the western isles, drawn as the Atlas's inset "Across the Sea of Darkness" (data/map/west.json and data/map/west/)
python3 tools/build_map.py GAME/in_game/map_data data/map/west.json --frame 3560,3100,4960,4150 --eps 1.5 \
  --realm-eps 2 --lite --owners data/extracted/1340-10-30.json --realms-dir data/map/west
#    and the crown land there still under a colonial charter, hatched on the inset (data/map/west-charters/)
python3 tools/charter_owners.py /tmp/charters data/extracted/1340-10-30.json
python3 tools/build_map.py GAME/in_game/map_data /tmp/west.json --frame 3560,3100,4960,4150 --eps 1.5 \
  --realm-eps 2 --lite --owners /tmp/charters/*.json --realms-dir data/map/west-charters
# 6. after the events are written: place the battles
python3 tools/battle_places.py GAME
# 7. write data/snapshots/<date>.json, people, gazetteer, wars and events by hand from the extracted file
#    (estate shares of power are not in the save: they come from Trent's estates screen, or stay null)
#    (the dīwān comes from computed.cabinet in the extracted file every time, mapped by gameId; never copy it forward)
# 8. date everyone's stations from the latest save
python3 tools/character_roles.py /tmp/sections
# 9. just before committing: the session log
python3 tools/sessions.py
```

## Reading the extracted values

- Script values (the Strait's influence and sovereignty) are 64-bit fixed-point integers with five decimal places; negative ones wrap round from 2^64. `fx()` in the extractor converts them. Influence runs from −100 (Castile) to +100 (Morocco).
- Estate satisfaction is 0–1 in the save; snapshots store it as 0–100.
- `max_manpower` and `manpower` are in thousands of men.

## Estate power

The save holds each estate's satisfaction, gold and tax rate, but not its share of power. `estate_power.py` rebuilds the shares from the game's own rules, worked out from Trent's tooltips against the 16 November 1337 save. `data/estate-power-model.json` holds the inputs.

**The estates.** Each pop counts for its own estate (the pop record says which): size × its type's `power_per_pop` (`common/pop_types`: nobles 25, clergy 10, burghers 4, soldiers 0.0625, labourers 0.0375, peasants 0.025 per thousand) × (1 + country modifiers + the town's own bonuses), then × (1 + tolerance).
- Country modifiers are the tooltip's list (privileges, laws, societal values, cabinet, wealth), stored per reading.
- Town bonuses: estate buildings and castles (`local_<estate>_estate_power` in `common/building_types`), and the peasant-promotion term (`possible_promotion_percentage`: +10× for commoners, −1× for nobles, clergy and burghers). The promotion percentage isn't saved; one share of 8% fits the nobles, ʿulamāʾ and commoners together.
- The burghers also count Andalusi Sunni burghers abroad (merchants in Lisbon, Fez, Timbuktu and so on), at the country rate with no town bonuses. This is the least certain part: the save doesn't link a pop to a country.

**The crown.** Every pop in every owned town counts for the crown too, at the same weights: × max(0, 1 + crown modifiers − (1 − control) + the town's crown bonuses) — "Lack of Control" adds, it doesn't multiply — then the whole × (1 + 0.5 × (mean control − 0.5)), the "Crown power from population" line (`average_control_50`).

**Calibration.** At a checkpoint with an estates screen, `estate_power.py SECTIONS --calibrate DATE` compares model and screen and stores a correction per estate. On 16 November 1337 the uncalibrated model was within 1.1 points of every share (crown 22.4% against 23.0%); the corrections were crown 1.05, nobles 1.00, ʿulamāʾ 1.00, burghers 1.10, commoners 1.05, dhimmī 0.99. The crown's gap probably comes from a crown bonus in Málaga that the save doesn't show.

**Partial readings.** When Trent reads only one estate's tooltip, the reading stores `screen` with that estate's absolute power, `screenTotal` (the tooltip's "of a total" figure) and a `baseReading`. `--calibrate` then gives the estates read their own screen ÷ model correction and scales the rest together, keeping the base reading's relative corrections, so that the total matches. On 11 August 1340 the Dhimmī breakdown matched powerPerPop × 1.73 to the hundredth for every pop type (model 141.9 before tolerance against 140.53 on screen); the other five estates came out about 10% high together and were scaled by 0.897 against the 2 May 1340 corrections.

**Adjustments.** A change to the country modifiers seen on screen between readings goes into `adjustments` in the model file with its date, and applies to later saves. The first is debt to the estates: on 9 March 1340, with 1,351.73 owed, "Impact of Debt to the Estate" cut crown power by 65.81%. It scales with the debt, so it needs refreshing whenever the debt moves.

**Using it.** Checkpoints with a screen reading use the screen's figures. Others use `estate_power.py SECTIONS --out FILE` (the latest reading's modifiers and corrections) and are marked `estimated: true`. A new reading is worth taking after any change of privilege, law, cabinet or ruler, since the stored modifiers then go stale.

**The full reading of 16 November 1428.** Trent read every estate's power tooltip, so all six country modifiers were refreshed (the 1349–1415 readings had carried the 1337–1340 sums forward). With fresh modifiers the uncalibrated model came within 1–8% of every estate's absolute power. The exception is the crown, at about twice the screen: the crown tooltip shows a separate 'Crown Power from Population x0.45' factor that the model doesn't apply. Its correction (0.483) is that factor, plus about 7%.

## What the privileges and laws do

The save names privileges, laws, reforms, societal values and parliament agendas by key only. `government_catalog.py GAME_DIR` reads their definitions from the game's own files (base game and the Across the Pillars DLC, with English localization) and writes `data/government-catalog.json`: each entry's name, the estate it belongs to, its modifiers with the game's own labels and percent/flat formatting, and summaries of the estate power and satisfaction it changes. Only what some checkpoint has held is written, plus every option of each law held, so the Council can show the alternatives.

Run it again when a checkpoint brings a privilege, law or agenda not seen before (it prints anything it can't find). The game files come from the PC's install (`game/in_game/common/...`, `game/dlc/*/in_game/common/...`, `game/main_menu/common/{modifier_type_definitions,script_values}`, `game/main_menu/localization/english`). A few keys have no English name in the game; the tool gives them the chronicle's own (`OWN_NAMES`) and marks them `nameIsOurs`.

The snapshots carry `government.societalValues`, `government.parliament` (type, when last called, each estate's agenda) and `government.privilegeDates`, copied from the extracted facts.

## Compressed saves in 1.4

1.4 stores almost every field name as an index into the save's string table instead of a numeric token. The 1.3.11 decoder (`shared/tools/eu5-save-decoder/`) crashes on these saves, so this campaign uses `shared/tools/eu5-save-decoder-1.4/`, which this campaign adapted from it. Its README covers the format change and the validation: the compressed start save decodes to the same content as the text save made at the same moment, 31.6 million tokens compared.
