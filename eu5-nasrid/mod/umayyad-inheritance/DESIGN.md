# The Umayyad Inheritance: design, draft 2

A private mod for the Across the Pillars campaign, giving the Naṣrid bid for the Marīnid crown its mechanics. We build design **(ii)** first: a custom casus belli and union peace treaty, reached through a chain of events, decisions and interactions. Design **(iii)**, a full situation, wraps it later. So every piece of state is kept where a situation can read it, and nothing has to be rewritten.

The campaign runs in three phases: **Pre-Union** (the case is built), **War** (if Fās refuses) and **Post-Union** (the union is held together). This draft details Pre-Union. War and Post-Union are designed far enough that Pre-Union's state and hooks serve them.

Status: draft 2.3, 4 December 2026. Slices 1 to 3 (Pre-Union, the war, Fās striking first, Post-Union) are built and on the PC, untested in game (§14). Game 1.4.9; save of 1 August 1473. The mod stub is at `Documents\Paradox Interactive\Europa Universalis V\mod\ummayyad_inheritance` (the game's spelling of the folder; the mod id is `trent.umayyad_inheritance`).

What changed from draft 1:
- §1 records the decisions.
- The content is split into the three phases (§5 to §7).
- §4 adds rules that keep the mod working when characters die.
- §8 adds the second ideation pass.
- §9 adds the adversarial review, and the design was changed where it failed.

---

## 1. Decisions taken

| # | Decision | Trent's answer |
|---|---|---|
| D1 | Tracks | **Two:** legitimacy (ours) and resolve (Fās's). |
| D2 | Start | **A decision** Trent takes. |
| D3 | Crown of Fās | **The Emperor himself, in a union** with al-Andalus as senior partner. It will likely stay a union. |
| D4 | Pace | **The player can force the question** at legitimacy 50. |
| D5 | The bayʿa | **A weighted roll**, legitimacy against resolve, shown in the tooltip. |
| D6 | The buffoon | **A real penalty**, with a better envoy as the fix. *The mod must survive the death of any character in it* (§4). |
| D7 | Tribes | **One interaction** on Morocco's tribes estate. The confederations are named only in the text. |
| D8 | Fās's friends | **Morocco can call the Ottomans.** Later: ask the Ḥafṣids, who will have opinions. |
| D9 | Mamlūks | **A real cost**, mild. |
| D10 | Tunis | **After Morocco.** |
| D11 | Names | **Arabic court forms** in event text; the game's names in tooltips. |
| D12 | Source | **In the repo**, under `eu5-nasrid/mod/umayyad-inheritance/`. |

---

## 2. Ground truth

Read from the save of 1 August 1473 and the 1.4.9 game files. "To verify" marks what still needs checking against `script_docs` or a test save.

### The realm and the Golden Century

| Fact | Source |
|---|---|
| The Golden Century situation is active (since 7 August 1442). European and colonial dominance are both 100; the flashpoint meter is 32.6. | save |
| The Crown of al-Andalus reform was adopted on 2 June 1469. | save |
| `cb_restore_ummayad_caliphate` is a superiority war: conquest and subjugation, with no union treaty. | research |
| A Grand Alliance against the Colossus has formed before (`gc_grand_alliance_formed_recently`). | save |
| Yūsuf II, 51: 66/59/52; accomplished_sailor, **babbling_buffoon**. | save |
| The heir Ismāʿīl, 34: 79/76/47. His son Saʿd, 16, is sickly and married to Tudert of Fās. Shams, Saʿd's sister, is married to Süleyman, heir of the Ottomans. | save |

### Morocco and Tunis

| Fact | Source |
|---|---|
| Both are monarchies under `cognatic_primogeniture`, and each has al-Andalus as its only ally. | save |
| Abū Ḥammū of Fās, 48: tax_optimizer, well_connected. His sons are Muḥammad (the heir, 24, with two sons), Aḥmad (23, battlefield_medic), Yaḥyā (22, honest), Khālid (21), ʿAbd al-ʿAzīz (19) and al-Faḍl (15, child_gifted). His daughters include Tudert (20), now in Ishbīliya, and Tigmi (12, child_ambitious). | save |
| Morocco's tribes estate (Tamazight) is at 51% satisfaction. Its nobles lose 232 gold a month on 2,783 in hand. | save |
| Abū Yaḥyā of Tunis, 39: unmotivated, kind_hearted, **craven**. His heir ʿUthmān is 8. | save |
| The Ottomans hold a conquer-province casus belli on al-Andalus from 1 August 1473. | save |

### Engine pieces

| Piece | Use | Source |
|---|---|---|
| `peace_treaties/claim_french_throne.txt` | The template: `create_union`, `set_senior_partner`, `union_establish_seniority_policy`, `change_heir_selection`, gated on its own casus belli. | file |
| `casus_belli/claim_throne.txt` | The vanilla claim is hardcoded. Its war goal **names a character**, and its enthusiasm collapses if the target dies. We avoid it (§9, A3). | file |
| `add_casus_belli` | Grants a casus belli from script. | file |
| `on_ruler_death`, `on_ruler_death_delayed`, `on_new_ruler`, `on_union_formation`, `on_union_split`, `on_heir_selection_changed` | Hooks for successions, the union and its breaking. | file |
| `relation_type:union_of_crowns_pact` | The vanilla England–Scotland pact, which joins two crowns when a ruler dies. **To verify** for two Muslim monarchies. | file |
| `place_relative_on_throne`, `propose_ruler` | After a union, or during a regency. | file |
| `add_estate_satisfaction` | In Morocco's scope from our interaction. **To verify.** | inferred |
| Localization under `main_menu/localization/english/` | Already worked on this PC in Romani Provinciales. | Trent's mod |

---

## 3. The state, kept situation-ready

All state lives on **al-Andalus** (`c:GRA`), never on Morocco, because Morocco's tag can change: a formable, a union with someone else, or annexation (§9, A1). When design (iii) arrives, the situation reads these same variables.

| Variable | Type | Meaning |
|---|---|---|
| `umy_stage` | value | 0 not begun · 1 Pre-Union · 2 the question put · 3 War · 4 Post-Union · −1 abandoned |
| `umy_target` | country | The crown sought. Morocco now; Tunis in the sequel. Every check uses `var:umy_target`, never the tag. |
| `umy_legitimacy` | value 0–100 | The case for one crown. |
| `umy_resolve` | value 0–100 | Fās's will to refuse, kept on our side. Starts at 30. |
| `umy_heat` | value 0–100 | How openly the court talks about the scheme. Rises with arrogant choices and discovered meddling; drives Mamlūk and Ottoman reactions (§8). |
| `umy_envoy` | character, optional | The chosen silver tongue (§4). |
| `umy_claimant_two_houses` | character, optional | A son of Saʿd and Tudert, if born. |
| Flags | `umy_blood_done`, `umy_fatwa_done`, `umy_sharifs_done`, … | One-time sources used. |

**Pacing rule:** at most one `umy` event every 6 months, apart from those triggered by a death or a decision.

---

## 4. Surviving deaths (D6)

No event, decision or treaty points to a character by name. Every character is found **by role** when the script runs, and every saved character scope is checked with `is_alive = yes` before use.

| Who | Found as | If they die |
|---|---|---|
| The Emperor | `c:GRA.ruler` | The arc passes to the new ruler. Event *The Map Passes* (P-20) lets him keep it (stage stays), shelve it (legitimacy decays twice as fast) or end it (stage −1). The buffoon penalty checks the **current** ruler's trait, so it ends with Yūsuf unless his heir has it too. |
| The envoy | `var:umy_envoy`, else the best diplomat among the ruler's adult family and cabinet | Cleared. The embassy decision offers the next best. If the heir is the envoy and becomes ruler, he stops being the envoy and the new ruler speaks for himself. |
| The sultan of Fās | `var:umy_target.ruler` | Hook *A New Sultan in Fās* (P-21): +10 resolve for a young sultan with something to prove, −10 if a regency. At stage ≥ 1 with legitimacy ≥ 50, he can be offered the bayʿa at once. |
| The Marīnid heir and princes | found through the target's ruler's children | Only flavour reads them. |
| Tudert, Saʿd | found through the heir's children and their spouses | P-10 (the son of two houses) can't fire. A living claimant keeps his flag. A dead one is cleared monthly. |
| The claimant child | `var:umy_claimant_two_houses` | Cleared, −5 legitimacy, and a mourning event if he was named. |

**Other ways the arc can lose its target**, all checked by one scripted trigger `umy_target_valid`, which runs monthly:
- the target stops existing, or stops being a monarchy;
- it becomes someone else's subject, or joins someone else's union;
- it changes tag (we keep the country scope, so this is safe unless it's annexed);
- al-Andalus stops being a monarchy.

If the target becomes invalid, the arc pauses: stage stays, and decisions hide. Event P-22 then explains it and offers to end the arc.

---

## 5. Phase 1: Pre-Union (detailed)

### 5.1 Activation
| Id | Kind | When | What |
|---|---|---|---|
| `umy_take_down_the_map` | decision | Golden Century active, European dominance ≥ 50, `crown_of_al_andalus`, target exists and is a monarchy, stage 0 | Sets stage 1, target Morocco, resolve 30, heat 10. Fires P-1. |
| **P-1** *The Map on the Wall* | event | the decision | Options: "One grandfather, three crowns" (go on; +5 heat), or "Leave it on the wall" (stage back to 0; the decision returns after 5 years). |

### 5.2 Legitimacy: the five sources
Draft 1 had four sources. The ideation pass added **the sharīfs** as a fifth (§8).

| Id | Kind | Source | Options and effects (first pass) |
|---|---|---|---|
| **P-2** *The Genealogists of the Ḥamrāʾ* | event, 30–90 days after P-1 | Blood | The Naṣrids descend from Saʿd ibn ʿUbāda of the Khazraj, Anṣār, not Quraysh and not Umayyad. The court historians have to make the case. (a) "Córdoba's heirs by right of Córdoba": the inheritance of place. +10 legitimacy. (b) "The blood of Yūsuf I runs in Fās": the cousinhood. +15, and +5 resolve, because Fās's own blood is being used against it. (c) "Find an Umayyad grandmother": +25, but sets `umy_forged_pedigree`. P-15 can expose it later. |
| `umy_seek_fatwa` → **P-3** *The Fuqahāʾ of the Qarawiyyīn* | decision, then event | Faith | Can a crown that isn't Qurashī unite the West? The Mālikī jurists of Fās divide. (a) Argue it in the mosque: +10, slow. (b) Endow the Qarawiyyīn's library: gold, +15. (c) Lean on them: +20, +10 resolve, +10 heat. |
| `umy_court_the_confederations` | interaction on the target, 2-year cooldown | Tribes | Gold. +6 legitimacy. Morocco's tribes become −10% satisfied with their sultan. 25% chance of discovery: +5 resolve, +5 heat. The text rotates through the Ṣanhāja of the Rif, the Maṣmūda of the High Atlas, the Zanāta of the plains (the Marīnids' own kin, and the hardest to turn), and the Arab Maʿqil of the south. |
| `umy_honour_the_sharifs` → **P-4** *At the Tomb of Mawlāy Idrīs* | decision, then event | The sharīfs | The descendants of the Prophet in Fās, whose founder's tomb is the city's heart. Their word outweighs a sultan's genealogy. (a) Restore the shrine: gold, +10 legitimacy, −5 resolve. (b) Seek a sharīf's daughter for a prince of the house: +15 when it fires, but it needs an unmarried adult Naṣrid. (c) Stay away: nothing. |
| **P-5 / P-6 / P-7** *The Golden Century Party* | events at legitimacy 25 / 50 / 75 | The court | The court's pride, rising. (a) Back the party: +10 legitimacy, +10 heat, and a Mamlūk opinion cost from 50 on. (b) Restrain it: +stability, −5 heat, and the track slows. At 75 the young umarāʾ want to say "caliph" aloud, and (a) sets `umy_caliphal_style`, which reads like a declaration in Cairo (§8). |
| **P-8** *The Old Mamlūk Party* | event at the first P-5 to P-7 | The court (restraint) | (a) Overrule them: −Mamlūk opinion. (b) Send gold and an envoy to Cairo: −heat. (c) Dismiss their man from the dīwān: −5 stability, the party goes quiet, and P-16 fires at heat 60. |

### 5.3 Fās answers
| Id | Kind | When | What |
|---|---|---|---|
| `umy_embassy_to_fas` → **P-9** *An Embassy to Fās* | decision, 3-year cooldown | stage 1 | **The buffoon hook.** (a) "The Emperor will speak himself": the ruler's diplomacy is checked, and if he's a babbling buffoon, +8 resolve, +3 legitimacy and a comic report. (b) "Send [envoy]": the best silver tongue (§4); −8 resolve, +5 legitimacy, and the envoy gains prestige. |
| **P-10** *A Son of Two Houses* | event, monthly check | a living child of Saʿd and Tudert | +10 legitimacy. Sets the claimant. In the Post-Union phase he is the natural Naṣrid governor of Fās. |
| **P-11** *Fās Takes Notice* | event at resolve 40 | | Abū Ḥammū raises the guard, courts his own tribes and writes east. The target gains a 10-year modifier: defensive bonus and tribes satisfaction. From here, D8's Ottoman option is open. |
| **P-12** *The Debts of the Marīnid Lords* | decision, when the target's nobles are losing money | | Andalusī bankers lend to the umarāʾ of Fās. Gold. −10 resolve, +5 heat, and `umy_creditor` for later. Draws on the nobles' losses of 232 a month in the save. |
| **P-13** *The War of the Poets* | repeating event, every 2–3 years | heat ≥ 20 | A court poet in Ishbīliya writes a qaṣīda on the one crown, and Fās answers with a satire on the Emperor who can't stop talking. (a) Answer with a better poem: prestige, and +legitimacy if the court poet is skilled. (b) Ban the satire: +resolve. (c) Laugh it off: −heat, and if the ruler is the buffoon, +legitimacy: the court loves him for it. |
| **P-14** *Tudert's Letters* | event, once | Tudert alive | Tudert writes to her father. (a) Read her letters: +5 legitimacy, −opinion between her and her husband. (b) Let her write freely: −5 resolve, because Fās hears its daughter is honoured. (c) Ask her to carry the Emperor's word: an envoy option for P-9, unique and strong. |
| **P-15** *The Forged Pedigree* | event | `umy_forged_pedigree`, heat ≥ 40, random | Fās's scholars find the forgery. (a) Brazen it out: +10 resolve. (b) Blame a court historian: −legitimacy, the historian is exiled. |
| **P-16** *A Letter from the ʿAbbāsid Caliph* | event | heat ≥ 60, or `umy_caliphal_style` | The shadow caliph in Cairo writes: the caliphate sits in Cairo, and the West should remember it. (a) Answer with respect: −heat, −5 legitimacy. (b) Ignore it: Mamlūk opinion falls. (c) "Córdoba had a caliph before Cairo did": +10 legitimacy, the Mamlūk alliance is at risk (D9). |
| **P-17** *The Disciples of al-Jazūlī* | event, once | resolve ≥ 50 or Morocco's tribes < 40% | The Sufi lodges of the Jazūlī way preach against weak sultans and foreign claims alike. (a) Patronise the zāwiyas: +legitimacy among the tribes, but the lodges are fickle. (b) Leave them be: the movement may turn on Fās instead. Either way, a wildcard. |
| **P-18** *The Seventh Son* | event | one of Abū Ḥammū's sons (not the heir) is adult and has a dissatisfied trait, or a random chance at resolve ≥ 50 | A Marīnid prince offers the Emperor his bayʿa for the governorship of Fās after the union. (a) Accept: −15 resolve, sets `umy_marinid_partisan`, which matters in war and after. (b) Refuse: +5 legitimacy, honour. |
| **P-19** *The Atlas Rises* | event | the target's tribes < 30% | A tribal revolt in Morocco. (a) Arm the rebels: +legitimacy, +resolve, +heat. (b) Offer the sultan help: −resolve, the alliance holds, and the arc slows. Can bring the question forward. |
| **P-20** *The Map Passes* | event on our ruler's death | stage ≥ 1 | §4. |
| **P-21** *A New Sultan in Fās* | event on the target's ruler's death | stage ≥ 1 | §4. At legitimacy ≥ 50, it offers to put the question at once. |
| **P-22** *The Crown Is Gone* | event | `umy_target_valid` fails | §4. |

### 5.4 Putting the question
| Id | Kind | When | What |
|---|---|---|---|
| `umy_demand_the_baya` | decision | stage 1, legitimacy ≥ 50 | Sets stage 2 and fires P-23. Forcing it below 75 adds +10 resolve, because an early demand is an insult. |
| **P-23** *The Bayʿa of Fās* | event, both sides see it | from the decision, or from P-21 | The roll (D5). The chance of success is `legitimacy − resolve`, scaled to 5–95%, with modifiers: `umy_marinid_partisan` +10, `umy_creditor` +5, a regency in Fās +15, the sharīfs won +10. **Success** leads to Post-Union (§7) through `umy_form_maghrib_union`. **Failure** leads to *The Sultan Refuses*, and the War phase (§6). |

---

## 6. Phase 2: War (designed, not yet detailed)

| Piece | Design |
|---|---|
| **W-1** *The Sultan Refuses* | Ends the alliance, grants `cb_umy_two_shores` on the target (10 years), sets stage 3. Morocco's option (D8): call the Ottomans. The AI picks it if the Ottomans are strong and friendly, and it's shown to us either way. |
| `cb_umy_two_shores` | Granted by script only. `ai_selection_desire = 0`. **A custom take-capital war goal, not the vanilla claim**, so no character is named and no death can empty the war (§9, A3). High conquer cost, so it's a war for the crown, not for land. |
| `umy_union_of_the_two_shores` | The treaty: `umy_form_maghrib_union`. It is the war's required demand (`required_attack_peace_treaties`, to verify). |
| War events (to detail) | The siege of Fās; Tudert's choice (stays in Ishbīliya, or flees home); the Marīnid partisan's revolt behind the lines (if accepted in P-18); the Ottoman fleet in the Strait; the Ḥafṣids' letter (D8, later). |
| **W-9** *The Sword Sheathed* | The war ends without the treaty. Legitimacy halved, stage back to 1, a 10-year cooldown on the demand. |

---

## 7. Phase 3: Post-Union (designed, not yet detailed)

| Piece | Design |
|---|---|
| `umy_form_maghrib_union` | Copied from the Hundred Years' War treaty: `create_union`, al-Andalus senior, the seniority policy, Morocco's heir law changed to ours, a 25-year cooldown on taking over seniority. Then sets stage 4. **To verify:** who rules Morocco afterwards, and that the union survives the senior ruler's death (§10). |
| **U-1** *A Crown for the Maghrib* | The aftermath. The bayʿa ceremony, or the entry into Fās. |
| **U-2** *The Princes of Fās* | Abū Ḥammū's sons: pensioned, exiled or rebels. The Marīnid partisan, if any, gets Fās. Pretender risk is tracked as heat on the junior side. |
| **U-3** *The Second Capital* | Does the Emperor keep court in Fās part of the year? (Flavour, and the hook for the integration laws.) |
| Integration | The union's five centralization laws, a long arc likely through Ismāʿīl's reign. |
| Reactions | The Mamlūks, the Ottomans, the Grand Alliance and the Ḥafṣids (D8). **The Tunis sequel** (D10) opens here, with `umy_target` set to Tunis. |

---

## 8. Second ideation pass: what was added

Added to Pre-Union because each brings in a real force from the Maghrib of the 1470s, or a character the save already has:

- **The sharīfs of Fās** (P-4). In the real 1430s the Marīnids leaned on the rediscovered tomb of Idrīs II, and the sharīfs became the arbiters of Moroccan legitimacy. A Naṣrid claim needs them more than it needs the sultan.
- **The genealogy problem** (P-2). The Naṣrids claimed the Anṣār, not Quraysh or Umayya. The "Umayyad inheritance" is really Córdoba's, and the court has to argue it, or forge it. That gives us a scandal (P-15).
- **The ʿAbbāsid caliph in Cairo** (P-16). The Mamlūks kept an ʿAbbāsid shadow caliph. Any western talk of one crown, let alone a caliphate, reads as a challenge in Cairo. This makes the Mamlūk cost (D9) concrete rather than abstract.
- **The Jazūlī lodges** (P-17). The great Sufi movement of fifteenth-century Morocco, hostile to weak sultans and to Christians, and later the seed of the Saʿdian sharīfs. It's a wildcard that can hurt either side.
- **The War of the Poets** (P-13). Turns the babbling buffoon into a running joke both courts are in on. Laughing along can win sympathy.
- **Tudert's letters** (P-14). Uses the one Marīnid already in the Naṣrid house as a person with a choice, not a token.
- **The Seventh Son** (P-18). Seven sons is a lot of ambition. One can be bought, which also gives the Post-Union phase a governor.
- **Debts of the Marīnid lords** (P-12). The save shows Fās's nobles bleeding 232 gold a month, and al-Andalus has the bankers.
- **Heat** (`umy_heat`, §3). A third, hidden track for how loudly the scheme is talked about. It drives the reactions abroad, so arrogance has consequences even before any war.

Considered and left out:
- **Sabta and the Strait.** The town's owner needs checking. It may belong in the War phase.
- **An Umayyad pretender found in some village.** Too close to a joke, and the forged pedigree already covers the idea.
- **The Ottomans through Shams.** Kept for the War phase: Shams at Süleyman's court as a source of warnings.

---

## 9. Adversarial review

Each finding states the risk and what was changed. A finding marked *open* still needs a test or a decision.

| # | Finding | Change |
|---|---|---|
| A1 | **State on Morocco is fragile.** A formable, a union with another power or an annexation would take Morocco's variables with it. | All state on al-Andalus; the target is a saved country scope (§3). |
| A2 | **Named characters break.** Draft 1's "send Ismāʿīl" and "Tudert's son" assumed people stay alive. | Role-based lookups and `is_alive` checks everywhere (§4). |
| A3 | **The vanilla claim war goal names a character.** Its enthusiasm collapses if that character dies, so Yūsuf dying mid-war would empty the war. | Custom take-capital war goal, no character (§6). |
| A4 | **Forcing the question at 50 makes 75 pointless.** | Early demands add +10 resolve, and the roll's odds depend on the gap, so 75 still pays (§5.4). |
| A5 | **The peaceful bayʿa is cheaper than war and has no reaction abroad.** | Heat drives Mamlūk, Ottoman and Grand Alliance reactions whatever the path (§3, §8). The union itself adds heat. *Open: whether the game's own antagonism fires on a scripted `create_union`.* |
| A6 | **Event spam.** 23 Pre-Union events could fire in a cluster. | At most one every 6 months, except death and decision events (§3). |
| A7 | **Morocco's AI may break the alliance early** once its tribes are courted and resolve is high. | Intended: it's Fās answering. P-11 tells the player it's coming. *Open: whether the AI's opinion of us reads our interaction at all.* |
| A8 | **The Ottoman casus belli already on us** could start a real war in the middle of the arc. | Not blocked. The arc doesn't pause for wars. P-11 and W-1 make the Ottoman link part of the story. |
| A9 | **The union may not survive Yūsuf's death**, or may hand Morocco back to its sons. | *Open: the first thing to test* (§10). If it fails, the treaty also sets Morocco's heir law to ours, as the French template does, and we watch `on_union_split`. |
| A10 | **Losing the Golden Century** if al-Andalus loses a quarter of its towns would void the gating. | The Golden Century gates only the start decision; nothing later depends on it. |
| A11 | **Abū Ḥammū's death in a peaceful period** could hand the question to the player at a bad moment. | P-21 offers it, doesn't force it. |
| A12 | **Removing the mod mid-campaign.** | Additive only; variables nobody reads are harmless. Tested on a copy before the real save. |
| A13 | **Too much at once.** 23 events, five decisions, one interaction, a casus belli and a treaty is a lot to test. | Build in slices (§11). The union effect comes first, because everything depends on it. |
| A14 | **The arc is entirely in our favour.** Fās has no win. | Resolve, P-11, the Jazūlī wildcard, the forged pedigree and W-9 all give Fās real ways to win. *Open: should Fās be able to force a crisis on us?* (Q4 in §12.) |

---

## 10. To verify, before building

1. **The union spike** (the first task). On a copy of the 1473 save with debug mode, run the union by console (`effect`) between al-Andalus and Morocco. Check:
   - who rules Morocco;
   - what happens to Abū Ḥammū and his sons;
   - whether the union survives the senior ruler's death (kill Yūsuf with `kill_character`);
   - whether antagonism fires.
2. Whether `union_of_crowns_pact` works between Muslim monarchies.
3. The folder decisions live in on 1.4.9, and field names from `script_docs`.
4. Whether `add_estate_satisfaction` works on another country's estate from our interaction.
5. Whether on-actions merge across files.
6. `required_attack_peace_treaties` on 1.4.9.
7. A way to detect a birth (or the monthly check).
8. Who holds Sabta.

---

### 10.1 The union spike: results (4 December 2026)

Run by Trent on a copy of the save of 1 August 1473, with `run umy_spike.txt` (the Hundred Years' War effect, aimed at al-Andalus and Morocco), then `kill_character` on Yūsuf II. Read from his screens and both saves.

| Question | Answer |
|---|---|
| Does `create_union` work between two Muslim monarchies? | **Yes.** The "Andalusi Union" forms at once, al-Andalus senior, with the seat at Šbilya. |
| Who rules Morocco? | **Yūsuf II himself.** Morocco becomes the "Nasrid Sultanate of Morocco", and its line of succession becomes the Naṣrid line (Ismāʿīl, then Saʿd). |
| Does Morocco's succession law need changing? | **No.** Both use cognatic primogeniture already. |
| What happens to Abū Ḥammū and his sons? | **Nothing.** All seven stay alive in Morocco as nobles, deposed but at court. |
| Does the union survive the senior ruler's death? | **Yes.** Ismāʿīl IV takes both crowns; Saʿd becomes heir of both. |
| Does anything react? | **No.** Morocco's estates don't move; its opinion of us rises (+147 to +200, then +178 after Yūsuf's death). |
| Morocco's subjects | Algiers is Morocco's fiefdom and shares its ruler, so it **passes under the Naṣrid ruler too**. After Yūsuf's death the Marīnid heir Muḥammad moved to the court of Algiers. |
| Unexplained | Morocco's army figure (81,595 to 68,078) and ships (142 to 133) dropped between the two screens. To check. |

**What it changes in the design:**
- The War and Post-Union phases rest on a tested effect. `umy_form_maghrib_union` is the spike's effect, without the succession-law line.
- The deposed Marīnids are a gift. The game leaves seven princes alive in Fās with nothing to do, and the Marīnid heir drifts to Algiers. Post-Union gets pretenders, a refuge and the seventh son's vassal for free (§7).
- The game supplies no cost. Every reaction (estates, opinion, the princes) has to come from the mod.
- Two lessons for the code: al-Andalus's tag is **ADU**, not GRA, so the mod uses saved scopes and never tags in logic. And never copy a law from a scope that hasn't been checked to exist: the first run broke Morocco's succession law that way.

## 11. Build order

1. ~~**The union spike** (§10, item 1).~~ Passed on 4 December (§10.1).
2. **The war core:** `umy_form_maghrib_union`, the casus belli, the war goal and the treaty, tested by console.
3. **Pre-Union, slice 1:** state, activation, P-1, P-2, P-3, the interaction, P-9 and the demand with P-23.
4. **Pre-Union, slice 2:** the court (P-5 to P-8), the sharīfs, Tudert, the poets, the seventh son.
5. **Pre-Union, slice 3:** the wildcards and the death and validity events (P-15 to P-22).
6. **War** and **Post-Union** details.
7. **Design (iii):** the situation panel over the same variables.

---

## 12. Trent's answers to draft 2

| # | Question | Answer | What follows |
|---|---|---|---|
| 1 | The forged pedigree (P-2c) | **Yes**, it's in character. | Kept. P-15 can expose it. |
| 2 | "Caliph" aloud (P-7) | **Yes.** | Kept: `umy_caliphal_style`, with P-16 as the price. |
| 3 | The seventh son (P-18) | **Yes, if it leads to a smaller vassal.** | It can be scripted: vanilla's `create_province_subject` uses `create_location_country_from_province = { ruler = … subject_type = … }`. After the union, the partisan prince gets a province or two as a vassal **of Morocco**, inside the one crown. Detailed in Post-Union (U-2). |
| 4 | Can Fās strike first? | **Yes.** | New §5.5 below. |
| 5 | Spike first? | **Done** (§10.1). | |

### 5.5 Fās strikes first (added after Trent's answer)

Events for **Morocco** (the AI picks an option by weights; the player sees the result), each gated on resolve and heat:

| Id | When | What |
|---|---|---|
| **F-1** *The Sultan Asks for His Daughter* | resolve ≥ 40, Tudert alive in our court | Abū Ḥammū demands Tudert come home "to visit her mother". We choose: send her (−resolve, but she may not come back, and the claimant line suffers), refuse (+resolve, +heat), or send her with Saʿd (risky: a hostage). |
| **F-2** *The Strait Closed to Andalusī Ships* | resolve ≥ 50 | Fās bans our merchants from its ports for 5 years: a trade hit for us, and a cost to Fās's burghers that lowers resolve over time. |
| **F-3** *Gold for the Mountains* | resolve ≥ 50, heat ≥ 30 | Fās pays the tribes of our own Maghrib lands (or our Berber subjects) to make trouble: unrest in our African towns. |
| **F-4** *An Embassy to Constantinople* | resolve ≥ 60 | The early form of D8: Fās seeks the Ottomans before any demand. Raises the odds the Ottomans answer in W-1. Shams, at Süleyman's court, can warn us (an event for us if she's alive). |
| **F-5** *The Bayʿa of the Heir* | resolve ≥ 70 | Abū Ḥammū has the notables swear to his heir in his lifetime, as Marīnid sultans did. −15 to the peaceful bayʿa's odds. Counter: P-18 or P-12. |
| **F-6** *The Marīnid Counter-Claim* | the forged pedigree exposed (P-15), or the caliphal style used | Fās's jurists answer with the Marīnids' own case: the Zanāta who saved al-Andalus at the Strait. Legitimacy −10, and resolve gains a floor of 30 for 10 years. |

The pacing rule applies to F-events too: at most one in 6 months.

## 13. Next

1. Detail War and Post-Union now that the union is tested.
2. Then build: the war core, then Pre-Union in slices (§11).

## 14. Build status (4 December 2026, overnight)

Built, linted (`src/lint.py`) and copied to the PC's mod folder. **Not yet run in the game.** The test plan is in `TESTING.md`.

| Piece | Files | Status |
|---|---|---|
| State, pulse, role lookups | `scripted_triggers/umy_triggers.txt`, `scripted_effects/umy_effects.txt`, `on_action/umy_on_actions.txt`, `umy.0` | built |
| Slice 1: activation, genealogists, fatwā, confederations, embassy, the bayʿa, deaths and validity | `events/umy_events.txt`, `decisions/umy_decisions.txt` | built |
| War core: casus belli, war goal, treaty | `casus_belli/`, `wargoals/`, `peace_treaties/` | built |
| Slice 2: the court parties, the sharīfs, debts, poets, Tudert, the pedigree, the caliph's letter, the Jazūlī lodges, the seventh son, the Atlas | `events/umy_pre_events.txt` | built |
| Fās strikes first (F-1 to F-6), the Ottoman answer (D8) | `events/umy_fas_events.txt`, `umy_ottoman_answer` | built |
| Localization | `src/loc_*.yml`, assembled by `src/build_loc.py` | built |
| Slice 3: the war's flavour (the bride's choice, the partisan rises, the gates of Fās) | `events/umy_post_events.txt` | built |
| Slice 3: Post-Union (the princes and the Marīnid vassal realm, the second capital, pretenders, the Ḥafṣids watch, the union lost) | `events/umy_post_events.txt` | built |
| Tunis sequel; the situation (iii) | | designed in §15 and §16, not built |

### Where the build differs from the design

- **Fās's moves are our events.** F-1 to F-6 fire for us: the text says what Fās did, and the options are our answer. Morocco's AI never has to pick anything, so the story reads the same every time.
- **The pulse hooks `monthly_country_pulse`.** On-actions merge across files: Across the Pillars adds to the same on-action from its own file.
- **The sharīf's daughter (P-4b) is narrative only.** No marriage is actually made.
- **Tudert's letters (P-14) work for any Marīnid bride** of the house, found by role.
- **P-12 (the debts) and P-4 (the sharīfs) open from decisions**, not from the pulse.
- **Restarting the arc keeps the one-time flags.** The genealogists and the fatwā don't repeat.
- **The Marīnid vassal realm (U-2)** is carved from Marrakesh's province if Morocco holds it and it doesn't contain the capital, otherwise from Morocco's most populous province without the capital. It is a `vassal` of Morocco, so it sits inside the union. It goes to the seventh son if we bought him, otherwise it can go to the deposed sultan himself.
- **Pretenders** are driven by a fourth track, `umy_pretender_risk`, set by how the princes were treated in U-2.
- **The union lost** (it breaks, or Morocco leaves it) restarts Pre-Union with the case at 50 and resolve at 50.
- **The two-houses child is any newborn** with a Naṣrid father and a mother of the target's ruling dynasty, so Yūsuf II, whose own mother was Marīnid, doesn't count.

## 15. Design (iii): the situation, architecture

The situation is a frame over the built mod, not a rewrite. Read from the game's situation readme, the Golden Century, Battle for the Strait and Rise of Timur situations and their panels (`gui/panels/situation/`).

### What a situation gives us that decisions don't

| Feature | Use |
|---|---|
| **Variables with display formats and monthly-change breakdowns** (`variables = { x = { format change_format monthly_change … } }`) | The three tracks shown in the panel, each with a tooltip saying why it moved this month. |
| **Named outcomes** with triggers (Golden Century has three) | "One Crown" (the union holds ten years), "The Two Shores Parted", "The Map Back on the Wall". |
| **A map mode** (`map_color`, `secondary_map_color`, `tooltip` per location) | Marīnid lands striped where the tribes are courted or risen; the vassal realm after U-2. |
| **Situation actions** (generic actions of type `situation`, with `exclusive_group` and cooldowns shown natively) | The five Pre-Union decisions move into the panel. |
| **`visible`** | Al-Andalus, Morocco, Tunis, the Mamlūks and the Ottomans all see it: Fās can watch its own resolve. |
| **A hint** (`hint_tag`) and **event category** `situation_event` (events take the situation's icon) | The events get one recognisable look. |

### The architecture

- **Key:** `umy_umayyad_inheritance`. `can_start = { always = no }`, started by **Take Down the Map** with `activate_situation`, the same way the Golden Century is started by its decision.
- **State stays on al-Andalus.** The situation mirrors the tracks each month (`on_monthly` copies them into its own variables for display). Nothing in slices 1–3 changes, and if the situation ever breaks, the mod still works without it. (**D13** asks whether to move the state into the situation instead.)
- **A global pointer** `global_var:umy_schemer` lets the situation find al-Andalus without a tag.
- **The panel** (`gui/panels/situation/umy_umayyad_inheritance.gui`, a `situation_panel` with block overrides, modelled on the small Rise of Timur panel):
  - *header left:* the case for one crown, with our flag;
  - *header right:* the resolve of Fās, with the target's flag;
  - *image:* a vanilla illustration reused at first (the Golden Century's, already in the DLC), so no art is needed;
  - *main content:* the five sources as a checklist (blood, faith, tribes, sharīfs, court), heat as a bar, and three rows for Cairo, Constantinople and Tūnis showing their mood (opinion of us, and the Ottoman "courted / cooled" flags).
- **Actions:** Court the Confederations, An Embassy to Fās, Honour the Sharīfs, Lend to the Lords and Demand the Bayʿa become situation actions. The decisions stay as a fallback, hidden while the situation is active.

### Effort and risk

- Situation file and variables: small.
- Actions: medium (the generic-action format is long; the decisions' logic carries over).
- **The panel is the risk.** Panels changed in the 1.4 patches, and a broken `.gui` shows nothing rather than an error. Build it last, after the events are tested.

## 16. The Tunis sequel, architecture

D10 put Tūnis after Morocco. What the sequel needs from the code now:

1. **Separate the union's target from the scheme's target.** Post-Union logic (pretenders, the second capital, the union lost) reads `var:umy_target`. Before the sequel, copy it at union time into `var:umy_union_target` and point Post-Union at that, so the scheme can move on to Tūnis while Morocco is still watched.
2. **Start the second arc** with a decision, *The Ḥafṣid Inheritance*, unlocked by `umy_tunis_next` (The Ḥafṣids Watch, option b) or five years of union. It runs `umy_begin_arc = { target = c:TUN }` and clears the one-time flags that should repeat (the genealogists, the fatwā, the poets).
3. **Ḥafṣid content** worth writing, all grounded in the save or the vanilla files:
   - **The craven sultan.** Abū Yaḥyā is `craven`: a "submit without a war" option at the bayʿa, with better odds while he rules.
   - **The child heir.** ʿUthmān is eight. If Abū Yaḥyā dies, a regency in Tūnis gives +15 at the bayʿa (already in the odds), and `propose_ruler` becomes possible.
   - **The Ḥafṣid caliphate.** Vanilla gives Tūnis its own `hafsid_caliphate_decision`. If they have taken it, our caliphal style and theirs collide: a fine event.
   - **The Zaytūna.** The fatwā's Tunisian twin is the jurists of the Zaytūna mosque.
   - **Umm al-Fatḥ.** The Ḥafṣid sultan's grandmother was a daughter of Yūsuf I.
4. **Tunis during the Morocco arc** (Trent: "the Tunisians would obviously have opinions"). An event at heat ≥ 40, *Tūnis Takes Sides*: Abū Yaḥyā backs Fās (−resolve for us to overcome) or courts us (a promise to stay out). Not built yet. (**D14**.)

## 17. Decisions for Trent (round 3)

| # | Question | Options | Claude's recommendation |
|---|---|---|---|
| **D13** ✓ (a), Trent 4 Dec: revisit only if it gets in the way | Where the state lives in (iii) | (a) on al-Andalus, mirrored into the situation for display; (b) moved into the situation | **(a).** Nothing built has to change, and the mod still works if the panel breaks. |
| **D14** ✓ (a), built 4 Dec | Tūnis during the Morocco arc | (a) an event where Tūnis takes sides; (b) nothing until the sequel | **(a)**, cheap and it uses the craven sultan. |
| **D15** ✓ (b), Trent 4 Dec: needs a clean way to show it | What the panel shows | (a) the tracks and the five sources; (b) also Cairo, Constantinople and Tūnis | **(b)**, it's where the story's pressure comes from. |
| **D16** ✓ (a), Trent 4 Dec | The vassal realm's subject type | (a) `vassal` of Morocco (built); (b) a ṭāʾifa of al-Andalus, as in Iberia | **(a)** for now: a ṭāʾifa needs the land moved to al-Andalus first. |

## 18. From the in-game test (4 December 2026)

**Fixed during the test:** decision texts and tooltips now read the player's variables and saved scopes the game's way (`GetPlayer.MakeScope.GetVariable`, `SCOPE.sCountry`/`sCharacter`); requirement lines read in words; tooltips avoid ": " (the game splits a line there into two columns); the bayʿa's odds fall back to 0 when previewed before they are computed.

**Open: no option should be simply worse** (Trent). *An Embassy to Fās* (`umy.4`) as built makes "The Emperor will speak for himself" strictly worse than sending the envoy. Paradox options trade one thing for another, or gamble, or pay off later. To redesign before the next build:
- **Make it a gamble.** The Emperor's eleven speeches sometimes work: a chance (higher with a good diplomacy skill, lower with the buffoon trait) that the Marīnid court is charmed, worth more to the case than the envoy's +5. Otherwise the present result.
- **Give it a later payoff.** The court's talk rises either way (a ruler who goes in person is news), and a flag lets a later event quote one of the speeches back at the bayʿa, for good or ill.
- **Give the envoy option a cost.** The envoy is away from his post for a season (the admiral from his fleet), or comes home with a reputation of his own: a rival at court, or a candidate for the Marīnid party.
The same check should run over every two-option event in slices 1–3.

**Open: a name for the union** (Trent). Possible: a union's name comes from the custom localization `union_name` (`in_game/common/customizable_localization/international_organizations.txt`), a list of texts with triggers, first match wins; vanilla uses it for the Kalmar Union, the Iberian Union and the others, before falling back to "<Adjective> Union". The mod can ship that file with one more text at the top (trigger: the union holds our target and its senior partner has `umy_stage`), keyed to a name of our own. It overrides the vanilla file, so it must be re-checked after each game patch. Candidate names: *the Union of the Two Shores* (matching the treaty and the casus belli), or the Andalusī term *al-ʿUdwatān*, "the two shores", in a form such as *Mamlakat al-ʿUdwatayn*.

**Seen in the test:** the bayʿa at 80 against 30 showed 95% / 5%; the union formed on 31 August 1473 as "Andalusi Union", seat at Šbilya.

**Seen in the test: Morocco's capital is Marrakesh**, not Fās (the casus belli shows "Target: Marrakesh"; the Register's world data agrees). The war goal takes the capital, so the war is won at Marrakesh. Changed: *The Gates of Fās* is retitled *The Keys of the City*; the Marīnid appanage can no longer fall on Marrakesh (the capital) and now also leaves Fās's province with the crown, so it goes to the most populous other province. Open for Trent: in the story Fās is the Marīnid court's city; leave the game's capital as it is, or move it to Fās by console.

**Seen in the test, the war path:** *The Bride's Choice* fires 14 days after the first monthly pulse that sees the war (so up to about six weeks after the declaration; by design). *The Keys of the City* fired on occupying Marrakesh; the peace treaty cost 70 war score and 50 antagonism, formed the union and fired *A Crown for the Maghrib* (sword version). The treaty's entry read "Join the Crown of Morocco"; now "The Union of the Two Shores with Morocco".

**Seen in the test, Post-Union (slice 3 done but the death tests):** *The Princes of Fās* option d carved the County of Al-Ḥawz (AAA10, ten towns around Taza, Sefrou, Debdou, Guercif and Midelt; 269K people) for Abū Ḥammū; Fās, Marrakesh and Meknes stayed with Morocco. That is the eastern steppe and the Mulūya, the Banū Marīn's own homeland before Fās, so the options now say "the east, the old country of the Banū Marīn" instead of "the south". *A Marīnid Pretender* option c showed "None"; it now says the pretender's modifier stays. *The Second Capital* and *The Ḥafṣids Watch* fired on time.

**Open for phase iii (Trent):**
- *The Second Capital*: make wintering in Fās more costly now but worth more later (loyalty, future benefits).
- **The Moroccan nobility.** al-Andalus has spent over a century cutting down its umarāʾ and its tribes; Morocco has not. The union should bring an influx of new nobles, new customs and new privileges: estate privileges, modifiers, events. The Moroccan nobles cannot hold estate power in the Andalusī court, so this needs another route (to design).

**Seen in the test, the death tests (slice 3 complete):** killing Yūsuf fired *The Map Passes* for Ismāʿīl IV within the month, with all three options; killing Abū Ḥammū fired *A New Sultan in Fās* for Muḥemmed II. Option a of *The Map Passes* showed "None"; it now says the scheme goes on as it stands. Slices 1–3 are tested end to end.

**Built after the test (4 December, evening):**
- **The union's partner is kept apart from the scheme's target** (§16, item 1). `umy_form_union_with` sets `umy_union_target`; the Post-Union pulse and events (`umy_post.2` to `.9`) read it through `umy_in_union_phase`, `umy_union_valid` and `umy_save_union_scopes` (which saves the partner as `scope:umy_target`, so the text is unchanged). The appanage and the carve read it too. A save made before this sets it on the next pulse. If the union is lost while another arc is running, the scheme stays on that arc and only the union is forgotten.
- **Tūnis Takes Sides** (D14): at the court's talk ≥ 40, once, if Tūnis exists, is not the target and is not in our union. 50/50, +30 toward *Tūnis Courts Us* (`umy_pre.21`) if its sultan is craven, +40 toward *Tūnis Backs Fās* (`umy_pre.20`) if Tūnis is allied to the target. Backs Fās: gifts (gold, resolve +5, Tūnis's opinion +15) or a grudge (resolve +10, talk +5, opinion −15, `umy_tunis_grudge` for the sequel). Courts us: take his word (talk −5, opinion +15) or ask the Zaytūna to witness it (case +5, talk +5, opinion +5); either sets `umy_tunis_promised` for the sequel.

**From the console sweep (4 December):** the court events through `umy_pre.14` read and work. Two options were strictly worse and now trade: *The Old Mamlūk Party* (a) "The friendship of Egypt will survive a little ambition" now also gives the case +5 (Cairo's opinion −15 for it); *The War of the Poets* (b) "Ban the satire" now also cuts the court's talk by 10 (resolve +5 for it).
- *A Letter from the ʿAbbāsid Caliph* (b) "Leave it unanswered" now also gives the case +5, between answering humbly and the Córdoba retort.
- *The Seventh Son* looked only at the sultan's sons; Muḥemmed II, young, has none grown, so the prince's name came out blank ("Character"). It now falls back to the sultan's brothers (his father's other sons: Abū Ḥammū's seven), and the text no longer says "a son of".
- *A Son of Two Houses* needs a real newborn of both houses; fired by console it shows "Character". Not a bug.
- *The Sultan Asks for His Daughter* (b) "Her place is with her husband" now also gives the case +5 (a Marīnid bride kept at the Naṣrid court is part of the claim). The other Fās events (`umy_fas.2` to `.6`) trade gold against the tracks or against later costs and are left as built.
- *At the Tomb of Mawlāy Idrīs* (c) "We need no one's blessing" did nothing; it now gives prestige and the court's talk −5 (the proud, quiet answer, against gold or a marriage for the case). *The Debts of the Marīnid Lords* trades as built.

## 19. Phase iii: principles and a review of the design, in order (4 December 2026)

### 19.1 The principles

Agreed with Trent before phase iii. Two are his emphasis and carry the most weight.

1. **The panel shows the scheme; it doesn't run it.** State stays on al-Andalus (D13), and the mod still works if the panel breaks.
2. **Every choice is a trade, even doing nothing** (Trent). Waiting has consequences, as much as pushing ahead quickly. Morocco needn't be a full equal in the situation, but it is proactive: a close, familial ally turning into a domineering enemy. No option is simply worse than another.
3. **One glance tells the story:** where our case stands, what Fās thinks, who watches from Cairo, Constantinople and Tūnis.
4. **The union isn't the finish line, and not even the halfway point** (Trent). Integration is long, arduous and expensive, with setbacks, pitfalls and hard choices. If it's pulled off, the results are brilliant, comparable to beating back Castile, reforming al-Andalus and reaching the Golden Century, and uniquely flavoured: buildings, reforms, bureaucracies. Pull the game's levers.
5. **Stay in the game's style:** vanilla situation patterns and art; nothing bolted on.
6. **Stay true to the chronicle:** whatever the mod produces, the Register can tell.

### 19.2 The game's levers (read from 1.4.9)

What the payoff and the setbacks can be built from, all moddable:

| Lever | What vanilla has | Use |
|---|---|---|
| **The union's laws** (`laws/40_personal_unions.txt`) | A 50-year ladder, each rung gated on the union's age: foundation (5 years), codified inheritance (10), economic (20), diplomatic (30), legislature (40), unification of the crowns (50), then the pace of unification and annexation. | The spine of integration. The game already makes it long; the mod gives each rung a story, a cost and a choice. |
| **Unique government reforms** (`unlock_government_reform_effect`) | The Crown of al-Andalus: unique, unlocked by the Golden Century, scaling with European dominance, +1 reform slot at 100. | A reform of our own for the union, scaling with integration the same way. |
| **Bureaucracies** (`bureaucracies/muslim.txt`) | Eight Islamic offices (bayt al-māl, ḥisba, maẓālim, dīwān al-inshāʾ, barīd, dīwān al-ḥajj, dīwān al-jund, shurṭa): an implementation price, a maintenance cost, estates that like and dislike them, and modifiers scaled by maintenance. | An office for governing the other shore: expensive to keep, strong when funded. "Costs you an arm and a leg", in the game's own words. |
| **Unique buildings** (`building_types/unique_buildings.txt`, `event_only_buildings.txt`) | Event-only buildings gated on one location; the Qarawiyyīn and the Bū ʿInāniyya are already monuments in Fās, and the Alhambra and Ishbīliya's royal atarazanas are ours. | Buildings the mod places by event, as rewards. |
| **Disasters** (`disasters/`) | *The War of the Aragonese Union*: noble rebels, legitimacy loss, estate penalties, monthly events, a clean end. | The model for the integration's worst setback. |
| **Estates and privileges** | Morocco keeps its own estates while it is a country in the union, and Morocco's nobles and tribes have their own satisfaction and power. | The Moroccan nobility's court is **Morocco's own**; our privileges and theirs pull against each other (§19.5). |

### 19.3 Pre-Union, against principle 2

**Waiting is almost free.** After three years without a new source, the case loses 0.1 a month, and that's the only cost. Nothing in Fās moves on its own: every Fās event (F-1 to F-6, P-11) waits on resolve or heat, and those rise only from our own choices. A player who does nothing meets a Fās that does nothing.

**Fās is reactive.** It answers, and never starts.

Proposals:
- **Fās hardens with time.** Resolve rises on its own each month (a slow base, faster while the court's talk is loud, slower while ties are warm: Tudert's letters answered kindly, gifts, the alliance kept). Waiting for 75 becomes a gamble against a resolve that keeps climbing. Forcing it at 50 costs +10 resolve as now. Neither is free.
- **Fās has its own agenda**, a short list of moves it makes over time whatever we do, each one closing a door or opening a front:
  - it marries its princes elsewhere (Tlemcen, Tūnis, the Ottomans);
  - it fortifies the Strait (Sabta, Ṭanja);
  - it takes in Naṣrid exiles, a pretender of our own house;
  - it pays down its nobles' debts, so P-12's opening closes;
  - it brings its tribes back to it;
  - at last, it breaks the alliance.
  The existing F-events become steps on this agenda, paced by time as well as by the tracks.
- **The ally turns.** Morocco's standing toward us moves down a visible ladder: kin, wary, cold, hostile. Each step changes what's possible: an embassy, a marriage, the bayʿa's odds. At the bottom, Fās **strikes first in earnest**: a war for the Strait towns, or for our African lands, under its own casus belli.
- **Windows that close.** Openings come and go: a regency in Fās, a revolt in the Atlas, a dead heir. Each lasts a set time, then shuts.

### 19.4 The war, against principle 2

**Losing costs only us.** *The Sword Sheathed* halves the case and sends the scheme back to Pre-Union. Fās wins nothing.

Proposals:
- **Fās wins something real:** a Strait town, reparations, or our heir's son as a hostage.
- **The scheme goes cold for a generation:** the demand is locked until a new ruler sits on either throne.

### 19.5 Post-Union, against principle 4

**What's built is four events and a break-up check.** The Princes of Fās, The Second Capital, A Marīnid Pretender and The Ḥafṣids Watch, plus *The Two Shores Parted*. That's an aftermath, not an integration.

Proposal: **integration as the second half of the situation**, built on vanilla's 50-year union ladder. Each rung of the ladder is a stage. A stage has:
- a hard choice;
- an expense;
- a risk of a setback;
- a reward that lasts.

| Stage (union age) | The question | Setbacks that can strike | What it pays |
|---|---|---|---|
| **The Oath** (0–5) | Who governs Fās; what's done with the princes (built: U-2, U-3) | pretenders (built); the Marīnid heir in Algiers | the Marīnid vassal; the seventh son's loyalty |
| **The Two Courts** (5–10, foundation) | The second capital; how much of the year the court spends across the Strait | Ishbīliya against Fās: our umarāʾ resent the winters away | a palace in Fās (a unique building) |
| **The Umarāʾ of the Maghrib** (10–20, codified inheritance) | The Moroccan nobility (below) | their revolt, modelled on the Aragonese Union disaster | the Ghuzāt (below) |
| **One Treasury** (20–30, economic) | Shared coin, tolls and the Strait's trade | Morocco's burghers and the tribes' tribute | a bureaucracy for the other shore; the Arsenal of the Strait (a unique building) |
| **One Voice Abroad** (30–40, diplomatic) | Morocco's foreign policy folds into ours | the Ottomans; Tūnis (the sequel) | the union speaks as one in Cairo and Constantinople |
| **One Law** (40–50, legislature) | The qāḍīs of Fās under the chief qāḍī of Ishbīliya; the sharīfs, the Qarawiyyīn | the Jazūlī lodges preach against the foreign crown | the reform's last step |
| **One Crown or Two Shores** (50+) | Unify (annex Morocco) or keep a permanent, equal union | a minor's succession at the wrong moment | the full reform; the end of the situation |

**The rewards**, each one pulling a game lever:
- **A unique reform**, working name *The Crown of the Two Shores*. It is unlocked at the union's foundation and grows with integration, the way the Crown of al-Andalus grows with European dominance. At full integration it gives a reform slot.
- **A bureaucracy**, working name *Dīwān al-ʿUdwatayn*, the Office of the Two Shores. Implementing it is expensive and maintaining it costs every month; the umarāʾ dislike it, and the crown and the burghers like it. Funded, it is strong: control and tax in Morocco, and less unrest across the Strait.
- **Unique buildings**: a palace in Fās (the second capital), the Arsenal of the Strait at Sabta or Ṭanja (the Marīnid dār al-ṣināʿa revived), and a Naṣrid madrasa in Fās beside the Bū ʿInāniyya.
- **The Ghuzāt** (the Moroccan nobility's answer). In the fourteenth century the Marīnid volunteers in Granada had their own commander, the Shaykh al-Ghuzāt, usually a Marīnid prince in exile, until Muḥammad V abolished the office. The Moroccan umarāʾ can't hold estate power in Ishbīliya, but they can come as **the Ghuzāt again**: a corps of Zanāta horse with its own shaykh, granted by privilege. That brings strong cavalry, at a cost to our crown power and with the old risk that the shaykh grows too strong. Their court is **Morocco's own estates**: the union grants them privileges there, and each grant is a trade between their loyalty and our control. An influx of nobles, customs and privileges, then, kept on the other shore except for the swords they send.

**Setbacks**, so integration can fail or stall:
- the pretenders (built), and the Marīnid heir's court-in-exile in Algiers;
- **the Revolt of the Umarāʾ**, a disaster modelled on the Aragonese Union, if the nobility is pressed too hard;
- the tribes rising when tribute is pressed;
- Ottoman intervention;
- a minor or a regency on the joint throne;
- the Jazūlī lodges turning the faithful against a foreign crown.

Each setback costs time on the ladder or a stage's reward. The union breaking (built) is the worst case.

### 19.6 The panel follows the scheme

With integration added, the situation runs **from Take Down the Map to One Crown**. The panel's main content changes by phase:
- **Pre-Union:** the case, Fās's resolve, Morocco's standing, the five sources, the court's talk, and the three capitals watching;
- **War:** the war's state;
- **Post-Union:** the integration stage, its progress, the open setbacks, and the rewards won so far.

### 19.7 Questions for Trent (round 4)

| # | Question | Options | Claude's lean |
|---|---|---|---|
| **D17** ✓ (b), Trent 4 Dec | Fās's agenda | (a) time-driven drift and agenda steps, through our events, as above; (b) also a real Fās war against us at the bottom of the ladder | **(b)**: "domineering enemy" means it can come for us. |
| **D18** ✓ (b), Trent 4 Dec | The end of integration | (a) unification only (annex Morocco); (b) a choice between unification and a permanent union of two crowns, each with its own reward | **(b)**: two brilliant endings with different flavours, and a last hard choice. |
| **D19** ✓ (a), Trent 4 Dec: vanilla's 50+ years is the base; it may extend beyond | Pacing | (a) tied to vanilla's union ladder (50+ years); (b) our own stages, faster | **(a)**: the game already makes it long; we add the story. |
| **D20** ✓ layered, several privileges (Trent 4 Dec); detailed in DESIGN-III §5 | The Ghuzāt | (a) as above; (b) another route for the Moroccan nobility | **(a)**, if the privilege can carry a levy; to verify. |

### 19.8 The Ghuzāt, layer by layer (sketch for D20)

Not one mechanic but several, each on a different lever. Read from the 1.4.9 files:
- Vanilla already has **`ghuzat_mujahidin_bureaucracy`** for al-Andalus (`has_or_had_tag = GRA`): army tradition, discipline, liked by the nobles, disliked by the burghers.
- The DLC gates the mutaṭawwiʿa levy on an estate privilege (`gra_volunteers_of_faith`), which is the pattern for a privilege that brings soldiers.
- `levy_zenati_horse` raises Zanāta cavalry from Zanāta tribesmen.
- Morocco has its own military privileges: `mor_guich_tribes` (tribes given land for service), `mor_makhzen_caids`.

| Layer | Lever | What it does | The trade |
|---|---|---|---|
| **The office** | the vanilla Ghuzāt bureaucracy | The paymaster. The mod doesn't copy it; integration events read whether it is funded, and the shaykh can only be named while it is. | Its maintenance, and the burghers' dislike. |
| **The charter** | a new privilege on **our** nobles estate, *The Shaykh al-Ghuzāt*, possible only in union with Morocco at the Umarāʾ stage | Opens a levy of Ghuzāt horse (a unit of our own, stronger than the generic so the engine actually raises it) and adds light-cavalry power. | Costs crown power instead of adding noble power: the Moroccan lords get no seat in our dīwān, but the crown pays for their swords. |
| **The families** | Moroccan noble pops settled in Andalusī towns by event (to verify: moving or adding pops) | The influx made literal: Marīnid houses in the Albaicín, Ronda and the frontier towns, bringing their customs (a societal-value drift toward aristocracy). | Unrest and culture friction where they settle; they are also who the Ghuzāt levy draws on. |
| **The shaykh** | a character: a Marīnid prince (the seventh son first) brought to our court as the corps' commander | A strong general, and a person with ambitions: he asks for a bride, a town, a voice at court. | Loyalty that has to be bought, again and again. |
| **The ribāṭ** | an event-only building in a frontier town | The Ghuzāt's quarters: manpower and cavalry. | Upkeep; and it is where trouble starts if the shaykh turns. |
| **Their own court** | privileges in **Morocco's** estates (`mor_guich_tribes`, `mor_makhzen_caids` and ones of our own), granted or revoked by integration events | The other half of the influx: the nobles who stay are courted at home. | Each grant buys their loyalty with our control over Morocco, and slows integration. |
| **The danger** | an event chain, and a door into the *Revolt of the Umarāʾ* | The shaykh backs a side at a succession, as the fourteenth-century shaykhs did. | The Muḥammad V answer: abolish the office. That ends the risk, ends the corps, and angers Morocco's lords. |

Why not the other forms:
- **A new estate** needs its own pop mapping, and it would give the Moroccan lords exactly the estate power in our court that Trent ruled out.
- **A reform** spends the slot that *the Crown of the Two Shores* should have.
- **A modifier alone** is too thin to carry a story.

**Next:** the phase iii design is built out in `DESIGN-III.md` (draft 1, 4 December 2026), from these principles and answers.
