# Testing the Umayyad Inheritance

How to test each slice in the game. Every test runs on a **copy** of the campaign save. Never test on the save the chronicle is built from.

## Setup (once)

1. In the launcher, make a playset (for example "Pillars + Umayyad") that adds **The Umayyad Inheritance** on top of your usual mods. Keep the campaign's own playset as it is.
2. Launch with debug mode (`-debug_mode` in the launch options, or type `debug_mode` in the console after loading).
3. Load the save of 1 August 1473 and immediately save a copy under a new name, for example `umy_test`.
4. After loading, Claude reads `Documents\Paradox Interactive\Europa Universalis V\logs\error.log`. Anything mentioning `umy` is ours.

## Slice 1: the spine

Each step names the console command that short-cuts it.

| # | Do | Expect |
|---|---|---|
| 1 | Open the decisions panel. | **Take Down the Map** is visible and clickable (Golden Century active, European dominance ≥ 50, Crown of al-Andalus, Morocco a free monarchy). |
| 2 | Take it. | *The Map on the Wall* fires. The text is the buffoon version (Yūsuf). Pick "Take it down". |
| 3 | Wait 1–3 months, or `event umy.2`. | *The Genealogists of the Ḥamrāʾ*. Each option's tooltip shows the case for one crown going up (+10 / +15 / +25). |
| 4 | Decisions panel. | **Seek a Fatwā**, **Court the Confederations**, **An Embassy to Fās** appear. **Demand the Bayʿa** stays greyed out until the case reaches 50. |
| 5 | Take **An Embassy to Fās**. | The buffoon text. Option b names the best diplomat in the family (likely Ismāʿīl). |
| 6 | Take **Court the Confederations**. | Gold spent; Morocco gets "The Confederations Courted". One time in four, *The Confederations Talk* fires two weeks later. |
| 7 | `run umy_test_ready.txt` (or `effect set_variable = { name = umy_legitimacy value = 80 }`) | **Demand the Bayʿa** becomes clickable. |
| 8 | Take it. | *The Bayʿa of Fās* shows the odds in the option tooltip (with 80 against 30: 95% to swear). |
| 9a | Let them answer (success). | A week later, *The Bayʿa Sworn*; the union forms as in the console test; a month later, *A Crown for the Maghrib*. |
| 9b | Reload, `run umy_test_refuse.txt` (legitimacy 50, resolve 100), demand again (5% to swear). | Almost surely *The Sultan Refuses*: the alliance ends, and the casus belli "The Crown of the Two Shores" appears on Morocco. |
| 10 | Declare the war with it; win; take the capital; offer peace. | The **Union of the Two Shores** treaty is offered. Taking it forms the union and fires *A Crown for the Maghrib* (sword version). |
| 11 | `kill_character` on the Emperor while the scheme is in Pre-Union. | *The Map Passes* fires within a month for the new ruler. |
| 12 | `kill_character` on Abū Ḥammū while in Pre-Union. | *A New Sultan in Fās* fires within a month. |

### What to report

- Screens of each event and decision.
- `error.log` (Claude can read it directly).
- Anything that fires twice, or never.

## Slice 2: the court, the Maghrib and Fās striking first

Slice 2 events come from the monthly pulse, **at most one every six months** (births excepted), in a fixed order of priority. To see them quickly, fire them directly with `event`, or set the tracks with the `run` files.

| Event | Fires when | Quick test |
|---|---|---|
| *Fās Takes Notice* (`umy_pre.11`) | resolve ≥ 40 | `run umy_test_refuse.txt`, wait a month |
| *The Golden Century Party* (`umy_pre.5`, `.6`, `.7`) | legitimacy 25 / 50 / 75 | `run umy_test_ready.txt`, wait a few months |
| *The Old Mamlūk Party* (`umy_pre.8`) | after the first Golden Century Party event | |
| *Letters to Fās* (`umy_pre.14`) | Tudert is alive at our court | `event umy_pre.14` |
| *A Letter from the ʿAbbāsid Caliph* (`umy_pre.16`) | heat ≥ 60, or the caliph's style used | |
| *The Seventh Son* (`umy_pre.18`) | resolve ≥ 50, 10% a month | `event umy_pre.18` |
| *The War of the Poets* (`umy_pre.13`) | heat ≥ 20, 20% a month, every 2–3 years | `event umy_pre.13` |
| *The Atlas Rises* (`umy_pre.19`) | Morocco's tribes below 30% satisfaction | court the confederations twice |
| *A Son of Two Houses* (`umy_pre.10`) | a baby of Saʿd and Tudert | (wait, or `give_birth` on Tudert) |
| Fās strikes first (`umy_fas.1`–`.6`) | resolve 40–70, see `DESIGN.md` §5.5 | `event umy_fas.N` |

Decisions added: **Honour the Sharīfs of Fās** and **Lend to the Marīnid Lords**.

When the sultan refuses the bayʿa (`umy.101`), the option tooltip now shows the chance that the Ottomans break with us and ally with Fās (50%, 75% if Fās courted them first, 25% if we cooled them).

## Slice 3: the war and Post-Union

| Event | Fires when | Quick test |
|---|---|---|
| *The Bride's Choice* (`umy_post.21`) | two weeks after the war for Fās begins, if a Marīnid bride is at our court | |
| *The Partisan Rises* (`umy_post.22`) | a month after the war begins, if we bought the seventh son | |
| *The Keys of the City* (`umy_post.23`) | we occupy the enemy capital (Marrakesh in 1473) during the war | |
| *The Princes of Fās* (`umy_post.2`) | 1–3 months after the union forms | Check that option c or d carves a vassal of Morocco from Marrakesh's province (or another without the capital). |
| *The Second Capital* (`umy_post.3`) | 12 months after the union | |
| *The Ḥafṣids Watch* (`umy_post.5`) | 24 months after the union | |
| *A Marīnid Pretender* (`umy_post.4`) | random, more often if the princes were sent away | `event umy_post.4` |
| *The Two Shores Parted* (`umy_post.9`) | the union breaks | |

## The console cheat sheet

The `effect` command runs script in the player's country. If the console rejects a form, try wrapping it in braces (`effect = { … }`), or put it in a file in the `run` folder and use `run file.txt`, as with the union test. Three ready-made files are in the `run` folder: `umy_test_ready.txt`, `umy_test_refuse.txt` and `umy_test_cooldowns.txt` (their source is `run/` in this folder).

| Command | Use |
|---|---|
| `event umy.N` | Fire an event (e.g. `event umy.23`). |
| `effect set_variable = { name = umy_legitimacy value = 75 }` | Set a track (`umy_legitimacy`, `umy_resolve`, `umy_heat`). |
| `effect set_variable = { name = umy_stage value = 1 }` | Force a stage (1 Pre-Union, 2 question put, 3 War, 4 Union). |
| `effect remove_variable = umy_cd_demand` | Clear a cooldown (`umy_cd_confederations`, `umy_cd_embassy`, `umy_cd_demand`, `umy_map_cooldown`). |

## Tūnis Takes Sides (added 4 December)

From a pre-union save: `event umy_pre.20` (Tūnis Backs Fās) and `event umy_pre.21` (Tūnis Courts Us). In play they come from the picker once the court's talk reaches 40.
