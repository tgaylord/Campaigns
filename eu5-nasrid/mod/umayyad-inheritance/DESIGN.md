# The Umayyad Inheritance: design, draft 1

A private mod for the Across the Pillars campaign, giving the Naṣrid bid for the Marīnid crown its mechanics. This is design **(ii)**: a custom casus belli and union peace treaty, reached through a chain of events, decisions and one interaction that build the claim's legitimacy. It is shaped so a full situation (iii) can wrap it later without rewriting anything.

Nothing is built until the decisions in §7 are settled. Each one is marked **D1, D2, …** with the options and Claude's recommendation; Trent picks.

Status: draft 1, 3 December 2026. Game 1.4.9; save of 1 August 1473.

---

## 1. Scope

**In:**
- one casus belli and one peace treaty that make Morocco a junior partner in a union under al-Andalus;
- a legitimacy track (a variable on al-Andalus) with four sources: blood, faith, the tribes, the court;
- a resistance track on the Marīnid side, so Fās answers;
- about a dozen events, three or four decisions and one country interaction;
- two endings: a peaceful bayʿa, or the sword.

**Out, for now:** a situation panel (GUI), a new estate, changes to vanilla objects. Tunis is a sequel that reuses the same effects (§6.6).

**Rule for the mod's code:** additive only. Every key starts `umy_`. No REPLACE or INJECT on vanilla objects. Every check is safe on a save that has never seen the mod (`has_variable`, `?=`).

---

## 2. Ground truth

Read from the save of 1 August 1473 and the 1.4.9 game files. "To verify" marks what still needs checking against `script_docs` or a test save.

### The realm and the Golden Century

| Fact | Source |
|---|---|
| The Golden Century situation is active (since 7 August 1442). European and colonial dominance are both 100; the flashpoint meter is 32.6. | save, situation_manager |
| The Crown of al-Andalus reform was adopted on 2 June 1469. | save, countries |
| `cb_restore_ummayad_caliphate` (from "Invoke the Umayyad Legacy") is a superiority war: it conquers and subjugates, and has no union treaty. | research; EU5DB |
| A "Grand Alliance" against the Colossus has formed before (`gc_grand_alliance_formed_recently`). | save |
| Yūsuf II, 51: adm 66, dip 59, mil 52; traits accomplished_sailor and **babbling_buffoon**. | save |
| The heir Ismāʿīl, 34: adm 79, dip 76, mil 47. His son Saʿd, 16, is **sickly** and married to Tudert of Fās. | save |

### Morocco and Tunis

| Fact | Source |
|---|---|
| Morocco and Tunis are both monarchies under `cognatic_primogeniture`, and each has al-Andalus as its only ally. | save |
| Abū Ḥammū of Fās, 48: tax_optimizer, well_connected. He has seven sons. The heir Muḥammad, 24, has two sons. Tudert is far down the line. | save |
| Morocco's tribes estate (Tamazight) is at 51% satisfaction. Its nobles are losing 232 gold a month. The tribes have a parliament agenda for pasture rights. | save, estate_manager |
| Abū Yaḥyā of Tunis, 39: unmotivated, kind_hearted, **craven**. His heir ʿUthmān is 8, so a regency is possible if he dies. Tunis's tribes are at 50%. | save |
| The Ottomans hold a conquer-province casus belli on al-Andalus from 1 August 1473. | save |

### Engine pieces

| Piece | What it gives us | Source |
|---|---|---|
| `peace_treaties/claim_french_throne.txt` | The template. It runs `create_union`, `set_senior_partner`, the `union_establish_seniority_policy` and `change_heir_selection` on the loser, gated on its own casus belli. | file |
| `casus_belli/claim_throne.txt` | The vanilla claim is hardcoded and can't be created. Its war goal `take_capital_claim_throne` requires naming a character. | file |
| `add_casus_belli = { type = … target = … }` | Grants a casus belli from script. `break_union.txt` uses it. | file |
| `on_ruler_death`, `on_ruler_death_delayed`, `on_new_ruler`, `on_union_formation`, `on_marriage_union_formation`, `on_heir_selection_changed` | Hooks for the succession moment. | file `_hardcoded.txt` |
| `relation_type:union_of_crowns_pact` and the `union_of_crowns_succession` heir law | A vanilla pact that unites two crowns when a ruler dies (England and Scotland). A ready-made model for a peaceful bayʿa. **To verify:** whether two non-Christian monarchies can hold it. | file |
| `relation_type:inheritance_contract` | An heirless country is inherited by the contract partner when its ruler dies. Useless against seven sons, but a model for script. | file |
| `place_relative_on_throne`, `propose_ruler` | Only after a union exists, or when the target has a regent and no heir. Useful later for Tunis. | file |
| `add_estate_satisfaction`, `grant_estate_privilege` | Should run in Morocco's scope from an interaction of ours. **To verify** in a test save. | research, inferred |

---

## 3. The story spine

Three acts. The track and the endings in §4 to §6 hang off these.

**Act I. The Map on the Wall (1473–).** Yūsuf takes the map of the Umayyad borders down from the dīwān and starts building the case. The court splits into the Golden Century party, which wants one crown for the West, and the old Mamlūk party, which says this is how alliances end. The genealogists and the jurists go to work, and agents go into the Atlas.

**Act II. The Two Shores.** Fās notices. Abū Ḥammū is a tax-optimizing, well-connected sultan with seven sons, and he won't give up his crown for a toast. He courts the tribes back, looks for friends (the Ottomans, who already hold a claim on al-Andalus), and his resolve hardens. The Emperor's own embassies don't help: he talks too much. Ismāʿīl, who has his grandfather's tongue, does better. Tudert may give Saʿd a son with the blood of both houses.

**Act III. The Bayʿa or the Sword.** At a succession, or when the Emperor forces the question, the notables of Fās either swear allegiance to the Naṣrid crown and the union forms in peace, or they refuse and the casus belli opens. The war is for Fās itself, the capital and the throne, not a war of bites. The aftermath is the long integration of the union (its five centralization laws), likely Ismāʿīl's reign, with Tunis next.

---

## 4. The decision tree

```mermaid
flowchart TD
    A[Activation: Take Down the Map<br/>decision, GRA] --> B{Act I: build legitimacy}
    B --> B1[Blood: the genealogists<br/>one-time event]
    B --> B2[Faith: fatwā of the Qarawiyyīn<br/>decision]
    B --> B3[Tribes: Court the Confederations<br/>interaction on MOR, repeatable]
    B --> B4[Court: Golden Century party vs Mamlūk party<br/>events at 25 / 50 / 75]
    B1 & B2 & B3 & B4 --> L[(umy_legitimacy 0-100)]
    B3 -.raises.-> R[(umy_resolve on MOR 0-100)]
    E[Embassies to Fās<br/>Yūsuf speaks / Ismāʿīl speaks] -.->|buffoon: + resolve| R
    E -.-> L
    T[Tudert bears Saʿd a son] -.-> L
    L --> C{Act III trigger}
    R --> C
    C -->|Abū Ḥammū dies, L ≥ 75, R low| P[The Bayʿa of Fās<br/>peaceful union]
    C -->|Demand the Bayʿa decision, L ≥ 50| Q{Fās answers}
    C -->|Abū Ḥammū dies, L < 75 or R high| Q
    Q -->|R low| P
    Q -->|R high| W[The Sultan Refuses<br/>alliance ends, casus belli granted]
    W --> X[War for Fās] --> Y{Peace}
    Y -->|win| U[Union of the Two Shores<br/>treaty]
    Y -->|white peace / loss| F[Failure branch<br/>cooldown, legitimacy halved]
    P --> U2[Union formed]
    U --> U2
    U2 --> Z[Aftermath: integration laws,<br/>Tunis sequel, Mamlūk reaction]
    B3 -.tribes pushed too far.-> M[The Atlas Rises<br/>Moroccan tribal revolt]
    M --> Q
```

### The two tracks

| Track | Kept on | Range | Rises with | Falls with |
|---|---|---|---|---|
| `umy_legitimacy` | al-Andalus | 0–100 | each of the four sources; a Naṣrid-Marīnid grandson; dominance staying at 100 | time without action (slow), failures, a lost war |
| `umy_resolve` | Morocco | 0–100 | our tribal meddling being discovered, the Emperor's embassies (the buffoon), Ottoman friendship, a new and young sultan's need to prove himself | Morocco's tribes estate unhappy with its own crown, defeats, a regency, the bayʿa party winning |

**D1** asks whether we need both tracks.

---

## 5. Content list

Ids are provisional. Every event's namespace is `umy`.

### Activation
| Id | Kind | When | What |
|---|---|---|---|
| `umy_take_down_the_map` | decision (GRA) | Golden Century active, European dominance ≥ 50, crown_of_al_andalus held, MOR exists and is a monarchy | Starts the arc: sets `umy_stage = 1`, fires umy.1. One-time. |
| umy.1 *The Map on the Wall* | event | on the decision | The opening telling as an event. Options: "One grandfather, three crowns" (go on), or "Leave it on the wall" (stops; the decision comes back after 5 years). |

### Act I: the four sources
| Id | Kind | Source | Effects (first pass) |
|---|---|---|---|
| umy.2 *The Blood of Yūsuf I* | event, fires 30–60 days after umy.1 | Blood | +15 legitimacy. The option chooses the **claimant line** (D3). |
| `umy_seek_fatwa` → umy.3 *The Fuqahāʾ of Fās* | decision, then event | Faith | Costs piety or gold. Options: argue the Mālikī case (+10, slow), endow the Qarawiyyīn (+15, gold), or pressure the jurists (+20, and +10 resolve if discovered). Better odds with the Crown of al-Andalus. |
| `umy_court_the_confederations` | country interaction on MOR, 2-year cooldown | Tribes | Gold or influence. +5–8 legitimacy, and Morocco's tribes become less satisfied with their sultan. 25% chance per use of discovery: +5 resolve. If Morocco's tribes fall below a floor, The Atlas Rises (umy.12). |
| umy.4 / umy.5 / umy.6 *The Golden Century party* | events at legitimacy 25 / 50 / 75 | Court | Pride and its price. Each offers a choice: back the party (+legitimacy, −stability or −Mamlūk opinion), or restrain it (+stability, a slower track). Gated on European dominance, so the arrogance is real. |
| umy.7 *The Old Mamlūk Party* | event at the first threshold crossed | Court | The opposition speaks. Options: overrule (−Mamlūk opinion), reassure Cairo (an envoy, gold), or dismiss the faction's man from the dīwān. |

### Act II: Fās answers
| Id | Kind | When | What |
|---|---|---|---|
| `umy_embassy_to_fas` → umy.8 *An Embassy to Fās* | decision, 3-year cooldown | stage ≥ 1 | **The buffoon hook.** Options: "The Emperor will speak himself" (uses Yūsuf's diplomacy and the babbling_buffoon penalty: likely +resolve and a funny event text), or "Send the heir" (uses Ismāʿīl's 76: −resolve and +legitimacy, and Ismāʿīl gains standing; D6). |
| umy.9 *Fās Takes Notice* | event, for MOR (AI) and shown to GRA | resolve ≥ 40 | Abū Ḥammū courts his tribes, raises guards, and looks east to the Ottomans. Gives Morocco a temporary bonus. |
| umy.10 *A Son of Two Houses* | event on the birth of a child to Saʿd and Tudert | birth hook, or a monthly check | +10 legitimacy, and the child is marked as a claimant (`umy_two_houses_claimant`). Saʿd is sickly, so this may never come. |
| umy.12 *The Atlas Rises* | event | Morocco's tribes too unhappy | A tribal revolt in Morocco. Options for us: back the rebels (+legitimacy, +resolve) or stay out. It can bring on the Act III question early. |

### Act III: the bayʿa or the sword
| Id | Kind | When | What |
|---|---|---|---|
| `umy_demand_the_baya` | decision | legitimacy ≥ 50 | Forces the question now (umy.13). The player's way to set the pace (D4). |
| (hook) | `on_ruler_death` in MOR | stage ≥ 1 | Fires umy.13 if legitimacy ≥ 50; otherwise a minor event noting the new sultan and +10 resolve (a young sultan proving himself). |
| umy.13 *The Bayʿa of Fās* | event for MOR's notables (shown to both) | from either trigger | Resolved by legitimacy against resolve (D5). Success leads to umy.14. Failure leads to umy.15. |
| umy.14 *The Two Shores* | event | peaceful success | Runs `umy_form_maghrib_union` (§6.2). The Mamlūk reaction follows. |
| umy.15 *The Sultan Refuses* | event | failure | Ends the alliance, grants `cb_umy_two_shores` (10 years), and gives Morocco a defensive bonus. The Ottoman option follows (D8). |
| `umy_union_of_the_two_shores` | peace treaty | war under `cb_umy_two_shores` | Runs the same `umy_form_maghrib_union`. Forced as the war's demand with `required_attack_peace_treaties` (to verify on 1.4.9). |
| umy.16 *The Sword Sheathed* | event | the war ends without the treaty | Legitimacy halved, 10-year cooldown, a story-weighted hit to prestige. |
| umy.17 *A Crown for the Maghrib* | event | union formed | The aftermath: integration, the Ḥafṣids watching, sets `umy_stage = 4` and unlocks the Tunis sequel (D9). |

---

## 6. Mechanics

### 6.1 Files
```
eu5-nasrid/mod/umayyad-inheritance/      ← source of truth, in the repo
  DESIGN.md                              ← this file
  mod/                                   ← copied to Documents\…\Europa Universalis V\mod\umayyad_inheritance
    .metadata/metadata.json              ← from the in-game stub
    in_game/common/casus_belli/umy_casus_belli.txt
    in_game/common/peace_treaties/umy_peace_treaties.txt
    in_game/common/scripted_effects/umy_effects.txt
    in_game/common/scripted_triggers/umy_triggers.txt
    in_game/common/country_interactions/umy_interactions.txt
    in_game/common/generic_actions/ or decisions/umy_decisions.txt   (to verify which folder decisions use)
    in_game/common/on_action/umy_on_actions.txt
    in_game/events/umy_events.txt
    in_game/localization/english/umy_l_english.yml   ← UTF-8 with BOM
```
Script files are UTF-8 with BOM, like vanilla's. Claude writes in the repo and copies to the PC through the linked folder.

### 6.2 The one shared effect
Both endings call `umy_form_maghrib_union`, copied from the Hundred Years' War treaty:
- `create_union` between al-Andalus and Morocco, with al-Andalus `set_senior_partner = yes`;
- adds `union_establish_seniority_policy` and marks al-Andalus senior;
- `change_heir_selection` on Morocco to al-Andalus's law;
- a 25-year cooldown on taking over seniority;
- story effects: the alliance replaced by the union, a stability hit for Morocco, prestige for us.

**To verify in a test save:** who ends up ruling Morocco after `create_union` (Yūsuf himself, as for England and France?); what happens to Abū Ḥammū and his sons (court, exile, pretenders); and whether the union keeps working through Yūsuf's death and Ismāʿīl's accession.

### 6.3 The casus belli
`cb_umy_two_shores`: not visible or creatable in the GUI, granted only by umy.15 (or by the console for testing), 10 years, `ai_selection_desire = 0`. Its war goal is either `take_capital_claim_throne` (which needs a named character, so it fits D3) or a custom take-capital goal. Conquer costs are high, so the war is for the crown, not for land.

### 6.4 Balance knobs (first values)
| Knob | First value |
|---|---|
| Legitimacy needed for the peaceful bayʿa | 75, and resolve ≤ 40 |
| Legitimacy needed to demand the bayʿa | 50 |
| Court the Confederations | 150 gold, +6 legitimacy, −10% Moroccan tribes satisfaction, 25% discovery (+5 resolve) |
| The Atlas Rises floor | Moroccan tribes satisfaction < 30% |
| Legitimacy decay | −1 a year after 3 years without a source |
| Buffoon embassy | +8 resolve, +3 legitimacy |
| Ismāʿīl's embassy | −8 resolve, +5 legitimacy |
| Treaty war-score cost | 70 base, like the French throne |

### 6.5 Safety on the running save
- New objects only. Nothing in vanilla is edited, so removing the mod leaves the save as it was, apart from variables nobody reads.
- The only vanilla keys we depend on: the Golden Century variables, `crown_of_al_andalus`, `tribes_estate`, `union_establish_seniority_policy`, `take_capital_claim_throne`. A patch that renames one breaks only the trigger that uses it.
- On-action hooks go in our own file. **To verify:** whether EU5 merges on-actions with the same name across files, as other Paradox games do; the research says entry modes don't work there.
- Test on a copy of the 1473 save with debug mode. Read error.log after every load. Play ten years before enabling the mod in the real campaign.

### 6.6 The Tunis sequel (later)
The same effects with a target parameter. Abū Yaḥyā is craven and his heir is a child. The natural paths are a "submit without battle" option, and `propose_ruler` or `place_relative_on_throne` during a regency.

### 6.7 The chronicle
Every mod event is a beat in the Register (`from: seen` with Trent's screens). The two tracks get read from the save's variables by `reckon.py` (a small addition), so each reckoning reports legitimacy and resolve like the treasury.

---

## 7. Decisions for Trent

| # | Question | Options | Claude's recommendation |
|---|---|---|---|
| **D1** | One track or two? | (a) legitimacy only; (b) legitimacy and Moroccan resolve | **(b).** Resolve keeps Fās an actor, and the buffoon has something to raise. |
| **D2** | How does the arc start? | (a) a decision, which Trent takes once the mod is on; (b) an event that fires on load if the conditions hold | **(a).** Trent chooses the moment, and it can match the telling of July 1473. |
| **D3** | Who wears the crown of Fās? | (a) the Emperor himself: a union, senior al-Andalus; (b) a Naṣrid-Marīnid prince (Tudert's son, or Saʿd) as sultan under al-Andalus, a subject not a union; (c) the union first, then a Naṣrid on Fās's throne inside it, through `place_relative_on_throne` | **(a) now, (c) later.** It is the "one crown" of the story and the clean engine path. (c) gives Tudert's son a destiny if he is born. |
| **D4** | Who sets the pace? | (a) only Abū Ḥammū's death opens Act III; (b) the player can force it at 50 | **(b).** He is 48 and may live another twenty years. |
| **D5** | How is the bayʿa decided? | (a) a fixed threshold; (b) a weighted roll (legitimacy minus resolve); (c) Trent picks in an event, with the numbers shown as context | **(b)**, shown in the tooltip, so the outcome is uncertain but readable. |
| **D6** | How strong is the buffoon? | (a) flavour only; (b) a real mechanical penalty, with "send Ismāʿīl" as the fix | **(b).** It's the character's defining weakness, and it gives Ismāʿīl a role before his reign. |
| **D7** | Do the tribes need their own pieces? | (a) just the interaction on Morocco's tribes estate; (b) also name the confederations (Ṣanhāja, Maṣmūda, Zanāta) as story variables, each won separately | **(a)** for the build, with the names in event text. (b) is the seed for a later situation. |
| **D8** | How do Morocco's friends respond when the sultan refuses? | (a) Morocco fights alone; (b) Morocco asks the Ottomans, who already hold a casus belli on us; (c) the Grand Alliance mechanics can join on their own | **(b) as an event option for Morocco**, with (c) left to the game. It ties in the Ottoman claim. |
| **D9** | What about the Mamlūks? | (a) flavour; (b) a real cost: the alliance at risk if the court party wins every time | **(b), mild.** The Mamlūk party is the voice of restraint, and ignoring it should cost something. |
| **D10** | Tunis | (a) design it now; (b) after Morocco | **(b).** |
| **D11** | Names in the mod | (a) Arabic court forms (Fās, Tūnis, bayʿa) with plain-English glosses in tooltips; (b) the game's names | **(a)** in event text, the game's names in tooltips and in what the game generates. |
| **D12** | Where the source lives | (a) in the repo under `eu5-nasrid/mod/` (Rome left this open); (b) only on the PC | **(a).** It's versioned with the story it serves. |

---

## 8. Still to verify, before building

1. In a test save: `create_union` and `set_senior_partner` between two Muslim monarchies, with the console (`effect`). Who rules, what happens to the old dynasty, and does the union survive the senior ruler's death?
2. Whether `union_of_crowns_pact` can be held outside England and Scotland, which could make the peaceful bayʿa a vanilla relation.
3. Which folder holds decisions in 1.4.9, and the exact field names, from `script_docs`.
4. Whether `add_estate_satisfaction` works on another country's estate from our interaction.
5. Whether on-actions merge across files.
6. `required_attack_peace_treaties` on 1.4.9.
7. A birth hook for umy.10, or the monthly check instead.
