# The Umayyad Inheritance: phase iii design, draft 1

Draft 1, 4 December 2026. This is the design for phase iii. It builds on DESIGN.md (the built mod, slices 1–3) and follows its §19: the principles, the review, the levers and Trent's answers D17–D19. Every engine claim here comes from the 1.4.9 files or `docs/effects.log`; anything not yet tested in game is marked **to verify**.

Phase iii turns the mod into one situation that runs about seventy years, from *Take Down the Map* (1470s) to *One Crown* or *Two Shores* (around the 1530s). It has three acts:

| Act | What it is | Rough length | Built so far |
|---|---|---|---|
| **I. The Case** | Pre-Union. We build the claim; Fās hardens, plans and turns. | 5–20 years | built; reworked here (§2) |
| **II. The Sword** | War, if it comes. Either side can start it. | 1–5 years | our war built; Fās's war new (§3) |
| **III. The Two Shores** | Integration: the union's 50-year ladder, from the oath to one crown. | 50+ years | four events built; the rest new (§4–§7) |

---

## 1. The tracks

The tracks the panel shows. State stays on al-Andalus (D13); the situation mirrors it.

| Track | Act | Range | What it means | Built? |
|---|---|---|---|---|
| **The case for one crown** (`umy_legitimacy`) | I | 0–100 | Our claim. | yes |
| **The resolve of Fās** (`umy_resolve`) | I | 0–100 | Fās's will to refuse. **Now also rises on its own** (§2.1). | yes, reworked |
| **The court's talk** (`umy_heat`) | I, II | 0–100 | How openly we scheme; drives Cairo and Constantinople. | yes |
| **Fās's standing toward us** (`umy_standing`) | I | kin · wary · cold · hostile | The ally turning (§2.2). | new |
| **Concord** (`umy_concord`) | III | 0–100 | How settled the Maghrib is under the one crown. Drives Morocco's mood toward us, and with it the votes on the union's laws (to verify); also how strong the reform is, and which setbacks can fire. | new |
| **The rights of the umarāʾ** (`umy_umara_rights`) | III | 0–5 rights | The Compact of the Maghrib (§5.1): how much the crown has promised the Moroccan nobility. More rights mean more loyalty in Morocco, less control, and more envy among our own nobles (§5.3). Shown as a ladder, not a bar. | new |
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

### 5.1 The umarāʾ who stay: the Compact of the Maghrib

**The problem (Trent, 4 December).** Morocco is the junior partner, and its AI runs its court. We don't control its estates or its privileges, and we never see its estate screen. A right granted there would be invisible to us, and Morocco's AI could take it away. Vanilla gives a senior partner only two levers over a junior: enforcing religion and enforcing culture (`union_enforcements.txt`), and nothing over its estates.

**The answer: the rights live in a compact that we hold**, not in Morocco's privilege list. It is the *ʿahd*, the Compact of the Maghrib: what the crown has promised the lords of the other shore. Each right is:

| Part | Where | Why |
|---|---|---|
| **The decision** | an action in the situation panel (*Grant a Right*, *Revoke a Right*) | We choose; nothing depends on Morocco's AI. |
| **The record** | the rights ladder in the panel, five pips | We see what we've promised. |
| **Its effect on Morocco** | a country modifier on Morocco, put on by our event (more noble power and satisfaction in Morocco, less crown power, less tax) | A modifier can't be revoked by Morocco's AI the way a privilege can. Morocco's lords feel it in Morocco's own court. |
| **Its cost to us** | gold, Concord's ceiling, and **our own nobles' envy** (§5.3) | The player pays where the player can see. |

The rights themselves, with what each one does on each side:

| # | Right | Its stage | On Morocco (modifier) | On us |
|---|---|---|---|---|
| 1 | **The Amān of the Banū Marīn**: the deposed house keeps its estates | 1 | the nobles' satisfaction up | pretender risk falls; a pension in gold |
| 2 | **Iqṭāʿ in the Gharb**: land grants on the Atlantic plain | 2 | noble power up, tax down | less income from the union's partner (to verify: what reaches us from Morocco at all) |
| 3 | **Seats in the makhzan**: the qāʾids run the provinces | 3 | noble power up, crown power down | Concord gains less from our offices |
| 4 | **The guich**: tribes given land for service | 3–4 | the tribes' power and satisfaction up | Morocco's levies grow, and they answer the lords before the crown |
| 5 | **Their own tribunal**: the nobles judge their own | 5 | the most loyal they will ever be | **blocks One Crown** unless revoked (§7) |

Each right raises Concord when granted and keeps it up month by month. **Revoking one** is always possible: Concord −10 and pretender risk +10, a chance of **the Revolt of the Umarāʾ** (§6), and the revolt is certain if two rights go within five years.

**Morocco's AI still runs its own court**, and that is useful. What it does there is a signal, not a lever. The situation reads Morocco's noble and tribal satisfaction each month, and it feeds Concord: a Moroccan court content on its own helps, one in turmoil hurts.

**Optional flavour:** each right can also show in Morocco's estate screen as a privilege that can't be revoked (`can_revoke = { always = no }`), for anyone who looks. The modifier does the real work. To verify whether a scripted grant on the AI's estate sticks.

### 5.3 The envy of Ishbīliya: what it does to our nobles

For over a century al-Andalus has cut down its umarāʾ and its tribes. Every right the crown gives the lords of Fās is a right our own lords lost. So the Moroccan nobility reaches our court **as pressure on our own nobles**, not as Moroccan estate power (Trent's rule holds):

- **A standing modifier on us, *The Lords of Fās Hold What We Lost***, whose size scales with the number of rights granted: our nobles' satisfaction falls, and their wish for privileges of their own rises.
- **Parity events.** At the second and the fourth right, our nobles ask for the same. The options:
  - grant them a matching privilege (a real one on our nobles estate, from vanilla or the mod). That undoes part of a century's work: noble power comes back in our court;
  - refuse, and their satisfaction drops sharply, with a chance of unrest;
  - **buy them across the Strait**: give our own umarāʾ iqṭāʿ in Morocco. Our nobles are satisfied, but Concord falls and a Moroccan right is worth less, because the Maghrib's land went to Andalusī lords.
- **Whose lords get the Maghrib?** The last option is the hard choice running through all of Act III: land and office in Morocco go either to Moroccan lords (Concord, Morocco's loyalty) or to our own (our nobles' loyalty, a lower Concord). Each stage's question can carry a version of it.
- **The Ghuzāt** stay the one channel through which Moroccan nobles enter our realm in person (§5.2), and they enter as our nobles' private regiments, under our estate.

**The trade, from both sides:** buying the Maghrib's loyalty reawakens our own aristocracy. Refusing keeps our crown strong, and leaves Morocco restless.

### 5.2 The umarāʾ who come: the Ghuzāt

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

**The danger.** The more privileges, the stronger the corps, and the likelier *The Shaykh's Bid*: at a succession, a regency or a lost war, he backs a side. The way out is Muḥammad V's: **abolish the office**. That ends the corps and the risk, and costs Concord −15 and the anger of Morocco's lords (a free right revoked, §5.1).

---

## 6. The setbacks

Each one costs time on the ladder (the stage's reward waits), Concord, or both. Low Concord makes them likelier.

| Setback | Opens at | Fires when | What it does | How it ends |
|---|---|---|---|---|
| **A Marīnid pretender** | 1 | pretender risk (built) | built | built |
| **A Naṣrid pretender in Fās** | 1 | A-4 took place in Act I | a cousin of our own house claims the joint throne at a succession | killed, bought or pardoned |
| **The Umarāʾ of Ishbīliya** | 2 | winters in Fās | our own court asks for the Emperor back | give way, or face them down |
| **The Revolt of the Umarāʾ** | 3 | rights revoked, or Concord < 25 | **a disaster** on the Aragonese Union model: noble rebels in Morocco, our legitimacy bleeding, monthly events | rebels beaten, or rights restored |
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
  - *Grant a Right* and *Revoke a Right*;
  - *Fund the Ghuzāt*;
  - *Send Gifts to the Lords of the Maghrib* (Concord for gold).
- **The union's name** (DESIGN §18): the custom localization `union_name`, keyed on the union holding our target, the first entry in the list. Candidates: *the Union of the Two Shores*, *Mamlakat al-ʿUdwatayn*.

---

## 10. To verify

1. Whether the junior partner's votes on union laws follow its opinion of us (and so whether Concord can drive them through an opinion modifier).
2. A country modifier put on Morocco by our event, and whether it shows in Morocco's estate figures as intended. Optional: whether a scripted, unrevokable privilege on Morocco's estate sticks under its AI.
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

---

## 12. Questions for Trent (round 5)

| # | Question | Options | Claude's lean |
|---|---|---|---|
| **D21** | The Act III tracks | (a) Concord plus the rights ladder, as above; (b) also a cost track (the burden), shown apart | **(a)**: the gold and upkeep show the cost without another number. |
| **D22** | What Fās's war is for | (a) the four Strait towns (Algeciras, Gibraltar, Tarifa, Ronda); (b) those, plus reparations and a hostage | **(a)**: the Marīnids' old foothold, simple to read on the map. |
| **D23** | After One Crown | (a) the Moroccan nobles join our nobles estate (the influx reaches the court); (b) they stay out, held to the Ghuzāt | **(a)**, as the price and the prize of unifying, with one last event to set the terms. |
| **D24** | Beyond the ladder | (a) Act IV, Tūnis, in the same situation; (b) the New Córdoba coda; (c) both; (d) neither, for now | **(c)**, but designed after Act III is built. |
| **D25** | The union's name | *the Union of the Two Shores*, *Mamlakat al-ʿUdwatayn*, or another | Trent's choice. |
