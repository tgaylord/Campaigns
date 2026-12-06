# The Umayyad Inheritance: phase iii design, draft 1

Draft 1, 4 December 2026. This is the design for phase iii. It builds on DESIGN.md (the built mod, slices 1–3) and follows its §19: the principles, the review, the levers and Trent's answers D17–D19. Every engine claim here comes from the 1.4.9 files or `docs/effects.log`; anything not yet tested in game is marked **to verify**.

Phase iii turns the mod into one situation that runs about seventy years, from *Take Down the Map* (1470s) to *One Crown* or *Two Shores* (around the 1530s). It has three acts:

| Act | What it is | Rough length | Built so far |
|---|---|---|---|
| **I. The Case** | Pre-Union. We build the claim; Fās hardens, plans and turns. | 5–20 years | built; reworked here (§2) |
| **II. The Sword** | War, if it comes. Either side can start it. | 1–5 years | our war built; Fās's war new (§3) |
| **III. The Two Shores** | Integration: the union's 50-year ladder, from the oath to one crown. | 50+ years | four events built; the rest new (§4–§7) |

---

## 0. Changed after the research (5 December)

Trent asked how vanilla handles powerful nobles (France, Poland). The research report and the 1.4.9 files on the PC changed four things:

| Was | Now | From |
|---|---|---|
| The Compact as modifiers put on Morocco by our events | **The Compact as the union's own laws**, set in the union's laws screen, one policy giving each shore its own modifiers (§5.1) | Across the Pillars' Iberian Union (`iberian_union_common_laws.txt`) |
| Parity events on their own | **A disaster on al-Andalus, *The Umarāʾ Remember***, with a race to targets fixed when it starts, and a chance that grows each month it qualifies (§5.2) | *Rise of the Szlachta*; *Oligarchic Capture* (1.4) |
| The Revolt of the Umarāʾ as a disaster | **Run from our situation**, ending by "concede or crush" (§6) | *War of the Aragonese Union*; *Court and Country* is player-only |
| Costs in gold | **Political influence** as well (since 1.4, privileges cost it) | Patch 1.4 |

Kept, because vanilla confirms the shape: the Ghuzāt as layers (their office exists, now with entrenchment as the danger's gauge); France's appanages left aside (the Marīnid vassal realm already plays that part, D16).

Free from vanilla 1.4: estates above 25% power drain legitimacy (Morocco's untamed nobles cost it on their own), and nobles above 33% take a regency.

## 1. The tracks

The tracks the panel shows. State stays on al-Andalus (D13); the situation mirrors it.

| Track | Act | Range | What it means | Built? |
|---|---|---|---|---|
| **The case for one crown** (`umy_legitimacy`) | I | 0–100 | Our claim. | yes |
| **The resolve of Fās** (`umy_resolve`) | I | 0–100 | Fās's will to refuse. **Now also rises on its own** (§2.1). | yes, reworked |
| **The court's talk** (`umy_heat`) | I, II | 0–100 | How openly we scheme; drives Cairo and Constantinople. | yes |
| **Fās's standing toward us** (`umy_standing`) | I | kin · wary · cold · hostile | The ally turning (§2.2). | new |
| **Concord** (`umy_concord`) | III | 0–100 | How settled the Maghrib is under the one crown. Drives Morocco's mood toward us, and with it the votes on the union's laws (to verify); also how strong the reform is, and which setbacks can fire. | new |
| **The rights of the umarāʾ** (`umy_umara_rights`) | III | 0–5 | The Compact of the Maghrib (§5.1): how many of the union's own laws are set to the Moroccan lords. More rights mean more loyalty in Morocco, less control, and more grievance among our own nobles. Shown as a ladder, not a bar. | new |
| **Our nobles' grievance** (`umy_noble_grievance`) | III | 0–100 | What the Compact costs at home (§5.2); at 60 it can start *The Umarāʾ Remember*. | new |
| **Pretender risk** (`umy_pretender_risk`) | III | 0–100 | Built in slice 3; moves to the panel. | yes |

Seven numbers is too many to show at once, so the panel shows the tracks of the current act only (§9).

---

## 2. Act I: the case, reworked for principle 2

### 2.1 Fās hardens with time

Each month in Act I, resolve rises by itself:

| Part | Monthly | Over 10 years |
|---|---|---|
| Base: a sultan who has seen the map | +0.15 | +18 |
| The court's talk ≥ 40 | +0.10 | +12 |
| *Fās Takes Notice* active (P-11) | +0.05 | +6 |
| Ties kept warm: Tudert's letters left free, gifts in the last two years, the shrine restored (each) | −0.05 | −6 each |
| Standing is *cold* or *hostile* | +0.05 | +6 |

**What it does to the timing:**
- Waiting for a case of 75 now costs resolve that climbs the whole time you wait.
- Demanding at 50 still costs +10 resolve, as built.
- Neither choice is free. Keeping the family ties warm is the only way to slow the clock, and it costs gold and leverage.
- The idle decay of the case (built: −0.1 a month after three idle years) stays.

### 2.2 The ally turns

`umy_standing` is worked out each month. It only moves down by itself; climbing back up takes an event.

| Standing | When | What changes |
|---|---|---|
| **Kin** | the start | All the soft tools work: the embassy, the sharīfs, the debts. |
| **Wary** | resolve ≥ 40 or the court's talk ≥ 40 | *Fās Takes Notice* (built). The embassy's odds fall. Fās starts its agenda (§2.3). |
| **Cold** | resolve ≥ 60, or two agenda steps taken | Fās recalls its ambassador: the alliance is suspended (our ally won't answer a call to arms; **to verify**: can script stop an AI from accepting a call?). The loan to the lords is no longer offered. The poets turn vicious. |
| **Hostile** | resolve ≥ 80, or the alliance broken | Fās breaks the alliance if it hasn't yet, and gains **the Marīnid Answer** casus belli on us (§3.2). |

Each step down fires an event with a real choice. Each has an option that buys the standing back at a price:
- gold, and the case −5;
- or a hostage: a Naṣrid prince "fostered" in Fās, which the bayʿa can later turn against us.

### 2.3 Fās's agenda

From the moment Fās is *wary*, it takes one step every 2–4 years, whatever we do, in the order its conditions allow. Each step is one of our events: the text says what Fās did, and the options are our answer, the pattern already built for F-1 to F-6. **The existing F-events become steps on this agenda.**

| Step | Fās… | Closes or opens | Built as |
|---|---|---|---|
| **A-1** Marries elsewhere | weds a prince to Tlemcen, Tūnis or the Ottomans | a rival claim; the Ottoman answer's odds rise | new |
| **A-2** Pays its lords' debts | the nobles stop bleeding gold | closes *The Debts of the Marīnid Lords* (P-12) | new |
| **A-3** Wins back its tribes | Morocco's tribes estate is satisfied again | the confederations interaction gets dearer | new |
| **A-4** Takes in a Naṣrid exile | a Naṣrid cousin shows up in Fās (`create_character`) | **a pretender of our own house**, an Act III setback | new |
| **A-5** Fortifies the Strait | a fortress built in Sabta or Ṭanja (`construct_building` in Morocco) | the war goes harder | new |
| **A-6** Sends to Constantinople | F-4 | built |
| **A-7** Swears the notables to his heir | F-5 | built |
| **A-8** Closes the Strait | F-2 | built |
| **A-9** Gold for the mountains | F-3 | built |
| **A-10** Breaks the alliance | standing becomes *hostile* | new |

F-1 (*the sultan asks for his daughter*) and F-6 (*the counter-claim*) stay where they are, tied to Tudert and the pedigree.

### 2.4 Windows that close

Openings come and go. Each sets a variable with an expiry (`days = …`) and shows its time left in the panel.

| Window | When it opens | Worth | It closes |
|---|---|---|---|
| **A regency in Fās** | the sultan is a child | +15 at the bayʿa (built) | when he comes of age |
| **The Atlas rises** | P-19 (built) | the bayʿa can be put at 40 instead of 50 | after 2 years |
| **A plague in Fās** | Morocco has an outbreak | resolve −10 if we send physicians (gold) | after 1 year |
| **The heir is dead** | the Marīnid heir dies | resolve −10, the seventh son's price falls | after 3 years |

### 2.5 The embassy, redesigned (§18 of DESIGN.md)

| Option | Effects |
|---|---|
| **The Emperor speaks for himself** | **A gamble.** Chance of success = 20 + 3 × diplomacy, −25 for the buffoon, from 5% to 75%. **Success:** case +12, resolve −10. **Failure:** as built (resolve +8, case +3). **Either way:** the court's talk +5, and the speech is remembered: success gives +5 at the bayʿa, failure −5. |
| **Send the envoy** | As built (case +5, resolve −8), **and he is away for a season.** If he holds a cabinet seat, a six-month modifier marks it empty. With a 25% chance he comes home with a following of his own, and a later event asks what to do about him. |

**The audit of other options** carries on: every event in Acts II and III follows the rule, and the built Post-Union events are checked again in the next build (DESIGN §18).

---

## 3. Act II: the sword, both ways

### 3.1 Our war (built), with a price for losing

*The Sword Sheathed* (W-9), if we lose or give up, now also:
- gives Fās a Strait town (§3.2) or reparations, whichever the peace allows;
- locks the demand **until a new ruler sits on either throne**;
- leaves standing *hostile*.

### 3.2 Fās's war: the Marīnid Answer (D17 b)

Al-Andalus holds no land in Africa (1473 data). What it does hold is the Marīnids' old foothold in al-Andalus: **Algeciras, Gibraltar and Ronda**, which the Marīnids held in the fourteenth century, and Tarifa beside them. So Fās's war is for the Strait.

**The casus belli:**
- `cb_umy_marinid_answer` is granted to Morocco when standing turns *hostile*, and lasts 10 years.
- The AI wants it while it has allies: the Ottomans (A-6), Tūnis if it backs Fās (*Tūnis Backs Fās*, built), or **the Grand Alliance**. Vanilla's Grand Alliance against the Colossus already exists; joining it is Fās's way to make al-Andalus's size work against it (to verify: can Morocco join or found it by script?).
- **The war goal** takes the four Strait towns.

**If Fās wins:**
- it takes the towns;
- the scheme goes cold for a generation (the demand is locked until a new ruler);
- the case is halved.

**If we win:**
- the peace can be the Union of the Two Shores, as in our own war;
- the court's talk is −20: Fās attacked first, and the world saw it.

So a hostile Fās is a threat, and also, for a strong al-Andalus, a cleaner road to the union than our own demand.

---

## 4. Act III: the two shores

### 4.1 How the stages work

The union's vanilla laws are the spine (D19): each rung unlocks on the union's age. The mod doesn't override the laws (that would mean replacing a vanilla file). It hangs a **stage** on each rung, and each stage has four parts:

| Part | How it works |
|---|---|
| **A question** | One major event, when the rung's age is reached, offering a hard choice. |
| **A cost** | Gold, upkeep or the satisfaction of an estate, paid at once or month by month. |
| **Setbacks** | Each stage opens new setbacks (§6), weighted by Concord. |
| **A reward** | Granted when the stage's law is **adopted** in the union (`international_organization_has_law`, checked monthly), **and** Concord is at or above the stage's mark. |

**Concord:**
- *Rises* with funded offices, privileges honoured, winters in Fās, peace and time.
- *Falls* with setbacks, privileges revoked, tribute pressed and wars lost.
- It also nudges Morocco's opinion of us through an opinion modifier that scales with it. **To verify:** that the junior partner's votes on union laws follow its opinion of the senior. If so, Concord is what passes the laws, and the coupling is real.

**Vanilla's 50 years are the base** (D19). Setbacks can stall a stage, so the real span runs longer. §8 sketches what can come after.

### 4.2 The stages

| Stage | Opens | Concord mark | The question |
|---|---|---|---|
| **1. The Oath** | the union | — | Built: *A Crown for the Maghrib*, *The Princes of Fās* (the vassal realm), *A Marīnid Pretender*, *The Ḥafṣids Watch*. New: *The Amān of the Banū Marīn*, whether the deposed house keeps its estates (the first privilege, §5.1). |
| **2. The Two Courts** | 5 years (foundation) | 30 | Where the court spends the year (§4.3). |
| **3. The Umarāʾ of the Maghrib** | 10 years (codified inheritance) | 40 | What rights the Moroccan nobility gets, and whether the Ghuzāt return (§5). |
| **4. One Treasury** | 20 years (economic) | 50 | Shared coin and the Strait's trade (§4.4). |
| **5. One Voice Abroad** | 30 years (diplomatic) | 60 | Morocco's foreign policy folds into ours (§4.5). |
| **6. One Law** | 40 years (legislature) | 70 | The qāḍīs of Fās under Ishbīliya's chief qāḍī (§4.6). |
| **7. One Crown or Two Shores** | 50 years (unification) | 80 | The ending (§7, D18). |

### 4.3 Stage 2, the Two Courts

This replaces *The Second Capital* (built, umy_post.3), as Trent asked: wintering in Fās costs more now and pays later.

- **A recurring choice**, every 2 years: where does the court winter?
  - **Ishbīliya:** nothing gained and nothing paid.
  - **Fās:** gold; our nobles' satisfaction falls (*the umarāʾ of Ishbīliya complain*); a stability cost the first time. In return, Concord +5 and a winter counted.
- **After four winters in Fās:** the **palace of Fās al-Jadīd** is offered, a unique building raised by event (`construct_building`). Upkeep is high. It brings Concord a little every month, and with it Fās counts as a second seat (modifiers in Morocco: control, less unrest).
- **The cost runs on:** each winter in Fās raises the chance of *The Umarāʾ of Ishbīliya* (§6), a court faction asking for the Emperor back. That event is a choice too: give way (lose the winter count), or face them down (stability, an estate's anger).

### 4.4 Stage 4, One Treasury

- **The question:** a common coin, the dinar of the two shores. Strike it in Fās (Concord, and Fās's mint gains) or in Ishbīliya (more income, less Concord).
- **The office:** *Dīwān al-ʿUdwatayn*, the Office of the Two Shores, a new bureaucracy (`add_bureaucracy`):
  - it's dear to implement and to keep up;
  - the crown and the burghers like it; the nobles dislike it;
  - **funded,** it gives control and tax in the union's partner (to verify: whether a modifier on us can reach Morocco's locations), and Concord month by month;
  - **unfunded,** it raises separatism.
  - Al-Andalus already runs six offices. If a seventh needs a free slot (to verify), making room for it is a real choice in itself.
- **The building:** **the Arsenal of the Strait** (dār al-ṣināʿa), raised at Ṭanja or Sabta in Morocco, or at Algeciras on our side. Naval power, and ships built there count for both shores.
- **The setback opened:** *The Merchants of Fās* (§6).

### 4.5 Stage 5, One Voice Abroad

- **The question:** Morocco's own treaties. Fold them into ours, and Algiers comes with them (Algiers is Morocco's fiefdom: the 1473 spike, DESIGN §10.1). Or leave Morocco a voice of its own.
- **The reward:** the union speaks as one. Cairo and Constantinople now treat the union as a single power; the panel's watcher rows change to match (§9).
- **The setback opened:** *The Algiers Court*, where the Marīnid heir's court-in-exile finds an Ottoman patron (§6).
- **Here the Tūnis sequel can begin** (DESIGN §16), as Act IV or alongside (§8).

### 4.6 Stage 6, One Law

- **The question:** the chief qāḍī of Ishbīliya (vanilla's `qadi_al_jamaa_bureaucracy` is in the DLC) over the qāḍīs of Fās. The Qarawiyyīn's jurists, the sharīfs, and whatever the case won at the fatwā (P-3) all weigh in.
- **The reward:** the reform's last step (§7.1).
- **The setback opened:** *The Jazūlī Preachers*: the lodges turn the faithful against a foreign crown (§6).

---

## 5. The Moroccan nobility and the Ghuzāt (D20)

Trent: several privileges that entrench their rights step by step, not one great one. The nobility has two halves.

### 5.1 The umarāʾ who stay: the Compact of the Maghrib, as union laws

**The problem (Trent, 4 December).** Morocco is the junior partner, and its AI runs its court. We don't control its estates or its privileges, and we never see its estate screen. Vanilla gives a senior partner no lever over a junior's estates; the union's enforcement actions cover only religion and culture (`union_enforcements.txt`).

**The answer, revised after the research (5 December): the Compact lives in the union's own laws**, the way Across the Pillars builds the Iberian Union. Read from the 1.4.9 files:
- `iberian_union_common_laws.txt` adds union laws that only an Iberian union sees: `potential` checks the union's variable `iberian_union_active`.
- Its laws open on vanilla's rungs (Composite Monarchy needs `union_codified_inheritance_law`).
- **One policy gives each side its own modifiers.** In *Respect the Fueros*, the junior partner gets stability investment and the senior partner gets diplomatic reputation, through `country_modifier` blocks with `potential_trigger` on `special_status:senior_partner`.

So:
- **The flag.** `umy_form_union_with` sets `umy_two_shores_active` on the union itself. Vanilla's `union.txt` needs no override: our own effect sets the variable, as vanilla sets the Iberian one.
- **The rights become laws of our union** (`common/laws/umy_two_shores_laws.txt`). Each law opens on its vanilla rung, and each offers policies that are the hard choice of that stage:

| Law (opens at) | Policy: to the Moroccan lords | Policy: to the Andalusī lords | Policy: to the crown |
|---|---|---|---|
| **The Amān** (union) | the deposed house keeps its estates. *Morocco:* noble satisfaction. *Us:* pretender risk falls. | — | their estates go to the crown. *Morocco:* crown power. *Us:* pretender risk rises. |
| **The Iqṭāʿ of the Gharb** (foundation) | *Morocco:* noble power and levies, less tax. *Us:* our nobles' grievance rises (§5.2). | *Us:* our nobles' satisfaction; grievance falls. *Morocco:* its nobles' satisfaction falls; Concord falls. | *Morocco:* tax and control. *Us:* nothing; Concord rises slowly or not at all. |
| **The Makhzan** (codified inheritance) | the qāʾids run the provinces. *Morocco:* noble power, less crown power. | Andalusī governors. *Us:* our nobles' satisfaction. *Morocco:* separatism. | crown officials. *Morocco:* control; noble satisfaction falls. |
| **The Guich** (economic) | tribes hold land for service. *Morocco:* the tribes' power, levies. | — | the crown's own ʿabīd. *Morocco:* discipline, crown power; the tribes' satisfaction falls. |
| **The Tribunal** (legislature) | the nobles judge their own. *Morocco:* the most loyal it will be; **blocks One Crown** (§7). | — | the chief qāḍī of Ishbīliya judges all. Needed for One Crown. |

**What this gives us over event modifiers:**
- **It's in the game's own UI:** the union's laws screen, where Trent already sees the vanilla ladder.
- **It lasts.** Morocco's AI can't revoke one policy; changing it takes a union vote. In a union vote each member's yes counts by its share of the union's power, and al-Andalus is by far the greater share, so our policy passes. The friction has to come from Concord and our nobles, not from the vote.
- **One policy is one trade, felt on both shores at once.**

**The rights ladder** in the panel counts the policies set *to the Moroccan lords* (0–5). **Concord** rises month by month with each one. Changing one away from the Moroccan lords costs Concord −10 and pretender risk +10, and risks the Revolt of the Umarāʾ (§6).

**Costs in the game's currency.** Since 1.4, granting a privilege costs **political influence** (`add_political_influence`; al-Andalus held 95.6 in August 1473). The Compact's choices, *Winter in Fās* and the Ghuzāt charter cost political influence as well as gold. This is the crown's capital, spent on concessions, as vanilla spends it.

**Morocco's AI still runs its own court.** What it does there is read as a signal: the situation reads Morocco's noble and tribal satisfaction each month into Concord. Since 1.4, an estate above 25% power drains legitimacy, so an untamed Moroccan nobility already costs Morocco without any script of ours.

### 5.2 The envy of Ishbīliya: a disaster on the Polish model

Al-Andalus has cut its umarāʾ down for a century. In August 1473 its nobles hold **one privilege** (noble marriage rights); the clergy, burghers and peasants hold the other nine. Every right given to the lords of Fās is one ours lost.

**The grievance.** `umy_noble_grievance` (0–100) sits on al-Andalus. Every policy *to the Moroccan lords* adds to it month by month, and so does every right left standing. Policies *to the Andalusī lords* take it down.

**The disaster, *The Umarāʾ Remember***, cloned in shape from vanilla's *Rise of the Szlachta* (read from 1.4.9). It runs on al-Andalus, so the player-only problem (vanilla's *Court and Country* is `is_ai = no`) doesn't arise:

- **Starts:** grievance ≥ 60, our nobles at ≥ 15% power, our crown below 60%. The chance grows each month the conditions hold, as in vanilla's *Oligarchic Capture* (a base, plus a little per month qualifying).
- **On start:** it fixes the targets, Szlachta-style: a crown-power target, and a noble-power target, each set from where they stand that day.
- **While it runs:**
  - estate satisfaction falls;
  - the realm drifts toward aristocracy;
  - legitimacy drains;
  - monthly events: *the lords ask for parity* (the parity events, now living here), *a noble faction at court*, *a noble lord turns to the Shaykh al-Ghuzāt*.
- **Outcomes:**
  - **The Crown Holds:** crown power reaches its target. Grievance resets and a modifier of crown supremacy follows, as in the Szlachta's crown outcome.
  - **The Umarāʾ Restored:** noble power reaches its target. Our nobles gain **Heritable Iqṭāʿ** (a vanilla privilege: +33% noble power, large satisfaction, −5% control; it needs `iqta_law`, which al-Andalus has) and one more of the mod's. A century's work undone, and the crown lives with it.
  - **Bought Across the Strait:** the player moves Compact policies to *the Andalusī lords* until grievance falls below 20. The nobles are calm, and Concord pays.

**Vanilla does the rest for free.** Since 1.4, if nobles hold more than 33% of power, a regency goes to a noble. So if the umarāʾ are restored and a child takes the throne, both crowns are ruled by an Andalusī magnate. *A child on both thrones* (§6) arises from the game itself.

**The Ghuzāt** stay the one channel through which Moroccan nobles enter our realm in person (§5.3), and they enter as our nobles' private regiments, under our estate. If the disaster runs, the shaykh is the lords' natural champion.

**The trade, from both sides:** buying the Maghrib's loyalty reawakens our own aristocracy. Refusing keeps our crown strong, and leaves Morocco restless.

### 5.3 The umarāʾ who come: the Ghuzāt

The influx into al-Andalus, kept out of our court's estate power. Built in layers (DESIGN §19.8), on what vanilla already has:
- the Ghuzāt office, which al-Andalus doesn't run (its six offices are the ḥisba, the ḥijāba, the dīwān al-inshāʾ, the dīwān al-mustakhlaṣ, the dhimma pact and the daʿwa);
- `add_estate_private_regiment`: an estate's own regiments;
- `add_migration`: people moved between places over months;
- `move_country`: a character moved to another country's court.

| Step | Its stage | What happens | The price |
|---|---|---|---|
| **The office** | 3 | The event offers the vanilla Ghuzāt office (`add_bureaucracy`, or the player adopts it), which everything else needs. | Upkeep; the burghers dislike it. |
| **The Ghuzāt restored** (privilege 1, on **our** nobles estate) | 3 | Zanāta horse as **private regiments of our nobles** (`add_estate_private_regiment`), raised in war at the nobles' charge. We have no Zanāta people of our own, so they have to come this way. | Our crown power, a little. **No estate power** for the newcomers (Trent's rule). |
| **The families** | 3 | Marīnid households move to Ronda, Granada's Albaicín and Málaga over two years (`add_migration`: Moroccan nobles and Zanāta tribesmen). | Unrest and cultural friction in those towns; the society drifts toward aristocracy. |
| **The shaykh** (privilege 2) | 3–4 | A Marīnid prince comes to our court as Shaykh al-Ghuzāt (`move_country`): the seventh son if we bought him, else the ablest of the princes. A strong general. | His loyalty: events ask for a bride, a town, a voice in the dīwān. |
| **The ribāṭ** | 4 | The Ghuzāt's quarters at Ronda: a unique building. Manpower, cavalry; the private regiments grow. | Upkeep. |
| **Ghuzāt lands** (privilege 3) | 5 | Frontier estates for the corps. The corps at full strength. | Tax in those towns. |

**The danger.** The more privileges, and the deeper the Ghuzāt office's **entrenchment** (vanilla's bureaucracies grow entrenched with time), the stronger the corps, and the likelier *The Shaykh's Bid*: at a succession, a regency or a lost war, he backs a side. The way out is Muḥammad V's: **abolish the office**. That ends the corps and the risk, and costs Concord −15 and the anger of Morocco's lords (a free right revoked, §5.1).

---

## 6. The setbacks

Each one costs time on the ladder (the stage's reward waits), Concord, or both. Low Concord makes them likelier.

| Setback | Opens at | Fires when | What it does | How it ends |
|---|---|---|---|---|
| **A Marīnid pretender** | 1 | pretender risk (built) | built | built |
| **A Naṣrid pretender in Fās** | 1 | A-4 took place in Act I | a cousin of our own house claims the joint throne at a succession | killed, bought or pardoned |
| **The Umarāʾ of Ishbīliya** | 2 | winters in Fās | our own court asks for the Emperor back | give way, or face them down |
| **The Revolt of the Umarāʾ** | 3 | rights revoked, or Concord < 25 | Run **from our situation, not as a disaster on Morocco** (a disaster on an AI country may never fire, and its choices would be the AI's). Noble rebels raised in Morocco by our event, our legitimacy bleeding, monthly events for us. | **concede or crush**, as vanilla's War of the Aragonese Union ends: the right set back *to the Moroccan lords*, or no rebels left |
| **The Shaykh's Bid** | 3 | the Ghuzāt entrenched, plus a succession, regency or lost war | the corps backs a side | bought, beaten or abolished |
| **The Tribes Rise** | 4 | tribute pressed, or the guich refused | a tribal revolt in Morocco | put down, or the guich granted |
| **The Merchants of Fās** | 4 | the dinar struck in Ishbīliya | Fās's markets close to us for a few years | concessions, or wait it out |
| **The Algiers Court** | 5 | the Marīnid heir in Algiers, and Ottoman favour | a claimant with a patron | Algiers folded in, or the heir bought |
| **The Jazūlī Preachers** | 6 | the qāḍīs placed under Ishbīliya | the faithful turn against a foreign crown; Concord bleeds | patronise the zāwiyas, or suppress them |
| **A child on both thrones** | any | a regency in al-Andalus | every setback likelier; Concord falls | the ruler comes of age |

---

## 7. The ending: One Crown or Two Shores (D18 b)

At 50 years and Concord 80, a final major event asks which, and the union's last law follows the answer.

| | **One Crown** | **Two Shores** |
|---|---|---|
| **What it is** | The union's unification policy; Morocco is annexed over the years that follow. | The union's federal policy, made permanent. Morocco stays a crown of its own, under ours, forever. |
| **Needs** | No more than three umarāʾ rights (the fifth, their own tribunal, must be gone). | The Ghuzāt not abolished; at least three umarāʾ rights. |
| **The reform** | *The Crown of the Two Shores* at full strength, and a reform slot. | *The Pact of the Two Shores*, a reform of its own: Morocco's levies and fleets answer our call; opinion and trust bonuses. |
| **Then** | Morocco's nobles enter **our** nobles estate at last: the influx reaches the court. One more question: welcome them, or hold them to the Ghuzāt (D23). | Morocco keeps its estates and its rights; the Ghuzāt stay the bridge between the courts. |
| **Its risk** | One last *Revolt of the Umarāʾ* while annexation runs. | A Morocco that's strong and loyal, until a weak ruler sits in Ishbīliya. |

**The reform**, in both endings, grows the way the Crown of al-Andalus grows with European dominance. It is unlocked at the union (`unlock_government_reform_effect`), and its strength scales with the stages won and with Concord. Its contents are for the build to balance. Possible pieces:
- control and less unrest across the Strait;
- the union's diplomatic upkeep;
- naval power in the Strait;
- tolerance of the Maghrib's cultures.

---

## 8. After the ladder (D19, open)

D19 sets vanilla's 50 years as the base, possibly longer. Two ways to extend it, for Trent:
- **Act IV, the Ḥafṣid Inheritance**, inside the same situation: the sequel (DESIGN §16) runs as a third crown, opened at stage 5. The union of three takes its own ladder.
- **A coda, the New Córdoba**: after the ending, a last stretch (around 20 years) in which the united realm builds its monuments: a great mosque, a library, a court of letters. The Golden Century's style of reward, one last time.

---

## 9. The situation and its panel

- **One situation**, `umy_umayyad_inheritance`, from *Take Down the Map* to the ending. Its outcomes:
  - **One Crown**;
  - **Two Shores**;
  - **The Shores Parted** (the union lost for good, or Fās won its war);
  - **The Map Back on the Wall** (the scheme abandoned).
- **The panel changes by act:**
  - **Act I:** the case and Fās's resolve in the header. In the body: the standing ladder, the five sources, the court's talk, the open windows with their time left, Fās's last agenda step.
  - **Act II:** the war's state, and which war it is (ours, or Fās's).
  - **Act III:** the stage ladder (seven rungs, the current one marked, each reward shown when won), Concord as a bar, the umarāʾ's rights as five pips, the Ghuzāt's steps, open setbacks.
- **The watchers (D15).** Three rows, one each for Cairo, Constantinople and Tūnis. Each row has a flag, **one word** for its mood (*friendly*, *watching*, *alarmed*, *hostile*), and a tooltip giving the reasons: opinion, the flags set, the court's talk. In Act III the rows follow what matters: the Ottomans, Tūnis (or the sequel), and the Algiers court.
- **Actions.** Act I's five actions become situation actions (§15 of DESIGN). Act III adds:
  - *Winter in Fās*;
  - the Compact itself is set in the union's laws screen (§5.1), not by panel actions;
  - *Fund the Ghuzāt*;
  - *Send Gifts to the Lords of the Maghrib* (Concord for gold).
- **The union's name** (DESIGN §18): the custom localization `union_name`, keyed on the union holding our target, the first entry in the list. Name chosen (D25): *the Union of the Two Shores*.

---

## 10. To verify

1. Whether the junior partner's votes on union laws follow its opinion of us (and so whether Concord can drive them through an opinion modifier).
2. Our own union laws (`umy_two_shores_laws.txt`) on the Iberian pattern: the flag set on the union by our effect, the laws appearing on their rungs, and the junior-side modifiers reaching Morocco. Also `pre_selected_senior_partner`, so the seniority vote can never hand the senior seat to Morocco.
3. `add_estate_private_regiment`: which unit types it takes, and how the regiments are raised.
4. `add_migration` between two countries' locations.
5. `move_country` on a Marīnid prince, and making him a general.
6. `construct_building` in a Moroccan location from our event: who owns the building.
7. Whether the alliance can be suspended without breaking it (the *cold* step).
8. Whether Morocco can be put into, or found, the Grand Alliance by script.
9. A modded disaster (the Revolt of the Umarāʾ): starting it from a flag, as the Aragonese Union does.
10. Whether a modifier on al-Andalus can reach Morocco's locations (for the Dīwān al-ʿUdwatayn), or whether it has to sit on Morocco.
11. The panel switching its content by act (situation GUI `visible` blocks on a variable).

---

## 11. Build order

| Slice | What | Needs |
|---|---|---|
| **4** | Act I reworked: the resolve clock, the standing ladder, the agenda (new steps A-1 to A-5, A-10; F-events re-hung), windows, the embassy | nothing new in the engine |
| **5** | Act II: the price of losing; the Marīnid Answer (casus belli, war goal, both peaces) | 7, 8 |
| **6** | Act III core: Concord, the stage machine on the union's laws, the reform, the Two Courts, the palace | 1, 6 |
| **7** | The umarāʾ's rights and the Ghuzāt; the Revolt of the Umarāʾ | 2, 3, 4, 5, 9 |
| **8** | One Treasury, One Voice, One Law: the office, the Arsenal, the setbacks | 10 |
| **9** | The ending | — |
| **10** | The situation file, its actions and map mode; **the panel last** | 11 |

Each slice gets its console test before the next, as in phase ii.

**The real campaign waits for all of it (D26).** It stays paused in August 1473 until slices 4–10 are built and tested on the UMY testing playthrough; then the whole mod goes in at once.

---

## 12. Questions for Trent (round 5)

| # | Question | Options | Claude's lean |
|---|---|---|---|
| **D21** ✓ (a), Trent 5 Dec | The Act III tracks | (a) Concord plus the rights ladder, as above; (b) also a cost track (the burden), shown apart | **(a)**: the gold and upkeep show the cost without another number. |
| **D22** ✓ (a), Trent 5 Dec: the casus belli names the towns; once the war is declared, the AI makes its own peace | What Fās's war is for | (a) the four Strait towns (Algeciras, Gibraltar, Tarifa, Ronda); (b) those, plus reparations and a hostage | **(a)**: the Marīnids' old foothold, simple to read on the map. |
| **D23** ✓ (a), Trent 5 Dec: the game has no way to keep them out once Morocco is annexed | After One Crown | (a) the Moroccan nobles join our nobles estate (the influx reaches the court); (b) they stay out, held to the Ghuzāt | **(a)**, as the price and the prize of unifying, with one last event to set the terms. |
| **D24** ✓ (c), Trent 5 Dec: designed after Act III is built, but kept in mind now | Beyond the ladder | (a) Act IV, Tūnis, in the same situation; (b) the New Córdoba coda; (c) both; (d) neither, for now | **(c)**, but designed after Act III is built. |
| **D25** ✓ *the Union of the Two Shores*, Trent 5 Dec | The union's name | *the Union of the Two Shores*, *Mamlakat al-ʿUdwatayn*, or another | Trent's choice. |
| **D26** ✓ (c), Trent 5 Dec: all of phase iii first, so it fits together without bugs | When the mod goes into the real campaign (paused in August 1473, before the union) | (a) now, with slices 1–3; (b) after slice 4, the reworked Act I; (c) after all of phase iii | **(b)**: the campaign is in Act I, and Act I is what slice 4 changes. Acts II and III can be built while Trent plays Act I, which runs 5–20 years of game time. |
| **D27** ✓ (b), Trent 5 Dec | How Fās's war starts | (a) Morocco's AI declares when it judges it can win; (b) an event: when Fās is hostile and has allies, it declares by script (`declare_war_with_cb`), and we're warned first | **(b)**: Morocco's AI may never attack a realm many times its size, so the threat would never come. |
| **D28** ✓ (a), Trent 5 Dec | How hard integration should be | (a) a careful player reaches the ending; a careless one stalls or loses the union; (b) harder: even a careful player can lose it to bad luck | **(a)**, around the Golden Century's difficulty, with setbacks that cost time more often than they cost the union. |
| **D29** ✓ (a), Trent 5 Dec; (c) dropped, the game has no mechanism for it | The Marīnid vassal realm (Al-Ḥawz) in Act III | (a) it stays Morocco's vassal, and at One Crown passes to us as a ṭāʾifa (D16's option b, possible once the land is ours); (b) it is folded into the crown at One Crown; (c) it becomes the Ghuzāt's home ground, where the shaykh's family holds land | **(a)**, with (c) as flavour if the shaykh is the seventh son. |

---

## 13. Build status (5 December 2026, overnight)

Slices 4 to 10 are built, linted (`src/lint.py`: 29 script files, 1,045 loc keys, 86 events, 0 errors) and copied to the PC, each file checked against the repo. **Not yet run in the game.** The test plan is in `TESTING.md`, under "Phase iii".

| Slice | Files |
|---|---|
| 4, Act I | `scripted_effects/umy_act1_effects.txt`, `events/umy_act1_events.txt`; the embassy, picker, P-11, the ties and the decisions changed in place |
| 5, Act II | `scripted_effects/umy_war_effects.txt`, `events/umy_war_events.txt`; `cb_umy_marinid_answer`, `umy_take_the_strait`; the treaty also follows Fās's war |
| 6-9, Act III | `laws/umy_two_shores_laws.txt`, `government_reforms/umy_reforms.txt`, `estate_privileges/umy_privileges.txt`, `bureaucracies/umy_bureaucracies.txt`, `building_types/umy_buildings.txt`, `disasters/umy_umara_remember.txt`, `scripted_effects/umy_act3_effects.txt`, `events/umy_act3_events.txt`, `events/umy_disaster_events.txt`; *Winter in Fās* and *Gifts for the Lords* in the decisions |
| 10, the situation | `situations/umy_umayyad_inheritance.txt`, `customizable_localization/umy_custom_loc.txt`, `customizable_localization/international_organizations.txt` (the vanilla file, with our union name added), `gui/panels/situation/umy_umayyad_inheritance.gui` |

### Where the build differs from this design

- **No situation actions yet.** The decisions stay the controls in every act. The generic-action format is long and untested here, so the actions wait until the panel is proven in game.
- **Three outcomes, not four.** *One Crown*, *Two Shores*, and *The Map Back on the Wall* only if the scheming country is gone. A scheme set aside (stage 0) keeps the panel, so it can be taken up again. *The Shores Parted* is left out: a lost union restarts Act I, as built in slice 3.
- **No plague window.** No trigger for an outbreak in Morocco could be confirmed in the files.
- **The Ghuzāt's horse are a privilege's modifiers** (light-cavalry power, levies), not private regiments. `add_estate_private_regiment` exists, but which unit types it takes is unverified. The families, the shaykh, the office, the ribāṭ and the danger are built as designed.
- **Our nobles' envy is three tiered modifiers** (one or two rights, three or four, five), not one scaled modifier.
- **Concord isn't coupled to Morocco's opinion.** Union votes weigh each member by its share of power, so al-Andalus carries its own laws. Concord's friction comes from the setbacks and from our nobles.
- **The Dīwān al-ʿUdwatayn's modifiers sit on us.** Whether a modifier on us can reach Morocco's locations is still to verify (§10, item 10); its Concord bonus works either way.
- **Fās's allies are read, not made.** The war waits for Morocco to have anyone it can call. Putting Morocco into the Grand Alliance by script is not built (§10, item 8).
- **The Second Capital** (`umy_post.3`) no longer fires; the Two Courts (stage 2) and *Winter in Fās* replace it.

### Ideas from testing (for later)

- **An opening event for the situation** (Trent, 5 December): Paradox usually starts a situation with an event that announces it and explains its mechanics. Ours starts silently from the decision or the pulse; it should get one, written as a briefing on the three acts and the tracks.
- **Nested tooltips in the panel** (Trent, 5 December): the panel should explain as well as report. Every term it uses (the case, Fās's resolve, the court's talk, *kin* and the other standings, Concord, the rights, the grievance, each watcher's mood) gets a hover tooltip saying what it means, what moves it and what it unlocks, the way vanilla's game concepts nest. The situation becomes the place to look things up.

