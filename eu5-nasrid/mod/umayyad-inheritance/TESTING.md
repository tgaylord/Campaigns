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

---

# Phase iii (built overnight, 5 December 2026)

Everything below is built, linted and copied to the PC (31 files, each checked against the repo), and **not yet run in the game**. Test on the **UMY testing** playthrough. The `run` files are in the PC's `run` folder.

**First, after loading:** Claude reads `logs\error.log` for anything mentioning `umy`. The likeliest trouble spots are the new kinds of file: the union laws, the reforms, the privileges, the office, the buildings, the disaster, the situation and its panel.

## Slice 4: Act I reworked (pre-bayʿa save)

| # | Do | Expect |
|---|---|---|
| 1 | Load; let a month pass. | The **Umayyad Inheritance** situation appears (the pulse starts it for schemes begun before phase iii). Its panel shows the case and Fās's resolve in the header, a paragraph with Fās's standing in words, and the three watchers. |
| 2 | Note the resolve; let six months pass. | Resolve has risen by itself, about +0.15 to +0.35 a month. |
| 3 | `run umy_test_cold.txt`; let a month pass. | *The Ambassador Recalled*. Options a and b bring Fās back to wary for five years; c leaves it cold. While cold, **An Embassy to Fās** and **Lend to the Lords** are greyed out with "Fās has not recalled its ambassador". |
| 4 | `run umy_test_agenda.txt`; let a month pass. | One step of Fās's agenda fires (first *The Lords' Debts Paid*, then *A Marīnid Wedding Elsewhere*, and so on). Repeat to walk the list. Console: `event umy_a1.11` to `.15`, `event umy_a1.19`, `event umy_a1.21`. |
| 5 | `event umy_a1.14` (*A Naṣrid in Fās*). | It names a man of our dynasty and moves him to Morocco's court (check his character screen). Option a has a 50/50 roll to bring him back. |
| 6 | **An Embassy to Fās**, then "The Emperor will speak for himself". | The option shows the odds of the speech landing (Yūsuf, a buffoon with 59 diplomacy, gets the floor of 5%; a ruler of 60+ without the trait gets 40%). Either way the court's talk rises by 5. |
| 7 | Send the envoy instead. | "The Envoy Abroad" on us for six months; one time in four, *The Envoy's Following* a year later. |

## Slice 5: Act II, both ways

| # | Do | Expect |
|---|---|---|
| 1 | `run umy_test_hostile.txt`; let a month pass. | *The Alliance Ends*: the alliance breaks, and Morocco holds the casus belli **The Marīnid Answer** on us. |
| 2 | Let another month pass. | If Morocco has anyone it can call into a war (or resolve ≥ 90), *Fās Arms* fires, with a four-month warning. |
| 3 | Pick a (garrison) and wait four months. | *The Marīnid Answer*: Morocco declares for Algeciras, Gibraltar, Tarifa and Ronda. Check the war goal and that the AI picks its own peace. |
| 4 | Win, or white-peace. | *The Strait War Ends* (held). If Morocco's capital falls first, the **Union of the Two Shores** treaty is on offer in our peace too. |
| 5 | Reload; lose a town in the peace. | *The Strait War Ends* (lost): case halved; **Demand the Bayʿa** greyed out with "A new ruler sits on one of the two thrones since the last war". |

## Slices 6-9: Act III (post-union save)

| # | Do | Expect |
|---|---|---|
| 1 | Load; let a month pass. | The union is renamed **Union of the Two Shores**. The union's laws screen shows **The Amān of the Banū Marīn** (the other four laws appear on their rungs). The panel switches to the Two Shores paragraph: stage, Concord, rights, grievance, winters. |
| 2 | Government reforms. | **The Crown of the Two Shores** is available (unlocked at the union). |
| 3 | Vote **The Estates Confirmed** in the union. | Rights go to 1 in the panel; Morocco's nobles gain satisfaction and power; we get "The Lords of Fās Hold What We Lost". |
| 4 | Console, one by one: `event umy_a3.20`, `.21`, `.22`, `.30`, `.31`, `.40`, `.41`, `.50`, `.51`, `.60`, `.61`, `.70`. | Each stage's question and reward. In particular: `.30` a moves a Marīnid prince to our court and unlocks **The Ghuzāt Restored** in our nobles' privileges; `.22` a raises the palace in Fās; `.41` the Arsenal; `.61` a the madrasa; `.70` One Crown or Two Shores, depending on the rights. |
| 5 | Decisions after `.20`. | **Winter in Fās** (gold, 20 influence, our nobles' satisfaction; Concord +5). After four, the palace is offered. **Gifts for the Lords of the Maghrib** every year. |
| 6 | `event umy_a3.80` to `.88`. | The setbacks. `.81` raises noble rebels in Morocco and puts "The Revolt of the Umarāʾ" on us; `run umy_test_concord.txt` and a month later `.82` ends it. |
| 7 | `run umy_test_grievance.txt`; let a few months pass. | *The Umarāʾ Remember* starts, if our nobles hold at least 15% of power. **They may not**: al-Andalus's nobles hold one privilege in 1473. If it never starts, the threshold needs lowering. |
| 8 | Disaster events by console: `event umy_d.2`, `.6`, `.7`, `.8`. | `.2` a grants **Heritable Iqṭāʿ**; `.7` grants it and **The Umarāʾ Restored**. |

## To verify (DESIGN-III §10), in the order the tests meet them

- The union's own laws appear only in our union, on their rungs, and their junior-side modifiers reach Morocco.
- `move_country` works on the exile and the shaykh.
- `add_migration`: the size of the amount (1 per town over 24 months).
- `construct_building` for the event-only buildings in Fās, Ronda, Algeciras and Ṭanja.
- The disaster's start, race and outcomes.
- The panel's text: the custom localization calls `[GetPlayer.Custom('…')]`.
- `declare_war_with_cb` from our event, in Morocco's scope.
