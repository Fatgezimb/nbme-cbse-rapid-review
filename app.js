/* NBME / CBSE Rapid Review — local-only, no external dependencies. */

const C = (id, system, title, priority, tags, core, clues, mechanism, comparison, trap, hook, related) => ({ id, system, title, priority, tags, core, clues, mechanism, comparison, trap, hook, related });
const flow = value => `<div class="mini-flow">${value}</div>`;
const table = (heads, rows) => `<div class="table-wrap"><table class="mini-table"><tr>${heads.map(x => `<th>${x}</th>`).join("")}</tr>${rows.map(row => `<tr>${row.map(x => `<td>${x}</td>`).join("")}</tr>`).join("")}</table></div>`;

const cards = [
  C("biostats-core", "Biostats & PK", "Biostatistics: the 2×2 table and test traps", "high", ["formula","report","common"],
    "Start every diagnostic-test question by drawing disease +/− across the columns and test +/− down the rows.",
    "Screening → sensitivity; confirmation → specificity. Prevalence changes PPV/NPV, not sensitivity/specificity. A confidence interval crossing 1 (ratios) or 0 (differences) is not significant.",
    "Sensitivity = TP/(TP+FN); specificity = TN/(TN+FP); PPV = TP/(TP+FP); NPV = TN/(TN+FN). RR = risk exposed/risk unexposed. OR = ad/bc. ARR = control risk − treatment risk; NNT = 1/ARR.",
    table(["Design","Starts with","Main measure"], [["Cohort","Exposure","Incidence, RR"],["Case-control","Disease","Odds ratio"],["Cross-sectional","One time point","Prevalence"],["RCT","Assigned intervention","Causality / efficacy"]]),
    "A highly sensitive test is useful when negative (SnNout); a highly specific test is useful when positive (SpPin). A low p-value does not measure clinical importance.",
    "Sensitive catches disease; specific clears the healthy.", "Study design · Trial analysis · Incidence vs prevalence"),

  C("trial-analysis", "Biostats & PK", "Trials: intention-to-treat, noncompliance, and bias", "critical", ["report","common"],
    "Analyze randomized participants in their assigned groups (intention-to-treat), even if they cross over or stop treatment.",
    "March misses clustered around interventional design and handling noncompliance. NBME often asks which analysis retains randomization and measures real-world effectiveness.",
    "Randomization balances confounders; allocation concealment prevents selection bias; blinding limits measurement/performance bias; ITT preserves baseline comparability.",
    table(["Approach","Answers","Main limitation"], [["Intention-to-treat","Effectiveness of assignment","May dilute efficacy toward null"],["Per-protocol","Efficacy among adherent patients","Selection bias; breaks randomization"]]),
    "Loss to follow-up is attrition bias; preferential memory is recall bias; systematic outcome measurement differences are observer/detection bias.",
    "Once randomized, always analyzed where assigned.", "Biostatistics · Ethics · Confounding"),

  C("pharmacokinetics", "Biostats & PK", "Pharmacokinetics: formulas, loading, and steady state", "high", ["formula","drug","common"],
    "Loading dose depends on Vd; maintenance dose depends on clearance. About 97% of steady state is reached after 5 half-lives.",
    "Large Vd suggests tissue sequestration/lipophilicity. Low albumin increases free fraction of highly protein-bound drugs. First-order eliminates a constant fraction; zero-order a constant amount.",
    flow("Loading dose = target Cp × Vd / F<br>Maintenance rate = target Cp × clearance / F<br>t½ = 0.693 × Vd / clearance<br>Clearance = elimination rate / plasma concentration"),
    table(["Kinetics","Elimination","Classic examples"], [["First-order","Constant fraction/time","Most drugs"],["Zero-order","Constant amount/time","Phenytoin, ethanol, high-dose aspirin"]]),
    "A loading dose does not shorten half-life; it reaches the target concentration sooner.",
    "Volume loads; clearance maintains; five halves nearly fills.", "Enzyme kinetics · Protein binding · Renal clearance"),

  C("enzyme-kinetics", "Biostats & PK", "Km / Vmax: competitive vs noncompetitive", "high", ["formula","diagram","common"],
    "Competitive inhibition raises apparent Km with unchanged Vmax; pure noncompetitive inhibition lowers Vmax with unchanged Km.",
    "More substrate overcomes competitive inhibition. On Lineweaver-Burk, competitive lines meet at the y-axis; noncompetitive lines meet at the x-axis.",
    flow("v = Vmax[S] / (Km + [S])<br>Km = [S] at ½Vmax → lower Km means higher affinity<br>Competitive: Km ↑, Vmax ↔<br>Noncompetitive: Km ↔, Vmax ↓"),
    table(["Inhibitor","Binding","More substrate?"], [["Competitive","Active site, free enzyme","Overcomes"],["Noncompetitive","Allosteric, E or ES","Does not restore Vmax"],["Uncompetitive","ES only","Km ↓ and Vmax ↓"]]),
    "Potency is not Vmax. Lower Km means greater enzyme affinity; lower EC50 means greater drug potency.",
    "Competitive shifts right; noncompetitive cuts the ceiling.", "Pharmacokinetics · Dose-response curves"),

  C("nutrition-calories", "GI & Nutrition", "Calories, malnutrition, and refeeding", "high", ["formula","report","common"],
    "Carbohydrate 4 kcal/g, protein 4, alcohol 7, fat 9. Starvation depletes total-body phosphate even when serum phosphate initially looks normal.",
    "Refeeding → insulin surge → phosphate, K+, Mg2+ enter cells → arrhythmia, weakness, respiratory failure. Kwashiorkor has edema/fatty liver; marasmus is total calorie wasting without edema.",
    "Insulin activates cellular uptake and ATP generation, rapidly consuming phosphate. Protein deficiency lowers albumin and apolipoprotein synthesis.",
    table(["","Marasmus","Kwashiorkor"], [["Deficit","Total calories","Protein > calories"],["Edema","No","Yes"],["Liver","Usually no fatty change","Fatty liver"]]),
    "Give thiamine before or with glucose in severe malnutrition/alcohol use; monitor and replete phosphate during refeeding.",
    "4-4-7-9; refeeding drives phosphate inside.", "Vitamins · Alcohol metabolism · Electrolytes"),

  C("receptors", "Pharmacology", "Receptors: Gs, Gi, Gq, channels, and steroid receptors", "high", ["drug","common"],
    "Gs raises cAMP; Gi lowers cAMP; Gq raises IP3/DAG and intracellular Ca2+. Steroid, thyroid, and vitamin D receptors alter nuclear transcription.",
    "Gs: β1/β2, D1, H2, V2. Gi: α2, M2, D2. Gq: α1, M1/M3, H1, V1. Receptor tyrosine kinase: insulin, IGF-1, FGF, PDGF, EGF.",
    flow("Gs → adenylyl cyclase ↑ → cAMP ↑ → PKA<br>Gi → adenylyl cyclase ↓ → cAMP ↓<br>Gq → PLC → IP3 (Ca²⁺) + DAG (PKC)<br>JAK/STAT → cytokines, GH, prolactin, EPO, TPO"),
    "Ligand-gated ion channels act in milliseconds; GPCRs in seconds; kinase-linked receptors in minutes-hours; intracellular receptors in hours-days.",
    "Insulin uses receptor tyrosine kinase, not JAK/STAT. GH and prolactin use JAK/STAT.",
    "Q squeezes: α1, M1, M3, H1, V1 contract or secrete.", "Autonomic drugs · Endocrine feedback · Second messengers"),

  C("acid-base", "Renal & Acid-Base", "Acid-base: arrows, compensation, and mixed disorders", "critical", ["formula","diagram","report","common"],
    "Name the primary disorder from pH and the variable moving with it; then calculate expected compensation. Compensation never overshoots to the opposite pH.",
    "Winter: expected PCO2 = 1.5(HCO3−)+8 ±2. AG = Na−(Cl+HCO3). Correct the normal AG upward by ~2.5 per 1 g/dL albumin below 4.",
    flow("Metabolic acidosis: HCO₃⁻ ↓ → PCO₂ ↓<br>Metabolic alkalosis: HCO₃⁻ ↑ → PCO₂ ↑<br>Respiratory acidosis: PCO₂ ↑ → HCO₃⁻ ↑<br>Respiratory alkalosis: PCO₂ ↓ → HCO₃⁻ ↓"),
    table(["Respiratory change","Acute HCO3−","Chronic HCO3−"], [["Acidosis, PCO2 +10","+1","+3.5 to 4"],["Alkalosis, PCO2 −10","−2","−4 to 5"]]),
    "Normal pH does not exclude disease. In AG acidosis, ΔAG > ΔHCO3 suggests concurrent metabolic alkalosis; the reverse suggests normal-gap acidosis.",
    "ROME: respiratory opposite, metabolic equal—then calculate.", "RTA · Diuretics · Toxic alcohols · Shock"),

  C("diabetes-drugs", "Endocrine & Repro", "Diabetes drugs: mechanism-to-adverse-effect map", "critical", ["drug","report","common"],
    "Match target to adverse effect: insulin secretagogues cause hypoglycemia; SGLT2 blockade causes glycosuria; GLP-1 drugs slow gastric emptying and reduce appetite.",
    "Metformin lowers hepatic gluconeogenesis. Sulfonylureas/meglitinides close β-cell KATP. GLP-1 agonists and DPP-4 inhibitors use incretin signaling. TZDs activate PPAR-γ; SGLT2 inhibitors waste glucose in urine.",
    table(["Class + names","Core effect","Signature concern"], [["Metformin","↓ gluconeogenesis; ↑ sensitivity","GI, B12 deficiency; lactic acidosis risk in severe hypoxia/renal failure"],["Sulfonylureas: glipizide, glyburide, glimepiride","Close KATP → insulin release","Hypoglycemia, weight gain"],["Meglitinides: repaglinide, nateglinide","Short meal-time secretagogue","Hypoglycemia"],["GLP-1 agonists: semaglutide, liraglutide, exenatide","↑ glucose-dependent insulin; ↓ glucagon; slow stomach","GI effects; gallbladder/pancreatitis concern"],["DPP-4 inhibitors: sitagliptin, linagliptin","Preserve endogenous incretins","Pancreatitis; severe joint pain; HF signal with saxagliptin"],["SGLT2 inhibitors: empagliflozin, dapagliflozin, canagliflozin","Block proximal SGLT2 → glycosuria","Genital infections, volume loss, euglycemic DKA"],["TZDs: pioglitazone, rosiglitazone","PPAR-γ → ↑ adiponectin/sensitivity","Edema, HF worsening, fractures, weight gain"],["Acarbose/miglitol","Block intestinal α-glucosidase","Flatulence/diarrhea; treat hypo with glucose"]]),
    "Insulin, sulfonylureas, and meglitinides can cause hypoglycemia alone. GLP-1/DPP-4 actions are glucose-dependent; metformin, SGLT2 inhibitors, TZDs, and acarbose rarely cause hypoglycemia alone.",
    "SGLT2 inhibitors can produce ketoacidosis with modest glucose. Avoid TZDs in symptomatic heart failure.",
    "Sulfonylureas squeeze insulin; SGLT2 spills sugar; GLP-1 slows stomach; TZD swells.", "Insulin types · DKA/HHS · Hypoglycemia · Adrenal counter-regulation"),

  C("hpg-axis", "Endocrine & Repro", "FSH–LH–GnRH axis: ovaries, testes, and feedback", "critical", ["diagram","report","common"],
    "GnRH drives FSH/LH. Testes: FSH → Sertoli → inhibin B/ABP; LH → Leydig → testosterone. Ovaries: LH makes theca androgen; FSH drives granulosa aromatase.",
    "Primary gonadal failure: sex steroids ↓, FSH/LH ↑. Central failure: sex steroids ↓, FSH/LH low or inappropriately normal. Inhibin selectively suppresses FSH.",
    flow("Pulsatile GnRH → FSH + LH<br>Male: LH → Leydig → testosterone; FSH → Sertoli → ABP + inhibin B + sperm<br>Female: LH → theca androgen → granulosa aromatase (FSH) → estrogen"),
    "Kallmann: low GnRH + anosmia → low FSH/LH. Turner: streak ovaries → high FSH/LH. Androgen insensitivity: XY, testes, high testosterone, absent uterus from AMH.",
    "Continuous GnRH agonist suppresses the axis after an initial flare; pulsatile GnRH stimulates it.",
    "LH makes androgen; FSH helps finish the product.", "Amenorrhea · CAH · Leuprolide · Infertility"),

  C("amenorrhea", "Endocrine & Repro", "Amenorrhea: compact decision flow", "critical", ["diagram","report","common"],
    "First rule out pregnancy. Then use TSH, prolactin, and FSH to locate the problem.",
    "Galactorrhea/headache/visual change → prolactin/pituitary. Hot flashes and vaginal dryness with high FSH → ovarian insufficiency. Exercise, low weight, stress with low-normal FSH → hypothalamic.",
    flow("Amenorrhea → β-hCG first<br>├─ positive → pregnancy pathway<br>└─ negative → TSH + prolactin<br>&nbsp;&nbsp;&nbsp;├─ abnormal → treat/evaluate cause<br>&nbsp;&nbsp;&nbsp;└─ normal → FSH<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;├─ high → primary ovarian failure<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└─ low/normal → hypothalamus/pituitary"),
    "PCOS usually has hyperandrogenism, chronic anovulation, and estrogen present; functional hypothalamic amenorrhea has low GnRH and low estrogen.",
    "A progesterone-withdrawal bleed means estrogen is present and the outflow tract works; it suggests chronic anovulation, not ovarian failure.",
    "Pregnancy first; prolactin/thyroid next; FSH localizes.", "HPG axis · Pituitary · PCOS · Müllerian anomalies"),

  C("meiosis-arrest", "Endocrine & Repro", "Oocyte meiosis arrest and follicle timing", "high", ["diagram","common"],
    "Primary oocytes arrest in prophase I before birth. The ovulated secondary oocyte arrests in metaphase II until fertilization.",
    "The LH surge completes meiosis I just before ovulation. Fertilization triggers completion of meiosis II and extrusion of the second polar body.",
    flow("Fetal life: oogonium → primary oocyte [PROPHASE I arrest]<br>LH surge: completes meiosis I → secondary oocyte + polar body<br>Ovulation: secondary oocyte [METAPHASE II arrest]<br>Fertilization: completes meiosis II → ovum"),
    "Spermatogenesis begins at puberty and produces four functional gametes; oogenesis begins before birth and produces one ovum plus polar bodies.",
    "The cell released at ovulation is a secondary oocyte—not an ovum—and has not finished meiosis II.",
    "Prophase before birth; metaphase until sperm.", "Nondisjunction · Fertilization · HPG axis"),

  C("repro-drugs", "Endocrine & Repro", "Leuprolide, clomiphene, PDE5 drugs, and oxybutynin", "critical", ["drug","diagram","common"],
    "Leuprolide is a GnRH agonist: pulsatile stimulates, continuous suppresses after flare. Clomiphene blocks estrogen feedback to raise FSH/LH and induce ovulation.",
    "PDE5 inhibitors preserve cGMP in corpus cavernosum. Oxybutynin is an M3 antagonist that relaxes detrusor for urge incontinence/overactive bladder.",
    flow("Sexual stimulation → parasympathetic NO → guanylyl cyclase → cGMP<br>→ smooth-muscle relaxation → arterial inflow + venous compression → erection<br>PDE5 breaks cGMP; sildenafil/tadalafil inhibit PDE5"),
    table(["Drug","Use","High-yield issue"], [["Leuprolide continuous","Prostate cancer, fibroids, endometriosis","Initial flare; hypogonadism"],["Clomiphene","Ovulation induction","Hot flashes, multiple gestation"],["PDE5 inhibitor","ED, PAH","Hypotension; never with nitrates"],["Oxybutynin","Urge incontinence","Dry, blurry, retention"]]),
    "PDE5 inhibitors require endogenous NO/sexual stimulation; they do not initiate erection. α-blockers, not oxybutynin, help BPH outlet obstruction.",
    "NO makes cGMP; PDE5 takes it away.", "Incontinence · HPG axis · Autonomic receptors"),

  C("pituitary-patterns", "Endocrine & Repro", "Pituitary patterns: prolactin, acromegaly, and water balance", "critical", ["report","common"],
    "A pituitary mass can cause hormone excess and stalk-effect hyperprolactinemia, then compress the optic chiasm to cause bitemporal hemianopia.",
    "Prolactinoma → galactorrhea, amenorrhea, low libido; dopamine agonist treats. Acromegaly → enlarged hands/jaw, glucose intolerance; screen IGF-1, confirm failure of GH suppression after oral glucose.",
    "Dopamine tonically inhibits prolactin; prolactin inhibits GnRH. ADH acts at V2 (Gs) to insert aquaporin-2; central DI responds to desmopressin, nephrogenic DI does not.",
    table(["Water disorder","Serum Na","Urine"], [["SIADH","Low, euvolemic","Inappropriately concentrated"],["Central DI","High","Dilute → concentrates with DDAVP"],["Nephrogenic DI","High","Stays dilute after DDAVP"]]),
    "A mild-moderate prolactin rise with a large nonfunctioning mass may be stalk effect; very high prolactin favors prolactinoma.",
    "Dopamine puts prolactin down; prolactin puts GnRH down.", "Amenorrhea · ADH · Visual pathways"),

  C("thyroid-drugs", "Endocrine & Repro", "Thyroid drugs and thyroid storm sequence", "high", ["drug","common"],
    "Methimazole blocks thyroid peroxidase. PTU also blocks peripheral T4→T3 and is preferred in first trimester and thyroid storm.",
    "Thionamides: agranulocytosis. PTU: severe hepatotoxicity. Methimazole: teratogenicity (aplasia cutis, choanal/esophageal atresia). Levothyroxine is synthetic T4.",
    flow("Thyroid storm: β-blocker → thionamide → iodine ≥1 hour later → glucocorticoid<br>Iodine after synthesis blockade prevents iodine from becoming new hormone."),
    "Radioactive iodine ablates thyroid but is contraindicated in pregnancy. Iodide acutely blocks hormone release and organification but escapes over time.",
    "Giving iodide before a thionamide can provide substrate for new hormone synthesis.",
    "PTU blocks production and peripheral conversion.", "Thyroid anatomy · Graves · Pregnancy"),

  C("adrenal-cah", "Endocrine & Repro", "Congenital adrenal hyperplasia: 21, 11, and 17", "critical", ["diagram","report","common"],
    "All CAH lowers cortisol → ACTH rises → adrenal hyperplasia. Blood pressure and androgen direction identify the enzyme defect.",
    "21 deficiency: salt wasting, hypotension, hyperK, virilization. 11β deficiency: hypertension from DOC + virilization. 17α deficiency: hypertension + low sex steroids/sexual infantilism.",
    table(["Defect","BP/K+","Androgens","Marker"], [["21-hydroxylase","↓ BP, ↑ K","↑","17-hydroxyprogesterone ↑"],["11β-hydroxylase","↑ BP, ↓ K","↑","11-deoxycorticosterone ↑"],["17α-hydroxylase","↑ BP, ↓ K","↓","Corticosterone/DOC ↑"]]),
    "Primary adrenal insufficiency: ACTH high with hyperpigmentation/hyperK. Secondary: ACTH low, no hyperpigmentation, aldosterone mostly preserved.",
    "Both 11 and 17 cause hypertension; androgens separate them—high in 11, low in 17.",
    "11 and 17 raise pressure; 21 loses salt.", "Adrenal insufficiency · HPG axis · Ambiguous genitalia"),

  C("men-syndromes", "Endocrine & Repro", "MEN1, MEN2A, and MEN2B", "high", ["diagram","common","report"],
    "MEN1 is the 3 Ps; MEN2 syndromes are RET-driven medullary thyroid cancer plus pheochromocytoma.",
    "MEN1: parathyroid, pituitary, pancreatic endocrine tumors. MEN2A: medullary thyroid + pheo + parathyroid. MEN2B: medullary thyroid + pheo + mucosal neuromas/marfanoid habitus.",
    flow("MEN1 — MEN1 tumor suppressor (menin), AD<br>MEN2A — RET proto-oncogene, AD: MTC + pheo + parathyroid<br>MEN2B — RET proto-oncogene, AD: MTC + pheo + mucosal neuromas"),
    "MEN1 is tumor-suppressor loss (two-hit logic); MEN2 is an activating proto-oncogene mutation.",
    "Rule out/treat pheochromocytoma before thyroid surgery to avoid catecholamine crisis.",
    "2A adds parathyroid; 2B has bumps (neuromas).", "Cancer genes · Pheochromocytoma · Thyroid cancer"),

  C("repro-cancers", "Endocrine & Repro", "Breast, ovarian, endometrial, and prostate cancer clues", "critical", ["report","common"],
    "Unopposed estrogen drives endometrial hyperplasia/cancer; BRCA1/2 impair homologous recombination; prostate cancer classically creates osteoblastic bone metastases.",
    "Breast peau d’orange → dermal lymphatic obstruction; nipple eczema → Paget. Ovarian epithelial cancer → bloating/ascites, CA-125 monitoring. Prostate → hard irregular nodule, axial bone pain.",
    "ER/PR and HER2 guide breast therapy. Endometrioid endometrial cancer often follows PTEN/mismatch pathway; serous is p53-associated and estrogen-independent.",
    table(["Cancer","Association","Key test/marker use"], [["Breast","BRCA, prolonged estrogen","ER/PR/HER2 guide treatment"],["Ovarian epithelial","BRCA, nulliparity","CA-125 follow-up, not screening"],["Endometrial","Unopposed estrogen, obesity","Postmenopausal bleeding → biopsy"],["Prostate","Age, family history","PSA is not diagnostic alone"]]),
    "Tumor markers generally monitor disease; they do not replace tissue diagnosis. Prostate metastases are blastic, while many others are lytic.",
    "Breast to nodes, ovary to peritoneum, prostate builds bone.", "Cancer genes · Tumor markers · Reproductive anatomy"),

  C("pregnancy-patterns", "Endocrine & Repro", "Pregnancy, labor, puerperium, and newborn traps", "critical", ["report","common"],
    "Late-pregnancy bleeding: painful + tender/rigid uterus suggests abruption; painless suggests previa. Postpartum hemorrhage is most often uterine atony.",
    "Preeclampsia: new HTN after 20 weeks plus proteinuria or end-organ dysfunction. Magnesium prevents/treats seizures; severe disease requires delivery. Postpartum fever + uterine tenderness/foul lochia → endometritis.",
    "Pregnancy increases plasma volume more than RBC mass, GFR, minute ventilation, and hypercoagulability. Fetal circulation bypasses liver/lungs through ductus venosus, foramen ovale, and ductus arteriosus.",
    table(["Bleeding","Pain","Uterus / clue"], [["Placenta previa","Painless","Soft; no digital exam until located"],["Abruption","Painful","Tender/rigid; fetal distress"],["Uterine rupture","Sudden pain","Loss of fetal station"]]),
    "For atony: massage/oxytocin first; avoid methylergonovine in HTN and carboprost in asthma.",
    "Previa painless; abruption aches; atony is boggy.", "Reproductive anatomy · Drug contraindications · Neonatal circulation"),

  C("incontinence", "Endocrine & Repro", "Urinary incontinence: identify and treat", "high", ["drug","common"],
    "Stress leaks with pressure; urge has involuntary detrusor contraction; overflow has retention/high postvoid residual; functional is an access/cognition problem.",
    "Cough/sneeze → stress. Sudden urge/frequency → urge. Dribbling, weak stream, distended bladder → overflow. Normal tract but cannot reach toilet → functional.",
    table(["Type","First-line","Next options"], [["Stress","Pelvic floor training","Pessary/sling"],["Urge","Bladder training","Oxybutynin or β3 agonist"],["Overflow","Catheterize / relieve obstruction","α1 blocker for BPH"],["Functional","Scheduled toileting/access","Treat mobility/cognition barrier"]]),
    "Detrusor contracts via parasympathetic M3; internal neck/sphincter contracts via α1; external sphincter uses pudendal somatic control.",
    "Antimuscarinics can worsen retention, glaucoma, constipation, and confusion in older adults.",
    "Stress supports; urge trains/calms; overflow empties.", "Oxybutynin · Pelvic anatomy · Autonomics"),

  C("thyroid-anatomy", "Anatomy & Embryology", "Thyroid surgery: vessels and laryngeal nerves", "critical", ["report","common","diagram"],
    "Superior thyroid artery travels near the external superior laryngeal nerve; inferior thyroid artery crosses near the recurrent laryngeal nerve.",
    "External superior laryngeal injury → weak/high-pitch difficulty (cricothyroid). Recurrent laryngeal injury → hoarseness; bilateral injury can obstruct the airway.",
    flow("Superior thyroid artery ↔ external superior laryngeal nerve<br>Inferior thyroid artery ↔ recurrent laryngeal nerve<br>RLN: all intrinsic laryngeal muscles except cricothyroid + sensation below cords"),
    "Right recurrent nerve loops under subclavian artery; left loops under aortic arch near ligamentum arteriosum.",
    "Internal superior laryngeal supplies sensation above cords; external branch supplies cricothyroid motor.",
    "Superior artery—external nerve; inferior artery—recurrent nerve.", "Pharyngeal arches · Thyroid drugs · Mediastinal masses"),

  C("autonomic-agonists", "Pharmacology", "Dobutamine and albuterol: β1 vs β2", "high", ["drug","common"],
    "Dobutamine is mainly β1: contractility and cardiac output rise. Albuterol is short-acting β2: bronchodilation plus tremor, tachycardia, and hypokalemia.",
    "Dobutamine stress test or acute low-output systolic failure. Albuterol rescues acute bronchospasm; overuse signals poor asthma control.",
    "β1/β2 are Gs → cAMP. In heart, cAMP raises Ca2+ and inotropy; in smooth muscle, PKA inhibits MLCK. β2 activates Na/K ATPase, shifting K into cells.",
    "Dobutamine raises pulse/contractility and can provoke arrhythmia. Phenylephrine is α1 and raises afterload with reflex bradycardia.",
    "β2 agonists lower serum potassium by shifting it intracellularly; they do not remove total-body K.",
    "β1 beats; β2 breathes—and brings K inside.", "Receptors · Shock · Asthma"),

  C("cholinergic-drugs", "Pharmacology", "Cholinergic drugs and organophosphate rescue", "high", ["drug","common"],
    "Donepezil/neostigmine inhibit AChE; bethanechol/pilocarpine directly stimulate muscarinic receptors; pralidoxime reactivates AChE before aging.",
    "Donepezil: Alzheimer symptoms. Neostigmine: myasthenia/reversal. Bethanechol: retention/ileus. Pilocarpine: glaucoma/xerostomia. Organophosphate: wet signs + weakness/fasciculations.",
    flow("Organophosphate → irreversible AChE inhibition<br>Atropine → blocks muscarinic secretions/bradycardia<br>Pralidoxime → regenerates AChE + treats nicotinic weakness if early"),
    "Atropine does not reverse nicotinic paralysis; pralidoxime does. Physostigmine crosses BBB and may reverse severe central antimuscarinic toxicity in selected cases.",
    "Give atropine repeatedly until secretions dry; pupils are not the endpoint.",
    "Atropine dries; pralidoxime revives the enzyme.", "Autonomic receptors · Toxidromes · Myasthenia"),

  C("sedatives-ssri", "Pharmacology", "SSRIs, benzodiazepines, and barbiturates", "high", ["drug","common","report"],
    "SSRIs inhibit SERT. Benzodiazepines increase GABA-A channel-opening frequency; barbiturates increase duration.",
    "SSRI early GI/sexual effects; serotonin syndrome has agitation, clonus/hyperreflexia, fever. Benzos treat withdrawal/seizures; flumazenil can precipitate seizures. Barbiturates induce CYP450.",
    "GABA-A is a ligand-gated Cl− channel. SSRIs raise synaptic serotonin immediately, but downstream adaptation explains delayed response.",
    table(["","Benzodiazepines","Barbiturates"], [["GABA-A","Opening frequency ↑","Opening duration ↑"],["Safety","Ceiling without co-ingestants","More respiratory depression"],["Antidote","Flumazenil (selected)","Supportive"]]),
    "Serotonin syndrome has clonus/hyperreflexia and rapid onset; NMS has lead-pipe rigidity, hyporeflexia, and slower onset after dopamine blockade.",
    "Benzos frequent; barbs endure.", "Mood disorders · Substance withdrawal · Toxidromes"),

  C("toxidromes", "Pharmacology", "Overdose and toxidromes: rescue at a glance", "high", ["drug","common","report"],
    "Treat the patient first: airway, breathing, circulation, glucose, temperature, ECG. Then match pupil, skin, bowel, and neuromuscular clues.",
    "Opioid: pinpoint + respiratory depression → naloxone. Acetaminophen: hepatic injury → N-acetylcysteine. Salicylate: tinnitus + mixed respiratory alkalosis/AG acidosis → alkalinize. TCA: wide QRS → bicarbonate.",
    table(["Toxin","Clue","Key treatment"], [["Methanol/ethylene glycol","Vision / renal crystals + gaps","Fomepizole ± dialysis"],["CO","Headache, normal PaO2","100% oxygen"],["Cyanide","Lactic acidosis, smoke","Hydroxocobalamin"],["Iron","GI bleed, AG acidosis, shock","Deferoxamine"],["Lead","Neuropathy, basophilic stippling","Succimer/EDTA ± dimercaprol"]]),
    "Anticholinergic is dry/hot/retaining; sympathomimetic is sweaty, hypertensive, hyperthermic with active bowel sounds.",
    "Pulse oximetry can look normal in CO poisoning. A normal acetaminophen level drawn too early does not rule out toxicity.",
    "Pinpoint + slow breathing: naloxone now.", "Acid-base · Heavy metals · Cholinergic drugs"),

  C("antiparasitics", "Pharmacology", "Antihelminth and ectoparasite drug map", "high", ["drug","micro","common"],
    "Link each drug to the parasite's neuromuscular system or microtubules: albendazole blocks microtubules/glucose uptake; ivermectin opens glutamate-gated Cl− channels; praziquantel increases Ca2+ permeability; pyrantel persistently depolarizes.",
    "Scabies/lice: permethrin and treat contacts. Strongyloides/onchocerciasis: ivermectin. Neurocysticercosis/echinococcus: albendazole with condition-specific adjuncts. Most flukes/tapeworms: praziquantel. Pinworm: albendazole/mebendazole/pyrantel with repeat dosing and hygiene.",
    table(["Drug","MOA / names anchor","Signature trap or toxicity"], [["Albendazole/mebendazole","Block β-tubulin → ↓ glucose","Liver/marrow; avoid pregnancy; many worms"],["Ivermectin","Glutamate-gated Cl− → paralysis","Inflammatory/Mazzotti reaction; Strongyloides/oncho"],["Praziquantel","Ca2+ influx → paralysis","Most trematodes/cestodes; neuro/GI; not Fasciola"],["Pyrantel pamoate","Persistent depolarizing paralysis","Pinworm/hookworm; GI effects"],["Diethylcarbamazine","Immobilizes microfilariae","Filarial inflammation; Loa loa load matters"],["Permethrin","Prolongs parasite Na+ channel activation","Scabies/lice; household/contact control"]]),
    "Hookworms Ancylostoma and Necator penetrate skin → lung migration → swallowed adults attach to bowel → chronic blood loss and iron-deficiency anemia. Strongyloides autoinfects and can cause fatal hyperinfection after glucocorticoids.",
    "Fasciola hepatica is the major praziquantel exception—use triclabendazole. Before immunosuppression in an exposed patient, consider Strongyloides screening/treatment.",
    "Bendazole bends tubules; ivermectin lets chloride in; praziquantel pours calcium in.", "Eosinophilia · Iron deficiency · Parasite life cycles"),

  C("antivirals", "Pharmacology", "Acyclovir vs ganciclovir; BK and JC viruses", "high", ["drug","micro","common"],
    "Acyclovir is activated by viral thymidine kinase and targets HSV/VZV DNA polymerase. Ganciclovir is activated by CMV UL97 kinase and treats CMV.",
    "Acyclovir: crystal nephropathy/neurotoxicity; resistance via thymidine kinase or polymerase. Ganciclovir: myelosuppression; CMV resistance often UL97 mutation.",
    "Both are guanosine analogs that inhibit viral DNA synthesis. Foscarnet directly inhibits viral polymerase without phosphorylation but causes nephrotoxicity/electrolyte abnormalities.",
    "BK polyomavirus → transplant nephropathy/hemorrhagic cystitis. JC polyomavirus → PML with nonenhancing white-matter lesions and focal deficits in immunosuppression.",
    "BK is the kidney/transplant virus; JC is CNS/PML. Reducing immunosuppression is central for BK.",
    "BK breaks kidney; JC scrambles CNS.", "Transplant drugs · Viral structure · Immunodeficiency"),

  C("chemotherapy", "Pharmacology", "Chemotherapy: paclitaxel and signature toxicities", "high", ["drug","common"],
    "Paclitaxel hyperstabilizes microtubules and prevents depolymerization, arresting M phase. Vinca alkaloids prevent microtubule polymerization.",
    "Cyclophosphamide → hemorrhagic cystitis (mesna). Doxorubicin → cardiomyopathy (dexrazoxane). Bleomycin → pulmonary fibrosis. Cisplatin → nephro/oto/neurotoxicity. Methotrexate → folate blockade (leucovorin).",
    table(["Phase","Drugs"], [["S phase","Antimetabolites, topoisomerase inhibitors"],["M phase","Vinca alkaloids, taxanes"],["Cell-cycle nonspecific","Alkylators, platinum, anthracyclines"]]),
    "Bortezomib inhibits the 26S proteasome → toxic protein accumulation; used in multiple myeloma/mantle cell with neuropathy and zoster reactivation.",
    "Taxanes stabilize; vincas prevent assembly. Both disrupt mitosis in opposite microtubule directions.",
    "Taxol freezes the tracks; vinca prevents tracks.", "Cancer genes · Lymphoma · Drug toxicities"),

  C("transplant-drugs", "Pharmacology", "Calcineurin, mTOR, rituximab, and CD8 killing", "high", ["drug","micro","common"],
    "Cyclosporine/tacrolimus inhibit calcineurin → NFAT/IL-2 transcription falls. Sirolimus blocks mTOR response to IL-2. Rituximab targets CD20 B cells.",
    "Calcineurin inhibitors: nephrotoxicity, HTN, tremor; cyclosporine also gingival hyperplasia/hirsutism, tacrolimus diabetes. Sirolimus: pancytopenia, hyperlipidemia, poor healing but less nephrotoxic.",
    "CD8 cells recognize antigen on MHC I and induce apoptosis via perforin/granzyme or Fas-FasL. NK cells kill low-MHC-I cells and mediate ADCC via CD16.",
    table(["Drug","Target","Signature"], [["Cyclosporine","Cyclophilin→calcineurin","Gums + hair + kidneys"],["Tacrolimus","FKBP→calcineurin","Diabetes + kidneys + neurotoxicity"],["Sirolimus (rapamycin)","FKBP→mTOR","Myelosuppression, lipids, poor wound healing; less nephrotoxic"],["Mycophenolate","IMP dehydrogenase → ↓ guanine in lymphocytes","GI + marrow; teratogenic"],["Azathioprine","6-MP prodrug → ↓ purines","Marrow/liver; toxicity ↑ with allopurinol"],["Rituximab","CD20","HBV reactivation, PML risk"]]),
    "Sirolimus and tacrolimus both bind FKBP, but sirolimus blocks mTOR while tacrolimus blocks calcineurin.",
    "Calcineurin writes IL-2; mTOR responds to IL-2. Tacrolimus = transcription; sirolimus = signal response.", "GVHD · T-cell signaling · Bortezomib · Purine synthesis"),

  C("lipid-drugs", "Cardio & Pulm", "Lipid-lowering drugs", "critical", ["drug","report","common"],
    "Statins lower LDL most; fibrates lower triglycerides most. Ezetimibe blocks intestinal cholesterol uptake; PCSK9 inhibition increases LDL-receptor recycling.",
    "Statins inhibit HMG-CoA reductase → liver upregulates LDL receptors; myopathy/transaminases, teratogenic. Fibrates activate PPAR-α → lipoprotein lipase; gallstones/myopathy.",
    table(["Class","Main lipid","Key adverse effect"], [["Statin","LDL ↓↓↓","Myopathy, liver enzymes"],["Fibrate","TG ↓↓↓, HDL ↑","Gallstones, myopathy"],["Niacin","HDL ↑, TG ↓","Flushing, glucose, gout"],["Bile resin","LDL ↓","GI, drug/vitamin binding"],["Ezetimibe","LDL ↓","Transaminases"]]),
    "Severe triglycerides raise pancreatitis risk; LDL drives atherosclerotic risk.",
    "Gemfibrozil plus a statin markedly raises myopathy risk. Bile-acid resins can raise triglycerides.",
    "Statins strike LDL; fibrates fight triglycerides.", "Atherosclerosis · Pancreatitis · Dyslipidemia"),

  C("diuretics-ace", "Renal & Acid-Base", "Nephron drug map and ACE inhibitors", "critical", ["drug","diagram","report","common"],
    "Know the transporter, electrolyte pattern, and acid-base effect. ACE inhibitors dilate the efferent arteriole and can sharply lower GFR in bilateral renal artery stenosis.",
    "Loop: NKCC, hypocalcemia. Thiazide: NCC, hypercalcemia. K-sparing: ENaC/aldosterone, hyperK. Acetazolamide: proximal carbonic anhydrase, normal-gap acidosis.",
    flow("PCT: acetazolamide / SGLT2 inhibitors<br>TAL: loop → NKCC blocked → Ca²⁺/Mg²⁺ loss<br>DCT: thiazide → NCC blocked → Ca²⁺ retained<br>Collecting duct: amiloride (ENaC); spironolactone (aldosterone)<br>ACEi → Ang II ↓ → efferent dilation → GFR pressure ↓"),
    table(["Drug","K+","Acid-base","Classic issue"], [["Loop/thiazide","↓","Alkalosis","Ototoxic/gout vs glucose/lipids"],["K-sparing","↑","Acidosis","Gynecomastia with spirono"],["Acetazolamide","↓","Acidosis","Stones, paresthesias"]]),
    "Creatinine rise after ACEi in renal artery stenosis reflects loss of Ang II-mediated efferent constriction. ACEi are teratogenic and cause angioedema/hyperK.",
    "Loops lose calcium; thiazides tighten calcium; ACE opens efferent.", "RTA · Calcium stones · Heart failure"),

  C("shock", "Cardio & Pulm", "Shock hemodynamics", "critical", ["formula","diagram","report","common"],
    "Classify shock by cardiac output, SVR, filling pressure, and skin. Early septic shock is warm with low SVR and high/normal CO.",
    "Hypovolemic: flat neck veins. Cardiogenic: JVD + crackles. Obstructive: JVD with clear lungs in tamponade/PE; tension PTX adds absent breath sounds. Distributive: warm/bounding early.",
    table(["Shock","CO","SVR","PCWP"], [["Hypovolemic","↓","↑","↓"],["Cardiogenic","↓","↑","↑"],["Obstructive","↓","↑","Variable"],["Septic, early","↑","↓","↓/normal"],["Neurogenic","↓","↓","↓"]]),
    "MAP ≈ CO × SVR; CO = HR × SV. Oxygen delivery depends on CO and arterial oxygen content.",
    "PCWP estimates left atrial pressure, not systemic volume directly. Septic shock can become cold/low-output late.",
    "Warm shock means vessels are wide.", "JVP · Heart failure · Acid-base · Dobutamine"),

  C("cardiac-conduction", "Cardio & Pulm", "Conduction, AV blocks, and ECG intervals", "critical", ["diagram","report","common"],
    "Purkinje fibers conduct fastest; AV node conducts slowest and creates PR delay. Increasing block is read from P-to-QRS behavior.",
    "1°: PR >200 ms, every P conducts. Mobitz I: progressive PR lengthening then drop. Mobitz II: fixed PR with dropped QRS. 3°: P and QRS dissociated.",
    flow("SA node → atria → AV node [slowest] → His → bundles → Purkinje [fastest]<br>PR = atrial depolarization + AV delay<br>QRS = ventricular depolarization<br>QT = ventricular depolarization + repolarization"),
    table(["Block","Site","Risk"], [["Mobitz I","AV node","Often benign/transient"],["Mobitz II","His-Purkinje","Progresses; pacemaker"],["Third degree","Complete dissociation","Pacemaker"]]),
    "Dropped QRS after progressively longer PR is Wenckebach. Fixed PR around dropped beats indicates Mobitz II.",
    "Longer, longer, drop = Wenckebach; fixed then drop = Mobitz II.", "Antiarrhythmics · Syncope · Ischemia"),

  C("murmurs", "Cardio & Pulm", "Murmurs: timing, radiation, and maneuvers", "critical", ["diagram","common","report"],
    "Right-sided murmurs increase with inspiration. Handgrip raises afterload and increases MR/AR/VSD while decreasing HCM and usually AS.",
    "AS: crescendo-decrescendo RUSB → carotids, delayed pulse. MR: holosystolic apex → axilla. AR: early diastolic + wide pulse pressure. MS: opening snap + rumble. HCM: harsh LSB, no carotid radiation.",
    table(["Maneuver","Preload","HCM","MVP click"], [["Valsalva/stand","↓","Louder","Earlier"],["Squat/leg raise","↑","Softer","Later"],["Handgrip","Afterload ↑","Softer","MR/AR/VSD louder"]]),
    "Systolic stenosis is semilunar (AS/PS); systolic regurgitation is AV valves (MR/TR). Diastolic murmurs reverse this and are always pathologic.",
    "HCM gets louder when the ventricle is emptier; AS generally softens with Valsalva. Inspiration increases right-sided flow.",
    "Empty ventricle exaggerates HCM.", "HCM · JVP · Pressure-volume loops"),

  C("hcm-cardiomyopathy", "Cardio & Pulm", "Cardiomyopathies and HCM", "critical", ["report","common"],
    "HCM is usually AD sarcomere mutation causing asymmetric septal hypertrophy, diastolic dysfunction, and dynamic outflow obstruction.",
    "Young athlete syncope/sudden death; murmur louder standing/Valsalva. Dilated → eccentric dilation/systolic failure. Restrictive → stiff ventricles, biatrial enlargement, preserved EF early.",
    table(["Type","Function","Classic cause"], [["Dilated","Systolic, EF ↓","Alcohol, doxorubicin, viral, pregnancy"],["Hypertrophic","Diastolic, EF normal/↑","β-myosin/MYBPC3"],["Restrictive","Diastolic, EF preserved early","Amyloid, iron, sarcoid"]]),
    "Treat symptomatic HCM with β-blocker or non-DHP calcium-channel blocker; avoid dehydration and strong preload/afterload reduction.",
    "HCM is dynamic; fixed AS radiates to carotids and has delayed pulses. Physiologic athletic hypertrophy lacks myofiber disarray.",
    "HCM hates an empty chamber.", "Murmurs · Sarcomere · Sudden death"),

  C("heart-failure-jvp", "Cardio & Pulm", "Heart failure, JVP waves, and cor pulmonale", "critical", ["diagram","report","common"],
    "Left failure backs into lungs; right failure backs into systemic veins. Chronic lung disease can cause pulmonary HTN → RV hypertrophy/failure (cor pulmonale) with loud P2.",
    "HFrEF: reduced EF, S3, dilated ventricle. HFpEF: preserved EF, stiff ventricle, S4. Cor pulmonale: JVD, edema, RV heave, loud P2; chronic bronchitis can drive it.",
    flow("JVP: a = atrial contraction; c = tricuspid bulge; x = atrial relaxation<br>v = venous filling; y = ventricular filling<br>Absent a: AF · Cannon a: AV dissociation · Large v: TR"),
    "Tamponade: prominent x but blunted y. Constrictive pericarditis: prominent x and y with Kussmaul sign. TR: giant v waves.",
    "Loud P2 reflects pulmonary hypertension, not left-sided aortic closure. Cor pulmonale is RV disease caused by pulmonary pathology.",
    "Lungs squeeze the right heart; P2 gets loud.", "Shock · Murmurs · AV blocks"),

  C("pulmonary-patterns", "Cardio & Pulm", "Obstructive lung disease and respiratory patterns", "critical", ["report","common"],
    "Obstruction lowers FEV1/FVC; restriction preserves or raises it. DLCO separates emphysema (low) from asthma/chronic bronchitis (usually normal/high).",
    "Asthma: reversible wheeze/eosinophils. Emphysema: hyperinflation, low DLCO. Chronic bronchitis: productive cough, hypoxemia, cor pulmonale. Bronchiectasis: recurrent purulent infection/hemoptysis.",
    "V/Q mismatch is the most common hypoxemia mechanism and improves with oxygen; shunt responds poorly. Diffusion limitation improves with oxygen.",
    table(["Disease","FEV1/FVC","TLC","DLCO"], [["Emphysema","↓","↑","↓"],["Asthma","↓","↑/normal","Normal/↑"],["Fibrosis","Normal/↑","↓","↓"]]),
    "Widened A-a gradient occurs with V/Q mismatch, diffusion impairment, and shunt—not pure hypoventilation.",
    "Obstruction cannot get air out; restriction cannot get volume in.", "Albuterol · Cor pulmonale · Oxygen curve"),

  C("rta", "Renal & Acid-Base", "Renal tubular acidosis I, II, and IV", "critical", ["diagram","report","common"],
    "All cause normal-anion-gap metabolic acidosis. Potassium and urine pH localize the defect.",
    "Type I distal: cannot secrete H+, urine pH >5.5, low K, stones. Type II proximal: cannot reabsorb HCO3−, low K, urine eventually <5.5. Type IV: low aldosterone/action, high K.",
    table(["Type","Defect","K+","Urine pH","Classic"], [["I distal","H+ secretion","↓",">5.5","Stones, Sjögren, amphotericin"],["II proximal","HCO3− uptake","↓","<5.5 after steady state","Fanconi, acetazolamide"],["IV","Aldosterone ↓/resistance","↑","Usually <5.5","Diabetes, ACEi, K-sparing"]]),
    "Diarrhea also causes normal-gap acidosis but kidneys increase NH4+ → negative urine anion gap; RTA often has positive urine anion gap.",
    "Type IV is the only hyperkalemic RTA. Type II urine can become acidic after plasma bicarbonate falls.",
    "One cannot acidify; two loses bicarb; four holds potassium.", "Acid-base · Diuretics · Kidney stones"),

  C("nephritic-nephrotic", "Renal & Acid-Base", "Nephritic vs nephrotic: sediment and complement", "critical", ["report","common"],
    "Nephritic = inflamed glomerulus with hematuria/RBC casts, HTN, azotemia. Nephrotic = >3.5 g/day protein, edema, hypoalbuminemia, hyperlipidemia/lipid casts.",
    "Low complement: post-strep, MPGN, lupus. Normal complement: IgA, anti-GBM, ANCA. Nephrotic loses antithrombin III and immunoglobulins → thrombosis/infection.",
    table(["Pattern","Classic diseases","EM/IF clue"], [["Nephritic, low C","PSGN, lupus, MPGN","Humps / full house / tram-track"],["Nephritic, normal C","IgA, anti-GBM, ANCA","Mesangial / linear / pauci-immune"],["Nephrotic","MCD, FSGS, membranous, diabetic","Effacement; spikes; nodules"]]),
    "PSGN follows skin/pharynx after weeks; IgA occurs within days of URI. Goodpasture has linear IF and pulmonary hemorrhage.",
    "RBC casts localize bleeding to glomeruli; WBC casts suggest interstitial nephritis or pyelonephritis.",
    "Nephritic bleeds; nephrotic leaks protein and clots.", "Vasculitis · Complement · Renal pathology"),

  C("renal-injury", "Renal & Acid-Base", "AKI, interstitial nephritis, and urine clues", "critical", ["report","common"],
    "Prerenal kidneys avidly retain sodium; ATN cannot. Acute interstitial nephritis is a hypersensitivity pattern after drugs/infection.",
    "Prerenal: BUN/Cr >20, FeNa <1%, hyaline. ATN: muddy brown, FeNa >2%. AIN: fever/rash/eosinophilia, pyuria/WBC casts after β-lactams, NSAIDs, PPIs.",
    flow("FeNa = (Urine Na × Plasma Cr) / (Plasma Na × Urine Cr) × 100<br>FeUrea <35% supports prerenal physiology when diuretics confound FeNa."),
    "Pyelonephritis has fever/flank pain and WBC casts with bacteriuria. AIN may have sterile pyuria/eosinophils and drug timing.",
    "NSAID-associated AIN may lack fever-rash-eosinophilia. Urinary eosinophils are neither sensitive nor specific.",
    "Muddy brown = dead tubules; WBC casts = inflamed interstitium.", "Diuretics · Renal pathology · Drug reactions"),

  C("kidney-stones", "Renal & Acid-Base", "Kidney stones: shape, pH, and associations", "high", ["diagram","common"],
    "Urine pH and crystal shape narrow the stone. Calcium oxalate is most common; struvite/calcium phosphate favor alkaline urine; uric acid/cystine favor acidic.",
    "Ca oxalate: envelope/dumbbell, radiopaque, ethylene glycol/Crohn. Struvite: coffin lid/staghorn, urease+. Uric acid: rhomboid/rosette, radiolucent. Cystine: hexagons.",
    table(["Stone","Urine","Prevent/treat"], [["Calcium","Variable; radiopaque","Fluids, low Na, thiazide, citrate"],["Struvite","Alkaline","Remove + treat infection"],["Uric acid","Acidic","Alkalinize ± allopurinol"],["Cystine","Acidic","Fluids, alkalinize, tiopronin"]]),
    "Calcium phosphate occurs with distal RTA; oxalate rises with fat malabsorption because fatty acids bind calcium, freeing oxalate for absorption.",
    "Uric acid stones are radiolucent on plain film but visible on noncontrast CT.",
    "Coffins love base; diamonds and hexagons love acid.", "RTA · Crohn disease · Hyperparathyroidism"),

  C("adpkd", "Renal & Acid-Base", "ADPKD and renal cyst associations", "high", ["report","common"],
    "ADPKD causes bilateral renal cysts, HTN, hematuria, progressive failure, hepatic cysts, berry aneurysms, and mitral valve prolapse.",
    "Adult with family history, enlarged kidneys, early HTN; sudden severe headache suggests subarachnoid hemorrhage from berry aneurysm.",
    "PKD1 (chromosome 16) or PKD2 (chromosome 4) affects polycystin/primary-cilium signaling; autosomal dominant inheritance.",
    "ARPKD presents in childhood with enlarged kidneys and congenital hepatic fibrosis/portal HTN; acquired dialysis cysts raise RCC risk.",
    "Aneurysm screening is especially considered with personal/family aneurysm history or high-risk occupation—not automatically for every patient.",
    "Adult cystic kidneys travel with liver cysts and berry aneurysms.", "Inheritance · Subarachnoid hemorrhage · Hypertension"),

  C("oxygen-curve", "Cardio & Pulm", "Oxygen dissociation curve and anemia compensation", "high", ["diagram","formula","common"],
    "Right shift lowers affinity and unloads oxygen: ↑H+, CO2, temperature, and 2,3-BPG. Left shift does the opposite.",
    "Chronic anemia/high altitude increase 2,3-BPG → right shift. HbF, CO, alkalosis, hypothermia, and low 2,3-BPG shift left.",
    flow("RIGHT: CO₂, Acid, 2,3-DPG, Exercise, Temperature ↑<br>LEFT: HbF, CO, methemoglobin, alkalosis, hypothermia"),
    "CO poisoning lowers oxygen content and shifts remaining sites left; PaO2 can be normal. Methemoglobinemia gives chocolate blood and pulse-ox near 85%.",
    "Anemia lowers oxygen content but often leaves PaO2 and saturation normal. 2,3-BPG rise is compensation—not the mechanism of anemia of chronic disease.",
    "Right releases; left locks.", "AOCD · Pulmonary physiology · CO poisoning"),

  C("anemia-patterns", "Heme & Onc", "Anemia: iron studies, hemolysis, and thalassemia", "critical", ["report","common"],
    "Classify by MCV, then reticulocyte response. Hemolysis raises retics, LDH, indirect bilirubin and lowers haptoglobin.",
    "Iron deficiency: ferritin ↓, TIBC ↑. Anemia of chronic disease: hepcidin ↑, iron ↓, TIBC ↓, ferritin ↑. Extravascular hemolysis → splenomegaly; intravascular → hemoglobinuria.",
    table(["Microcytic cause","Ferritin","TIBC","Clue"], [["Iron deficiency","↓","↑","High RDW, pencil cells"],["Chronic disease","↑","↓","Inflammation/hepcidin"],["Thalassemia","Normal/↑","Normal","Target cells; RBC count preserved"],["Sideroblastic","↑","Normal","Ring sideroblasts, iron overload"]]),
    "β-thal major: severe after HbF falls, marrow expansion/crew-cut, HbA ↓/absent. α-thal deletion severity: 1 silent, 2 trait, 3 HbH, 4 hydrops.",
    "Thalassemia has marked microcytosis with relatively preserved RBC count; iron deficiency usually has high RDW and low ferritin.",
    "Ferritin falls in iron deficiency; rises behind hepcidin in inflammation.", "Oxygen curve · Heme synthesis · Hookworm"),

  C("coagulation-ttp", "Heme & Onc", "Coagulation, vWF disease, TTP, and DIC", "critical", ["report","common"],
    "Primary hemostasis is platelet plug; secondary is fibrin. TTP is severe ADAMTS13 deficiency → large vWF multimers → platelet-rich microthrombi.",
    "TTP: thrombocytopenia + microangiopathic hemolysis ± neuro, renal, fever; PT/PTT usually normal; treat urgent plasma exchange. vWD: mucosal bleeding, prolonged bleeding time ± PTT.",
    table(["Disorder","Platelets","PT/PTT","Clue"], [["ITP","↓","Normal/normal","Isolated platelets; large platelets"],["TTP","↓","Normal/normal","Schistocytes, ADAMTS13"],["DIC","↓","↑/↑","D-dimer ↑, fibrinogen ↓"],["Hemophilia","Normal","Normal/↑ PTT","Deep tissue/hemarthrosis"]]),
    "Mixing study corrects a factor deficiency but not an inhibitor. vWF stabilizes factor VIII, so PTT can be prolonged.",
    "Do not transfuse platelets routinely in TTP unless life-threatening bleeding; it can feed microthrombosis.",
    "TTP shreds cells with normal PT/PTT.", "Hemolysis · Endothelial injury · Platelet drugs"),

  C("heme-neoplasms", "Heme & Onc", "Leukemia, lymphoma, and JAK2 patterns", "critical", ["report","common"],
    "Use age, cell lineage, translocation, and smear clue. JAK2 is common in myeloproliferative neoplasms; tear-drop cells/dry tap suggest myelofibrosis.",
    "Follicular lymphoma: t(14;18) BCL2, painless nodes. Mantle: t(11;14) cyclin D1, older man. CML: t(9;22) BCR-ABL, low LAP. Multiple myeloma: CRAB + monoclonal spike.",
    table(["Entity","Genetic clue","Stem clue"], [["Follicular","BCL2 t(14;18)","Indolent waxing nodes"],["Mantle","Cyclin D1 t(11;14)","Lymphomatoid polyposis"],["Burkitt","MYC t(8;14)","Starry sky, jaw/abdomen"],["Myelofibrosis","JAK2","Tear drops, dry tap, massive spleen"]]),
    "Bortezomib treats myeloma and mantle. Acute leukemias have blasts; APL t(15;17) risks DIC and responds to ATRA/arsenic.",
    "t(11;14) is mantle; Ewing bone tumor is t(11;22). Do not swap them.",
    "18 follicular; 14 mantle; 22 Ewing.", "Chemotherapy · Cancer genes · Anemia"),

  C("cancer-genes-markers", "Heme & Onc", "Cancer genes and tumor markers", "high", ["report","common"],
    "Proto-oncogene activation needs one hit; tumor-suppressor loss generally needs two. Tumor markers usually monitor response/recurrence, not screen or diagnose alone.",
    "APC → FAP/colon; mismatch genes → Lynch; KRAS drives colon/pancreas/lung; p53 → Li-Fraumeni; RET → MEN2; BRCA → breast/ovary/prostate/pancreas; VHL → clear-cell RCC/hemangioblastoma.",
    table(["Marker","High-yield associations"], [["AFP","HCC, yolk sac, nonseminomatous germ cell"],["β-hCG","Choriocarcinoma, hydatidiform mole, some germ-cell"],["CEA","Colon/pancreas monitoring"],["CA 19-9","Pancreatic/biliary monitoring"],["CA-125","Epithelial ovarian monitoring"],["PSA","Prostate tissue marker; not cancer-specific"]]),
    "APC mutation is early in adenoma-carcinoma sequence; KRAS promotes growth; p53 loss supports malignant transformation. Lynch is microsatellite instability without polyposis.",
    "CA 19-9 does not screen the general population for pancreatic cancer; use markers in context.",
    "Genes explain risk; markers mostly track disease.", "MEN · Reproductive cancers · Colon cancer"),

  C("bone-tumors", "Heme & Onc", "Ewing sarcoma and bone lesion clues", "high", ["report","common"],
    "Ewing is a malignant small round blue-cell tumor with t(11;22), usually diaphyseal, producing onion-skin periosteal reaction.",
    "Child/adolescent with fever, localized pain/swelling, elevated inflammatory markers can mimic osteomyelitis. Osteosarcoma is metaphyseal, sunburst/Codman triangle.",
    table(["Lesion","Age/site","Image clue"], [["Ewing","Child; diaphysis","Onion skin"],["Osteosarcoma","Teen; metaphysis near knee","Sunburst/Codman"],["Giant cell","20–40; epiphysis","Soap bubble"],["Chondrosarcoma","Older; pelvis/axial","Rings and arcs"]]),
    "Ewing fusion EWSR1-FLI1 creates an abnormal transcription factor. Prostate metastases are osteoblastic; renal/thyroid/lung metastases often lytic.",
    "Fever does not exclude cancer; Ewing often resembles infection.",
    "Ewing: eleven-twenty-two, onion layers down the shaft.", "Cancer genes · Prostate cancer · MSK pain"),

  C("bacteria-map", "Microbiology", "Gram-positive / Gram-negative bacteria map", "high", ["micro","diagram","common"],
    "First split by Gram stain and shape, then catalase, coagulase, hemolysis, oxidase, lactose, and special growth clues.",
    "G+ cocci: Staph catalase+, Strep/Enterococcus catalase−. G− diplococci: Neisseria/Moraxella. G− rods: enterics, Pseudomonas, H. influenzae, others.",
    table(["Branch","Key organisms","Fast discriminator"], [["G+ cocci clusters","S. aureus, epidermidis, saprophyticus","Coagulase; novobiocin"],["G+ cocci chains","Strep, Enterococcus","Hemolysis; optochin/bacitracin"],["G+ rods","Bacillus, Clostridium, Listeria, Coryne","Spore/oxygen/motility"],["G− lactose+ rods","E coli, Klebsiella, Enterobacter","Pink MacConkey"],["G− non-lactose","Salmonella, Shigella, Pseudomonas","H2S/oxidase"]]),
    "Acid-fast Mycobacteria and wall-less Mycoplasma do not follow routine Gram logic. Intracellular organisms can stain poorly.",
    "Do not call all oxidase-positive G− rods Pseudomonas; use pigment, grape odor, non-lactose fermentation, and clinical setting.",
    "Stain → shape → one decisive test.", "Virulence · Antibiotics · Culture media"),

  C("bacterial-virulence", "Microbiology", "Bacterial virulence factors and toxin logic", "high", ["micro","report","common"],
    "Exotoxins are secreted proteins with specific targets; endotoxin is lipid A of Gram-negative LPS and triggers systemic innate inflammation.",
    "Capsules resist phagocytosis; IgA protease helps mucosal colonization; protein A binds Fc of IgG; M protein blocks opsonization; coagulase walls off S. aureus.",
    table(["Toxin","Target","Effect"], [["Diphtheria / Pseudomonas exotoxin A","EF-2","Protein synthesis stops"],["Cholera / ETEC LT","Gs locked on","cAMP ↑, watery diarrhea"],["Pertussis","Gi disabled","cAMP ↑"],["Shiga / EHEC","60S rRNA","Protein synthesis stops"],["Botulinum / tetanus","SNARE","Flaccid / spastic paralysis"]]),
    "LPS binds LBP then CD14/TLR4 on macrophages → NF-κB → TNF, IL-1, IL-6, tissue factor, NO.",
    "EHEC Shiga-like toxin can cause HUS; antibiotics may increase toxin release and are generally avoided in suspected EHEC.",
    "Endotoxin ignites; exotoxin targets.", "E. coli · Cytokines · Septic shock"),

  C("ecoli-neisseria", "Microbiology", "E. coli LPS and Neisseria Waterhouse–Friderichsen", "critical", ["micro","report","common"],
    "Gram-negative LPS activates TLR4/CD14 macrophage signaling; fulminant meningococcemia can cause DIC, shock, and bilateral adrenal hemorrhage.",
    "Meningococcus: fever, petechiae/purpura, meningitis, rapid shock. Waterhouse–Friderichsen → adrenal failure with refractory hypotension. Close contacts need prophylaxis.",
    "TLR4 → MyD88/TRIF → NF-κB/interferon pathways → TNF/IL-1/IL-6, endothelial activation, tissue factor, vasodilation, capillary leak.",
    "N. meningitidis ferments maltose and glucose; N. gonorrhoeae only glucose. Terminal complement deficiency predisposes recurrent Neisseria.",
    "Do not wait for meningismus if purpura and shock suggest meningococcemia; give immediate empiric therapy.",
    "Purpura + shock + adrenal bleed = meningococcus.", "Complement · Shock · LPS"),

  C("viruses-genetics", "Microbiology", "DNA/RNA viruses, reassortment, and influenza", "high", ["micro","diagram","common"],
    "Most DNA viruses replicate in the nucleus; poxvirus replicates in cytoplasm. Most RNA viruses replicate in cytoplasm; orthomyxovirus and retrovirus use the nucleus.",
    "Segmented RNA viruses can reassort. Influenza A antigenic shift = reassortment of segments in a co-infected host; drift = point mutation in HA/NA.",
    flow("Segmented = BOAR: Bunya, Orthomyxo, Arena, Reo<br>Negative-sense RNA generally carries RNA-dependent RNA polymerase<br>Positive-sense RNA genome can act as mRNA"),
    "Influenza A H1N2 notation names hemagglutinin and neuraminidase. Shift can cause pandemics; drift causes seasonal epidemics and affects A and B.",
    "Recombination and reassortment are not synonyms: reassortment swaps whole genome segments.",
    "A segmented virus can shuffle the deck.", "HIV · Parainfluenza · Viral antivirals"),

  C("hiv-drugs", "Microbiology", "HIV drug classes and stage-specific targets", "high", ["micro","drug","common"],
    "ART combines drugs from ≥2 active classes, commonly 2 NRTIs plus an integrase inhibitor. Know the life-cycle target and signature toxicity.",
    "NRTIs terminate DNA; NNRTIs allosterically inhibit reverse transcriptase; protease inhibitors prevent maturation; integrase inhibitors prevent genome integration; entry drugs block CCR5 or gp41.",
    table(["Class","Examples","Signature"], [["NRTI","Tenofovir, emtricitabine, abacavir","Mitochondrial effects; tenofovir kidney/bone; abacavir HLA-B*57:01"],["NNRTI","Efavirenz, rilpivirine","CYP interactions; rash/CNS"],["Protease inhibitor","Darunavir, atazanavir","Metabolic syndrome; jaundice with atazanavir"],["Integrase inhibitor","Dolutegravir, bictegravir","Cation chelation; weight gain"],["Entry","Maraviroc, enfuvirtide","CCR5 tropism / injection reaction"]]),
    "HIV gp120 binds CD4 then CCR5 (early macrophage-tropic) or CXCR4 (later T-cell-tropic); gp41 mediates fusion.",
    "Abacavir hypersensitivity is linked to HLA-B*57:01; do not rechallenge after a reaction.",
    "Nukes stop DNA, integrase stops insertion, protease stops maturation.", "Immunodeficiency · Opportunistic infection · Viral genetics"),

  C("fungi", "Microbiology", "Systemic fungi: morphology you can picture", "critical", ["micro","diagram","report","common"],
    "Dimorphic fungi are mold in the cold and yeast in tissue, except Coccidioides forms spherules in tissue.",
    "Blastomyces: broad-based budding, skin/bone/lung. Histoplasma: small intracellular yeast in macrophages, Ohio/Mississippi, bird/bat. Coccidioides: Southwest, spherules. Paracoccidioides: captain’s wheel.",
    table(["Fungus","Tissue form","Classic setting"], [["Blastomyces","Broad-based bud","Great Lakes; skin/bone"],["Histoplasma","Narrow buds in macrophages","Caves/birds; mediastinal nodes"],["Coccidioides","Spherules with endospores","Desert; erythema nodosum"],["Cryptococcus","Encapsulated narrow bud","AIDS meningitis; pigeon"],["Aspergillus","Septate acute-angle hyphae","Neutropenia; vessels"]]),
    "Mucor/Rhizopus has broad nonseptate right-angle hyphae, classically DKA, invading vessels/sinuses.",
    "Coccidioides is not a budding yeast in tissue. Histoplasma hides inside macrophages.",
    "Blasto broad; cocci spheres; histo hides.", "Granulomas · Immunodeficiency · Antifungals"),

  C("pelvic-infections", "Microbiology", "Pelvic inflammatory disease and reproductive infections", "high", ["micro","report","common"],
    "PID is usually polymicrobial ascending infection, commonly initiated by Chlamydia or gonorrhea; diagnose clinically and treat early to prevent infertility/ectopic pregnancy.",
    "Lower abdominal pain + cervical motion/uterine/adnexal tenderness. Fitz-Hugh–Curtis → RUQ pain/violin-string adhesions. Tubo-ovarian abscess can complicate severe disease.",
    "Inflammation/scarring of fallopian tubes impairs ovum transport. Candida causes vulvovaginitis but is not a typical cause of ascending PID; Trichomonas causes frothy malodorous vaginitis.",
    table(["Vaginitis","pH","Clue"], [["Candida","Normal ≤4.5","Pruritus, thick white, pseudohyphae"],["BV"," >4.5","Clue cells, fishy, no inflammation"],["Trichomonas",">4.5","Motile flagellates, strawberry cervix"]]),
    "A negative cervical NAAT does not exclude upper-tract PID. Pregnancy and severe illness lower the threshold for inpatient management.",
    "Cervical motion pain means treat the upper tract early.", "Reproductive anatomy · Infertility · Ectopic pregnancy"),

  C("croup", "Microbiology", "Parainfluenza and croup", "high", ["micro","common"],
    "Parainfluenza is the classic croup cause: barking cough, inspiratory stridor, hoarseness, and steeple sign.",
    "Age 6 months–3 years, prodromal URI, worse at night. Treat dexamethasone; add nebulized epinephrine for moderate/severe stridor.",
    "Subglottic inflammation narrows the airway. Parainfluenza is enveloped, negative-sense, nonsegmented RNA paramyxovirus.",
    "Epiglottitis: toxic, drooling, tripod, muffled voice—secure airway and avoid agitation. Bacterial tracheitis: toxic with high fever/purulent secretions.",
    "Croup is the syndrome; parainfluenza is the common cause. Thumbprint sign indicates epiglottitis.",
    "Bark + stridor + steeple = croup.", "RNA viruses · Pediatric airway · Epiglottitis"),

  C("cytokines", "Immunology", "Cytokines: source-to-action map", "critical", ["micro","diagram","common"],
    "Anchor cytokines to jobs: IL-1 fever, IL-2 T-cell growth, IL-4 IgE/Th2, IL-5 eosinophils/IgA, IL-6 acute phase, IL-8 neutrophil chemotaxis, IL-10 brake, IL-12 Th1, IFN-γ macrophage activation.",
    "TNF-α drives cachexia, endothelial activation, granuloma maintenance, septic shock. TNF-β (lymphotoxin) is made by lymphocytes and supports cytotoxic/inflammatory signaling.",
    table(["Cytokine","Source","Action"], [["IL-1","Macrophage","Fever, endothelium"],["IL-2","T cells","T-cell proliferation; Treg survival"],["IL-4","Th2","IgE, Th2"],["IL-5","Th2","Eosinophils, IgA"],["IL-12","Macrophage/DC","Th1, NK → IFN-γ"],["IFN-γ","Th1/NK","Macrophage activation, MHC"],["TGF-β","Treg/many","Immune suppression, fibrosis, IgA"]]),
    "Type I interferons IFN-α/β create antiviral state and increase MHC I. IFN-γ is type II and activates macrophages.",
    "Do not confuse IL-8 neutrophil chemotaxis with IL-5 eosinophils.",
    "12 calls 1; γ fires the macrophage.", "TB granuloma · LPS · Immunodeficiency"),

  C("tb-granuloma", "Immunology", "TB granuloma: macrophage–Th1 loop", "critical", ["micro","diagram","common"],
    "Macrophage IL-12 drives Th1/NK; IFN-γ activates macrophages; TNF maintains granuloma structure.",
    "IL-12 receptor deficiency → low IFN-γ and disseminated mycobacteria. IFN-γ receptor deficiency cannot respond. Anti-TNF therapy can reactivate latent TB.",
    flow("Macrophage ingests TB → IL-12 → Th1/NK<br>Th1/NK → IFN-γ → activated macrophage → epithelioid histiocytes / giant cells<br>TNF-α maintains granuloma"),
    "Caseating granulomas suggest TB/fungi; noncaseating suggest sarcoid, Crohn, beryllium, foreign body—but morphology is not perfectly specific.",
    "Anergic/immunosuppressed patients may not form robust granulomas or positive skin tests.",
    "IL-12 asks; IFN-γ activates; TNF walls it in.", "Cytokines · Mycobacteria · Anti-TNF drugs"),

  C("immunodeficiencies", "Immunology", "Immunodeficiencies: organism-pattern map", "critical", ["micro","report","common"],
    "Recurrent organism type localizes the defect: encapsulated bacteria → antibody/complement; viral/fungal/opportunistic → T cell; catalase+ deep infection → phagocytes.",
    "CGD: NADPH oxidase defect, catalase+ infections, abnormal DHR and negative NBT. Hyper-IgM: CD40L defect, no isotype switching, high IgM/low others. SCID: severe early infections, absent thymic shadow.",
    table(["Defect","Clue","Organisms"], [["Bruton","No mature B cells/tonsils","Encapsulated, enteroviruses, Giardia"],["DiGeorge","Absent thymus, low Ca","Viral/fungal; 22q11"],["CGD","Granulomas, DHR abnormal","S. aureus, Serratia, Burkholderia, Nocardia, Aspergillus"],["C5-9","Normal immune tests otherwise","Neisseria"],["IL-12/IFN-γ axis","Disseminated infection","Mycobacteria, Salmonella"]]),
    "NK-cell defects predispose herpesviruses. Leukocyte adhesion deficiency causes delayed cord separation, no pus, neutrophilia.",
    "NBT is negative in CGD because superoxide production is defective; DHR flow cytometry is the modern test.",
    "Capsules need antibodies; catalase needs oxidative burst.", "Cytokines · Complement · TLR4"),

  C("hypersensitivity", "Immunology", "Hypersensitivity I–IV, Arthus, and serum sickness", "high", ["micro","common"],
    "I = IgE immediate; II = antibody against fixed antigen/receptor; III = immune-complex deposition; IV = T-cell delayed.",
    "Arthus: local type III after antigen injection → painful edema/necrosis in hours. Serum sickness: systemic type III → fever, urticaria, arthralgia, proteinuria, low complement 1–2 weeks after foreign antigen/drug.",
    table(["Type","Effector","Examples"], [["I","IgE, mast cell","Anaphylaxis, asthma"],["II","IgG/IgM vs cell/receptor","AIHA, Goodpasture, Graves, MG"],["III","Immune complexes","SLE, PSGN, Arthus, serum sickness"],["IV","T cells","Contact dermatitis, TB test, type 1 DM"]]),
    "Type II receptor disease may stimulate (Graves) or block (myasthenia), not simply destroy cells.",
    "Arthus is local; serum sickness is systemic. Both consume complement.",
    "One allergy, two targets, three complexes, four T cells.", "Complement · Autoantibodies · Drug reactions"),

  C("autoantibodies", "Immunology", "Autoantibodies: fastest useful associations", "high", ["report","common"],
    "Use antibodies as probability-shifters in the right phenotype, not standalone diagnoses.",
    "Antihistone → drug-induced lupus; anti-dsDNA → lupus nephritis/activity; anti-Smith → SLE specific; anti-TPO → autoimmune thyroid; antimitochondrial → PBC; anti-Jo-1 → inflammatory myopathy/ILD.",
    table(["Antibody","Disease / clue"], [["c-ANCA / PR3","GPA: ENT-lung-kidney"],["p-ANCA / MPO","MPA, EGPA; also UC/PSC association"],["Anti-GBM","Goodpasture: lung + kidney"],["Anticentromere","Limited systemic sclerosis"],["Anti-Scl-70","Diffuse sclerosis/ILD"],["Anti-CCP","Rheumatoid arthritis, specific"]]),
    "Cryoglobulinemia can cause palpable purpura, arthralgia, neuropathy, low C4, and MPGN; mixed types are linked to hepatitis C.",
    "A positive antibody without the matching syndrome can mislead; interpret pretest probability.",
    "Mitochondria: PBC; histone: drug lupus; Jo-1: muscle + lung.", "Vasculitis · Thyroid · PBC"),

  C("vasculitis", "Immunology", "Vasculitis and livedo reticularis", "critical", ["report","common"],
    "Size + organ pattern localizes vasculitis. Livedo reticularis is a netlike violaceous pattern from disturbed cutaneous blood flow, not a diagnosis by itself.",
    "Large: GCA/Takayasu. Medium: PAN (renal/mesenteric, no glomerulonephritis, HBV), Kawasaki. Small: ANCA vasculitis, IgA, cryoglobulinemia, hypersensitivity.",
    table(["Disease","Signature"], [["GPA","ENT + cavitary lung + RPGN, c-ANCA"],["MPA","Pulmonary-renal, no granulomas, p-ANCA"],["EGPA","Asthma + eosinophils + neuropathy"],["PAN","Mesenteric/renal aneurysms, spares lungs"],["IgA vasculitis","Palpable purpura + abdomen + joints + kidney"]]),
    "Livedo can accompany PAN, antiphospholipid syndrome, cholesterol emboli, cryoglobulinemia, or cold exposure.",
    "PAN affects renal arteries and causes HTN but typically spares glomeruli; pulmonary involvement points away from PAN.",
    "ENT-lung-kidney = GPA; asthma-eosinophils = EGPA.", "ANCA · Cryoglobulins · Renal sediment"),

  C("transplant-gvhd", "Immunology", "Transplant rejection and graft-versus-host disease", "high", ["micro","drug","common"],
    "Rejection is recipient immune system attacking graft. GVHD is immunocompetent donor T cells attacking an immunocompromised recipient.",
    "GVHD after hematopoietic transplant: rash, diarrhea, jaundice/liver injury. Hyperacute rejection: minutes, preformed antibodies/thrombosis. Acute: days-months, T cells ± antibodies. Chronic: fibrosis/vascular narrowing.",
    table(["Process","Attacker","Targets"], [["Rejection","Recipient immune cells","Transplanted graft"],["GVHD","Donor T cells","Recipient skin, GI, liver"],["Graft-versus-leukemia","Donor immune cells","Residual malignant cells"]]),
    "MHC I is on all nucleated cells for CD8; MHC II is on professional APCs for CD4. Superantigens cross-link MHC II and TCR outside peptide groove → massive cytokine release.",
    "A solid-organ graft usually does not contain enough immunocompetent cells to cause classic GVHD; marrow transplant does.",
    "Rejection: host hits graft. GVHD: graft hits host.", "MHC · CD8 killing · Immunosuppressants"),

  C("hbv-serology", "Microbiology", "Hepatitis B serology", "high", ["micro","diagram","common"],
    "HBsAg means current infection; anti-HBs means immunity; anti-HBc means prior/ongoing natural exposure and is absent after vaccination alone.",
    "IgM anti-HBc marks acute infection/window; IgG anti-HBc persists after natural infection. HBeAg and HBV DNA reflect higher replication/infectivity.",
    table(["State","HBsAg","Anti-HBs","Anti-HBc"], [["Acute","+","−","IgM +"],["Window","−","−","IgM +"],["Chronic","+","−","IgG +"],["Recovered","−","+","IgG +"],["Vaccinated","−","+","−"]]),
    "HBV is a partially double-stranded DNA virus that replicates through an RNA intermediate using reverse transcriptase.",
    "The window is not truly marker-free: IgM anti-HBc is positive.",
    "Core antibody means the person met the real virus.", "Hepatitis · Viral genetics · Cryoglobulinemia"),

  C("ibd-celiac-diverticular", "GI & Nutrition", "Crohn vs UC vs celiac vs diverticular disease", "critical", ["report","common"],
    "Crohn is transmural/skip anywhere mouth-to-anus; UC is continuous mucosal disease starting at rectum; celiac is immune villous atrophy; diverticulosis is acquired mucosal outpouching.",
    "Crohn: fistula, stricture, creeping fat, noncaseating granuloma, B12/bile salt loss. UC: bloody diarrhea, toxic megacolon, PSC, colon cancer. Celiac: dermatitis herpetiformis, iron deficiency, anti-tTG IgA.",
    table(["Feature","Crohn","UC","Celiac"], [["Location","Terminal ileum common; skip","Colon, rectum; continuous","Proximal small bowel"],["Depth","Transmural","Mucosa/submucosa","Villous mucosa"],["Smoking","Worsens","Often protective association","No defining link"],["Cancer","Colon if colonic","Colon risk with duration/extent","Enteropathy T-cell lymphoma"]]),
    "Diverticulosis causes painless bleeding; diverticulitis causes LLQ pain/fever. Celiac D-xylose is low because mucosa is diseased; pancreatic insufficiency leaves it normal.",
    "p-ANCA/ASCA are associations, not definitive tests. Granulomas are helpful in Crohn but often absent.",
    "Crohn crawls through the wall; UC stays superficial and continuous.", "Malabsorption · PSC/PBC · Kidney stones"),

  C("liver-biliary", "GI & Nutrition", "Liver and biliary patterns: PBC, NAFLD, and Murphy sign", "critical", ["report","common"],
    "Cholestatic disease raises alkaline phosphatase more than AST/ALT. PBC is autoimmune destruction of intrahepatic bile ducts with antimitochondrial antibodies.",
    "PBC: middle-aged woman, pruritus, fatigue, xanthelasma; treat ursodiol. Acute cholecystitis: RUQ pain/fever, inspiratory arrest with palpation (Murphy), gallbladder wall thickening.",
    "NAFLD links insulin resistance to steatosis → steatohepatitis/fibrosis. Mallory-Denk bodies are damaged keratin aggregates seen in alcoholic hepatitis and NASH, not exclusive to alcohol.",
    table(["Disease","Duct level","Association"], [["PBC","Intrahepatic small ducts","AMA, other autoimmune disease"],["PSC","Intra/extrahepatic","UC, p-ANCA; beading"],["Choledocholithiasis","Common bile duct","Jaundice/pancreatitis"],["Cholangitis","Infected obstruction","Fever + RUQ pain + jaundice"]]),
    "A positive Murphy sign supports cholecystitis, but ultrasound is first-line; HIDA helps when ultrasound is equivocal.",
    "PBC is petite ducts in women; PSC is sclerosing ducts with UC.", "Autoantibodies · Gallstones · IBD"),

  C("gi-anatomy", "GI & Nutrition", "GI/liver anatomy and foregut–midgut–hindgut", "critical", ["report","diagram","common"],
    "Gut divisions predict arterial supply, pain referral, and rotation. Portal blood reaches liver through portal vein; hepatic arteries bring oxygenated blood; hepatic veins drain to IVC.",
    "Foregut → celiac, epigastric pain. Midgut → SMA, periumbilical. Hindgut → IMA, suprapubic/LLQ. Portal triad: bile duct, hepatic artery, portal vein.",
    table(["Division","Extent","Artery","Pain"], [["Foregut","Esophagus → proximal duodenum + liver/pancreas/spleen","Celiac","Epigastric"],["Midgut","Distal duodenum → proximal 2/3 transverse colon","SMA","Periumbilical"],["Hindgut","Distal 1/3 transverse → upper anal canal","IMA","Suprapubic"]]),
    "Midgut rotates 270° counterclockwise around SMA. Pringle maneuver compresses hepatoduodenal ligament triad; persistent bleeding suggests hepatic veins/IVC.",
    "The spleen is a foregut derivative supplied by celiac but drains to portal system via splenic vein; it is not part of the portal triad.",
    "Celiac-SMA-IMA maps epigastric-bellybutton-low belly.", "Embryology · Liver disease · Mesenteric ischemia"),

  C("cf-malabsorption", "GI & Nutrition", "Cystic fibrosis, fat malabsorption, and D-xylose", "high", ["report","common"],
    "CFTR dysfunction causes dehydrated secretions: recurrent lung infections, pancreatic insufficiency/fat malabsorption, meconium ileus, and male infertility.",
    "Steatorrhea + fat-soluble vitamin deficiency; give pancreatic enzymes and vitamins. D-xylose is absorbed without pancreatic enzymes: low in mucosal disease, normal in pancreatic insufficiency.",
    table(["Cause","D-xylose","Typical clue"], [["Celiac / damaged mucosa","Low blood/urine","Villous atrophy"],["Pancreatic insufficiency / CF","Normal","Low fecal elastase"],["Bacterial overgrowth","Low","Improves after antibiotics"]]),
    "CFTR is a cAMP-regulated chloride channel. Sweat ducts fail to reabsorb chloride/sodium, while airway secretions become dehydrated.",
    "A normal D-xylose test does not mean fat absorption is normal; it points away from mucosal failure.",
    "D-xylose bypasses the pancreas.", "Vitamins · Bronchiectasis · Kidney stones"),

  C("pancreatitis", "GI & Nutrition", "Acute pancreatitis, saponification, and CA 19-9", "high", ["report","common"],
    "Acute pancreatitis requires 2 of 3: typical epigastric pain, lipase/amylase ≥3× normal, or compatible imaging. Lipase is more specific.",
    "Fat necrosis releases fatty acids that bind calcium → chalky saponification and hypocalcemia. Common causes include gallstones, alcohol, high TG, drugs, ERCP.",
    "Pancreatic enzymes activate prematurely → autodigestion, inflammation, capillary leak. Severe disease can cause shock, ARDS, renal failure, DIC.",
    "Pancreatic adenocarcinoma: painless jaundice if head, migratory thrombophlebitis, weight loss. CA 19-9 can monitor but is not a screening test.",
    "Do not diagnose severity from enzyme height; lipase magnitude does not track tissue destruction.",
    "Fat gets digested, binds calcium, and turns chalky.", "Gallstones · Lipid drugs · Tumor markers"),

  C("vitamins-rickets", "GI & Nutrition", "Vitamins and rickets: deficiency signatures", "critical", ["report","common"],
    "Rickets/osteomalacia is defective mineralization, commonly from vitamin D deficiency: Ca/PO4 low-normal, PTH high, alkaline phosphatase high.",
    "A: night blindness/dry eyes. D: bone/mineral. E: hemolysis/neuropathy. K: bleeding, PT rises first. B1: Wernicke/beriberi. B3: pellagra. B6: neuropathy/sideroblastic. B9/B12: megaloblastic; B12 adds neuro.",
    table(["Deficiency","Clue","Toxicity pearl"], [["A","Night blindness, Bitot spots","Teratogenic, pseudotumor cerebri"],["D","Rickets/osteomalacia","Hypercalcemia"],["E","Hemolysis, ataxia","Bleeding tendency"],["K","Bleeding, PT ↑","Warfarin reversal"],["B1","Confusion, ataxia, eyes","Give before glucose"],["B12","Neuro + megaloblastic","Methylmalonic acid ↑"]]),
    "Vitamin D raises intestinal Ca/PO4 absorption. PTH raises calcium but wastes phosphate; chronic secondary hyperparathyroidism worsens mineral loss.",
    "Both folate and B12 raise homocysteine; only B12 raises methylmalonic acid and causes neurologic deficits.",
    "D mineralizes; K coagulates; E protects membranes.", "Malabsorption · Nutrition · Bone metabolism"),

  C("brachial-plexus", "Neuro & MSK", "Brachial plexus and classic injuries", "critical", ["report","diagram","common"],
    "Roots C5–T1 → trunks → divisions → cords → terminal branches. Use movement loss and sensory patch to localize.",
    "Erb C5-6: waiter's tip, birth/traction. Klumpke C8-T1: claw hand, possible Horner. Long thoracic: winged scapula. Radial: wrist drop. Median: thenar/recurrent and carpal tunnel. Ulnar: interossei/claw.",
    flow("C5-6 → upper trunk → musculocutaneous/axillary bias<br>C7 → middle trunk → radial contributions<br>C8-T1 → lower trunk → median/ulnar bias<br>Cords named around axillary artery: lateral, posterior, medial"),
    "Axillary nerve injury at surgical neck → deltoid weakness and lateral shoulder numbness. Radial injury at humeral shaft → wrist drop with triceps often spared.",
    "Ulnar claw is more pronounced with distal lesion; a proximal lesion also weakens FDP, reducing clawing (ulnar paradox).",
    "Roots make trunks, trunks split, cords hug the artery.", "Fractures · Peripheral nerves · Thoracic outlet"),

  C("lower-limb-nerves", "Neuro & MSK", "Lower-limb fractures, foot drop, and sural sensation", "critical", ["report","common"],
    "Common fibular nerve injury at fibular neck causes foot drop (loss dorsiflexion/eversion); deep fibular sensory loss is first dorsal web space. Sural nerve is sensory to posterolateral leg/lateral foot.",
    "Posterior hip dislocation → sciatic. Fibular neck fracture → common fibular. Medial malleolus/tarsal tunnel → tibial. Pelvic surgery → obturator. Femoral neck/pelvis → femoral possible.",
    table(["Nerve","Motor","Sensory patch"], [["Deep fibular","Dorsiflex / toe extend","First web space"],["Superficial fibular","Evert","Dorsum of foot"],["Tibial","Plantarflex / toe flex","Sole"],["Sural","None","Lateral foot"],["Femoral","Knee extend","Anterior thigh + medial leg"]]),
    "L5 radiculopathy can also cause foot drop but may weaken inversion (tibialis posterior); isolated common fibular injury usually preserves inversion.",
    "Foot drop is not the deep fibular nerve alone if eversion is also weak; common fibular is the parent lesion.",
    "First web = deep fibular; lateral foot = sural.", "Brachial plexus · Radiculopathy · Fractures"),

  C("spinal-cord", "Neuro & MSK", "Spinal cord tracts and lesion patterns", "critical", ["report","diagram","common"],
    "Dorsal columns ascend ipsilaterally and cross in medulla; corticospinal crosses in medulla; spinothalamic crosses within 1–2 spinal levels.",
    "Brown-Séquard: ipsilateral weakness/vibration loss below + contralateral pain/temp loss starting 1–2 levels below. Central cord/syrinx: bilateral suspended pain/temp loss.",
    table(["Tract","Carries","Cord lesion"], [["Dorsal column","Vibration, proprioception, fine touch","Ipsilateral loss"],["Lateral corticospinal","Voluntary motor","Ipsilateral UMN below"],["Spinothalamic","Pain, temperature","Contralateral loss after crossing"]]),
    "Anterior spinal artery syndrome spares dorsal columns; subacute combined degeneration (B12) hits dorsal columns and corticospinal tracts.",
    "LMN signs occur at the lesion level from anterior horn/root injury even when UMN signs appear below.",
    "Pain crosses early; position crosses in the medulla.", "B12 · Neuroanatomy · Trauma"),

  C("stroke-localization", "Neuro & MSK", "Stroke vascular territories", "critical", ["report","diagram","common"],
    "ACA affects leg; MCA affects face/arm and language/neglect; PCA affects vision. Brainstem crossed findings combine ipsilateral cranial nerve with contralateral body deficits.",
    "Dominant MCA → aphasia; nondominant → neglect. Lenticulostriate lacunes → pure motor/internal capsule. PCA → contralateral homonymous hemianopia, often macular sparing.",
    table(["Artery","Territory","Classic deficit"], [["ACA","Medial frontal/parietal","Contralateral leg; abulia, incontinence"],["MCA","Lateral hemisphere","Face/arm; aphasia or neglect"],["PCA","Occipital/inferomedial temporal","Visual field loss"],["PICA","Lateral medulla","Dysphagia, hoarse, ipsi face/contra body pain"],["AICA","Lateral pons","Facial paralysis, hearing, lacrimation"]]),
    "The cortical homunculus places leg medial and face/arm lateral. Internal capsule lesions create dense pure motor deficits.",
    "Aphasia is dominant cortex, not dysarthria. Visual neglect is usually nondominant parietal cortex.",
    "ACA ankle; MCA mouth/hand; PCA picture.", "Cranial nerves · Brainstem · AV blocks"),

  C("cranial-nerves", "Neuro & MSK", "Cranial nerves and the brainstem rule of 4", "critical", ["report","diagram","common"],
    "Localize cranial-nerve palsies by nucleus level and neighboring long tracts. Midbrain has III/IV; pons V–VIII; medulla IX–XII.",
    "CN III palsy: down/out ± blown pupil. VI: cannot abduct. VII LMN: whole ipsilateral face; UMN: contralateral lower face. IX/X: dysphagia/hoarseness, uvula points away from lesion. XII: tongue points toward LMN lesion.",
    flow("Rule of 4 (brainstem):<br>Midline motor: corticospinal, medial lemniscus, MLF, motor CN nuclei III/IV/VI/XII<br>Lateral sensory/autonomic: spinocerebellar, spinothalamic, trigeminal sensory, sympathetic<br>Motor nuclei dividing evenly into 12 are medial; others lateral"),
    "PICA lateral medulla: nucleus ambiguus, Horner, ataxia, ipsi face/contra body pain. AICA lateral pons adds facial paralysis and hearing/vestibular signs.",
    "A cortical facial lesion usually spares forehead due to bilateral innervation; a facial nucleus/nerve lesion does not.",
    "3-4 midbrain, 5-8 pons, 9-12 medulla.", "Stroke · Pharyngeal arches · Brainstem tracts"),

  C("neurodevelopment-sma", "Anatomy & Embryology", "Neurodevelopment and spinal muscular atrophy", "critical", ["report","common"],
    "Prosencephalon divides into telencephalon (cerebral hemispheres, lateral ventricles) and diencephalon (thalamus/hypothalamus, third ventricle).",
    "Mesencephalon stays midbrain/aqueduct. Rhombencephalon → metencephalon (pons/cerebellum, upper fourth) + myelencephalon (medulla, lower fourth). SMA1: SMN1 deletion → anterior horn loss, hypotonia, tongue fasciculations, no sensory loss.",
    table(["Vesicle","Adult derivatives","Ventricle"], [["Telencephalon","Cortex, basal ganglia","Lateral"],["Diencephalon","Thalamus, hypothalamus, retina","Third"],["Mesencephalon","Midbrain","Aqueduct"],["Metencephalon","Pons, cerebellum","Fourth"],["Myelencephalon","Medulla","Fourth"]]),
    "Neural tube forms CNS; neural crest forms PNS ganglia, Schwann cells, melanocytes, adrenal medulla, craniofacial structures.",
    "SMA is lower motor neuron disease with preserved sensation/cognition; botulism/myasthenia affect transmission rather than anterior horn cells.",
    "Telen makes the cerebrum; SMA deletes the motor neuron survival signal.", "Spinal cord · Genetics · Embryology"),

  C("sarcomere", "Neuro & MSK", "Sarcomere: bands, shortening, and muscle physiology", "high", ["diagram","common"],
    "During contraction, thin filaments slide toward M line: I band and H zone shorten; A band length stays constant.",
    "A band = entire thick filament length. I band = thin only. H zone = thick only. Z discs bound sarcomere; M line anchors thick filaments.",
    flow("Z |---- thin ----[ thick overlap ]---- thin ----| Z<br>I band ↓ · H zone ↓ · sarcomere ↓<br>A band ↔ · filament lengths ↔"),
    "Skeletal muscle Ca2+ binds troponin C; smooth muscle Ca2+-calmodulin activates MLCK. Cardiac Ca-induced Ca release depends on extracellular Ca entry.",
    "Contraction does not shorten actin or myosin filaments; it increases overlap.",
    "I and H hide; A always stays.", "HCM · Calcium signaling · Muscle disorders"),

  C("uterus-pelvis", "Anatomy & Embryology", "Uterus, pelvis, and femoral route to the heart", "critical", ["report","diagram","common"],
    "The uterine artery crosses over the ureter near the cervix (‘water under the bridge’). Ovarian vessels travel in suspensory ligament; ovarian ligament connects ovary to uterus.",
    "Broad ligament is a peritoneal fold; cardinal ligament supports cervix and carries uterine vessels; uterosacral supports posteriorly. Lymph: ovaries to para-aortic, uterus varies by region.",
    flow("Femoral venous catheter → femoral vein → external iliac → common iliac → IVC → right atrium<br>Femoral arterial catheter → external iliac → common iliac → aorta → left heart/coronaries retrograde"),
    "Femoral NAVEL lateral-to-medial: nerve, artery, vein, empty space, lymphatics. The femoral nerve lies outside the femoral sheath.",
    "At hysterectomy, uterine artery ligation risks ureter injury; at ovarian vessel ligation, the ureter is also nearby.",
    "Water (ureter) runs under the uterine bridge.", "Incontinence · Pregnancy · Pelvic vessels"),

  C("pharyngeal-arches", "Anatomy & Embryology", "Pharyngeal arches and pouches", "critical", ["report","diagram","common"],
    "Each arch carries a cranial nerve, cartilage, muscle group, and artery. Pouches are endodermal internal derivatives.",
    "Arch 1 CN V2/V3 mastication; 2 CN VII facial expression/stapes; 3 CN IX stylopharyngeus; 4 CN X superior laryngeal pharyngeal/laryngeal muscles; 6 CN X recurrent laryngeal intrinsic larynx.",
    table(["Pouch","Derivative"], [["1","Middle ear + auditory tube"],["2","Palatine tonsil epithelium"],["3","Inferior parathyroids + thymus"],["4","Superior parathyroids + ultimobranchial body/C cells"]]),
    "Third pouch descends farther with thymus, so it becomes inferior parathyroids. DiGeorge 22q11 disrupts 3rd/4th pouches → thymic aplasia and hypocalcemia.",
    "Recurrent laryngeal is arch 6; superior laryngeal is arch 4.",
    "Chew 1, smile 2, stylopharyngeus 3, swallow 4, speak 6.", "Thyroid anatomy · Cranial nerves · Neural crest"),

  C("tca-etc", "Biochem & Genetics", "TCA cycle and oxidative phosphorylation", "critical", ["formula","diagram","report","common"],
    "TCA oxidizes acetyl-CoA in mitochondrial matrix to 3 NADH, 1 FADH2, and 1 GTP per turn. ETC uses electron energy to pump protons; O2 is final acceptor.",
    "NADH enters complex I; FADH2 from succinate dehydrogenase enters complex II. Complexes I, III, IV pump H+; II does not. ATP synthase is complex V.",
    flow("NADH → I → CoQ → III → cytochrome c → IV → O₂<br>FADH₂ → II → CoQ → III → cyt c → IV → O₂<br>H+ gradient → V (ATP synthase)"),
    table(["Site","Inhibitor / effect"], [["I","Rotenone, amytal"],["III","Antimycin A"],["IV","Cyanide, CO, azide"],["V","Oligomycin"],["Uncouple","DNP, high-dose salicylate, thermogenin: heat ↑, ATP ↓"]]),
    "Uncouplers increase oxygen consumption and heat while lowering ATP; ETC inhibitors lower oxygen consumption.",
    "One-three-four pump; two is only a doorway.", "Cyanide · TCA · Mitochondrial disease"),

  C("heme-synthesis", "Biochem & Genetics", "Heme synthesis and porphyria/lead blocks", "high", ["diagram","report","common"],
    "First and last heme steps are mitochondrial; middle steps cytosolic. ALA synthase is rate-limiting and requires B6.",
    "Lead inhibits ALA dehydratase and ferrochelatase → abdominal pain, neuropathy, microcytic anemia, basophilic stippling, elevated zinc protoporphyrin.",
    flow("Mito: glycine + succinyl-CoA --ALA synthase/B6→ ALA<br>Cytosol: ALA --ALA dehydratase→ porphobilinogen → ...<br>Mito: protoporphyrin --ferrochelatase + Fe→ heme"),
    "Acute intermittent porphyria: porphobilinogen deaminase deficiency → abdominal pain, neuropathy, psychiatric symptoms, dark urine, no photosensitivity; treat hemin + glucose.",
    "B6 deficiency (isoniazid) impairs ALA synthase and can cause sideroblastic anemia; lead blocks two later enzymes.",
    "Lead blocks dehydratase and ferrochelatase.", "Anemia · Heavy metals · Vitamins"),

  C("urea-cycle", "Biochem & Genetics", "Urea cycle and hyperammonemia", "critical", ["diagram","report","common"],
    "The urea cycle detoxifies ammonia in liver; first two steps are mitochondrial. OTC deficiency is X-linked and raises orotic acid.",
    "Hyperammonemia → vomiting, lethargy, cerebral edema, respiratory alkalosis. OTC: low BUN, high glutamine, high urine orotic acid, no megaloblastic anemia.",
    flow("NH₃ + CO₂ --CPS I (+N-acetylglutamate)→ carbamoyl phosphate<br>+ ornithine --OTC→ citrulline → argininosuccinate → arginine → urea + ornithine"),
    "OTC deficiency shunts carbamoyl phosphate to pyrimidine synthesis → orotic acid. UMP synthase deficiency also raises orotic acid but causes megaloblastic anemia without hyperammonemia.",
    "CPS I deficiency has low orotic acid; OTC has high orotic acid.",
    "OTC overflows to orotic acid.", "Genetics · Liver failure · Pyrimidines"),

  C("alcohol-metabolism", "Biochem & Genetics", "Alcohol metabolism and the NADH trap", "high", ["diagram","common"],
    "Alcohol dehydrogenase converts ethanol → acetaldehyde; aldehyde dehydrogenase converts acetaldehyde → acetate. Both produce NADH.",
    "High NADH drives pyruvate→lactate, oxaloacetate→malate, and DHAP→glycerol-3-P → lactic acidosis, fasting hypoglycemia, fatty liver.",
    flow("Ethanol --alcohol DH/NAD+→ acetaldehyde --aldehyde DH/NAD+→ acetate<br>NADH/NAD+ ↑ → gluconeogenesis ↓ + TG synthesis ↑"),
    "Fomepizole inhibits alcohol dehydrogenase for methanol/ethylene glycol. Disulfiram inhibits aldehyde dehydrogenase → acetaldehyde symptoms.",
    "Acute alcohol raises NADH; chronic use also induces CYP2E1, increasing acetaminophen toxic metabolite risk, especially with fasting.",
    "Alcohol makes NADH high: lactate, low glucose, fatty liver.", "Nutrition · Toxidromes · Liver disease"),

  C("genetics-patterns", "Biochem & Genetics", "Genetics: inheritance, trinucleotide repeats, and transport defects", "critical", ["report","common"],
    "Identify pedigree pattern, penetrance, anticipation, imprinting, and the molecular defect category (enzyme, receptor, channel, structural protein, transport).",
    "AD: vertical/male-to-male possible. X-linked: no male-to-male. Mitochondrial: affected mother transmits to all. Anticipation worsens with repeat expansion.",
    table(["Repeat","Disease","Clue"], [["CAG","Huntington, spinocerebellar ataxias","Polyglutamine; paternal anticipation in Huntington"],["CGG","Fragile X","Methylation; maternal expansion"],["CTG","Myotonic dystrophy","Myotonia, cataracts, frontal balding"],["GAA","Friedreich ataxia","Frataxin, cardiomyopathy"],["GCG","Oculopharyngeal dystrophy","Ptosis/dysphagia"]]),
    "CF is a chloride-channel trafficking/function defect; familial hypercholesterolemia is LDL receptor pathway; Marfan is fibrillin structural protein; most inborn metabolic disorders are enzymes.",
    "A new dominant cancer syndrome may be a proto-oncogene (RET) or tumor suppressor (APC); inheritance alone does not tell mechanism.",
    "No father-to-son means think X-linked; only mothers transmit mitochondria.", "Cancer genes · ADPKD · NF1/NF2"),

  C("nf1-nf2", "Biochem & Genetics", "NF1 vs NF2", "high", ["report","common"],
    "NF1 is neurofibromin/RAS tumor suppressor on chromosome 17; NF2 is merlin tumor suppressor on chromosome 22.",
    "NF1: café-au-lait, axillary freckling, neurofibromas, Lisch nodules, optic glioma, pheochromocytoma. NF2: bilateral vestibular schwannomas, meningiomas, ependymomas, cataracts.",
    table(["","NF1","NF2"], [["Chromosome","17","22"],["Protein","Neurofibromin","Merlin"],["Hallmark","Neurofibromas + pigment","Bilateral vestibular schwannomas"],["Eye","Lisch nodules/optic glioma","Juvenile cataracts"]]),
    "Both are autosomal dominant tumor-suppressor syndromes with variable expression and second-hit tumor formation.",
    "A vestibular schwannoma causes hearing/balance symptoms; bilateral disease strongly suggests NF2.",
    "One has spots and neurofibromas; two has two acoustic tumors.", "Tumor suppressors · Cranial nerves · Pheochromocytoma"),

  C("behavioral-patterns", "Behavior & Ethics", "Mood, somatic symptoms, and substance-use patterns", "critical", ["report","common"],
    "Distinguish symptom pattern, duration, impairment, and intent. Somatic symptom disorders are not consciously produced; factitious and malingering are.",
    "Major depression ≥2 weeks with depressed mood/anhedonia plus SIGECAPS. Mania ≥1 week or hospitalization; hypomania ≥4 days without marked impairment. Somatic symptom disorder = excessive response to symptoms; illness anxiety = fear with minimal symptoms.",
    table(["Condition","Intentional?","Motivation"], [["Somatic symptom","No","Distress around real symptoms"],["Illness anxiety","No","Fear of disease"],["Conversion","No","Neurologic symptom incompatible with disease"],["Factitious","Yes","Sick role; no external gain"],["Malingering","Yes","External gain"]]),
    "Alcohol withdrawal: tremor/autonomic symptoms hours; seizures 12–48 h; delirium tremens 48–96 h. Benzodiazepines are first-line for severe withdrawal.",
    "Do not equate normal tests with malingering; intent is the distinction and is hard to prove.",
    "Factitious wants the role; malingering wants a reward.", "SSRIs · Toxidromes · Patient communication"),

  C("communication-ethics", "Behavior & Ethics", "Patient communication, interpreters, and decisions", "critical", ["report","common"],
    "Start with open-ended listening, acknowledge emotion, ask permission before information, then use plain language and teach-back. Capacity is decision-specific and can fluctuate.",
    "Use a trained medical interpreter, address the patient directly, and use short segments. A capable adult may refuse treatment. Surrogates use substituted judgment, then best interest.",
    table(["Situation","Best next move"], [["Emotion/anger","Name and validate before facts"],["Nonadherence","Ask barriers nonjudgmentally"],["Limited English","Professional interpreter"],["Bad news","Warning shot, small chunks, pause"],["No capacity","Advance directive → proxy → surrogate hierarchy"]]),
    "Capacity requires communicating a choice, understanding, appreciation, and reasoning. Competence is a legal determination.",
    "Family should not routinely interpret. Do not lead with persuasion before understanding the patient's goals/barriers.",
    "Listen, name emotion, ask, explain, teach back.", "Research ethics · Mood disorders · Shared decisions"),

  C("left-shift", "Heme & Onc", "Left shift, reactive lymphocytes, and quick smear language", "high", ["micro","common"],
    "A left shift means increased immature neutrophil forms (bands and earlier granulocytes), usually from acute infection/inflammation or marrow stress.",
    "Toxic granulation/Döhle bodies support reactive neutrophilia. Reactive/atypical lymphocytes in EBV are activated CD8 T cells responding to infected B cells.",
    "Leukemoid reaction has high LAP and mature/reactive cells; CML has low LAP, basophilia, and BCR-ABL t(9;22).",
    "Atypical lymphocytes are not the EBV-infected B cells; they are the responding cytotoxic T cells.",
    "The word left refers to earlier cells on the maturation timeline, not a physical side of the smear.",
    "Bands march left; EBV makes CD8 cells look big.", "Cytokines · CML · EBV"),

  C("antimicrobials", "Pharmacology", "Antibiotic and antifungal mechanism map", "high", ["drug","micro","common"],
    "Sort antibiotics by target: wall, 30S, 50S, DNA/RNA, folate, or membrane. Antifungals exploit ergosterol or fungal cell-wall glucan.",
    "β-lactams inhibit PBPs/transpeptidation. Vancomycin binds D-Ala-D-Ala. Aminoglycosides cause 30S misreading; tetracyclines block tRNA at 30S. Macrolides/clinda block 50S translocation; linezolid blocks initiation.",
    table(["Target","Drug groups","Signature toxicity"], [["Cell wall","β-lactams, vanco","Allergy; vanco kidney/red man"],["30S","Aminoglycosides, tetracyclines","Oto/nephro; teeth/photosensitivity"],["50S","Macrolide, clinda, linezolid","QT; C difficile; serotonin/marrow"],["DNA/RNA","Fluoroquinolone, metronidazole, rifampin","Tendon/QT; disulfiram; orange/CYP"],["Ergosterol","Amphotericin, azoles","Nephro/K-Mg loss; CYP/liver"],["β-glucan wall","Echinocandins","Liver/histamine"]]),
    "Amphotericin binds ergosterol and forms pores; azoles inhibit 14α-demethylase; terbinafine inhibits squalene epoxidase; echinocandins inhibit β-1,3-glucan synthesis.",
    "Aminoglycosides require oxygen-dependent uptake, so they do not work against anaerobes. Daptomycin cannot treat pneumonia because surfactant inactivates it.",
    "Walls, ribosomes, genes, membranes—name the target first.", "Bacteria map · Fungi · Drug toxicities"),

  C("pressure-volume", "Cardio & Pulm", "Pressure-volume loops and contractility", "critical", ["formula","diagram","report","common"],
    "Width is stroke volume; rightmost point is EDV; leftmost is ESV. Contractility changes ESV; preload changes EDV; afterload changes the pressure needed to eject.",
    "Preload ↑ → EDV and SV ↑. Afterload ↑ → ESV ↑ and SV ↓. Contractility ↑ → ESV ↓ and SV/EF ↑. Compliance ↓ raises diastolic pressure at a given volume.",
    table(["Change","EDV","ESV","SV"], [["Preload ↑","↑","↔","↑"],["Afterload ↑","↔","↑","↓"],["Contractility ↑","↔","↓","↑"],["Compliance ↓","Often ↓","Variable","↓"]]),
    "AS raises LV systolic pressure; AR removes isovolumetric relaxation and expands volume; MR removes true isovolumetric contraction/relaxation with regurgitant volume.",
    "Ejection fraction can be preserved in HFpEF despite low filling and low stroke volume.",
    "Preload fills right; afterload leaves more behind; contractility empties left.", "Murmurs · HCM · Shock"),

  C("cell-injury", "Heme & Onc", "Pathology: cell injury, necrosis, and calcification", "critical", ["report","common"],
    "Reversible injury causes cell swelling/fatty change; irreversible injury follows membrane failure, severe mitochondrial dysfunction, and nuclear breakdown.",
    "Coagulative necrosis: ischemia in solid organs except brain. Liquefactive: brain infarct/abscess. Caseous: TB/fungi. Fat: pancreatitis/trauma. Fibrinoid: immune vascular injury. Gangrene is a clinical pattern.",
    table(["Nuclear change","Meaning"], [["Pyknosis","Shrink/darken"],["Karyorrhexis","Fragment"],["Karyolysis","Fade/dissolve"]]),
    "Dystrophic calcification occurs in damaged tissue with normal serum Ca (atheroma, old valves); metastatic calcification occurs in normal tissue with hypercalcemia/phosphatemia.",
    "Apoptosis is programmed, membrane-contained, and usually noninflammatory; necrosis spills contents and inflames.",
    "Solid infarct coagulates; brain liquefies; calcium in dead tissue is dystrophic.", "Pancreatitis · Granulomas · Ischemia"),

  C("pathology-patterns", "Heme & Onc", "Pathology image words: amyloid, granulomas, and inclusions", "high", ["report","common"],
    "Translate image language into mechanism: extracellular amorphous eosinophilic material suggests amyloid; epithelioid histiocytes/giant cells suggest granuloma; inclusions localize accumulated material.",
    "Amyloid: Congo red with apple-green birefringence, β-pleated sheet. Councilman bodies: apoptotic hepatocytes. Mallory-Denk: keratin in alcoholic/NASH liver. Psammoma bodies: laminated calcifications.",
    table(["Pattern","Association"], [["Caseating granuloma","TB, systemic fungi"],["Noncaseating granuloma","Sarcoid, Crohn, beryllium"],["Psammoma body","Papillary thyroid/serous ovary/meningioma/mesothelioma"],["Reed-Sternberg","Hodgkin lymphoma"],["Auer rod","Myeloid blast / APL"]]),
    "Fatty change is triglyceride accumulation, classically liver/heart. Hypertrophy increases cell size; hyperplasia increases cell number; metaplasia is reversible lineage adaptation.",
    "A descriptive pathology phrase is evidence, not the entire diagnosis—pair it with age, organ, and clinical behavior.",
    "Name material, location, stain, then disease.", "Cell injury · Liver disease · Heme neoplasms"),

  C("beta-lactams", "Pharmacology", "Cell-wall antibiotics: penicillins, cephalosporins, and beyond", "critical", ["drug","micro","common"],
    "β-lactams bind PBPs and block peptidoglycan cross-linking; they kill actively dividing bacteria. Learn the family names by spectrum anchor, not as one giant list.",
    "Natural penicillin: strep, syphilis. Nafcillin/oxacillin/dicloxacillin: MSSA. Aminopenicillins ampicillin/amoxicillin: Enterococcus, Listeria, added Gram-negative coverage. Piperacillin-tazobactam: Pseudomonas + broad anaerobic coverage.",
    table(["Group","Names / anchor","Signature"], [["1st-gen ceph","Cefazolin, cephalexin","PEcK: Proteus, E coli, Klebsiella + Gram+; surgical prophylaxis"],["2nd-gen","Cefuroxime; cefoxitin/cefotetan","HENPEcK; cephamycins add anaerobes"],["3rd-gen","Ceftriaxone, cefotaxime, ceftazidime","Serious Gram−; ceftriaxone CNS/gonorrhea; ceftazidime Pseudomonas"],["4th-gen","Cefepime","Broad + Pseudomonas"],["5th-gen","Ceftaroline","Binds PBP2a → MRSA; not Pseudomonas"],["Carbapenem","Meropenem, imipenem, ertapenem","Very broad; seizures (imipenem); ertapenem lacks Pseudomonas"],["Monobactam","Aztreonam","Aerobic Gram− only; safer with severe penicillin allergy"]]),
    "Vancomycin binds D-Ala-D-Ala; daptomycin depolarizes Gram-positive membranes. β-lactamases hydrolyze the ring; altered PBPs cause MRSA/penicillin-resistant pneumococcus.",
    "Ampicillin rash with EBV is not proof of lifelong IgE allergy. Ceftriaxone can cause biliary sludging and is avoided in neonates with hyperbilirubinemia.",
    "Naf/ox for MSSA; amp adds Enterococcus/Listeria; pip-tazo hits Pseudomonas.", "Antibiotic selection · Resistance · Meningitis"),

  C("ribosome-antibiotics", "Pharmacology", "30S and 50S antibiotics: names, MOA, and toxicities", "critical", ["drug","micro","common"],
    "30S: aminoglycosides cause mRNA misreading; tetracyclines block aminoacyl-tRNA attachment. 50S: macrolides/clindamycin block translocation; linezolid blocks initiation.",
    "Aminoglycosides gentamicin/tobramycin/amikacin need oxygen-dependent uptake. Doxycycline covers atypicals, tick disease, chlamydia. Azithro/clarithro/erythro cover atypicals. Clinda covers Gram+ and anaerobes above diaphragm.",
    table(["Class","Names","Must-know adverse effect"], [["Aminoglycoside","Gentamicin, tobramycin, amikacin, streptomycin","Nephrotoxicity, ototoxicity, neuromuscular block; synergize β-lactams"],["Tetracycline","Doxycycline, minocycline","Teeth/bone, photosensitivity, esophagitis; chelates cations"],["Macrolide","Azithro, clarithro, erythro","QT prolongation, GI; erythro/clarithro inhibit CYP"],["Clindamycin","Clindamycin","C difficile colitis"],["Linezolid","Linezolid","Thrombocytopenia, neuropathy, serotonin syndrome"],["Chloramphenicol","Chloramphenicol","Aplastic anemia; gray baby"]]),
    "Aminoglycosides irreversibly bind 30S and are bactericidal; most other protein-synthesis inhibitors are bacteriostatic. Resistance commonly uses drug-modifying enzymes or ribosomal target changes.",
    "Tetracyclines do not cover pregnancy/young-child questions unless a compelling exception is stated. Linezolid plus serotonergic drugs can precipitate serotonin toxicity.",
    "Buy AT 30: Aminoglycosides and Tetracyclines. At 50: CCEL—Clinda, Chloramphenicol, Erythro/macrolides, Linezolid.", "Atypical pneumonia · Tick disease · Drug toxicities"),

  C("dna-folate-antibiotics", "Pharmacology", "DNA, folate, and urinary antibiotics", "critical", ["drug","micro","common"],
    "Fluoroquinolones block DNA gyrase/topoisomerase IV; TMP-SMX sequentially blocks folate; metronidazole forms toxic free radicals in anaerobes/protozoa; rifampin blocks RNA polymerase.",
    "Ciprofloxacin emphasizes Gram-negative/Pseudomonas; levofloxacin adds respiratory Gram-positive coverage; moxifloxacin is respiratory/anaerobic but not a UTI drug. TMP-SMX covers UTIs, CA-MRSA, Pneumocystis, Nocardia.",
    table(["Drug","Use anchor","Toxicity / interaction"], [["Fluoroquinolones","Gram−; atypicals; respiratory FQs","Tendon, neuropathy, QT, cartilage, dysglycemia; chelate cations"],["TMP-SMX","UTI, CA-MRSA, PJP, Nocardia","Rash/SJS, marrow, hyperK, hemolysis in G6PD, kernicterus"],["Metronidazole","Anaerobes below diaphragm, Giardia, Trichomonas","Metallic taste, neuropathy; alcohol reaction warning"],["Rifampin","TB, selected prophylaxis","Orange fluids; CYP inducer; hepatotoxic"],["Nitrofurantoin","Lower uncomplicated UTI","Pulmonary/liver toxicity, neuropathy; hemolysis G6PD"],["Fosfomycin","Lower uncomplicated UTI","Blocks MurA; generally well tolerated"]]),
    "Sulfonamides inhibit dihydropteroate synthase; trimethoprim inhibits dihydrofolate reductase. Humans lack the first enzyme, creating selective toxicity.",
    "Nitrofurantoin and fosfomycin concentrate in bladder but are poor choices for pyelonephritis/systemic infection.",
    "Sulfa stops folate early; trimethoprim stops it late.", "UTI · PJP · Resistance · Drug interactions"),

  C("antibiotic-anchors", "Pharmacology", "Antibiotic selection anchors NBME repeats", "critical", ["drug","micro","report","common"],
    "When a stem asks for treatment, first identify organism/site, then coverage, then the one toxicity or resistance clue that excludes an option.",
    "MSSA → nafcillin/oxacillin/cefazolin. MRSA serious infection → vancomycin; linezolid for pneumonia option; daptomycin for bacteremia/endocarditis but not lung. Listeria/Enterococcus → ampicillin. Pseudomonas → pip-tazo, cefepime/ceftazidime, meropenem/imipenem, aztreonam, ciprofloxacin, aminoglycosides.",
    table(["Syndrome / organism","Exam anchor"], [["Adult bacterial meningitis","Ceftriaxone + vancomycin; add ampicillin when Listeria risk"],["C difficile","Oral vancomycin or fidaxomicin"],["Atypical pneumonia","Macrolide, doxycycline, or respiratory fluoroquinolone"],["Anaerobic abdomen/pelvis","Metronidazole or β-lactam/β-lactamase inhibitor"],["Syphilis","Penicillin G; Jarisch-Herxheimer after treatment"],["Rickettsia / Ehrlichia / Lyme early","Doxycycline"],["Gonorrhea","Ceftriaxone; add chlamydia coverage if not excluded"]]),
    "Daptomycin inserts into membranes and depolarizes; pulmonary surfactant inactivates it. Vancomycin reaches Gram-positive targets and oral drug stays in gut for C difficile.",
    "These are exam anchors, not a substitute for current local antibiograms. Do not choose a familiar drug before checking the infection site.",
    "Site first, bug second, drug third, toxicity last.", "Bacteria map · Cell-wall drugs · CNS infections"),

  C("antibiotic-resistance", "Pharmacology", "Antibiotic resistance patterns", "high", ["drug","micro","common"],
    "Most resistance questions reduce to drug destruction, altered target, decreased entry/efflux, or pathway bypass.",
    "MRSA: mecA → altered PBP2a. VRE: D-Ala-D-Lac. Penicillin-resistant pneumococcus: altered PBPs. ESBL: hydrolyzes extended-spectrum cephalosporins. Carbapenemase: hydrolyzes carbapenems. Macrolide resistance: methylated 23S rRNA or efflux.",
    table(["Mechanism","Classic example","Consequence"], [["Drug inactivation","β-lactamase; aminoglycoside-modifying enzymes","Drug destroyed/modified"],["Target change","mecA PBP2a; D-Ala-D-Lac; ribosomal methylation","Binding falls"],["Reduced entry/efflux","Porin loss; tetracycline/macrolide pumps","Intracellular level falls"],["Pathway bypass","Altered folate enzymes","TMP-SMX loses effect"],["Biofilm","S epidermidis, Pseudomonas","Device persistence; poor penetration"]]),
    "β-lactamase inhibitors clavulanate, sulbactam, tazobactam, and avibactam protect partner β-lactams but do not restore every resistance mechanism.",
    "Vancomycin resistance is target substitution, not a β-lactamase. MRSA resistance is an altered PBP, not just penicillinase.",
    "Destroy drug, change target, pump it out, or bypass the road.", "Hospital infections · Cell-wall drugs · Biofilms"),

  C("tb-drugs", "Pharmacology", "Tuberculosis drugs: RIPE and resistance clues", "critical", ["drug","micro","common"],
    "Active TB starts with RIPE because spontaneous resistance emerges quickly with monotherapy. Each drug has a signature target and toxicity.",
    "Rifampin blocks DNA-dependent RNA polymerase. Isoniazid blocks mycolic acid synthesis and needs B6. Pyrazinamide works in acidic phagolysosomes. Ethambutol blocks arabinosyltransferase.",
    table(["Drug","Signature toxicity","Memory"], [["Rifampin","Orange fluids, hepatotoxic, CYP induction","R = RNA polymerase / Red-orange"],["Isoniazid","Hepatitis, neuropathy, sideroblastic anemia, lupus","INH needs B6; slow acetylators"],["Pyrazinamide","Hyperuricemia, hepatotoxic","PZA hurts joints"],["Ethambutol","Optic neuritis, red-green loss","E = Eye"],["Streptomycin","Oto/nephrotoxicity","Selected resistant/severe cases"]]),
    "KatG activates isoniazid; katG mutation causes resistance. rpoB mutation alters RNA polymerase and causes rifampin resistance.",
    "Isoniazid mono-therapy is for selected latent infection, not active disease. Give pyridoxine when neuropathy risk is high.",
    "RIPE: RNA-orange, INH-B6, PZA-gout, Ethambutol-eye.", "Granulomas · CYP induction · Mycobacteria"),

  C("antifungal-drugs", "Pharmacology", "Antifungal drugs: ergosterol, cell wall, and names", "critical", ["drug","micro","common"],
    "Amphotericin binds ergosterol and forms pores; azoles block 14α-demethylase; echinocandins block β-1,3-glucan cell wall; terbinafine blocks squalene epoxidase.",
    "Fluconazole: Candida/cryptococcal step-down but not molds. Voriconazole: invasive Aspergillus. Echinocandins: invasive Candida and salvage Aspergillus. Amphotericin: severe systemic mycoses. Terbinafine: dermatophyte nails.",
    table(["Class","Names","Signature"], [["Polyenes","Amphotericin B, nystatin","Infusion reaction; nephrotoxicity, low K/Mg; nystatin topical"],["Azoles","Fluconazole, itraconazole, voriconazole, posaconazole","CYP interactions, hepatotoxic, QT; voriconazole visual effects"],["Echinocandins","Caspofungin, micafungin, anidulafungin","Cell wall; histamine/liver effects"],["Allylamine","Terbinafine","Taste disturbance, hepatotoxic"],["Flucytosine","Flucytosine","Converted to 5-FU; marrow/liver; combine to prevent resistance"],["Griseofulvin","Griseofulvin","Microtubules; CYP inducer; dermatophytes"]]),
    "Cryptococcal meningitis induction classically uses amphotericin + flucytosine, then fluconazole consolidation. Aspergillus is treated with voriconazole; mucormycosis needs urgent debridement plus amphotericin/isavuconazole.",
    "Fluconazole lacks reliable mold coverage; do not use it for invasive Aspergillus.",
    "Ampho punches holes; azoles stop sterol; echinocandins crack the wall.", "Systemic fungi · Neutropenia · Transplant"),

  C("tacrolimus-sirolimus", "Pharmacology", "Tacrolimus vs sirolimus vs cyclosporine", "critical", ["drug","report","common"],
    "Tacrolimus and sirolimus both bind FKBP, but tacrolimus blocks calcineurin/IL-2 transcription while sirolimus blocks mTOR response to IL-2. Cyclosporine binds cyclophilin then blocks calcineurin.",
    "Tacrolimus: nephrotoxicity, neurotoxicity, HTN, hyperglycemia. Cyclosporine: nephrotoxicity, tremor, HTN, gingival hyperplasia, hirsutism. Sirolimus: myelosuppression, hyperlipidemia, pneumonitis, poor wound healing; relatively less nephrotoxic.",
    table(["Drug","Binding partner","Blocked step","Fast clue"], [["Tacrolimus","FKBP","Calcineurin → NFAT → IL-2 transcription","Transplant + diabetes/nephro/neuro"],["Cyclosporine","Cyclophilin","Calcineurin → NFAT → IL-2 transcription","Gums + hair + kidney"],["Sirolimus/rapamycin","FKBP","mTOR response to IL-2","Low cells + high lipids + poor healing"]]),
    "Calcineurin is upstream: it helps the T cell make IL-2. mTOR is downstream: it lets the T cell proliferate in response to IL-2.",
    "Sirolimus is not another calcineurin inhibitor just because it binds FKBP. The shared binding protein is the trap.",
    "Tacro transcribes; siro stops the signal; cyclo grows gums.", "Transplant drugs · IL-2 · Nephrotoxicity"),

  C("insulin-dka", "Endocrine & Repro", "Insulin types, DKA, HHS, and hypoglycemia", "critical", ["drug","report","common"],
    "Rapid insulin covers meals; long-acting insulin covers basal needs. DKA requires fluids, potassium-aware insulin, and treatment of the trigger.",
    "Rapid: lispro/aspart/glulisine. Short: regular (IV insulin). Intermediate: NPH. Long: glargine/detemir/degludec. DKA: AG acidosis, ketones, Kussmaul, total-body K depleted. HHS: extreme glucose/osmolality, profound dehydration, minimal ketones.",
    table(["Pattern","DKA","HHS"], [["Typical patient","Type 1; stress/omission","Type 2; older/infection"],["Glucose","Usually >250","Usually >600"],["pH/HCO3","Low","Near normal or mild change"],["Ketones","Prominent","Minimal"],["Total-body K","Depleted despite serum normal/high","Depleted"],["First priorities","Isotonic fluid → check K → insulin","Isotonic fluid → electrolytes → insulin"]]),
    "Insulin drives K and phosphate into cells and stops lipolysis/ketogenesis. If K is dangerously low, replace it before insulin to avoid arrhythmia.",
    "Serum potassium can be high at presentation while total-body potassium is low. Anion-gap closure—not glucose alone—signals DKA resolution.",
    "LAG: Lispro/Aspart/Glulisine are rapid; Regular runs IV; glargine is basal.", "Diabetes drugs · Acid-base · Cerebral edema"),

  C("antiarrhythmics", "Cardio & Pulm", "Antiarrhythmics: classes, names, and ECG traps", "critical", ["drug","report","common"],
    "Class I blocks Na channels, II β receptors, III K channels, IV non-DHP Ca channels. Match each to phase/site and signature toxicity.",
    "IA quinidine/procainamide/disopyramide prolong AP/QT. IB lidocaine/mexiletine target ischemic ventricles and shorten AP. IC flecainide/propafenone strongly slow conduction. II slow SA/AV; III prolong repolarization; IV slow AV node.",
    table(["Class / names","ECG effect","Signature"], [["IA: quinidine, procainamide, disopyramide","QRS/QT ↑","Torsades; lupus with procainamide; cinchonism quinidine"],["IB: lidocaine, mexiletine","QT ↓","CNS toxicity; post-MI ventricular"],["IC: flecainide, propafenone","QRS ↑","Proarrhythmic; avoid structural/ischemic heart disease"],["II: β-blockers","PR ↑","Bradycardia, AV block, bronchospasm"],["III: amiodarone, sotalol, dofetilide, ibutilide","QT ↑","Torsades except amiodarone less often; amio lung/thyroid/liver/cornea/skin"],["IV: verapamil, diltiazem","PR ↑","Bradycardia, edema, constipation; avoid HFrEF"]]),
    "Adenosine transiently blocks AV nodal conduction for many narrow-complex reentrant SVTs; very short half-life, flushing/chest discomfort/bronchospasm. Magnesium treats torsades.",
    "QT-prolonging drugs plus low K/Mg amplify torsades risk. Amiodarone is broad but organ-toxic.",
    "Some block sodium, beta, potassium, calcium: 1-2-3-4.", "AV blocks · ECG · Electrolytes"),

  C("heart-failure-drugs", "Cardio & Pulm", "Heart-failure and antihypertensive drug patterns", "critical", ["drug","report","common"],
    "HFrEF survival therapy targets neurohormonal activation: ARNI/ACEi/ARB, evidence-based β-blocker, mineralocorticoid antagonist, and SGLT2 inhibitor. Loop diuretics mainly relieve congestion.",
    "ACEi/ARB/ARNI lower afterload/remodeling; carvedilol/metoprolol succinate/bisoprolol blunt sympathetic injury; spironolactone/eplerenone block aldosterone; hydralazine + nitrate is useful in selected patients.",
    table(["Drug family","Mechanism","Classic adverse effect"], [["ACEi","↓ Ang II; bradykinin ↑","Cough, angioedema, hyperK, creatinine; pregnancy contraindication"],["ARB","AT1 block","HyperK, creatinine; little cough"],["Sacubitril/valsartan","Neprilysin inhibition + ARB","Angioedema; never overlap ACEi"],["β-blocker","↓ HR/renin/sympathetic toxicity","Bradycardia; start when stable"],["Spironolactone/eplerenone","Aldosterone block","HyperK; spirono gynecomastia"],["Hydralazine/nitrate","Afterload / preload reduction","Lupus / headache-tolerance"]]),
    "Digoxin inhibits Na/K ATPase → intracellular Ca rises; increases inotropy and vagal tone. Toxicity: arrhythmia, GI, yellow vision; worsened by low K and renal failure; Fab fragments treat severe toxicity.",
    "Do not start or rapidly up-titrate β-blocker during cardiogenic shock/marked decompensation. Diuresis improves symptoms but classic loop therapy alone does not supply the core mortality benefit.",
    "Four pillars protect; loop drains; digoxin squeezes and slows.", "Heart failure · Diuretics · Renal artery stenosis"),

  C("anticoagulants", "Heme & Onc", "Anticoagulants, antiplatelets, and reversal", "critical", ["drug","common"],
    "Heparins accelerate antithrombin; warfarin blocks vitamin K recycling; direct oral anticoagulants block Xa or thrombin; antiplatelets target platelet activation/aggregation.",
    "Unfractionated heparin inhibits IIa/Xa and monitor PTT; LMWH favors Xa. Warfarin lowers II, VII, IX, X and proteins C/S. Apixaban/rivaroxaban/edoxaban inhibit Xa; dabigatran inhibits thrombin.",
    table(["Drug","Monitor / clue","Reversal"], [["UF heparin","PTT; HIT/osteoporosis","Protamine"],["LMWH","Usually no routine monitor","Protamine partial"],["Warfarin","PT/INR; skin necrosis/teratogen","Vitamin K + 4-factor PCC for major bleed"],["Dabigatran","Direct thrombin","Idarucizumab"],["Factor Xa inhibitors","Apixaban/rivaroxaban","Andexanet alfa or PCC per setting"],["Aspirin","Irreversible COX","Platelets/supportive when severe"],["Clopidogrel/prasugrel/ticagrelor","P2Y12 block","Bleeding; ticagrelor dyspnea"]]),
    "HIT is IgG against heparin-PF4 → platelet activation, thrombocytopenia, and thrombosis. Stop all heparin and use a non-heparin anticoagulant.",
    "Warfarin initially lowers protein C quickly, creating transient hypercoagulability; bridge high-risk starts. Heparin is used in pregnancy; warfarin is teratogenic.",
    "Heparin helps antithrombin; warfarin wastes vitamin K; DOACs directly block.", "Coagulation · DIC · Pregnancy"),

  C("asthma-copd-drugs", "Cardio & Pulm", "Asthma and COPD drugs", "critical", ["drug","report","common"],
    "Rescue bronchodilates now; controller suppresses inflammation/exacerbations. In asthma, inhaled corticosteroid-containing therapy is foundational; LABA must not be used alone.",
    "Albuterol is SABA. Salmeterol/formoterol are LABA. Ipratropium/tiotropium are antimuscarinics. Montelukast blocks leukotriene D4. Zileuton blocks 5-lipoxygenase. Theophylline inhibits PDE/blocks adenosine.",
    table(["Drug","Best anchor","Signature adverse effect"], [["SABA/LABA","β2 → cAMP → bronchodilation","Tremor, tachycardia, hypokalemia"],["Inhaled steroid","↓ airway inflammation","Thrush/dysphonia; rinse mouth"],["Ipratropium/tiotropium","M3 block; strong COPD role","Dry mouth, urinary retention/glaucoma concern"],["Montelukast","Asthma + allergic rhinitis/aspirin sensitivity","Neuropsychiatric warning"],["Zileuton","↓ leukotriene synthesis","Hepatotoxic; CYP interaction"],["Theophylline","PDE inhibition","Narrow window, seizures/arrhythmias"]]),
    "Omalizumab targets IgE; mepolizumab/reslizumab target IL-5; benralizumab targets IL-5 receptor; dupilumab blocks IL-4 receptor signaling.",
    "LABA monotherapy is unsafe in asthma. β-blockade can worsen bronchospasm; nonselective agents pose greater risk.",
    "SABA saves; steroid controls; LABA never alone in asthma.", "Obstructive lung disease · β receptors · Eosinophils"),

  C("psych-drugs", "Pharmacology", "Antidepressants, antipsychotics, and mood stabilizers", "critical", ["drug","report","common"],
    "Psych drug questions repeat receptor targets, delayed benefit, and signature toxicities. SSRIs are first-line across many mood/anxiety disorders; antipsychotics block D2 with varying 5-HT2 effects.",
    "SNRIs venlafaxine/duloxetine add norepinephrine; bupropion raises NE/DA; mirtazapine blocks α2/5-HT2/5-HT3; TCAs block NE/5-HT plus muscarinic/H1/α1; MAOIs prevent monoamine breakdown.",
    table(["Drug/class","High-yield clue","Major trap"], [["SSRIs","Sexual/GI; SIADH; serotonin","Withdrawal if abrupt; activation early"],["Bupropion","No sexual effect; smoking cessation","Seizure/eating disorder contraindication"],["Mirtazapine","Sleep + appetite/weight","Sedation"],["TCA","Anticholinergic, α block, QRS widening","Overdose → sodium bicarbonate"],["Lithium","Bipolar; inositol signaling","Nephrogenic DI, thyroid, Ebstein; NSAID/thiazide/ACEi raise level"],["Valproate","Bipolar/seizure/migraine","Liver, pancreatitis, neural tube defects"],["Carbamazepine","Bipolar/trigeminal","Agranulocytosis, SIADH, SJS, CYP induction"]]),
    "Typical antipsychotics: EPS, prolactin, NMS, QT. Clozapine: agranulocytosis, myocarditis, seizures, sialorrhea. Olanzapine: metabolic. Risperidone: prolactin. Quetiapine: sedation/metabolic.",
    "Serotonin syndrome has clonus/hyperreflexia; NMS has lead-pipe rigidity after dopamine blockade.",
    "Bupropion boosts without sex effects but lowers seizure threshold; lithium loves kidneys and thyroid.", "Mood diagnosis · Substance use · Toxidromes"),

  C("neuro-drugs", "Pharmacology", "Seizure and Parkinson drugs", "high", ["drug","common"],
    "Seizure drugs are tested by channel target and toxicity; Parkinson drugs are tested by dopamine replacement versus peripheral/central adverse effects.",
    "Ethosuximide blocks thalamic T-type Ca channels for absence. Levetiracetam binds SV2A. Lamotrigine blocks Na channels/glutamate. Phenytoin/carbamazepine block Na channels. Valproate raises GABA and blocks Na/T-type Ca.",
    table(["Drug","Use anchor","Signature"], [["Ethosuximide","Absence","Fatigue/GI, headache, SJS"],["Levetiracetam","Broad; few interactions","Irritability/mood"],["Lamotrigine","Focal/generalized; bipolar","SJS—slow titration"],["Phenytoin","Focal/generalized; status follow-up","Nystagmus, ataxia, gums, hirsutism, anemia, teratogen; zero-order"],["Carbidopa/levodopa","Parkinson symptoms","Dyskinesia, on-off, hallucinations"],["Pramipexole/ropinirole","Dopamine agonist","Sleep attacks, impulse behavior"],["Selegiline/rasagiline","MAO-B inhibition","Serotonin/drug interactions"]]),
    "Carbidopa blocks peripheral dopa decarboxylase, increasing CNS levodopa and reducing peripheral nausea/hypotension. Entacapone inhibits peripheral COMT and prolongs levodopa.",
    "Absence is 3-Hz spike-wave: ethosuximide is the classic narrow answer. Phenytoin causes gingival hyperplasia; valproate causes neural-tube defects.",
    "E-tho-SUX-imide stops T-type; carbidopa keeps levodopa for the brain.", "EEG · Movement disorders · Drug interactions"),

  C("gi-drugs", "GI & Nutrition", "GI drugs: acid, nausea, motility, and IBD", "high", ["drug","report","common"],
    "Recognize the target and predictable physiology: PPIs block the final acid pump; H2 blockers reduce histamine-driven acid; antiemetics block D2, 5-HT3, NK1, H1, or M1.",
    "Omeprazole/pantoprazole inhibit H/K ATPase. Famotidine blocks H2. Metoclopramide blocks D2 and stimulates 5-HT4. Ondansetron blocks 5-HT3. Aprepitant blocks NK1. Loperamide is peripheral μ agonist.",
    table(["Drug","Use","Signature"], [["PPI","Ulcer/GERD; strongest acid suppression","Low Mg/B12/iron, fractures/infections, interstitial nephritis association"],["H2 blocker","Acid; nocturnal symptoms","Cimetidine CYP inhibition, gynecomastia/confusion"],["Metoclopramide","Gastroparesis/antiemetic","EPS, tardive, hyperprolactinemia"],["Ondansetron","Chemo/post-op nausea","QT prolongation, constipation"],["Misoprostol","NSAID ulcer prevention","Diarrhea; uterotonic—avoid pregnancy"],["Bismuth","Diarrhea/H pylori regimen","Black tongue/stool"],["Mesalamine","Mild-moderate UC","Interstitial nephritis"],["Infliximab/adalimumab","Moderate-severe IBD","TB/HBV reactivation, infection"]]),
    "Sucralfate coats ulcers and needs acid; it reduces absorption of other drugs. Lactulose acidifies colon to trap NH4+ and treats hepatic encephalopathy.",
    "Do not suppress infectious/bloody inflammatory diarrhea reflexively with loperamide. Cimetidine is the H2 blocker with the memorable endocrine/CYP effects.",
    "PPI blocks pump; H2 blocks histamine; metoclopramide moves but can cause movement disorder.", "GI adverse drug effects · IBD · Liver failure"),

  C("bone-steroid-drugs", "Pharmacology", "Glucocorticoids, osteoporosis, and bone drugs", "high", ["drug","report","common"],
    "Chronic glucocorticoids cause hyperglycemia, infection, proximal myopathy, osteoporosis/avascular necrosis, skin thinning, mood change, cataracts, and HPA suppression.",
    "Bisphosphonates inhibit osteoclast farnesyl pyrophosphate synthase. Denosumab blocks RANKL. Teriparatide/abaloparatide intermittently stimulate PTH receptor and bone formation. Calcitonin inhibits osteoclasts.",
    table(["Drug","Use anchor","Signature"], [["Alendronate/zoledronate","Antiresorptive first-line patterns","Esophagitis/oral dosing; jaw osteonecrosis; atypical femur; kidney limits"],["Denosumab","RANKL blockade","Hypocalcemia; rebound vertebral fractures if stopped abruptly"],["Teriparatide","Anabolic, severe osteoporosis","Hypercalcemia; avoid certain bone malignancy/radiation risks"],["Raloxifene","SERM: bone agonist, breast antagonist","VTE, hot flashes; no endometrial stimulation"],["Cinacalcet","Ca-sensing receptor agonist","PTH ↓, calcium ↓"],["Glucocorticoid","Anti-inflammatory nuclear receptor","Cushingoid + infection + bone/muscle injury"]]),
    "Continuous PTH excess resorbs bone; intermittent teriparatide builds it. Sudden steroid withdrawal after chronic use can cause adrenal crisis.",
    "Bisphosphonates must be taken upright with water to reduce esophageal injury. Steroids can cause both myopathy and avascular necrosis.",
    "Steroids shrink inflammation but also muscle, bone, and adrenal output.", "Rickets · Adrenal axis · MSK drug effects"),

  C("adrenal-syndromes", "Endocrine & Repro", "Adrenal diagnosis: Cushing, Conn, pheochromocytoma, Addison", "critical", ["report","common"],
    "Use cortisol, ACTH, aldosterone/renin, and catecholamine patterns to localize. Primary gland failure raises trophic hormone; autonomous secretion suppresses it.",
    "Cushing: central obesity, proximal weakness, purple striae, HTN/glucose. Primary aldosteronism: HTN, low K, metabolic alkalosis, low renin. Pheo: episodic headache, sweating, palpitations; metanephrines. Addison: hypotension, weight loss, hyperK, hyperpigmentation.",
    table(["Syndrome","Key labs","Localization step"], [["Primary adrenal cortisol excess","Cortisol ↑, ACTH ↓","Adrenal imaging after biochemical confirmation"],["Pituitary Cushing disease","Cortisol ↑, ACTH ↑","High-dose dex may suppress; CRH may stimulate"],["Ectopic ACTH","Cortisol ↑, ACTH ↑","No suppression; severe low K possible"],["Primary aldosteronism","Aldosterone ↑, renin ↓","Aldosterone:renin screen → confirm"],["Pheochromocytoma","Metanephrines ↑","α-block before β-block/surgery"],["Primary adrenal insufficiency","Cortisol ↓, ACTH ↑","Cosyntropin fails to raise cortisol"]]),
    "Cortisol excess can result from steroids, pituitary ACTH, ectopic ACTH, or adrenal tumor. Exogenous steroid use suppresses both ACTH and endogenous cortisol production.",
    "Never give a β-blocker alone before α-blockade in pheochromocytoma; unopposed α activity can cause crisis.",
    "Conn: aldosterone high/renin low. Addison: cortisol low/ACTH high. Pheo: alpha before beta.", "CAH · Pituitary · Steroid drugs"),

  C("thyroid-diagnosis", "Endocrine & Repro", "Thyroid diagnosis: feedback, antibodies, and nodules", "critical", ["report","common"],
    "Start with TSH. Primary thyroid disease moves TSH opposite free T4; central disease makes TSH inappropriate for the T4 level.",
    "Graves: low TSH/high T4, TSH-receptor stimulating antibody, diffuse uptake, ophthalmopathy/pretibial myxedema. Hashimoto: anti-TPO/anti-thyroglobulin, hypothyroidism, painless goiter, Hürthle cells. Subacute thyroiditis: painful after viral illness, low uptake.",
    table(["Pattern","TSH","Free T4","Key clue"], [["Primary hypothyroid","↑","↓","Hashimoto, iodine, surgery"],["Secondary hypothyroid","Low/inappropriately normal","↓","Pituitary/hypothalamus"],["Primary hyperthyroid","↓","↑","Graves/toxic nodules/thyroiditis"],["TSH-secreting adenoma","↑/normal-high","↑","No negative feedback; pituitary mass"],["Euthyroid sick","Variable; often low T3","Variable","Severe illness; reverse T3 often ↑"]]),
    "Papillary carcinoma: Orphan Annie nuclei, grooves, psammoma, lymphatic spread. Follicular: capsular/vascular invasion, hematogenous spread. Medullary: calcitonin/amyloid, MEN2. Anaplastic: aggressive elderly.",
    "A hot nodule is rarely malignant; a cold nodule is not automatically malignant. Thyroiditis releases stored hormone and therefore has low radioactive iodine uptake.",
    "Primary gland disease makes TSH move opposite T4.", "Thyroid drugs · MEN · Thyroid anatomy"),

  C("lysosomal-storage", "Biochem & Genetics", "Lysosomal storage diseases: enzyme, substrate, clue", "critical", ["report","common"],
    "The fastest route is to pair the stored substrate with one discriminating feature: neurodegeneration, organomegaly, angiokeratomas, bone crisis, or coarse facies.",
    "Tay-Sachs: hexosaminidase A, GM2, cherry-red macula, neurodegeneration, no hepatosplenomegaly. Niemann-Pick: sphingomyelinase, sphingomyelin, cherry-red + hepatosplenomegaly. Gaucher: glucocerebrosidase, bone crises, pancytopenia, crumpled tissue-paper macrophages.",
    table(["Disease","Defect / stored material","Hands-down clue"], [["Fabry, X-linked","α-galactosidase A / ceramide trihexoside","Angiokeratomas, acroparesthesia, renal/cardiac disease"],["Krabbe","Galactocerebrosidase / galactocerebroside","Globoid cells, peripheral neuropathy, developmental regression"],["Metachromatic leukodystrophy","Arylsulfatase A / cerebroside sulfate","Central + peripheral demyelination, metachromatic granules"],["Hurler","α-L-iduronidase / heparan+dermatan sulfate","Coarse facies, corneal clouding, airway, developmental delay"],["Hunter, X-linked","Iduronate sulfatase","No corneal clouding; aggressive behavior"],["I-cell disease","Golgi GlcNAc-1-phosphotransferase","Lysosomal enzymes secreted; high plasma enzymes; coarse facies"]]),
    "Pompe is a lysosomal glycogen disease: acid α-glucosidase deficiency → cardiomegaly, hypotonia, macroglossia with normal blood glucose.",
    "Cherry-red + no organ enlargement = Tay-Sachs; cherry-red + organ enlargement = Niemann-Pick. Hunter sees clearly (no clouding).",
    "Tay has no big liver; Gaucher hurts bone; Fabry burns hands/feet.", "Glycogen storage · Demyelination · Inheritance"),

  C("glycogen-storage", "Biochem & Genetics", "Glycogen storage diseases", "critical", ["report","common"],
    "Separate liver-predominant fasting hypoglycemia from muscle exercise intolerance and lysosomal Pompe cardiomyopathy.",
    "Von Gierke: glucose-6-phosphatase, severe fasting hypoglycemia, lactic acidosis, hyperuricemia/lipids, hepatomegaly. Pompe: acid maltase, cardiomyopathy/hypotonia, normal glucose. McArdle: muscle phosphorylase, cramps/myoglobinuria, second wind.",
    table(["Disease","Defect","Key pattern"], [["I Von Gierke","Glucose-6-phosphatase","Severe fasting hypo + lactic acid + big liver"],["II Pompe","Lysosomal acid α-glucosidase","Cardiomegaly/hypotonia, normal glucose"],["III Cori","Debranching enzyme","Milder Von Gierke; limit dextrins"],["IV Andersen","Branching enzyme","Abnormal glycogen → cirrhosis/failure"],["V McArdle","Muscle glycogen phosphorylase","Exercise cramps, second wind, low lactate rise"],["VI Hers","Liver phosphorylase","Mild fasting hypoglycemia/hepatomegaly"]]),
    "Epinephrine/glucagon raise glucose through glycogenolysis, but muscle lacks glucose-6-phosphatase and cannot export free glucose.",
    "Pompe is the only classic glycogenosis in the lysosome. McArdle has no lactate rise with exercise; Von Gierke has high lactate at baseline.",
    "One severe liver, two big heart, five exercise.", "Lysosomal storage · Glucose metabolism · Exercise physiology"),

  C("metabolic-diseases", "Biochem & Genetics", "Galactose, fructose, PKU, MSUD, and homocystinuria", "critical", ["report","common"],
    "Infant symptoms after a new sugar/protein exposure identify the pathway. Remove the toxic substrate and remember the one organ clue.",
    "Classic galactosemia: GALT deficiency after milk → jaundice, hepatomegaly, cataracts, E coli sepsis. Hereditary fructose intolerance: aldolase B after fruit/juice → vomiting, hypoglycemia, liver injury. Essential fructosuria: fructokinase, benign.",
    table(["Disease","Defect","Clue / treatment"], [["PKU","Phenylalanine hydroxylase or BH4","Musty odor, fair skin, neuro; low Phe + add Tyr"],["MSUD","Branched-chain α-ketoacid DH","Sweet urine, neuro; restrict Leu/Ile/Val, thiamine-responsive forms"],["Homocystinuria","Cystathionine β-synthase","Downward lens, thrombosis, marfanoid, intellectual; B6/folate/B12 ± betaine"],["Alkaptonuria","Homogentisate oxidase","Dark urine, ochronosis, arthritis"],["Tyrosinemia I","Fumarylacetoacetate hydrolase","Liver failure, cabbage odor; nitisinone"]]),
    "Galactokinase deficiency causes infantile cataracts without the severe liver/sepsis picture of GALT deficiency.",
    "Marfan lens goes up; homocystinuria lens goes down and thromboses. Hereditary fructose intolerance is dangerous; essential fructosuria is benign.",
    "Milk: galactose. Fruit: aldolase B. Musty: PKU. Maple: branched chains.", "Urea cycle · Vitamins · Structural proteins"),

  C("structural-proteins", "Biochem & Genetics", "Collagen and structural-protein disorders", "critical", ["report","common"],
    "Structural-protein questions are won by tissue pattern: lens/aorta, hyperextensible skin, brittle bone, kidney-ear-eye, or muscle dystrophy.",
    "Marfan: fibrillin-1, TGF-β signaling, upward lens, aortic root dilation, long limbs. Ehlers-Danlos: collagen synthesis/processing, hypermobile joints, stretchy fragile skin. Osteogenesis imperfecta: type I collagen, fractures, blue sclera, hearing loss.",
    table(["Disease","Protein / defect","Signature"], [["Alport","Type IV collagen","Hematuria + sensorineural deafness + eye abnormalities; basket-weave GBM"],["Goodpasture","Antibody to type IV collagen","Lung hemorrhage + RPGN; linear IF"],["Duchenne/Becker","Dystrophin","Gowers, calf pseudohypertrophy, cardiomyopathy; out-of-frame severe/in-frame milder"],["Epidermolysis bullosa simplex","Keratin 5/14","Intraepidermal blister with friction"],["Dystrophic EB","Type VII collagen anchoring fibrils","Subepidermal scarring blisters"],["Menkes","ATP7A copper transport","Kinky hair, growth failure, low copper/ceruloplasmin"]]),
    "Vitamin C is required for collagen proline/lysine hydroxylation; copper-dependent lysyl oxidase cross-links collagen and elastin.",
    "Marfan and homocystinuria can both look marfanoid, but thrombosis/intellectual disability/downward lens favor homocystinuria.",
    "Type I bone, II cartilage, III vessels, IV basement, VII anchors.", "Genetics · Renal pathology · MSK congenital"),

  C("electrolytes", "Renal & Acid-Base", "Sodium, potassium, calcium, and magnesium patterns", "critical", ["report","formula","common"],
    "Treat the patient and rate of change, not a number alone. Sodium disorders are water-balance disorders; potassium/magnesium determine electrical stability.",
    "Hyponatremia: check serum osmolality, volume status, then urine osmolality/Na. Hypernatremia: water deficit. HyperK: peaked T → PR/QRS widening → sine wave. HypoK: U waves, weakness, ileus. HypoMg causes refractory hypoK/hypoCa.",
    table(["Disorder","ECG / clinical clue","Immediate high-risk move"], [["Severe symptomatic hyponatremia","Seizure, cerebral edema","Careful hypertonic saline; avoid rapid overcorrection"],["Hyperkalemia with ECG change","Peaked T, wide QRS","IV calcium stabilizes → insulin/glucose shifts → remove K"],["Hypokalemia","U waves, arrhythmia","Replace K; correct Mg"],["Hypercalcemia","Stones/bones/groans, short QT","Fluids; cause-specific therapy"],["Hypocalcemia","Tetany, long QT, Chvostek/Trousseau","Calcium; check Mg"],["Hypermagnesemia","Hyporeflexia, bradycardia","IV calcium + fluids/diuresis/dialysis"]]),
    "Corrected Na in hyperglycemia rises as glucose falls; pseudohyponatremia occurs with extreme lipids/proteins using some lab methods. PTH raises Ca, lowers phosphate; vitamin D raises both intestinally.",
    "Rapid correction of chronic hyponatremia risks osmotic demyelination; rapid correction of chronic hypernatremia risks cerebral edema.",
    "Calcium stabilizes the hyperK heart; insulin shifts K; kidneys/gut remove it.", "Acid-base · Diuretics · SIADH/DI"),

  C("aging-physiology", "Behavior & Ethics", "Normal aging physiology vs disease", "high", ["report","common"],
    "Normal aging reduces reserve, not function to zero. Distinguish expected gradual change from abrupt decline, focal deficit, weight loss, or loss of independence.",
    "Renal mass/GFR and concentrating ability fall; total body water and lean mass fall while fat fraction rises; arterial stiffness and systolic BP rise; lung elastic recoil/chest compliance fall; sleep becomes lighter; presbyopia/presbycusis increase.",
    table(["System","Expected aging change","Not normal"], [["Cognition","Slower retrieval; preserved function","Delirium, major functional loss, focal deficits"],["Kidney","Lower GFR/concentrating reserve","Rapid creatinine rise, active sediment"],["Cardio","Stiffer arteries, lower max HR","Syncope, new HF, pathologic murmur"],["Lung","FEV1/FVC and vital capacity decline modestly","Hypoxemia at rest, major dyspnea"],["Bone/muscle","Sarcopenia, bone loss","Severe weakness, recurrent falls without evaluation"],["Sexual","Slower response; menopause","Pain/bleeding or abrupt endocrine signs"]]),
    "Creatinine can look normal despite reduced GFR because muscle mass and creatinine generation fall.",
    "Do not label depression, delirium, incontinence, or disabling memory loss as normal aging.",
    "Reserve falls; red flags are rapid, focal, or function-losing.", "Pharmacokinetics · Delirium · Vitamins"),

  C("statistical-significance", "Biostats & PK", "Statistical significance, power, and distributions", "critical", ["report","formula","common"],
    "Type I error is a false positive (α); type II is a false negative (β); power = 1−β. Larger sample size generally narrows confidence intervals and raises power.",
    "For ratios, CI crossing 1 is nonsignificant; for differences, crossing 0 is nonsignificant. p is probability of data this extreme under the null—not probability the null is true.",
    table(["Concept","Change that increases it","Fast clue"], [["Power","Larger n, larger effect, lower variance, higher α","Detects a real effect"],["Type I error α","Higher significance threshold / multiple testing","Reject true null"],["Type II error β","Small n, noisy data, small effect","Miss real effect"],["Positive skew","Long right tail","Mean > median > mode"],["Negative skew","Long left tail","Mean < median < mode"],["Standard error","SD / √n","Shrinks as n grows"]]),
    "Bonferroni correction lowers per-comparison α to reduce familywise type I error. Intention-to-treat preserves randomization and usually biases toward null when crossovers occur.",
    "Statistical significance does not imply clinical importance; a tiny effect can be significant in a huge sample.",
    "Alpha accuses falsely; beta misses; power catches.", "Trial analysis · Biostatistics · Study design"),

  C("colon-polyps", "GI & Nutrition", "Colon polyps and colorectal cancer pathways", "critical", ["report","common"],
    "Adenomas are premalignant; size, villous architecture, and high-grade dysplasia increase risk. Hyperplastic polyps are usually benign, while serrated lesions can be premalignant.",
    "Conventional adenoma-carcinoma: APC loss → KRAS activation → p53 loss. Lynch: mismatch repair failure → microsatellite instability, right-sided colon/endometrial and other cancers, few polyps.",
    table(["Lesion / syndrome","Path","Clue"], [["Tubular adenoma","Dysplastic glands","Common; lower risk when small"],["Villous adenoma","Villous projections","Higher malignant risk; may secrete mucus/K"],["Sessile serrated lesion","CpG methylation/BRAF pathway","Right colon; subtle flat lesion"],["FAP","Germline APC","Hundreds-thousands; colectomy strategy"],["Lynch","MLH1/MSH2/MSH6/PMS2","Cancer young, few polyps, MSI"],["Peutz-Jeghers","STK11 hamartomas","Mucocutaneous pigment; intussusception/cancer risk"]]),
    "Colon cancer often causes iron-deficiency anemia on the right and obstruction/change in stool caliber on the left. CEA monitors; it does not screen.",
    "A benign-sounding polyp can still be premalignant if it is adenomatous or sessile serrated. Hyperplastic is not the same as sessile serrated.",
    "APC starts, KRAS grows, p53 transforms.", "Cancer genes · Iron deficiency · GI obstruction"),

  C("breast-pathology", "Endocrine & Repro", "Breast masses and malignant pathology", "critical", ["report","common"],
    "Age plus mass character and pathology separate benign from malignant. A new hard fixed mass, skin/nipple retraction, bloody discharge, or nodes requires cancer evaluation.",
    "Fibroadenoma: young, mobile rubbery, stromal. Fibrocystic change: cyclic pain/lumpy; apocrine metaplasia. Intraductal papilloma: bloody discharge, subareolar. Fat necrosis: trauma, calcification, mimics cancer.",
    table(["Cancer","Path clue","Pattern"], [["Invasive ductal/NST","Desmoplastic hard mass","Most common invasive type"],["Invasive lobular","E-cadherin loss; single-file cells","Bilateral/multifocal; subtle"],["DCIS","Duct-confined; comedo calcifications","No basement-membrane invasion"],["LCIS","E-cadherin loss; incidental","Risk marker both breasts"],["Paget disease","Malignant cells in nipple epidermis","Eczematous nipple + underlying duct cancer"],["Inflammatory cancer","Dermal lymphatic invasion","Peau d’orange; no true infection"]]),
    "ER/PR positivity predicts endocrine response; HER2 amplification predicts anti-HER2 therapy. Sentinel nodes assess lymphatic spread.",
    "Mastitis in lactation is painful/infectious; persistent inflammatory skin change or mass despite treatment needs malignancy evaluation.",
    "Mobile young mass fibroadenoma; single-file cells lobular; orange skin blocks lymph.", "Reproductive cancers · BRCA · Tumor markers"),

  C("testicular-tumors", "Endocrine & Repro", "Testicular and germ-cell tumors", "critical", ["report","common"],
    "A painless intratesticular mass is cancer until proven otherwise. Ultrasound first; radical inguinal orchiectomy establishes diagnosis—avoid transscrotal biopsy.",
    "Seminoma: uniform fried-egg cells, radiosensitive, PLAP/OCT3/4, may raise hCG but never AFP. Embryonal carcinoma: aggressive, hemorrhagic. Yolk sac: Schiller-Duval, AFP. Choriocarcinoma: hCG, hematogenous, small primary. Teratoma: malignant potential in postpubertal men.",
    table(["Tumor","Marker","Clue"], [["Seminoma","± hCG; AFP normal","Homogeneous; lymphatic spread"],["Embryonal carcinoma","AFP and/or hCG","Aggressive, hemorrhage/necrosis"],["Yolk sac","AFP","Most common child; Schiller-Duval"],["Choriocarcinoma","hCG","Gynecomastia/hyperthyroid; early blood spread"],["Leydig cell","Androgens/estrogen","Reinke crystals; precocious puberty/gynecomastia"],["Sertoli cell","Sometimes estrogen","Can link to Peutz-Jeghers/Carney"]]),
    "Testicular lymph drains to para-aortic nodes; scrotal skin drains to superficial inguinal nodes.",
    "Any elevated AFP excludes a pure seminoma. A hydrocele transilluminates; a solid intratesticular tumor does not.",
    "Seminoma never makes AFP; yolk sac does.", "Tumor markers · Reproductive anatomy · Cryptorchidism"),

  C("liver-cirrhosis", "GI & Nutrition", "Hepatitis, cirrhosis, and portal hypertension", "critical", ["report","common"],
    "Hepatocellular injury raises AST/ALT; cholestasis raises alkaline phosphatase. Cirrhosis causes portal hypertension plus synthetic failure.",
    "Portal HTN: varices, splenomegaly/thrombocytopenia, ascites, caput medusae. Synthetic failure: low albumin, high INR. Encephalopathy: confusion/asterixis from ammonia and other toxins.",
    table(["Pattern","Clue","Association"], [["Alcoholic hepatitis","AST:ALT often >2; neutrophils/Mallory","Tender hepatomegaly, jaundice"],["Viral hepatitis","AST/ALT marked","Risk/exposure + serology"],["Hemochromatosis","Iron, ferritin, transferrin saturation ↑","Bronze, diabetes, heart, joints; HFE"],["Wilson","Low ceruloplasmin; urine copper ↑","Liver + neuro + Kayser-Fleischer"],["α1-antitrypsin","PAS+ diastase-resistant globules","Liver disease + panacinar emphysema"],["Budd-Chiari","Hepatic vein thrombosis","Painful hepatomegaly, ascites; hypercoagulable"]]),
    "Ascites from portal HTN commonly has SAAG ≥1.1. Spontaneous bacterial peritonitis is diagnosed by ascitic neutrophils ≥250/µL.",
    "AST:ALT >2 suggests alcohol but is not absolute. Normal aminotransferases do not exclude advanced cirrhosis.",
    "Portal pressure enlarges spleen/veins; synthetic failure lowers albumin and clotting.", "PBC/PSC · Hepatitis B · Pancreatitis"),

  C("bowel-obstruction-ischemia", "GI & Nutrition", "Bowel obstruction, volvulus, intussusception, and ischemia", "critical", ["report","common"],
    "Obstruction gives crampy pain, vomiting, distention, obstipation, and dilated loops; ischemia gives pain out of proportion and can progress to bloody stool/peritonitis.",
    "Small bowel obstruction: adhesions/hernias, central dilated loops, step-ladder air-fluid levels. Large bowel: cancer/diverticular/volvulus. Sigmoid volvulus coffee bean; cecal volvulus displaced dilated cecum. Intussusception: episodic pain, currant jelly, target sign.",
    table(["Condition","Classic clue","Mechanism/risk"], [["Acute mesenteric ischemia","Severe pain, mild early exam","SMA embolus often AF"],["Ischemic colitis","Crampy LLQ + bloody stool","Low flow; watershed splenic flexure/rectosigmoid"],["SMA syndrome","Postprandial vomiting after weight loss","Duodenum compressed between SMA/aorta"],["Hirschsprung","No meconium, explosive exam","Neural crest failure; absent ganglia"],["Meckel diverticulum","Painless child bleed","Vitelline duct; ectopic gastric tissue"],["Intussusception","Child episodic pain/target","Lead point; air enema diagnosis/treatment"]]),
    "Strangulation/closed-loop obstruction causes ischemia, fever, leukocytosis, continuous pain, acidosis, and peritoneal signs—surgical emergency.",
    "Diarrhea can occur early in partial obstruction; bowel sounds may become quiet late, so neither excludes obstruction.",
    "Pain out of proportion = mesenteric ischemia until proven otherwise.", "Colon cancer · GI anatomy · Hernias"),

  C("arthritis-patterns", "Neuro & MSK", "OA, RA, gout, pseudogout, and septic joint", "critical", ["report","common"],
    "First decide inflammatory versus mechanical, then mono- versus polyarticular. A hot acutely swollen joint must be aspirated when infection is possible.",
    "OA: pain worse use, brief morning stiffness, DIP/PIP, osteophytes. RA: symmetric MCP/PIP, prolonged morning stiffness, spares DIP, systemic. Gout: needle-shaped negatively birefringent urate. Pseudogout: rhomboid weak positive CPPD/chondrocalcinosis.",
    table(["Joint fluid","WBC tendency","Crystal / clue"], [["Noninflammatory OA","Low","No crystal; osteophytes, joint-space loss"],["Inflammatory RA","Higher","RF/anti-CCP; pannus/erosions"],["Gout","High","Needle, negative birefringence, yellow when parallel"],["CPPD","High","Rhomboid, positive, blue when parallel"],["Septic","Often very high neutrophils","Culture; S aureus common; gonococcal in young"]]),
    "RA extra-articular: nodules, lung disease, scleritis, neuropathy, anemia; cervical atlantoaxial instability. Gout links to renal disease, diuretics, high cell turnover.",
    "Crystals do not exclude concurrent infection. Do not delay arthrocentesis in a toxic hot joint.",
    "OA use hurts; RA morning lasts; gout needles negative; CPPD rhomboids positive.", "Autoantibodies · Diuretics · MSK drug effects"),

  C("msk-trauma-congenital", "Neuro & MSK", "High-yield fractures, compartment syndrome, and pediatric hips", "critical", ["report","common"],
    "Fracture location predicts neurovascular injury; pain out of proportion with passive stretch predicts compartment syndrome before pulses disappear.",
    "Humeral surgical neck → axillary; midshaft → radial; supracondylar → median/AIN + brachial artery; medial epicondyle → ulnar. Fibular neck → common fibular. Posterior hip dislocation → sciatic.",
    table(["Pattern","Clue","Complication"], [["Scaphoid fracture","Snuffbox tenderness; occult early","Avascular necrosis proximal fragment"],["Femoral neck fracture","Short externally rotated leg","AVN/nonunion"],["Posterior hip dislocation","Dashboard; flexed/adducted","Sciatic injury"],["Developmental hip dysplasia","Barlow/Ortolani; asymmetric folds","Early harness; later gait"],["SCFE","Obese adolescent; knee/hip pain","Posteromedial slip; AVN risk"],["Legg-Calvé-Perthes","Boy 4–10; limp","Idiopathic femoral head AVN"]]),
    "Compartment syndrome: severe pain, tense compartment, passive-stretch pain, paresthesia; emergent fasciotomy. Pulselessness is late.",
    "A normal initial x-ray does not exclude scaphoid fracture; immobilize and repeat/advanced image when suspicion remains.",
    "Passive stretch pain precedes pulselessness.", "Peripheral nerves · Bone tumors · Steroid injury"),

  C("cns-infections", "Neuro & MSK", "Meningitis, encephalitis, and brain abscess", "critical", ["micro","report","common"],
    "Use CSF pattern plus age/risk. Do not delay empiric treatment for imaging unless focal deficits, papilledema, major altered consciousness, new seizure, or immune compromise raises herniation risk.",
    "Bacterial CSF: neutrophils, high protein, low glucose/opening pressure high. Viral: lymphocytes, normal glucose. TB/fungal: lymphocytes, high protein, low glucose. HSV encephalitis: temporal lobes, seizures, RBCs; acyclovir.",
    table(["Patient","Common bacterial anchors","Empiric exam pattern"], [["Neonate","GBS, E coli, Listeria","Ampicillin + cefotaxime/gentamicin pattern"],["Child/adult","S pneumoniae, N meningitidis","Ceftriaxone + vancomycin"],["Older/immunocompromised","Add Listeria","Add ampicillin"],["Neurosurgery/shunt","Staph + resistant Gram−","Vancomycin + antipseudomonal β-lactam"],["Brain abscess","Strep/anaerobes; S aureus after trauma","Ring lesion + focal deficit; source matters"]]),
    "Dexamethasone is given with/before first antibiotics in selected suspected pneumococcal meningitis. Close meningococcal contacts need chemoprophylaxis.",
    "HSV encephalitis is not a wait-for-PCR situation when strongly suspected—start acyclovir. Viral meningitis usually preserves glucose.",
    "Bacteria eat glucose; HSV attacks temporal lobes.", "Antibiotic anchors · Croup · Immunodeficiency"),

  C("head-trauma", "Neuro & MSK", "Head trauma, intracranial bleeds, and herniation", "critical", ["report","common"],
    "Bleed shape, vessel, tempo, and deficit localize trauma. A declining patient after a lucid interval needs urgent evaluation for epidural hematoma.",
    "Epidural: middle meningeal artery, temporal fracture, biconvex, cannot cross sutures. Subdural: bridging veins, crescent, elderly/alcohol/infant, can cross sutures. SAH: thunderclap, basal cisterns, berry aneurysm.",
    table(["Herniation","Compressed structure","Finding"], [["Uncal","CN III + PCA + cerebral peduncle","Ipsilateral blown pupil; contralateral weakness; possible ipsi Kernohan"],["Central","Diencephalon/midbrain downward","Progressive consciousness loss, small→midposition pupils"],["Subfalcine","ACA","Contralateral leg weakness"],["Tonsillar","Medulla","Respiratory/cardiovascular collapse"]]),
    "Raised ICP: headache/vomiting, papilledema, Cushing triad (HTN, bradycardia, irregular breathing). Hyperventilation is a short bridge, not definitive therapy.",
    "A lucid interval is classic but not required for epidural hematoma. Subdural blood can cross sutures but is limited by dural reflections.",
    "Lens = epidural artery; crescent = subdural veins; thunderclap = SAH.", "Stroke · Cranial nerves · Trauma"),

  C("renal-obstruction", "Renal & Acid-Base", "Postrenal obstruction, BPH, and urinary trauma", "critical", ["report","common"],
    "Postrenal AKI requires bilateral obstruction or a single functioning kidney. Ultrasound looks for hydronephrosis; immediate bladder decompression treats retention.",
    "BPH: hesitancy, weak stream, incomplete emptying, smooth enlarged prostate. Prostate cancer: hard irregular nodule, bone pain/blastic lesions. α1 blockers relax outlet; 5α-reductase inhibitors shrink prostate over months.",
    table(["Injury / obstruction","Clue","Next principle"], [["Posterior urethral injury","Pelvic fracture, blood at meatus, high-riding prostate","Retrograde urethrogram before catheter"],["Anterior urethral injury","Straddle injury, perineal hematoma","Urethral imaging"],["Bladder rupture intraperitoneal","Blow to full bladder; contrast surrounds bowel","Surgical repair pattern"],["Bladder rupture extraperitoneal","Pelvic fracture; flame-shaped contrast","Catheter drainage often"],["Posterior urethral valves","Male infant hydronephrosis/poor stream","Congenital outlet obstruction"]]),
    "Tamsulosin is α1A-selective and can cause orthostasis/ejaculatory effects; finasteride inhibits 5α-reductase and lowers DHT/PSA over time.",
    "Blood at the urethral meatus after pelvic trauma means do not blindly pass a Foley.",
    "Meatus blood: image urethra first. Smooth prostate BPH; hard prostate cancer.", "Incontinence · ADPKD · Kidney stones"),

  C("respiratory-infections", "Cardio & Pulm", "Upper and lower respiratory infection patterns", "critical", ["micro","report","common"],
    "Localize infection by syndrome: sinus/ear, epiglottis/croup, bronchioles, alveoli, or abscess. Consolidation increases fremitus and causes bronchial breath sounds.",
    "Lobar pneumonia: fever, productive cough, focal crackles/dullness. Atypical: dry cough, diffuse interstitial pattern. Aspiration: dependent segments, anaerobes if poor dentition/abscess. Post-influenza necrotizing pneumonia suggests S aureus.",
    table(["Setting","Organism anchor","Clue"], [["Typical CAP","S pneumoniae","Lobar consolidation, rust sputum"],["COPD/smoker","H influenzae, Moraxella, pneumococcus","Exacerbation/pneumonia"],["Alcohol/aspiration","Klebsiella/anaerobes","Currant jelly or abscess-dependent lobe"],["CF/bronchiectasis","Pseudomonas, S aureus","Recurrent, green pigment"],["Bronchiolitis infant","RSV","Wheeze/crackles; hyperinflation"],["Epiglottitis","H influenzae/S aureus/strep","Drool, tripod, thumbprint; airway first"]]),
    "Pleural effusion decreases fremitus; consolidation increases it. Lung abscess has cavity/air-fluid level; empyema is pus in pleural space and requires drainage.",
    "Do not examine the throat aggressively in suspected epiglottitis. Stridor localizes upper-airway obstruction; wheeze lower-airway narrowing.",
    "Consolidation conducts vibration; effusion blocks it.", "Croup · Antibiotic anchors · Obstructive lung disease"),

  C("skin-viruses-burns", "Microbiology", "Skin viruses, burns, and pressure injury", "high", ["micro","report","common"],
    "Vesicle distribution identifies herpes; burn depth and total body surface area guide fluid needs; pressure injury depth defines stage.",
    "HSV-1/2: painful grouped vesicles, multinucleated giant cells. VZV: dermatomal painful vesicles; disseminates in immunocompromise. Molluscum: umbilicated papules, Henderson-Patterson bodies. HPV: verrucae/koilocytes; high-risk 16/18 E6/E7.",
    table(["Pattern","Clue","High-yield risk"], [["Eczema herpeticum","Painful monomorphic vesicles in eczema","Disseminated HSV; acyclovir"],["Herpes zoster","One dermatome, pain","Postherpetic neuralgia; ophthalmic emergency"],["Burn partial thickness","Blisters, painful, blanching","Dermis partly intact"],["Burn full thickness","Dry/leathery, painless center","Nerves destroyed; graft often"],["Pressure stage 2","Partial skin loss","Exposed dermis"],["Pressure stage 3/4","Fat / muscle-bone exposed","Increasing depth; unstageable if eschar hides"]]),
    "Parkland formula: 4 mL × kg × %TBSA crystalloid in first 24 h, half in first 8 h from burn time; titrate to urine output/clinical response. Adult rule of nines estimates TBSA.",
    "A painless burn can be deeper, not milder. Do not count superficial erythema in TBSA for resuscitation.",
    "Grouped painful vesicles herpes; umbilicated molluscum; koilocytes HPV.", "Antivirals · Fluid volume · Immunodeficiency"),

  C("labor-fetal-tracing", "Endocrine & Repro", "Labor, fetal-heart tracings, and preconception", "critical", ["report","common"],
    "Fetal tracing questions are mechanism questions: early decelerations are head compression, variable are cord compression, late are uteroplacental insufficiency.",
    "Normal baseline 110–160 with moderate variability is reassuring. Recurrent late decels: maternal repositioning, stop uterotonics, treat hypotension, evaluate for delivery. Variable decels: reposition; consider amnioinfusion in selected recurrent cases.",
    table(["Pattern","Timing / shape","Meaning"], [["Early decel","Mirrors contraction","Head compression; vagal, usually benign"],["Variable decel","Abrupt V/W, variable timing","Cord compression"],["Late decel","Begins after contraction starts; nadir after peak","Uteroplacental insufficiency"],["Sinusoidal","Smooth regular wave","Severe fetal anemia"],["Absent variability + recurrent decels/brady","Category III pattern","Prompt resuscitation and delivery assessment"]]),
    "Preconception: folic acid before conception prevents neural-tube defects; optimize diabetes/HTN, review teratogens, vaccines, genetics, and substance use. Live vaccines are avoided during pregnancy.",
    "Do not call every deceleration fetal distress. Variability and the deceleration type determine concern.",
    "Early head, variable cord, late placenta.", "Pregnancy complications · Teratogens · Newborn"),

  C("newborn-puerperium", "Endocrine & Repro", "Newborn and postpartum diagnosis patterns", "critical", ["report","common"],
    "Age in hours/days plus maternal risk separates transient transition from sepsis, hemolysis, congenital disease, and postpartum complications.",
    "Respiratory distress syndrome: preterm, surfactant deficiency, ground glass; maternal diabetes risk. Transient tachypnea: C-section, retained fluid, hyperinflation/fissure fluid. Meconium aspiration: term/post-term, coarse patchy opacities. Group B strep/E coli sepsis: respiratory instability, temperature change, poor feeding.",
    table(["Pattern","Clue","Mechanism"], [["Physiologic jaundice","After 24 h, peak days 3–5","Immature conjugation + RBC turnover"],["Pathologic jaundice","First 24 h / rapid / direct bilirubin","Hemolysis, infection, obstruction"],["Neonatal abstinence","Irritable, high cry, diarrhea, tremor","Opioid withdrawal"],["Postpartum endometritis","Fever, uterine tenderness, foul lochia","Polymicrobial; risk C-section"],["Postpartum thyroiditis","Hyper then hypo months postpartum","Autoimmune"],["Sheehan syndrome","Hemorrhage → failure to lactate/amenorrhea","Pituitary ischemic necrosis"]]),
    "Postpartum hemorrhage 4 Ts: Tone (atony), Trauma, Tissue retained, Thrombin coagulopathy. A boggy uterus is tone; a firm uterus with bleeding suggests trauma.",
    "Jaundice in the first 24 hours is never physiologic. Neonatal sepsis may present without fever.",
    "First-day jaundice is pathologic; postpartum bleeding: Tone, Trauma, Tissue, Thrombin.", "Labor · Pituitary · Pediatric lungs"),

  C("cytopenias", "Heme & Onc", "Cytopenias, pancytopenia, and marrow clues", "critical", ["report","common"],
    "A cytopenia is production failure, destruction/consumption, sequestration, or dilution. Reticulocytes and smear decide whether marrow is responding.",
    "Low retic suggests marrow/renal/nutrient failure; high retic suggests loss/hemolysis. Pancytopenia with hypocellular fatty marrow = aplastic anemia. Massive spleen can sequester all lines. Blasts/dysplasia suggest marrow neoplasm.",
    table(["Pattern","Clue","Classic cause"], [["Isolated thrombocytopenia","Normal RBC/WBC; large platelets","ITP, drug immune"],["Neutropenia","Infection risk; ANC low","Chemo/drugs, severe infection, autoimmune"],["Aplastic anemia","Pancytopenia, hypocellular marrow, no splenomegaly","Drugs, radiation, hepatitis, autoimmune"],["Myelophthisis","Tear drops, nucleated RBC, leukoerythroblastic","Marrow infiltration/fibrosis"],["Hypersplenism","Big spleen, multiple low lines","Portal HTN, hematologic disease"],["MDS","Older, macrocytosis/cytopenias, dysplasia","Ineffective hematopoiesis; AML risk"]]),
    "Thrombotic microangiopathy has schistocytes and low platelets; immune destruction typically does not fragment RBCs.",
    "Aplastic anemia usually lacks splenomegaly; splenomegaly points toward sequestration, malignancy, infection, or hemolysis.",
    "Low retic: factory problem. High retic: loss/destruction.", "Anemia · TTP/DIC · Heme neoplasms"),

  C("substance-patterns", "Behavior & Ethics", "Substance intoxication and withdrawal", "critical", ["drug","report","common"],
    "Intoxication and withdrawal often point in opposite autonomic directions. Stabilize airway/glucose/temperature before naming the substance.",
    "Alcohol intoxication: disinhibition/ataxia; withdrawal: tremor, autonomic overdrive, seizures, delirium. Opioid intoxication: miosis/respiratory depression; withdrawal: mydriasis, diarrhea, aches, piloerection. Stimulant intoxication: agitation, HTN, diaphoresis, mydriasis.",
    table(["Substance","Intoxication","Withdrawal / treatment anchor"], [["Alcohol","Ataxia, nystagmus, hypoglycemia","Benzodiazepines; thiamine before/with glucose"],["Opioid","Pinpoint, slow breathing","Naloxone intoxication; withdrawal not usually fatal; buprenorphine/methadone treatment"],["Benzodiazepine","Sedation","Seizures; gradual taper"],["Cocaine/amphetamine","Chest pain, agitation, hyperthermia","Crash: sleep/depression; benzodiazepines for acute agitation"],["PCP","Violence, vertical/horizontal nystagmus, analgesia","Support/benzodiazepines"],["Cannabis","Conjunctival injection, appetite, time distortion","Irritability/sleep change"],["Nicotine","Stimulation then toxicity","Varenicline partial agonist; bupropion/NRT"]]),
    "Flumazenil can precipitate seizures in chronic benzodiazepine use or mixed overdose. Cocaine chest pain is treated with benzodiazepines and ACS care; avoid reflexive pure β-blockade in classic exam framing.",
    "Opioid withdrawal is miserable but generally not fatal; alcohol/benzodiazepine withdrawal can be fatal.",
    "Wet and wide pupils stimulant; pinpoint and slow opioid.", "Toxidromes · Psych drugs · Alcohol metabolism"),

  C("autonomic-antagonists", "Pharmacology", "Alpha blockers, beta blockers, and common autonomic traps", "high", ["drug","common"],
    "α1 blockade lowers vascular/urinary smooth-muscle tone; β1 blockade lowers heart rate/renin; β2 blockade risks bronchospasm and masks adrenergic hypoglycemia signs.",
    "Prazosin/doxazosin/terazosin: α1, BPH/HTN, first-dose syncope. Tamsulosin: α1A, BPH. Phenoxybenzamine: irreversible nonselective α, pheo pre-op. Phentolamine: reversible α. Propranolol: nonselective β; metoprolol/atenolol: β1-selective; carvedilol/labetalol: α1+β.",
    table(["Drug","Best anchor","Signature"], [["Propranolol","Tremor, performance anxiety, migraine, portal HTN","Bronchospasm; masks hypoglycemia"],["Metoprolol/bisoprolol","β1; HFrEF/rate/ischemia","Bradycardia/AV block"],["Carvedilol","α1+β; HFrEF","Orthostasis + bradycardia"],["Labetalol","α1+β; pregnancy/emergency patterns","Orthostasis, bradycardia"],["Phenoxybenzamine","Pheo preparation","Reflex tachycardia, orthostasis"],["Tamsulosin","BPH outlet","Ejaculatory effects, floppy iris"]]),
    "Clonidine is central α2 agonist that lowers sympathetic outflow; abrupt withdrawal causes rebound HTN. Methyldopa is central α2 and can cause Coombs-positive hemolysis.",
    "β1 selectivity is dose-dependent, not absolute. In pheo, α blockade must precede β blockade.",
    "Prazosin opens prostate/vessels; metoprolol minds the heart; carvedilol blocks alpha and beta.", "Receptors · Pheochromocytoma · Heart failure"),

  C("acs-pericarditis", "Cardio & Pulm", "ACS, pericarditis, and tamponade", "critical", ["report","common"],
    "Ischemic chest pain is pressure with exertion/risk factors; STEMI is acute coronary occlusion requiring immediate reperfusion. Pericarditis is sharp/pleuritic, better leaning forward, with diffuse ST elevation/PR depression.",
    "NSTEMI: troponin rise without persistent ST elevation. Unstable angina: ischemic symptoms without biomarker necrosis. Posterior MI: ST depression V1-V3 with tall R. Right-ventricular MI: hypotension/JVD/clear lungs, preload dependent.",
    table(["Syndrome","ECG / clue","Core mechanism"], [["STEMI","Territorial ST elevation","Transmural ischemia from occlusive thrombus"],["NSTEMI","ST depression/T inversion possible","Subendocardial necrosis"],["Stable angina","Exertional, resolves rest","Fixed plaque demand mismatch"],["Vasospastic","Rest, transient ST elevation","Coronary spasm"],["Pericarditis","Diffuse ST ↑, PR ↓","Inflamed pericardium"],["Tamponade","Hypotension, JVD, muffled heart; pulsus paradoxus","Impaired filling; equalized diastolic pressure"]]),
    "Acute ischemia impairs relaxation first, then contraction, then ECG changes, then symptoms/necrosis. Troponin indicates injury, not automatically plaque rupture.",
    "Nitrates can worsen hypotension in right-ventricular infarction and with PDE5 inhibitors. Pericarditis ST changes are diffuse, not territorial reciprocal patterns.",
    "Territorial ST = infarct; diffuse ST/PR down = pericarditis; JVD+hypotension = tamponade.", "Shock · Murmurs · Antiplatelets"),

  C("endocarditis", "Cardio & Pulm", "Endocarditis: organism, valve, and immune clues", "critical", ["micro","common"],
    "Persistent bacteremia plus a compatible valve lesion creates infective endocarditis; cultures before antibiotics when stable, then echocardiography.",
    "S aureus: acute, normal/prosthetic valves, IVDU tricuspid. Viridans: subacute damaged valves after dental source. S epidermidis: prosthetic valve. Enterococcus: GI/GU. S gallolyticus: colon neoplasia. HACEK: culture-demanding oral Gram-negative group.",
    table(["Finding","Mechanism"], [["Janeway lesions","Painless septic emboli on palms/soles"],["Osler nodes","Painful immune-complex nodules"],["Roth spots","Retinal hemorrhage with pale center"],["Splinter hemorrhage","Nail-bed microemboli"],["Low complement/GN","Immune-complex disease"],["New regurgitant murmur/HF","Valve destruction"]]),
    "Nonbacterial thrombotic endocarditis: sterile vegetations in malignancy/hypercoagulability. Libman-Sacks: sterile vegetations on either side of valve in SLE/APS.",
    "A single negative culture does not exclude endocarditis, especially after antibiotics or with fastidious organisms. IVDU commonly involves tricuspid and septic pulmonary emboli.",
    "S aureus acute; viridans after dental; gallolyticus points to colon.", "Murmurs · Glomerulonephritis · Antibiotics"),

  C("lung-cancers", "Cardio & Pulm", "Lung cancer and paraneoplastic patterns", "high", ["report","common"],
    "Central versus peripheral location plus paraneoplastic syndrome identifies lung cancer histology.",
    "Small cell: central, neuroendocrine, ACTH/ADH/Lambert-Eaton, aggressive, not surgical. Squamous: central/cavitary, PTHrP hypercalcemia, keratin pearls. Adenocarcinoma: peripheral, gland/mucin, common in nonsmokers. Large cell: peripheral, poorly differentiated, can make β-hCG.",
    table(["Cancer","Marker/path","Clue"], [["Small cell","Chromogranin/synaptophysin; small blue cells","SIADH, Cushing, Lambert-Eaton"],["Squamous","Keratin pearls/intercellular bridges","Hypercalcemia; cavitation"],["Adenocarcinoma","Glands/mucin; EGFR/ALK/KRAS subsets","Peripheral; nonsmoker common"],["Large cell","Poorly differentiated","Peripheral bulky; β-hCG possible"],["Mesothelioma","Calretinin; asbestos","Pleural rind/effusion; not smoking-linked"]]),
    "Pancoast tumor at apex invades lower brachial plexus/sympathetic chain → shoulder/arm pain, hand weakness, Horner syndrome.",
    "Clubbing and hypertrophic osteoarthropathy can be paraneoplastic. Small cell is treated systemically because early spread makes surgery ineffective.",
    "Small cell secretes; squamous raises calcium; adeno sits peripheral.", "Pulmonary patterns · Paraneoplastic syndromes · Smoking"),

  C("heavy-metals", "Pharmacology", "Heavy metals and chelators", "critical", ["drug","report","common"],
    "Metal poisoning questions pair exposure with GI, neuro, renal, and hematologic clues; then ask for the matching chelator.",
    "Lead: old paint/battery, abdominal pain, cognitive/neuropathy, microcytic anemia with basophilic stippling, Fanconi in children/wrist-foot drop in adults. Mercury: neuropsychiatric, tremor, gingivostomatitis. Arsenic: garlic odor, vomiting/diarrhea, QT, neuropathy, Mee lines. Iron: GI corrosion, shock, liver failure.",
    table(["Toxin","Mechanism / clue","Chelator"], [["Lead, mild-moderate","ALA dehydratase + ferrochelatase inhibition","Succimer"],["Lead, severe/encephalopathy","Severe neuro/GI/anemia","EDTA + dimercaprol pattern"],["Mercury/arsenic","Sulfhydryl binding","Dimercaprol or succimer depending setting"],["Iron","Free-radical injury; high AG; radiopaque tablets","Deferoxamine (urine can turn vin-rose)"],["Copper/Wilson","Low ceruloplasmin, liver/neuro","Penicillamine or trientine; zinc lowers absorption"],["Thallium","Painful neuropathy + alopecia","Prussian blue"]]),
    "Lead also raises zinc protoporphyrin. Arsenic exposure is associated with skin changes and certain cancers after chronic exposure.",
    "Basophilic stippling is suggestive, not unique to lead. Do not give dimercaprol for iron; use deferoxamine.",
    "Lead-Succimer; iron-deferoxamine; copper-penicillamine; thallium-Prussian blue.", "Heme synthesis · Toxidromes · Renal tubules"),

  C("rheum-pain-drugs", "Pharmacology", "NSAIDs, gout drugs, and rheumatoid therapy", "high", ["drug","report","common"],
    "NSAIDs inhibit COX/prostaglandins; colchicine blocks microtubules/neutrophil migration; urate-lowering drugs prevent gout but do not rapidly treat an acute flare.",
    "Aspirin irreversibly acetylates COX. Celecoxib favors COX-2. Colchicine causes diarrhea and marrow/neuromuscular toxicity. Allopurinol/febuxostat inhibit xanthine oxidase. Probenecid increases uric-acid excretion.",
    table(["Drug","Use anchor","Signature"], [["NSAIDs","Pain/inflammation, acute gout","GI ulcer, renal afferent constriction, Na retention; aspirin tinnitus"],["Colchicine","Acute gout/prophylaxis","Diarrhea; myopathy/marrow, CYP interactions"],["Allopurinol","Chronic urate lowering, tumor lysis","Rash/SJS; raises azathioprine/6-MP toxicity"],["Probenecid","Uricosuric","Stones; blocks penicillin secretion"],["Methotrexate","RA anchor DMARD","Marrow/liver/lung; folate; teratogenic"],["Hydroxychloroquine","SLE/RA","Retinal toxicity; eye screening"],["TNF inhibitors","RA/IBD/psoriasis","TB/HBV reactivation, serious infection"]]),
    "Acetaminophen lowers pain/fever with little anti-inflammatory action; overdose depletes glutathione and causes hepatic necrosis, treated with N-acetylcysteine.",
    "Starting urate-lowering therapy can precipitate a flare, so anti-inflammatory prophylaxis is often used. Aspirin at low dose decreases urate excretion.",
    "Colchicine calms neutrophils; allopurinol stops urate production.", "Arthritis diagnosis · GI adverse effects · Immunosuppression"),

  C("other-antivirals", "Pharmacology", "Influenza, hepatitis, and respiratory antivirals", "high", ["drug","micro","common"],
    "Antiviral names are easiest by viral protein: influenza neuraminidase, influenza cap-dependent endonuclease, HBV reverse transcriptase, HCV protease/polymerase/NS5A.",
    "Oseltamivir/zanamivir inhibit neuraminidase and block influenza virion release; baloxavir inhibits cap-dependent endonuclease. Ribavirin is a guanosine analog with hemolytic anemia/teratogenicity. Palivizumab is anti-RSV F monoclonal prophylaxis for selected infants.",
    table(["Drug/class","Virus","Signature"], [["Oseltamivir","Influenza A/B","Early treatment/prophylaxis; nausea; rare neuropsychiatric"],["Zanamivir","Influenza A/B","Inhaled; bronchospasm risk"],["Baloxavir","Influenza A/B","Single-dose pattern; endonuclease"],["Tenofovir/entecavir","HBV","Polymerase/RT suppression; tenofovir kidney/bone"],["Direct-acting HCV drugs","NS3/4A protease, NS5A, NS5B polymerase","Names: -previr, -asvir, -buvir; interaction check"],["Interferon-α","Selected viral/malignant uses","Flu-like, depression, marrow"],["Palivizumab","RSV prophylaxis","Monoclonal against F protein"]]),
    "HBV therapy suppresses replication but covalently closed circular DNA persists. HCV direct-acting combinations can cure infection.",
    "Acyclovir/ganciclovir need viral kinases; foscarnet does not. Influenza drugs are most useful early but may still be used in severe/high-risk disease.",
    "Flu release = neuraminidase; HCV endings: previr protease, asvir NS5A, buvir polymerase.", "Viral genetics · HIV drugs · Acyclovir"),

  C("contraception-teratogens", "Endocrine & Repro", "Contraception and teratogen patterns", "critical", ["drug","report","common"],
    "Estrogen suppresses FSH and stabilizes endometrium; progestin thickens cervical mucus, thins endometrium, and suppresses LH/ovulation depending dose. Choose method by contraindications and timing.",
    "Combined hormonal contraception increases VTE risk and is avoided in major estrogen contraindications such as smoking age ≥35, migraine with aura, prior VTE/thrombophilia, certain postpartum periods, and some cancers/liver disease. Copper IUD impairs sperm and can increase bleeding; levonorgestrel IUD thickens mucus and decreases bleeding.",
    table(["Exposure","Fetal pattern"], [["ACEi/ARB","Fetal renal failure, oligohydramnios, skull issues"],["Warfarin","Nasal hypoplasia, stippled epiphyses, bleeding"],["Valproate/carbamazepine","Neural-tube defects; valproate neurodevelopment risk"],["Isotretinoin","Craniofacial, cardiac, CNS, thymic"],["Lithium","Ebstein anomaly association"],["Methotrexate","Folate antagonism, loss/malformations"],["Tetracyclines/aminoglycosides","Teeth/bone / ototoxicity patterns"]]),
    "Emergency contraception: levonorgestrel, ulipristal, or copper IUD depending timing/eligibility. Enzyme inducers can reduce hormonal contraceptive effectiveness.",
    "All-or-none embryonic exposure is classically very early; organogenesis weeks 3–8 has greatest structural-malformation risk, while later exposure often affects growth/function.",
    "Estrogen stops FSH; progestin plugs mucus; weeks 3–8 build organs.", "Pregnancy · Anticoagulants · Seizure drugs"),

  C("virus-structure-map", "Microbiology", "Virus quick map: genome, envelope, and shape", "critical", ["micro","diagram","common"],
    "Classify an unknown virus by genome first, then envelope and capsid. Nearly all DNA viruses replicate in the nucleus; poxvirus is the cytoplasmic exception. Most RNA viruses replicate in cytoplasm; influenza and retroviruses have nuclear steps.",
    "Segmented: BOAR—Bunya, Orthomyxo, Arena, Reo. Naked DNA: adeno, papilloma/polyoma, parvo. Enveloped helical human viruses are RNA. Reovirus is naked, segmented, double-stranded RNA; parvovirus is naked single-stranded DNA.",
    table(["Genome","Naked high-yield families","Enveloped high-yield families"], [["DNA","Adeno, papilloma/polyoma, parvo","Herpes, hepadna, pox"],["+ssRNA","Picorna, calici, hepe","Flavi, toga, corona, retro"],["−ssRNA","None","Orthomyxo, paramyxo, rhabdo, filo, arena, bunya"],["dsRNA","Reo","None"]]),
    "Positive-sense RNA can be translated directly. Negative-sense RNA virions must carry RNA-dependent RNA polymerase. Retroviruses carry reverse transcriptase; hepadnavirus is a partially double-stranded DNA virus that also uses reverse transcriptase.",
    "Do not equate envelope with severity. Enveloped viruses are generally detergent/acid sensitive; naked viruses better survive GI and environmental exposure.",
    "BOAR is segmented; pox packs its own cytoplasmic factory.", "Antivirals · Viral genetics · Congenital infections"),

  C("bacteria-visual-map", "Microbiology", "Bacteria quick map: Gram stain, shape, and arrangement", "critical", ["micro","diagram","common"],
    "Start with Gram reaction and shape: purple thick-wall organisms are Gram positive; pink organisms have a thin peptidoglycan layer plus an outer membrane with LPS. Then use arrangement, catalase, coagulase, hemolysis, and oxygen behavior.",
    "Gram-positive cocci: clusters = Staphylococcus; chains/pairs = Streptococcus/Enterococcus. Gram-positive rods include Bacillus/Clostridium, Corynebacterium, and Listeria. Gram-negative diplococci suggest Neisseria or Moraxella; curved/comma rods suggest Vibrio, Campylobacter, or Helicobacter.",
    table(["Visual bucket","Fast discriminator","Examples"], [["G+ cocci clusters","Catalase +","Staphylococcus"],["G+ cocci chains/pairs","Catalase −","Strep, Enterococcus"],["G− diplococci","Oxidase +","Neisseria"],["G− rods","Lactose/MacConkey, oxidase","Enterics, Pseudomonas"],["No Gram stain","Special wall/location","Mycoplasma, Chlamydia, spirochetes, mycobacteria"]]),
    "Gram-positive wall retains crystal violet; Gram-negative outer-membrane lipid A drives septic shock. Acid-fast mycolic acid requires special stain. Mycoplasma lacks a cell wall; Chlamydia is obligately intracellular.",
    "Purple does not mean cocci, and pink does not mean rod. Always read both color and morphology before biochemical clues.",
    "Color → shape → arrangement → one decisive test.", "Antibiotics · Endotoxin · Culture media"),

  C("rbc-morphology", "Heme & Onc", "Erythrocyte morphology: the smear-to-diagnosis map", "critical", ["diagram","report","common"],
    "A smear clue should trigger a short differential, then the clinical context chooses the diagnosis. Schistocytes mean mechanical fragmentation; spherocytes mean membrane loss; target cells mean excess membrane relative to hemoglobin.",
    "Schistocytes: DIC, TTP/HUS, prosthetic valve. Spherocytes: hereditary spherocytosis or warm autoimmune hemolysis. Bite cells/Heinz bodies: G6PD. Target cells: thalassemia, liver disease, HbC, asplenia. Teardrops: marrow infiltration. Howell–Jolly bodies: absent splenic function.",
    table(["Shape","Mechanism","Fast separation"], [["Spherocyte","Membrane surface loss","DAT + warm AIHA; DAT − hereditary"],["Schistocyte","Shear fragmentation","Check platelets, coagulation, valve"],["Target cell","High membrane:Hb ratio","MCV/iron/electrophoresis/liver"],["Bite cell","Splenic removal of Heinz body","Oxidant trigger, G6PD"],["Macro-ovalocyte + hypersegmented neutrophil","Impaired DNA synthesis","B12/folate"]]),
    "Hemolysis raises LDH, indirect bilirubin, and reticulocytes while lowering haptoglobin. Intravascular hemolysis more strongly causes hemoglobinemia/hemoglobinuria; extravascular hemolysis causes splenomegaly.",
    "A negative direct antiglobulin test argues against immune coating; it does not rule out nonimmune hemolysis.",
    "Fragments shear; spheres lose surface; bites lose Heinz bodies.", "Anemia patterns · Microangiopathy · Hemoglobinopathies"),

  C("thalassemia", "Heme & Onc", "Alpha vs beta thalassemia", "critical", ["report","common"],
    "Thalassemia causes microcytosis out of proportion to anemia, often with a normal/high RBC count and normal iron. Alpha disease severity tracks deleted alpha genes; beta disease is reduced or absent beta-chain production.",
    "One alpha deletion: silent. Two: trait. Three: HbH (β4) hemolysis. Four: Hb Barts (γ4), hydrops fetalis. Beta-thal major appears after HbF falls, with severe anemia, marrow expansion, transfusion iron overload; minor is mild microcytosis.",
    table(["Pattern","Electrophoresis","Exam clue"], [["Alpha trait","Often normal","Gene deletion testing; target cells"],["Beta minor","HbA2 ↑, often HbF ↑","Mild anemia, marked microcytosis"],["Beta major","HbF markedly ↑; HbA absent/low","Infancy, crew-cut skull, transfusions"],["Iron deficiency","No diagnostic Hb shift","Ferritin ↓, RDW often ↑"]]),
    "Unpaired globin chains precipitate, causing ineffective erythropoiesis and hemolysis. Beta-chain problems become clinically apparent after the fetal-to-adult hemoglobin switch.",
    "Do not give iron solely because the MCV is low. Confirm deficiency; thalassemia commonly has normal iron stores.",
    "Alpha counts deletions; beta raises A2 in the trait.", "RBC morphology · Iron studies · Hemoglobin electrophoresis"),

  C("acute-leukemias", "Heme & Onc", "Acute leukemias: AML, ALL, and APL emergencies", "critical", ["report","common"],
    "Acute leukemia presents with marrow failure and blasts. Myeloperoxidase/Auer rods support AML; TdT supports lymphoblasts. APL with DIC is an immediate all-trans retinoic acid emergency.",
    "AML is more common in adults; Auer rods and MPO+. APL t(15;17) creates PML-RARA. ALL is common in children; B-ALL may have t(12;21) favorable or t(9;22) adverse; T-ALL often presents as a mediastinal mass in an adolescent boy.",
    table(["Disease","Marker/clue","High-yield association"], [["AML","MPO+, Auer rods","Adult; gingival infiltration in monocytic subtype"],["APL","t(15;17), DIC","ATRA ± arsenic; differentiation syndrome"],["B-ALL","TdT+, CD10/19/20","Child; CNS/testis sanctuary"],["T-ALL","TdT+, CD3/7","Anterior mediastinal mass"]]),
    "Blasts crowd out normal marrow → anemia, infection, bleeding. ATRA releases the transcriptional block in APL and differentiates promyelocytes.",
    "Leukocytosis is not required; acute leukemia can present with pancytopenia. Treat suspected APL promptly while confirming the diagnosis.",
    "Auer = AML; TdT = ALL; APL bleeds and gets ATRA.", "Chemotherapy · Tumor lysis · Coagulation"),

  C("multiple-myeloma", "Heme & Onc", "Multiple myeloma and monoclonal protein patterns", "critical", ["report","common"],
    "Think clonal plasma cells when CRAB features appear: hyperCalcemia, Renal injury, Anemia, and lytic Bone lesions. Confirm with monoclonal protein studies and marrow/plasma-cell criteria.",
    "Bone pain, punched-out lytic lesions, rouleaux, high total protein/protein gap, recurrent encapsulated bacterial infection, and AL amyloidosis. SPEP may show an M spike; serum free light chains and immunofixation improve detection; urine may contain Bence Jones light chains.",
    table(["Condition","Protein/burden","Organ injury"], [["MGUS","Lower monoclonal burden","None"],["Smoldering myeloma","Higher burden","None"],["Multiple myeloma","Clonal plasma cells/protein","Myeloma-defining event/CRAB"],["Waldenström","IgM lymphoplasmacytic clone","Hyperviscosity; usually no lytic lesions"]]),
    "Plasma cells stimulate osteoclasts and suppress osteoblasts, producing lytic—not osteoblastic—lesions. Light chains can cause cast nephropathy and AL amyloid.",
    "A normal calcium value does not exclude myeloma. A monoclonal spike alone does not equal symptomatic myeloma without burden/defining injury.",
    "CRAB plus an M protein points to marrow plasma cells.", "Amyloid · Renal injury · Bone lesions"),

  C("hus-vs-ttp", "Heme & Onc", "HUS, TTP, and DIC: microangiopathic comparison", "critical", ["report","common"],
    "Thrombocytopenia plus schistocytic hemolysis suggests thrombotic microangiopathy. Neurologic prominence and severe ADAMTS13 deficiency favor TTP; renal-predominant disease after bloody diarrhea favors typical HUS.",
    "TTP: fever, neuro change, renal injury, thrombocytopenia, MAHA; treat urgent plasma exchange plus immunosuppression. Typical HUS: Shiga toxin after undercooked beef/diarrhea, especially children; supportive care. Atypical HUS: alternative complement dysregulation.",
    table(["Syndrome","PT/PTT","Key clue"], [["TTP","Usually normal","ADAMTS13 deficiency; neuro; plasma exchange"],["HUS","Usually normal","Diarrhea/renal; supportive typical HUS"],["DIC","Prolonged; fibrinogen ↓, D-dimer ↑","Sepsis, obstetric catastrophe, trauma, APL"],["ITP","Normal; no MAHA","Isolated immune thrombocytopenia"]]),
    "Platelet-rich microthrombi shear RBCs and consume platelets. In DIC, systemic coagulation activation consumes clotting factors as well, changing coagulation tests.",
    "Do not wait for the full TTP pentad or ADAMTS13 result before plasma exchange when suspicion is high. Platelet transfusion can worsen thrombosis unless bleeding is life-threatening.",
    "Normal PT/PTT with fragments = TMA; abnormal coagulation = DIC.", "RBC morphology · Platelets · Renal failure"),

  C("bleeding-disorders", "Heme & Onc", "Hemostasis and bleeding disorders", "critical", ["report","formula","common"],
    "Mucosal bleeding, petechiae, and immediate bleeding point to platelets/vWF; deep tissue bleeding, hemarthroses, and delayed rebleeding point to coagulation factors.",
    "PT tests extrinsic/common (VII, X, V, II, fibrinogen); PTT tests intrinsic/common (XII, XI, IX, VIII plus common). vWD commonly prolongs bleeding and may prolong PTT because vWF stabilizes factor VIII. Mixing correction suggests factor deficiency; failure suggests inhibitor.",
    table(["Pattern","PT","PTT","Example"], [["Platelet/vWD","Normal","Normal or ↑","Mucosal, petechiae"],["Hemophilia A/B","Normal","↑","Hemarthrosis; VIII/IX"],["Warfarin/Vit K early","↑","Often normal initially","Factor VII shortest half-life"],["Heparin","Normal","↑","Thrombin/Xa via antithrombin"],["DIC","↑","↑","Platelets/fibrinogen ↓, D-dimer ↑"]]),
    "Primary hemostasis forms the platelet plug through adhesion (vWF-GPIb), activation, and aggregation (GPIIb/IIIa-fibrinogen). Secondary hemostasis stabilizes it with fibrin.",
    "Factor XII deficiency prolongs PTT without clinical bleeding. Lupus anticoagulant can prolong PTT yet predispose to thrombosis.",
    "Mucosa = platelet; joints = factor; mixing asks deficiency or inhibitor.", "Anticoagulants · Liver disease · DIC"),

  C("cyanotic-heart-defects", "Cardio & Pulm", "Cyanotic congenital heart disease", "critical", ["diagram","report","common"],
    "Early cyanosis requires right-to-left flow or parallel circulation. The classic five Ts are truncus arteriosus, transposition, tricuspid atresia, tetralogy of Fallot, and total anomalous pulmonary venous return.",
    "Tetralogy: VSD, overriding aorta, RV outflow obstruction, RV hypertrophy; squatting raises SVR and reduces right-to-left shunt. Transposition: parallel circuits and profound neonatal cyanosis; survival requires mixing via ASD/VSD/PDA. Tricuspid atresia gives hypoplastic RV and left-axis deviation.",
    table(["Lesion","Clue","Immediate physiology"], [["TOF","Tet spell, boot-shaped heart","Increase SVR; repair"],["Transposition","Egg-on-string; maternal diabetes","Keep PDA open; mixing"],["Truncus","Single great vessel","VSD with pulmonary overcirculation"],["TAPVR","Snowman later","Pulmonary veins drain right side"],["Tricuspid atresia","Small RV, left axis","Atrial/right-to-left mixing required"]]),
    "Reduced pulmonary flow often causes early cyanosis; high-flow lesions may cause heart failure. Prostaglandin E1 maintains ductal patency; indomethacin closes a PDA when closure is appropriate.",
    "Not every cyanotic newborn needs the same ductal direction; identify whether the PDA supplies pulmonary blood flow, systemic flow, or mixing.",
    "Five Ts turn blue; transposition must mix; TOF improves with squat.", "Embryology · Murmurs · Prostaglandins"),

  C("restrictive-cardiomyopathy", "Cardio & Pulm", "Restrictive cardiomyopathy vs constrictive pericarditis", "high", ["report","common"],
    "Restrictive cardiomyopathy is a stiff myocardium with impaired diastolic filling, preserved or near-preserved EF early, and biatrial enlargement. Think amyloid, sarcoid, hemochromatosis, radiation, or endomyocardial fibrosis.",
    "Right-sided congestion, Kussmaul sign, S3/S4, and restrictive filling. Amyloid can cause thick-looking walls with low-voltage ECG. Constrictive pericarditis can look similar but arises from a rigid pericardial shell and often has a pericardial knock/calcification.",
    table(["Feature","Restriction","Constrictive pericarditis"], [["Primary site","Myocardium","Pericardium"],["Atrial size","Biatrial enlargement","May enlarge"],["Ventricular interdependence","Less marked","Marked respiratory discordance"],["Treatment anchor","Treat cause/congestion","Pericardiectomy when appropriate"]]),
    "Low compliance raises filling pressures and limits ventricular volume without the chamber dilation of classic dilated cardiomyopathy.",
    "Do not call thick walls on echo hypertrophy automatically; infiltrative amyloid can mimic wall thickening while ECG voltage is low.",
    "Restriction is a stiff muscle; constriction is a stiff sack.", "Amyloidosis · Sarcoidosis · Heart failure"),

  C("lipid-disorders", "Cardio & Pulm", "Lipid disorders and xanthoma clues", "high", ["report","common"],
    "Match the dominant lipid and physical clue. LDL receptor pathway failure produces severe LDL elevation and premature atherosclerosis; lipoprotein-lipase/ApoC-II failure produces chylomicrons and pancreatitis.",
    "Familial hypercholesterolemia: tendon xanthomas, corneal arcus, premature CAD, LDL ↑. Familial chylomicronemia: eruptive xanthomas, lipemic plasma, pancreatitis, no major premature atherosclerosis. Dysbetalipoproteinemia: ApoE defect, palmar/tuberoeruptive xanthomas, remnants ↑.",
    table(["Defect","Particle/lipid","Clue"], [["LDL receptor/ApoB/PCSK9 GOF","LDL ↑","Tendon xanthoma, CAD"],["LPL or ApoC-II","Chylomicrons/TG ↑↑","Pancreatitis, eruptive xanthomas"],["ApoE2 homozygous","Chylomicron/VLDL remnants","Palmar xanthoma"],["ApoA-I/ABCA1","HDL ↓","Corneal opacity/orange tonsils in Tangier"]]),
    "Chylomicrons carry dietary triglyceride via lymph; VLDL carries hepatic triglyceride; LDL delivers cholesterol; HDL participates in reverse cholesterol transport.",
    "Extremely high triglycerides are an acute pancreatitis risk. High LDL drives atherosclerosis; the phenotype determines which risk dominates.",
    "Tendon = LDL; eruptive + pancreatitis = triglyceride.", "Lipid drugs · Atherosclerosis · Pancreatitis"),

  C("renal-physiology", "Renal & Acid-Base", "Kidney physiology: clearance, filtration, and nephron handling", "critical", ["formula","diagram","report","common"],
    "Clearance is the virtual plasma volume cleared per time. Inulin clearance equals GFR; PAH clearance approximates renal plasma flow at low concentrations. Filtration fraction = GFR/RPF.",
    "Filtered load = GFR × plasma concentration. Excretion = urine concentration × urine flow. Clearance below GFR implies net reabsorption; above GFR implies net secretion. Creatinine slightly overestimates GFR because it is secreted.",
    flow("Cₓ = Uₓ × V / Pₓ<br>Filtered load = GFR × Pₓ<br>Excretion rate = Uₓ × V<br>FF = GFR / RPF<br>RBF = RPF / (1 − hematocrit)"),
    "Proximal tubule reabsorbs most filtered Na/water, glucose, amino acids, bicarbonate, and phosphate. Thick ascending limb reabsorbs Na-K-2Cl but not water. Collecting duct water permeability is ADH-regulated.",
    "At high PAH concentrations, secretory transport saturates and PAH clearance no longer estimates total renal plasma flow well.",
    "Inulin filters; PAH nearly disappears; creatinine cheats upward.", "Diuretics · Acid-base · ADH"),

  C("renal-vasculitis", "Renal & Acid-Base", "Vasculitides with renal disease", "critical", ["report","common"],
    "Rapidly progressive glomerulonephritis plus systemic clues localizes small-vessel vasculitis. Use ANCA pattern, immune deposits, pulmonary findings, eosinophilia, ENT disease, and complement.",
    "GPA: PR3/c-ANCA, upper airway + lung nodules/hemorrhage + kidney. Microscopic polyangiitis: MPO/p-ANCA, pulmonary-renal without granulomatous ENT disease. EGPA: asthma, eosinophilia, neuropathy, MPO sometimes. Anti-GBM: linear IgG, lung-kidney. Immune-complex disease is granular.",
    table(["Disease","Anchor","Immunofluorescence"], [["GPA","ENT + lung + kidney; granulomas","Pauci-immune"],["MPA","Pulmonary capillaritis + kidney","Pauci-immune"],["EGPA","Asthma + eosinophils + neuropathy","Pauci-immune"],["Anti-GBM","Hemoptysis + RPGN","Linear IgG/C3"],["Lupus/IgA","Systemic/episodic clues","Granular deposits"]]),
    "Crescents form when severe capillary-wall injury leaks fibrin into Bowman space, driving parietal epithelial proliferation and macrophage entry.",
    "ANCA supports but does not replace the clinical pattern or biopsy. p-ANCA is not disease-specific and can occur in IBD and autoimmune liver disease.",
    "GPA has ENT granulomas; MPA skips ENT; EGPA adds eosinophilic asthma.", "Nephritic syndrome · Autoantibodies · Pulmonary hemorrhage"),

  C("hyperparathyroidism", "Endocrine & Repro", "Hyperparathyroidism: primary, secondary, and tertiary", "critical", ["report","common"],
    "Interpret calcium, phosphate, PTH, and kidney function together. Primary disease has autonomous PTH with hypercalcemia; secondary is compensatory; tertiary is autonomous after longstanding secondary stimulation.",
    "Primary: Ca ↑, phosphate ↓, PTH ↑—usually adenoma. Secondary CKD: Ca low/normal, phosphate ↑, PTH ↑, low calcitriol. Secondary vitamin D deficiency: Ca low/normal, phosphate often ↓, PTH ↑. Tertiary CKD: Ca ↑, phosphate ↑, PTH very high.",
    table(["Type","Calcium","Phosphate","PTH"], [["Primary","↑","↓","↑"],["Secondary CKD","↓/normal","↑","↑"],["Secondary vitamin D deficiency","↓/normal","↓","↑"],["Tertiary CKD","↑","↑","↑↑"]]),
    "PTH raises serum calcium through bone signaling, distal renal calcium reabsorption, phosphate wasting, and 1α-hydroxylase activation. In CKD, phosphate retention and low calcitriol chronically stimulate glands.",
    "Familial hypocalciuric hypercalcemia has high/normal PTH but low urine calcium; it should not be mistaken for an adenoma requiring surgery.",
    "Primary: calcium high, phosphate low; CKD secondary keeps phosphate high.", "Vitamins · Bone disease · MEN"),

  C("vasopressin-disorders", "Renal & Acid-Base", "Arginine vasopressin disorders: SIADH and DI", "critical", ["drug","report","common"],
    "First assess serum tonicity and volume. SIADH is hypotonic euvolemic hyponatremia with urine that remains inappropriately concentrated; DI is failure to conserve water with dilute urine and hypernatremia risk.",
    "Central DI concentrates after desmopressin; nephrogenic DI does not. Lithium, hypercalcemia, hypokalemia, and demeclocycline cause nephrogenic DI. SIADH causes include CNS/pulmonary disease, small-cell cancer, SSRIs, carbamazepine, and cyclophosphamide.",
    table(["Disorder","Serum","Urine/response"], [["SIADH","Na/osmolality ↓; euvolemic","Urine osm >100; urine Na often >30"],["Central DI","Na/osmolality ↑","Dilute → concentrates with DDAVP"],["Nephrogenic DI","Na/osmolality ↑","Dilute; poor DDAVP response"],["Primary polydipsia","Na low/normal","Dilute; history/excess intake"]]),
    "ADH binds V2-Gs in collecting-duct principal cells, inserting aquaporin-2. V1-Gq causes vasoconstriction. Treat severe symptomatic hyponatremia carefully with hypertonic saline; chronic overcorrection risks osmotic demyelination.",
    "Thiazides can reduce urine volume in nephrogenic DI by mild volume contraction and increased proximal reabsorption—a classic paradox.",
    "DDAVP response separates central from nephrogenic DI.", "Pituitary · Sodium · Lithium"),

  C("early-embryogenesis", "Endocrine & Repro", "Early embryogenesis and germ-layer derivatives", "critical", ["diagram","report","common"],
    "Fertilization usually occurs in the ampulla; implantation begins about day 6–7. Gastrulation in week 3 creates ectoderm, mesoderm, and endoderm. Weeks 3–8 are the major organogenesis/structural-teratogen window.",
    "Ectoderm: CNS/PNS, epidermis, neural crest derivatives. Mesoderm: muscle, bone/connective tissue, cardiovascular system, kidneys, gonads, spleen. Endoderm: epithelial lining of GI/respiratory tracts and parenchyma of liver/pancreas/thyroid follicles.",
    flow("Day 0 fertilization → day 3 morula → day 5 blastocyst<br>Day 6–7 implantation begins → week 2 bilaminar disc<br>Week 3 gastrulation → weeks 3–8 organogenesis"),
    "Neural crest gives melanocytes, adrenal medulla, craniofacial bones, peripheral ganglia/Schwann cells, pia/arachnoid, conotruncal septum, and enteric neurons.",
    "The spleen is mesoderm, not endoderm. Microglia are mesoderm-derived macrophages, unlike other major CNS glia from neuroectoderm.",
    "Week 3 makes layers; weeks 3–8 make organs.", "Teratogens · Neural crest · Pharyngeal arches"),

  C("visual-pathways", "Neuro & MSK", "Visual pathway lesions and field cuts", "critical", ["diagram","report","common"],
    "Before the chiasm causes monocular loss; at the chiasm causes bitemporal hemianopia; after the chiasm causes contralateral homonymous loss. Temporal Meyer loop carries superior visual fields.",
    "Optic nerve: ipsilateral blindness/afferent pupillary defect. Chiasm: pituitary mass → bitemporal loss. Optic tract/radiations/cortex: contralateral homonymous defect. Temporal lobe/Meyer loop → contralateral superior quadrantanopia; parietal radiation → inferior quadrantanopia.",
    table(["Lesion","Defect","Memory"], [["Right optic nerve","Right monocular blindness","Before cross = one eye"],["Chiasm","Bitemporal hemianopia","Middle fibers cross"],["Right optic tract","Left homonymous hemianopia","After cross = opposite field"],["Right temporal loop","Left superior quadrantanopia","Pie in the sky"],["Right parietal radiation","Left inferior quadrantanopia","Pie on the floor"]]),
    "Nasal retinal fibers cross and carry temporal visual fields; temporal retinal fibers remain ipsilateral. Occipital lesions may spare central vision because the macula has dual vascular supply.",
    "A homonymous defect localizes behind the chiasm even if visual acuity is otherwise preserved.",
    "Nerve one eye; chiasm outer fields; temporal loop sky.", "Pituitary · Stroke · Multiple sclerosis"),

  C("ocular-motor-palsies", "Neuro & MSK", "Cranial nerve III, IV, and VI palsies", "critical", ["diagram","report","common"],
    "Eye position identifies the weak muscle: CN III palsy is down and out with ptosis; CN IV causes vertical diplopia worse looking down and in; CN VI prevents abduction.",
    "Compressive CN III lesions often dilate the pupil because superficial parasympathetic fibers are affected; diabetic ischemic palsy often spares it. Trochlear palsy causes head tilt away from the lesion. Abducens is vulnerable to raised intracranial pressure.",
    table(["Nerve","Muscles/clue","Compensation"], [["III","Most EOM, levator, pupil; down/out + ptosis","None; urgent aneurysm check if pupil involved"],["IV","Superior oblique; stairs/reading diplopia","Tilt head away"],["VI","Lateral rectus; cannot abduct","Face toward lesion to reduce diplopia"]]),
    "The superior oblique intorts and depresses the adducted eye; lateral rectus abducts; all remaining extraocular muscles are CN III.",
    "A painful pupil-involving third-nerve palsy suggests posterior communicating artery aneurysm until proven otherwise.",
    "LR6 SO4; all the rest are 3.", "Aneurysm · Diabetes · Brainstem"),

  C("multiple-sclerosis", "Neuro & MSK", "Multiple sclerosis pattern recognition", "critical", ["report","common"],
    "Multiple neurologic deficits separated in time and CNS location in a young adult suggest MS. Common clues are optic neuritis, internuclear ophthalmoplegia, sensory symptoms, weakness/spasticity, and bladder dysfunction.",
    "Painful monocular vision loss with reduced color saturation; INO with failed adduction and abducting nystagmus; symptoms worsened by heat (Uhthoff). MRI shows CNS plaques, often periventricular. CSF can show oligoclonal IgG bands and elevated IgG index.",
    table(["Disease","Site","Clue"], [["MS","CNS oligodendrocytes","Relapses, optic neuritis, INO"],["GBS","PNS Schwann cells","Ascending areflexia after infection"],["NMOSD","AQP4; optic nerve/spinal cord","Severe optic neuritis + longitudinal myelitis"],["B12 deficiency","Posterior columns/corticospinal","Macrocytosis, vibration loss"]]),
    "Immune-mediated CNS demyelination slows saltatory conduction. Acute significant relapses are often treated with high-dose glucocorticoids; disease-modifying therapy reduces future activity.",
    "Oligoclonal bands support MS but are not unique. Diagnose with clinical/MRI dissemination, not one nonspecific white-matter lesion.",
    "Young + episodes + optic neuritis/INO = CNS demyelination.", "Visual pathways · Spinal cord · Immunology"),

  C("neurocutaneous-syndromes", "Neuro & MSK", "Neurocutaneous syndromes", "critical", ["report","common"],
    "Skin plus nervous-system tumors or malformations should trigger NF1, NF2, tuberous sclerosis, VHL, or Sturge–Weber. Distinguish by the signature lesion and gene pathway.",
    "NF1: café-au-lait, axillary freckling, neurofibromas, Lisch nodules, optic glioma. NF2: bilateral vestibular schwannomas, meningiomas, ependymomas. TSC: seizures, hypomelanotic ash-leaf spots, facial angiofibromas, cortical tubers, renal angiomyolipoma. VHL: retinal/CNS hemangioblastoma, clear-cell RCC, pheo. Sturge–Weber: port-wine stain, leptomeningeal angioma.",
    table(["Syndrome","Gene/path","Signature"], [["NF1","Chr 17 neurofibromin; RAS brake","Café-au-lait + neurofibroma"],["NF2","Chr 22 merlin","Bilateral vestibular schwannoma"],["TSC","TSC1/2; mTOR disinhibition","Ash leaf + seizures + angiomyolipoma"],["VHL","HIF degradation fails","Hemangioblastoma + RCC"],["Sturge–Weber","Somatic GNAQ","V1 port-wine + tram-track"]]),
    "NF1/NF2/TSC/VHL are tumor-suppressor syndromes. TSC hamartomas follow mTOR activation; VHL loss stabilizes HIF and promotes angiogenesis.",
    "A port-wine stain alone is common; Sturge–Weber risk is greatest with forehead/upper-eyelid V1 distribution plus neurologic/ocular findings.",
    "NF1 spots/bumps; NF2 bilateral ears; TSC ash leaves and seizures.", "Tumor suppressors · Brain tumors · Renal tumors"),

  C("incomplete-cord-syndromes", "Neuro & MSK", "Incomplete spinal cord syndromes", "critical", ["diagram","report","common"],
    "Localize by tract crossings. Dorsal columns and corticospinal tracts cross in the medulla, so a hemicord lesion causes ipsilateral vibration/proprioception and motor loss below; spinothalamic crosses within a few spinal segments.",
    "Brown-Séquard: ipsilateral UMN/vibration loss below plus contralateral pain/temp loss beginning slightly below. Anterior cord: motor + pain/temp loss with dorsal-column sparing. Central cord/syrinx: cape-like bilateral pain/temp loss, upper limbs often worse. Posterior cord: vibration/proprioception loss.",
    table(["Syndrome","Lost","Spared/anchor"], [["Brown-Séquard","Ipsilateral motor/DC; contralateral pain/temp","Hemicord pattern"],["Anterior cord","Motor + pain/temp","Dorsal columns"],["Central cord","Crossing pain/temp; arms > legs","Sacral sparing possible"],["Posterior cord","Vibration/proprioception","Motor and pain/temp early"]]),
    "Sacral spinothalamic fibers lie more lateral; central lesions first injure crossing cervical fibers and may spare sacral sensation.",
    "Spinal shock initially causes flaccidity/areflexia below an acute lesion; UMN signs emerge later and should not mislocalize the lesion.",
    "Hemicord: same-side motor/vibration, opposite pain.", "Neuroanatomy · B12 · Trauma"),

  C("brain-tumors", "Neuro & MSK", "Adult brain tumors: meningioma and common comparisons", "high", ["report","common"],
    "Location, age, imaging compartment, and histology separate adult tumors. Meningioma is extra-axial, dural-based, often benign, and can show a dural tail, whorls, and psammoma bodies.",
    "Meningioma may express progesterone receptors and compress adjacent cortex. Glioblastoma is infiltrative, crosses the corpus callosum, and shows pseudopalisading necrosis. Schwannoma shows Antoni A/B areas and S-100. Oligodendroglioma has fried-egg cells, chicken-wire vessels, and 1p/19q codeletion.",
    table(["Tumor","Imaging/location","Histology"], [["Meningioma","Extra-axial, dural tail","Whorls, psammoma"],["Glioblastoma","Crosses corpus callosum","Pseudopalisading necrosis, microvascular proliferation"],["Schwannoma","CPA/CN VIII","Antoni A/B, Verocay bodies"],["Oligodendroglioma","Frontal lobe, calcified","Fried egg, 1p/19q"]]),
    "Symptoms often arise from compression, edema, seizures, or raised intracranial pressure rather than malignant invasion alone.",
    "A dural tail strongly suggests meningioma but is not absolutely specific. Brain metastases often occur at the gray-white junction and are commonly multiple.",
    "Dural tail and whorls = meningioma.", "Neurocutaneous syndromes · Metastasis · Seizures"),

  C("sleep-disorders", "Neuro & MSK", "Narcolepsy and sleep disorder comparisons", "high", ["report","common"],
    "Narcolepsy is excessive daytime sleepiness with REM intrusion: cataplexy, sleep paralysis, and hypnagogic/hypnopompic hallucinations. It is linked to loss of lateral hypothalamic orexin neurons.",
    "Cataplexy is brief emotion-triggered loss of tone with preserved consciousness. Multiple sleep latency testing shows short sleep latency and sleep-onset REM periods. OSA causes snoring/apneas and daytime sleepiness; REM behavior disorder causes dream enactment due to loss of REM atonia.",
    table(["Disorder","Night clue","Day clue"], [["Narcolepsy","REM intrusion","Sleep attacks/cataplexy"],["OSA","Snoring, witnessed apnea","Sleepiness, morning headache"],["REM behavior disorder","Dream enactment","Synucleinopathy association"],["Night terrors","N3, autonomic arousal, amnesia","Child; early night"]]),
    "Orexin/hypocretin stabilizes wakefulness. Scheduled naps and wake-promoting agents treat sleepiness; agents that suppress REM/cataplexy may be added.",
    "Cataplexy does not cause loss of consciousness and is not a seizure. Sleep paralysis alone is not diagnostic of narcolepsy.",
    "Narcolepsy = REM breaks into wakefulness.", "Hypothalamus · Psychiatry · Respiratory sleep disease"),

  C("peripheral-demyelination", "Neuro & MSK", "Guillain–Barré syndrome and peripheral demyelination", "critical", ["report","common"],
    "Rapid symmetric ascending weakness with areflexia after infection suggests Guillain–Barré. Monitor forced vital capacity and autonomic instability; treat with IVIG or plasma exchange.",
    "Often follows Campylobacter, CMV, EBV, or other infection. CSF after the first week classically shows high protein with few cells (albuminocytologic dissociation). Nerve conduction shows demyelination in common AIDP. CIDP progresses beyond 8 weeks or relapses.",
    table(["Disorder","Reflexes/sensation","Key distinction"], [["GBS/AIDP","Areflexia; mild sensory symptoms","Days-weeks; autonomic/respiratory risk"],["CIDP","Areflexia","Chronic/relapsing >8 weeks"],["Myasthenia","Reflexes/sensation normal","Fluctuating NMJ weakness"],["Transverse myelitis","UMN after acute phase; sensory level","CNS cord lesion"]]),
    "Peripheral myelin injury slows conduction and can block motor signals. Respiratory failure may develop before obvious oxygen desaturation, so bedside mechanics matter.",
    "Glucocorticoids do not provide the classic benefit in GBS. Do not wait for CSF confirmation when progression threatens breathing.",
    "Ascending areflexia: check the vital capacity, give IVIG or exchange.", "Multiple sclerosis · Neuromuscular junction · Campylobacter"),

  C("dementia-patterns", "Neuro & MSK", "Dementia patterns: Alzheimer and major comparisons", "critical", ["report","common"],
    "Alzheimer disease begins insidiously with impaired new learning and episodic memory, then language/executive and visuospatial decline. Delirium is acute, fluctuating, and inattentive; depression can mimic cognitive impairment.",
    "Alzheimer: hippocampal/cortical atrophy, extracellular Aβ plaques, intracellular hyperphosphorylated tau tangles. Lewy body: visual hallucinations, fluctuation, parkinsonism, REM behavior disorder. Vascular: stepwise/focal. Frontotemporal: early behavior/language. Normal-pressure hydrocephalus: gait, urine, cognition.",
    table(["Pattern","Early clue","Path clue"], [["Alzheimer","Episodic memory","Aβ plaques + tau tangles"],["Lewy body","Hallucinations/fluctuation/parkinsonism","α-synuclein; antipsychotic sensitivity"],["Vascular","Stepwise + focal deficits","Infarcts/small-vessel disease"],["Frontotemporal","Disinhibition or language","Frontal/temporal; tau/TDP-43"],["NPH","Gait first","Ventriculomegaly; potentially reversible"]]),
    "APP cleavage and impaired Aβ clearance promote plaque formation; tau disruption destabilizes microtubules. Cholinesterase inhibitors can modestly improve symptoms but do not stop neurodegeneration.",
    "A sudden fluctuating decline is delirium until evaluated, even in a patient with baseline dementia.",
    "Alzheimer forgets first; Lewy sees/fluctuates; vascular steps.", "Delirium · Depression · Neurodegeneration"),

  C("upper-limb-fracture-nerves", "Neuro & MSK", "Humerus fracture nerve palsies", "critical", ["diagram","report","common"],
    "The fracture level predicts the nerve: surgical neck → axillary; midshaft/radial groove → radial; medial epicondyle → ulnar; supracondylar → median/anterior interosseous and brachial artery.",
    "Axillary injury: weak shoulder abduction 15–90°, sensory loss lateral shoulder. Radial injury: wrist/finger drop, dorsal first-web sensory loss. Ulnar: weak finger ab/adduction, sensory medial 1.5 digits. Median/AIN: impaired thumb opposition or OK sign; thenar/lateral digits depending level.",
    table(["Injury","Nerve","Fast test"], [["Surgical neck/dislocation","Axillary","Deltoid abduction; regimental patch"],["Midshaft humerus","Radial","Wrist/finger extension"],["Medial epicondyle","Ulnar","Finger abduction/adduction"],["Supracondylar","Median/AIN","OK sign; check pulse/compartment"]]),
    "Peripheral nerve deficits follow motor/sensory territories. AIN is motor only, so an abnormal OK sign without numbness can localize the branch.",
    "Radial injury in the axilla also weakens triceps; a midshaft lesion often preserves enough elbow extension because proximal branches have left.",
    "Neck-axillary; shaft-radial; medial-ulnar; supracondylar-median.", "Brachial plexus · Compartment syndrome · Lower-limb nerves"),

  C("defense-mechanisms", "Behavior & Ethics", "Defense mechanisms and psychotherapy patterns", "critical", ["report","common"],
    "A defense mechanism is identified by what happens to the unacceptable thought or feeling. Mature defenses channel it adaptively; neurotic defenses distort or displace it without losing reality testing; psychotic defenses markedly alter reality.",
    "Sublimation channels impulse into useful action; suppression consciously postpones it; humor/altruism are mature. Repression is unconscious forgetting; displacement redirects emotion; reaction formation behaves oppositely; projection attributes one's feeling to another; splitting sees all-good/all-bad.",
    table(["Mechanism","Exam-language clue","Example"], [["Suppression","Conscious postponement","I will think after the exam"],["Repression","Unconscious exclusion","No memory of trauma"],["Projection","My impulse becomes yours","Accuses partner of own infidelity"],["Reaction formation","Opposite behavior","Excess affection toward disliked person"],["Displacement","Safer target","Angry at boss, yells at family"],["Sublimation","Adaptive channel","Aggression → competitive sport"]]),
    "CBT identifies and tests distorted thoughts/behaviors; exposure treats fear through extinction; DBT emphasizes distress tolerance/emotion regulation and is used in borderline personality disorder; psychodynamic therapy explores unconscious patterns.",
    "Denial rejects external reality; repression blocks internal material. Rationalization gives a plausible but false explanation after the fact.",
    "Projection exports; displacement redirects; reaction formation reverses.", "Patient communication · Personality · Psychotherapy"),

  C("psychosis-diagnosis", "Behavior & Ethics", "Approach to psychosis and duration traps", "critical", ["report","common"],
    "Before diagnosing primary psychosis, consider substances, medications, delirium, neurologic disease, and mood disorders. Duration and relationship to mood episodes separate schizophrenia-spectrum diagnoses.",
    "Brief psychotic disorder: 1 day–<1 month with full return. Schizophreniform: 1–6 months. Schizophrenia: ≥6 months total with ≥1 month active symptoms and functional decline. Schizoaffective requires ≥2 weeks psychosis without a major mood episode plus mood episodes for most of illness.",
    table(["Diagnosis","Duration/relationship","Anchor"], [["Brief psychotic","1 day–<1 month","Full return"],["Schizophreniform","1–6 months","Schizophrenia symptoms"],["Schizophrenia","≥6 months","Functional decline"],["Schizoaffective","Psychosis alone ≥2 weeks + mood illness most of course","Both independent psychosis and major mood episodes"],["Mood disorder with psychotic features","Only during mood episode","No independent psychosis"]]),
    "Positive symptoms reflect mesolimbic dopamine excess; negative/cognitive symptoms involve mesocortical dysfunction. Antipsychotic D2 blockade can cause EPS and hyperprolactinemia; atypicals add metabolic risk.",
    "Disorganized behavior from delirium fluctuates with impaired attention. A positive toxicology result does not prove causation without timing and syndrome fit.",
    "Count duration, then ask: does psychosis ever stand alone from mood?", "Antipsychotics · Mood disorders · Delirium"),

  C("mood-disorders", "Behavior & Ethics", "Major depression vs bipolar disorder", "critical", ["report","common"],
    "A major depressive episode requires depressed mood or anhedonia plus associated symptoms for at least 2 weeks. Any true manic episode makes the diagnosis bipolar I, even if there has never been major depression.",
    "Mania lasts ≥1 week or any duration if hospitalization/psychosis, with marked impairment. Hypomania lasts ≥4 days without marked impairment, hospitalization, or psychosis. Bipolar II requires hypomania plus major depression and no mania.",
    table(["Episode","Duration","Severity"], [["Major depression","≥2 weeks","Distress/impairment; assess suicide"],["Mania","≥1 week or hospitalization","Marked impairment or psychosis"],["Hypomania","≥4 days","Observable change, no marked impairment/psychosis"],["Persistent depressive disorder","≥2 years adult","Chronic depressed mood"]]),
    "Screen for past elevated/irritable energy, decreased need for sleep, grandiosity, pressured speech, racing thoughts, distractibility, and risky activity before antidepressant monotherapy.",
    "Bereavement does not exclude major depression. Antidepressants alone can precipitate mania in susceptible bipolar illness.",
    "Mania changes the diagnosis; hypomania never has psychosis.", "Lithium · Suicide risk · Psychosis"),

  C("lithium", "Behavior & Ethics", "Lithium: mechanism, toxicity, and interactions", "critical", ["drug","report","common"],
    "Lithium is a mood stabilizer with a narrow therapeutic window. It is renally handled like sodium, so volume/sodium depletion and drugs that reduce renal clearance raise lithium levels.",
    "Tremor, GI upset, polyuria/nephrogenic DI, hypothyroidism, hyperparathyroidism, weight gain, acne; toxicity adds coarse tremor, ataxia, confusion, seizures, and arrhythmia. NSAIDs, thiazides, ACE inhibitors, and ARBs can raise levels. Pregnancy association: Ebstein anomaly.",
    table(["Issue","Clue","Move"], [["Nephrogenic DI","Polyuria, dilute urine","Amiloride; assess lithium"],["Hypothyroid","TSH ↑","Monitor; treat as indicated"],["Acute toxicity","GI + neuro after ingestion","Fluids; dialysis if severe criteria"],["Chronic toxicity","Prominent neuro findings","Stop, volume, consider dialysis"]]),
    "Lithium inhibits inositol signaling and glycogen synthase kinase-3 pathways. Proximal sodium/lithium reabsorption increases when effective volume falls.",
    "A loop diuretic is not automatically harmless, but the classic major exam interaction is thiazide-induced increased proximal lithium reabsorption.",
    "Low salt/volume holds lithium; NSAID-thiazide-ACE can raise it.", "Bipolar disorder · ADH · Teratogens"),

  C("torch-infections", "Endocrine & Repro", "Congenital TORCH infection patterns", "critical", ["micro","diagram","report","common"],
    "Congenital infection patterns overlap; use timing, maternal exposure, intracranial calcification distribution, hearing/eye findings, rash, and bone/heart abnormalities.",
    "Toxoplasma: hydrocephalus, diffuse intracranial calcifications, chorioretinitis. Rubella: PDA, cataracts, deafness, blueberry muffin. CMV: periventricular calcifications, microcephaly, hearing loss, petechiae. HSV: vesicles, encephalitis, chorioretinitis. Syphilis: snuffles, rash, hepatosplenomegaly; later Hutchinson teeth/saddle nose.",
    table(["Infection","Signature","Prevention/treatment anchor"], [["Toxoplasma","Diffuse calcifications + hydrocephalus","Avoid undercooked meat/cat litter"],["Rubella","PDA + cataracts + deafness","Live vaccine before, not during, pregnancy"],["CMV","Periventricular calcifications + hearing loss","Hygiene; targeted antiviral care"],["HSV","Vesicles/encephalitis","Maternal lesions affect delivery; acyclovir"],["Syphilis","Snuffles → teeth/bone/eye","Penicillin"]]),
    "Fetal injury reflects transplacental infection or peripartum exposure depending organism. Blueberry-muffin lesions represent extramedullary hematopoiesis.",
    "Toxoplasma calcifications are diffuse; CMV classically periventricular. Congenital rubella vaccine prevention must occur before pregnancy.",
    "Toxo diffuse; CMV periventricular; rubella heart-eye-ear.", "Pregnancy · Viral map · Pediatrics"),

  C("child-development", "Endocrine & Repro", "Child development and milestone anchors", "high", ["diagram","report","common"],
    "Use broad anchor ages rather than memorizing every month. Development proceeds head-to-toe and from simple to complex; loss of a previously acquired skill is always a red flag.",
    "~2 months social smile; ~6 months sits with support/transfers objects/babbles; ~9 months sits independently, stranger anxiety, immature pincer; 12 months pulls/stands or first steps, mature pincer, 1–3 words; 18 months walks well, scribbles, ~10–25 words; 2 years two-word phrases, parallel play, stairs two feet/step; 3 years tricycle, three-word speech, imaginative play.",
    table(["Age","Motor","Language/social"], [["6 mo","Rolls, sits with support","Babbles, recognizes familiar"],["9 mo","Sits alone, pulls to stand","Stranger anxiety, gestures"],["12 mo","Cruises/steps, pincer","1–3 words, waves"],["2 yr","Runs, stairs two feet/step","Two-word phrases, parallel play"],["3 yr","Tricycle, copies circle","Three-word speech, cooperative/imaginative play"]]),
    "Correct age for prematurity when appropriate in early development. Screen globally; hearing impairment may first appear as language delay.",
    "Hand preference before about 18 months can suggest contralateral weakness rather than advanced development. Regression needs prompt evaluation.",
    "One year one-step/one-word; two years two words; three years tricycle.", "Genetics · Pediatrics · Hearing"),

  C("pcos-menopause", "Endocrine & Repro", "PCOS vs menopause and ovarian failure", "critical", ["report","common"],
    "PCOS is chronic anovulation plus clinical/biochemical hyperandrogenism and/or polycystic ovaries after excluding mimics. Menopause is ovarian follicle depletion with low estrogen and high FSH.",
    "PCOS: irregular menses, hirsutism/acne, obesity/insulin resistance, infertility, increased endometrial hyperplasia risk from unopposed estrogen. Menopause: hot flashes, sleep symptoms, vaginal dryness, bone loss. Primary ovarian insufficiency before 40 also gives high FSH/low estrogen.",
    table(["Pattern","FSH/estrogen","Key management concept"], [["PCOS","FSH often normal; estrogen present","Endometrial protection; metabolic risk; ovulation goal"],["Functional hypothalamic","FSH/LH low-normal; estrogen low","Restore energy/stress balance"],["Menopause/ovarian failure","FSH high; estrogen low","Symptoms, bone/cardiovascular risk"],["Hyperprolactinemia","GnRH suppressed","Find drug/pituitary/thyroid cause"]]),
    "Insulin amplifies ovarian androgen production and lowers SHBG. Chronic anovulation means progesterone exposure is missing, leaving endometrium estrogen-stimulated.",
    "An LH:FSH ratio or ovarian ultrasound alone is not required or diagnostic. Always exclude pregnancy, thyroid/prolactin disease, and nonclassic CAH when indicated.",
    "PCOS has androgen + anovulation; menopause has high FSH + low estrogen.", "Amenorrhea · Diabetes · Endometrial cancer"),

  C("sex-development", "Endocrine & Repro", "Differences of sex development", "critical", ["diagram","report","common"],
    "Use four questions: chromosomes, gonads, internal ducts, and external genital response. SRY drives testes; Sertoli AMH removes Müllerian ducts; Leydig testosterone supports Wolffian ducts; DHT masculinizes external genitalia.",
    "Androgen insensitivity: XY testes, AMH present → no uterus; external female phenotype, sparse hair, high testosterone. 5α-reductase deficiency: XY internal male ducts, undervirilized external genitalia, virilization at puberty. Müllerian agenesis: XX ovaries, no uterus/upper vagina, normal secondary sex traits/hair. 21-hydroxylase CAH: XX uterus present with virilized external genitalia.",
    table(["Condition","Uterus","Testosterone/hair"], [["Complete androgen insensitivity","Absent","High male-range; sparse axillary/pubic hair"],["5α-reductase deficiency","Absent","T present; Wolffian structures; puberty virilization"],["Müllerian agenesis","Absent","Normal female; normal hair; ovaries"],["XX 21-hydroxylase CAH","Present","Adrenal androgens ↑; salt wasting possible"]]),
    "AMH determines Müllerian regression; testosterone determines Wolffian maintenance; DHT determines prostate/external male genital differentiation.",
    "Absent uterus is not synonymous with androgen insensitivity: hair pattern, gonads, karyotype, and testosterone distinguish it from Müllerian agenesis.",
    "AMH removes uterus; T keeps Wolff; DHT shapes outside.", "CAH · HPG axis · Embryogenesis"),

  C("adenomyosis-endometriosis", "Endocrine & Repro", "Adenomyosis vs endometriosis vs leiomyoma", "high", ["report","common"],
    "Adenomyosis is endometrial glands/stroma within myometrium, causing a uniformly enlarged boggy tender uterus with heavy painful menses. Endometriosis is ectopic endometrial tissue outside the uterus, often causing cyclic pain, dyspareunia, and infertility.",
    "Adenomyosis: multiparity, dysmenorrhea/menorrhagia, globular boggy uterus. Endometriosis: ovaries/pelvic peritoneum, chocolate cysts, adhesions, normal-size uterus possible. Leiomyoma: benign smooth-muscle tumor causing irregular firm enlargement and bulk bleeding symptoms.",
    table(["Condition","Exam","High-yield clue"], [["Adenomyosis","Diffuse boggy tender uterus","Glands in myometrium"],["Endometriosis","Tender nodules/fixed retroverted uterus","Ectopic implants, infertility"],["Leiomyoma","Irregular firm enlarged uterus","Whorled estrogen-responsive masses"]]),
    "Ectopic endometrium undergoes cyclic bleeding and inflammation. Adenomyosis thickens the junctional zone; endometriosis can scar tubes/ovaries.",
    "Endometriosis pain severity does not reliably track lesion burden. Adenomyosis is within muscle; endometriosis is outside the uterus.",
    "Adeno in the wall makes boggy; endo outside makes implants.", "Pelvic pain · Infertility · Uterine bleeding"),

  C("scrotal-abnormalities", "Endocrine & Repro", "Scrotal abnormalities and acute pain", "critical", ["report","common"],
    "Acute severe testicular pain with high-riding horizontal testis and absent cremasteric reflex is torsion—urgent surgical exploration; do not delay for imaging when the presentation is classic.",
    "Epididymitis: gradual pain, urinary/STI symptoms, preserved cremasteric reflex, epididymal tenderness. Hydrocele transilluminates. Varicocele is a bag of worms, usually left, and can impair fertility. Indirect inguinal hernia may reach scrotum and is not transilluminant.",
    table(["Finding","Clue","Action/association"], [["Torsion","Sudden, high-riding, reflex absent","Immediate detorsion/fixation"],["Epididymitis","Gradual, urinary/STI clues","Antibiotics by cause"],["Hydrocele","Fluid, transilluminates","Communicating process in children"],["Varicocele","Bag of worms, worse standing","Left renal vein; fertility"],["Testicular cancer","Painless solid mass","Ultrasound; inguinal approach"]]),
    "Torsion twists the spermatic cord, first obstructing venous return then arterial flow. Salvage falls sharply with time.",
    "Pain relief with elevation (Prehn sign) is unreliable. A new isolated right-sided varicocele or one not decompressing supine raises concern for obstruction.",
    "Torsion: time is testis; hydrocele shines; varicocele worms.", "Inguinal canal · STIs · Testicular tumors"),

  C("pulmonary-exam", "Cardio & Pulm", "Pulmonary examination findings", "critical", ["diagram","report","common"],
    "Percussion, breath sounds, tactile fremitus, and tracheal position distinguish consolidation, effusion, pneumothorax, and atelectasis.",
    "Consolidation: dull, bronchial sounds, crackles, fremitus/egophony ↑. Pleural effusion: dull, breath sounds/fremitus ↓. Pneumothorax: hyperresonant, breath sounds/fremitus ↓. Obstructive atelectasis: dull with volume loss and trachea toward lesion; tension pneumothorax shifts away.",
    table(["Pattern","Percussion","Fremitus/sounds","Trachea"], [["Consolidation","Dull","Fremitus ↑; bronchial","Usually midline"],["Effusion","Dull","Fremitus ↓; quiet","Away if large"],["Pneumothorax","Hyperresonant","Fremitus ↓; quiet","Away if tension"],["Atelectasis","Dull","Reduced","Toward volume loss"]]),
    "Dense lung transmits voice vibration better, while pleural air/fluid insulates it. Volume loss pulls mediastinum; pressure pushes it away.",
    "Both pneumonia and effusion can be dull; fremitus separates them. Do not wait for imaging to decompress a clinically unstable tension pneumothorax.",
    "Dense lung transmits; pleural air/fluid blocks; loss pulls, pressure pushes.", "Pneumonia · Pleural disease · Airways"),

  C("sarcoid-ild", "Cardio & Pulm", "Sarcoidosis and interstitial lung disease patterns", "critical", ["report","common"],
    "Interstitial lung disease produces restrictive physiology: TLC/FVC ↓, FEV1/FVC normal or high, and diffusion capacity often ↓. History and imaging pattern identify the cause.",
    "Sarcoid: noncaseating granulomas, bilateral hilar adenopathy, uveitis, erythema nodosum, lupus pernio, hypercalcemia from macrophage 1α-hydroxylase. Idiopathic pulmonary fibrosis: older adult, dry cough, clubbing, bibasilar Velcro crackles, subpleural basal honeycombing. Hypersensitivity pneumonitis: antigen exposure, diffuse inflammation/granulomas.",
    table(["ILD","Exposure/system clue","Imaging/path"], [["Sarcoid","Young, multisystem, Ca ↑","Hilar nodes; noncaseating granulomas"],["IPF","Older, no cause","Basal subpleural honeycomb"],["Asbestosis","Shipyard/insulation","Lower lobes, pleural plaques; ferruginous bodies"],["Silicosis","Mining/sandblasting","Upper lobes, eggshell nodes; TB risk"],["Hypersensitivity","Bird/mold/farm","Exposure-linked ground glass/granulomas"]]),
    "Fibrosis thickens the diffusion barrier and reduces compliance. Sarcoid granuloma macrophages increase active vitamin D and calcium absorption.",
    "Noncaseating granulomas require exclusion of infections and exposures; ACE level is neither sensitive nor specific enough to diagnose sarcoidosis alone.",
    "Sarcoid: hilar nodes + granulomas + calcium; fibrosis restricts and drops DLCO.", "Pulmonary patterns · Calcium · Occupational disease"),

  C("epidemiology-risk", "Biostats & PK", "Epidemiology and risk-factor questions", "critical", ["formula","report","common"],
    "Identify the study direction before calculating. Cohort starts with exposure and measures incidence/RR; case-control starts with outcome and measures odds ratio; cross-sectional measures prevalence at one time.",
    "Risk factor means association, not necessarily causation. Confounding is a third variable related to exposure and outcome but not on the causal pathway. Effect modification is a real difference in effect across strata and should be reported, not adjusted away.",
    table(["Question","Best measure","Formula/anchor"], [["New cases over time","Incidence","New cases / at-risk person-time or population"],["Existing burden","Prevalence","All current cases / population"],["Exposed vs unexposed risk","Relative risk","Ie / Iu"],["Cases' prior exposure","Odds ratio","ad / bc"],["Attributable treatment benefit","ARR/NNT","CER−EER; 1/ARR"]]),
    "Bias is systematic error; random error narrows with larger samples. Restriction, matching, randomization, stratification, and multivariable modeling address confounding at different stages.",
    "A variable caused by the exposure and leading to the outcome is a mediator, not a confounder. Statistical association alone does not establish causality.",
    "Cohort goes exposure forward; case-control works disease backward.", "Biostatistics · Study design · Prevention"),
];

const filterDefinitions = [
  { id: "critical", label: "Critical / Review First" },
  { id: "report", label: "Weakness From My Reports" },
  { id: "common", label: "Common NBME Pattern" },
  { id: "formula", label: "Formula / Diagram" },
  { id: "drug", label: "Drug" },
  { id: "micro", label: "Micro / Immunology" },
  { id: "again", label: "Again" },
  { id: "confusing", label: "Confusing" },
];

const badgeLabels = {
  report: "From reports", common: "NBME pattern", formula: "Formula", diagram: "Diagram",
  drug: "Drug", micro: "Micro / immune", critical: "Review first", high: "High yield"
};

const state = {
  search: "",
  filters: new Set(),
  system: "all",
  progress: loadProgress(),
  questionProgress: loadQuestionProgress(),
  view: new URLSearchParams(window.location.search).get("view") === "questions" ? "questions" : "review",
  questionSystem: "all",
  questionId: new URLSearchParams(window.location.search).get("q") || questionBank[0]?.id,
  visible: [...cards],
  focusedIndex: -1,
  rapidIndex: 0,
  rapidContext: "review",
  linkedReviewTrigger: null,
  reviewAutoMove: loadBooleanSetting("nbme-review-auto-move", true),
  questionAutoMove: loadBooleanSetting("nbme-question-auto-move", true),
};

const el = {
  grid: document.querySelector("#cardGrid"),
  nav: document.querySelector("#topicNav"),
  search: document.querySelector("#searchInput"),
  filterRow: document.querySelector("#filterRow"),
  count: document.querySelector("#resultCount"),
  empty: document.querySelector("#emptyState"),
  known: document.querySelector("#knownCount"),
  progressFill: document.querySelector("#progressFill"),
  rapidDialog: document.querySelector("#rapidDialog"),
  rapidContent: document.querySelector("#rapidContent"),
  rapidCounter: document.querySelector("#rapidCounter"),
  rapidLabel: document.querySelector("#rapidLabel"),
  rapidStatus: document.querySelector("#rapidStatus"),
  rapidFooter: document.querySelector("#rapidFooter"),
  rapidAutoMoveControl: document.querySelector("#rapidAutoMoveControl"),
  reviewView: document.querySelector("#reviewView"),
  questionView: document.querySelector("#questionView"),
  questionStage: document.querySelector("#questionStage"),
  questionPosition: document.querySelector("#questionPosition"),
  questionScore: document.querySelector("#questionScore"),
  questionSystem: document.querySelector("#questionSystem"),
  questionTabCount: document.querySelector("#questionTabCount"),
  reviewAutoMoveToggle: document.querySelector("#reviewAutoMoveToggle"),
  rapidAutoMoveToggle: document.querySelector("#rapidAutoMoveToggle"),
  questionAutoMoveToggle: document.querySelector("#questionAutoMoveToggle"),
  progressLabel: document.querySelector("#progressLabel"),
  skipLink: document.querySelector("#skipLink"),
  reviewHeaderActions: document.querySelector("#reviewHeaderActions"),
  systemSelect: null,
};

function loadBooleanSetting(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved === null ? fallback : saved === "true";
  } catch { return fallback; }
}

function saveBooleanSetting(key, value) {
  try { localStorage.setItem(key, String(value)); }
  catch { /* Controls remain usable when local storage is unavailable. */ }
}

function setReviewAutoMove(value) {
  state.reviewAutoMove = value;
  saveBooleanSetting("nbme-review-auto-move", value);
  el.reviewAutoMoveToggle.checked = value;
  el.rapidAutoMoveToggle.checked = value;
}

function setQuestionAutoMove(value) {
  state.questionAutoMove = value;
  saveBooleanSetting("nbme-question-auto-move", value);
  el.questionAutoMoveToggle.checked = value;
}

function syncStudySettings() {
  setReviewAutoMove(state.reviewAutoMove);
  setQuestionAutoMove(state.questionAutoMove);
  el.questionTabCount.textContent = questionBank.length;
}

function loadProgress() {
  try { return JSON.parse(localStorage.getItem("nbme-rapid-review-progress") || "{}"); }
  catch { return {}; }
}

function saveProgress() {
  try { localStorage.setItem("nbme-rapid-review-progress", JSON.stringify(state.progress)); }
  catch { /* The app still works if local storage is unavailable. */ }
}

function loadQuestionProgress() {
  try { return JSON.parse(localStorage.getItem("nbme-question-progress") || "{}"); }
  catch { return {}; }
}

function saveQuestionProgress() {
  try { localStorage.setItem("nbme-question-progress", JSON.stringify(state.questionProgress)); }
  catch { /* The question bank still works if local storage is unavailable. */ }
}

function plainText(html = "") {
  const tmp = document.createElement("div");
  tmp.innerHTML = html;
  return (tmp.textContent || "").toLowerCase();
}

function cardSearchText(card) {
  return [card.title, card.system, card.core, card.clues, card.mechanism, card.comparison, card.trap, card.hook, card.related, ...card.tags]
    .map(plainText).join(" ");
}

function cardMatches(card) {
  const query = state.search.trim().toLowerCase();
  if (query && !cardSearchText(card).includes(query)) return false;
  if (state.system !== "all" && card.system !== state.system) return false;

  for (const filter of state.filters) {
    if (filter === "critical" && card.priority !== "critical") return false;
    else if (filter === "formula" && !card.tags.some(t => t === "formula" || t === "diagram")) return false;
    else if (filter === "again" && state.progress[card.id] !== "again") return false;
    else if (filter === "confusing" && state.progress[card.id] !== "confusing") return false;
    else if (!["critical", "formula", "again", "confusing"].includes(filter) && !card.tags.includes(filter)) return false;
  }
  return true;
}

function priorityBadge(card) {
  const cls = card.priority === "critical" ? "badge-critical" : "";
  return `<span class="badge ${cls}">${badgeLabels[card.priority]}</span>`;
}

function tagBadges(card) {
  return card.tags.slice(0, 3).map(tag => {
    const cssTag = tag === "diagram" ? "formula" : tag;
    return `<span class="badge badge-${cssTag}">${badgeLabels[tag] || tag}</span>`;
  }).join("");
}

function statusButtons(card, compact = false) {
  const current = state.progress[card.id] || "";
  const buttons = [
    ["know", "K", "Keep"],
    ["again", "A", compact ? "Again" : "Again"],
    ["confusing", "C", compact ? "Confusing" : "Confusing"]
  ];
  return buttons.map(([value, key, label]) => `<button type="button" class="status-button ${current === value ? "selected" : ""}" data-card-id="${card.id}" data-status="${value}" aria-keyshortcuts="${key}" aria-pressed="${current === value}"><kbd>${key}</kbd>${label}</button>`).join("");
}

function cardSections(card) {
  return `<div class="card-sections">
    <div class="fact fact-wide"><span class="fact-label">Core rule</span><p><strong>${card.core}</strong></p></div>
    <div class="fact"><span class="fact-label">NBME stem clues</span><p>${card.clues}</p></div>
    <div class="fact"><span class="fact-label">Key mechanism</span>${card.mechanism}</div>
    <div class="fact fact-wide"><span class="fact-label">Most important comparison</span>${card.comparison}</div>
    <div class="fact"><span class="fact-label">Common trap</span><div class="trap">${card.trap}</div></div>
    <div class="fact"><span class="fact-label">Memory hook</span><div class="hook">${card.hook}</div></div>
    <div class="fact fact-wide"><span class="fact-label">Closely related</span><p class="related">${card.related}</p></div>
  </div>`;
}

function cardHTML(card, index) {
  return `<details class="topic-card" id="${card.id}" data-priority="${card.priority}" data-visible-index="${index}">
    <summary>
      <div class="card-topline">
        <div>
          <span class="card-code">${card.system}</span>
          <h2 class="card-title">${card.title}</h2>
          <p class="card-core-preview">${card.core}</p>
        </div>
        <span class="summary-icon" aria-hidden="true">+</span>
      </div>
      <div class="badge-row">${priorityBadge(card)}${tagBadges(card)}</div>
    </summary>
    <div class="card-body">
      ${cardSections(card)}
      <div class="practice-link-row"><a class="practice-link" href="?view=questions&q=${card.id}">Practice this concept →</a></div>
      <div class="status-bar"><span>Your review status</span>${statusButtons(card)}</div>
    </div>
  </details>`;
}

function render() {
  state.visible = cards.filter(cardMatches);
  state.focusedIndex = -1;
  el.grid.innerHTML = state.visible.map(cardHTML).join("");
  el.count.textContent = `${state.visible.length} of ${cards.length} cards shown`;
  el.empty.hidden = state.visible.length > 0;
  el.grid.hidden = state.visible.length === 0;
  renderProgress();
  bindStatusButtons(el.grid);
}

function renderProgress() {
  if (state.view === "questions") {
    const answered = questionBank.filter(question => state.questionProgress[question.id]?.checked);
    const correct = answered.filter(question => state.questionProgress[question.id]?.correct).length;
    el.progressLabel.textContent = "Questions correct";
    el.known.textContent = `${correct}/${questionBank.length}`;
    el.progressFill.style.width = `${Math.round((correct / questionBank.length) * 100)}%`;
    el.questionScore.textContent = `${answered.length} answered · ${correct} correct`;
    return;
  }
  const knownCount = cards.filter(card => state.progress[card.id] === "know").length;
  el.progressLabel.textContent = "Marked Keep";
  el.known.textContent = `${knownCount}/${cards.length}`;
  el.progressFill.style.width = `${Math.round((knownCount / cards.length) * 100)}%`;
}

function bindStatusButtons(root) {
  root.querySelectorAll(".status-button").forEach(button => {
    button.addEventListener("click", event => {
      event.preventDefault();
      event.stopPropagation();
      setStatus(button.dataset.cardId, button.dataset.status);
    });
  });
}

function setStatus(cardId, status) {
  const selected = state.progress[cardId] !== status;
  state.progress[cardId] = selected ? status : "";
  saveProgress();
  renderProgress();

  document.querySelectorAll(`.status-button[data-card-id="${cardId}"]`).forEach(button => {
    const selected = state.progress[cardId] === button.dataset.status;
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });

  if (state.filters.has("again") || state.filters.has("confusing")) render();
  if (el.rapidDialog.open) {
    if (selected && state.reviewAutoMove && state.rapidContext === "review") state.rapidIndex++;
    renderRapid();
  } else if (selected && state.reviewAutoMove) {
    advanceReviewFrom(cardId);
  }
}

function advanceReviewFrom(cardId) {
  const cardEls = [...el.grid.querySelectorAll(".topic-card")];
  if (cardEls.length < 2) return;
  const currentIndex = Math.max(0, cardEls.findIndex(card => card.id === cardId));
  const nextIndex = (currentIndex + 1) % cardEls.length;
  cardEls.forEach(card => card.classList.remove("focused"));
  if (cardEls[currentIndex]) cardEls[currentIndex].open = false;
  const target = cardEls[nextIndex];
  target.open = true;
  target.classList.add("focused");
  state.focusedIndex = nextIndex;
  target.querySelector("summary")?.focus({ preventScroll: true });
  target.scrollIntoView({ behavior: "smooth", block: "center" });
}

function setupFilters() {
  el.filterRow.innerHTML = filterDefinitions.map(filter => `<button type="button" class="filter-chip" data-filter="${filter.id}" aria-pressed="false">${filter.label}</button>`).join("");
  const systems = [...new Set(cards.map(card => card.system))];
  const select = document.createElement("select");
  select.className = "filter-chip system-select";
  select.setAttribute("aria-label", "Filter by system");
  select.innerHTML = `<option value="all">System: All</option>${systems.map(system => `<option value="${system}">${system}</option>`).join("")}`;
  el.filterRow.append(select);
  el.systemSelect = select;

  el.filterRow.querySelectorAll("button[data-filter]").forEach(button => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      state.filters.has(filter) ? state.filters.delete(filter) : state.filters.add(filter);
      button.classList.toggle("active", state.filters.has(filter));
      button.setAttribute("aria-pressed", String(state.filters.has(filter)));
      render();
    });
  });
  select.addEventListener("change", () => { state.system = select.value; render(); });
}

function setupNavigation() {
  if (state.view === "questions") {
    setupQuestionNavigation();
    return;
  }
  const groups = [...new Set(cards.map(card => card.system))];
  el.nav.innerHTML = `<h2 class="nav-heading">Topic index</h2><div class="nav-groups">${groups.map((group, groupIndex) => {
    const items = cards.filter(card => card.system === group);
    return `<details class="nav-group" ${groupIndex < 2 ? "open" : ""}><summary>${group}<span class="nav-count">${items.length}</span></summary><ul>${items.map(card => `<li><a href="#${card.id}" data-card-link="${card.id}">${card.title}</a></li>`).join("")}</ul></details>`;
  }).join("")}</div>`;

  el.nav.querySelectorAll("a[data-card-link]").forEach(link => {
    link.addEventListener("click", event => {
      const id = link.dataset.cardLink;
      if (!state.visible.some(card => card.id === id)) resetView(false);
      requestAnimationFrame(() => {
        const target = document.getElementById(id);
        if (target) { target.open = true; target.scrollIntoView({ behavior: "smooth", block: "start" }); }
      });
      if (window.innerWidth <= 760) toggleMobileNav(false);
    });
  });
}

const questionVisuals = {
  "two-by-two": {
    label: "Diagnostic test two-by-two table from the vignette",
    markup: table(["", "Disease +", "Disease −"], [["Test +", "180", "160"], ["Test −", "20", "640"]])
  },
  "enzyme-plot": {
    label: "Lineweaver-Burk plot with control and inhibitor lines sharing the y-intercept",
    markup: `<svg viewBox="0 0 520 230" aria-hidden="true"><path class="visual-muted" d="M70 190H480M70 190V24"/><path class="visual-line" d="M112 190L420 50"/><path class="visual-alert" d="M190 190L420 50"/><text x="430" y="48" class="visual-label">same 1/Vmax</text><text x="440" y="210">1/[S]</text><text x="30" y="28">1/v</text><text x="84" y="208">−1/Km</text><text x="185" y="208">shifted</text></svg>`
  },
  "acid-base": {
    label: "Acid-base compensation calculation",
    markup: `<div class="mini-flow">pH 7.20 → acidemia<br>HCO₃⁻ 12 → primary metabolic acidosis<br>Expected PCO₂ = 1.5(12) + 8 ± 2 = 26 ± 2</div>`
  },
  "ecg-block": {
    label: "Stylized rhythm strip showing progressive PR prolongation and a dropped beat",
    markup: `<svg viewBox="0 0 720 190" aria-hidden="true"><path class="visual-muted" d="M20 110H700"/><g class="visual-line"><path d="M40 110l12-20 12 20m30 0l0-65 12 115 12-50h46"/><path d="M205 110l12-20 12 20m48 0l0-65 12 115 12-50h46"/><path d="M390 110l12-20 12 20m68 0l0-65 12 115 12-50h46"/><path d="M590 110l12-20 12 20h100"/></g><text x="35" y="165">PR</text><text x="205" y="165">longer PR</text><text x="390" y="165">longest PR</text><text x="585" y="165" class="visual-label">dropped QRS</text></svg>`
  },
  "murmur": {
    label: "Systolic murmur timing diagram",
    markup: `<svg viewBox="0 0 620 180" aria-hidden="true"><path class="visual-muted" d="M70 115H550M125 45V140M470 45V140"/><path class="visual-alert" d="M125 115Q295 15 470 115"/><text x="105" y="160" class="visual-label">S1</text><text x="450" y="160" class="visual-label">S2</text><text x="235" y="32">crescendo–decrescendo systolic</text></svg>`
  },
  "oxygen-curve": {
    label: "Hemoglobin oxygen dissociation curves with a rightward patient shift",
    markup: `<svg viewBox="0 0 560 260" aria-hidden="true"><path class="visual-muted" d="M65 220H525M65 220V25"/><path class="visual-muted" d="M70 215C95 205 110 145 145 95S230 45 470 42"/><path class="visual-alert" d="M70 216C125 214 150 175 190 115S300 48 500 44"/><text x="365" y="88">reference</text><text x="390" y="130" class="visual-label">patient</text><text x="450" y="245">PO₂</text><text x="12" y="25">Hb saturation</text></svg>`
  },
  "fungal-morphology": {
    label: "Macrophage containing multiple small intracellular yeasts",
    markup: `<svg viewBox="0 0 500 240" aria-hidden="true"><path class="visual-tissue" d="M110 120C110 48 185 28 255 48s130 36 126 100-76 78-145 68-126-30-126-96Z"/><ellipse cx="245" cy="126" rx="55" ry="42" fill="#9db6cf" opacity=".55"/><g fill="#b6293b"><circle cx="155" cy="90" r="8"/><circle cx="185" cy="150" r="7"/><circle cx="222" cy="88" r="6"/><circle cx="280" cy="162" r="8"/><circle cx="322" cy="105" r="7"/></g><text x="120" y="232">small yeasts inside a macrophage</text></svg>`
  },
  "hbv-serology": {
    label: "Hepatitis B serology panel",
    markup: table(["Marker", "Result"], [["HBsAg", "Negative"], ["anti-HBs", "Positive"], ["anti-HBc", "Negative"]])
  },
  "sarcomere": {
    label: "Sarcomere showing Z lines, thin filaments, thick filaments, and the A band",
    markup: `<svg viewBox="0 0 680 220" aria-hidden="true"><path class="visual-muted" d="M70 40V175M610 40V175"/><path class="visual-line" d="M70 85H300M70 130H300M610 85H380M610 130H380"/><path class="visual-alert" d="M245 70H435M245 145H435"/><path class="visual-muted" d="M245 178H435"/><text x="56" y="198">Z</text><text x="600" y="198">Z</text><text x="300" y="205" class="visual-label">A band</text><text x="94" y="64">thin</text><text x="300" y="58">thick</text></svg>`
  },
  "pv-loop": {
    label: "Pressure-volume loop with a left-shifted end-systolic point after increased contractility",
    markup: `<svg viewBox="0 0 560 300" aria-hidden="true"><path class="visual-muted" d="M65 250H520M65 250V25"/><path class="visual-line" d="M180 235L180 95Q245 40 410 80L410 235Z"/><path class="visual-alert" d="M130 235L130 80Q230 25 410 80"/><circle cx="180" cy="235" r="6" fill="#175fd3"/><circle cx="130" cy="235" r="6" fill="#b6293b"/><text x="355" y="280">Volume</text><text x="12" y="32">Pressure</text><text x="90" y="220" class="visual-label">ESV ↓</text></svg>`
  },
  "tacro-siro": {
    label: "IL-2 pathway showing calcineurin upstream of IL-2 and mTOR downstream",
    markup: `<svg viewBox="0 0 720 180" aria-hidden="true"><rect class="visual-fill" x="35" y="55" width="165" height="65" rx="8"/><rect class="visual-fill" x="275" y="55" width="165" height="65" rx="8"/><rect class="visual-tissue" x="515" y="55" width="165" height="65" rx="8"/><path class="visual-line" d="M200 88H270M440 88H510"/><text x="65" y="82" class="visual-label">Calcineurin / NFAT</text><text x="86" y="103">makes IL-2</text><text x="329" y="82" class="visual-label">IL-2 receptor</text><text x="320" y="103">receives signal</text><text x="568" y="82" class="visual-label">mTOR</text><text x="552" y="103">proliferation</text></svg>`
  },
  "lysosomal": {
    label: "Cherry-red macula clue without liver or spleen enlargement",
    markup: `<svg viewBox="0 0 620 220" aria-hidden="true"><ellipse class="visual-fill" cx="155" cy="105" rx="105" ry="65"/><circle cx="155" cy="105" r="30" fill="#f7d4c8"/><circle cx="155" cy="105" r="12" fill="#b6293b"/><path class="visual-muted" d="M370 45q-35 45 0 95q35-20 70 0q20-60-10-100"/><path class="visual-muted" d="M470 45q35 45 0 95q-35-20-70 0"/><text x="75" y="195" class="visual-label">cherry-red macula</text><text x="370" y="195" class="visual-label">no organomegaly</text></svg>`
  },
  "crystals": {
    label: "Rhomboid crystals aligned parallel to polarized light",
    markup: `<svg viewBox="0 0 620 210" aria-hidden="true"><path class="visual-muted" d="M40 170L580 45"/><g class="visual-fill"><path d="M140 110l55-22 35 25-55 23Z"/><path d="M285 138l62-25 36 27-62 24Z"/><path d="M395 78l55-22 35 25-55 23Z"/></g><text x="60" y="194">parallel alignment → weak positive birefringence</text></svg>`
  },
  "head-ct": {
    label: "Comparison of biconvex epidural and crescent subdural blood collections",
    markup: `<svg viewBox="0 0 680 240" aria-hidden="true"><circle class="visual-muted" cx="175" cy="105" r="88"/><path fill="#b6293b" opacity=".75" d="M220 45Q150 105 220 165Q270 105 220 45Z"/><circle class="visual-muted" cx="500" cy="105" r="88"/><path fill="#b6293b" opacity=".75" d="M545 42Q430 105 545 168Q480 105 545 42Z"/><text x="116" y="225" class="visual-label">biconvex</text><text x="450" y="225" class="visual-label">crescent</text></svg>`
  },
  "fetal-tracing": {
    label: "Fetal heart tracing with a deceleration delayed after the uterine contraction",
    markup: `<svg viewBox="0 0 760 250" aria-hidden="true"><path class="visual-muted" d="M30 90H730M30 205H730"/><path class="visual-line" d="M30 90Q130 20 230 90T430 90T630 90"/><path class="visual-alert" d="M30 175Q165 175 245 220Q325 175 430 175Q565 175 645 220Q710 183 730 175"/><text x="38" y="25" class="visual-label">uterine contractions</text><text x="38" y="155" class="visual-label">fetal heart rate</text><text x="285" y="238">nadir follows contraction peak</text></svg>`
  },
  "hyperk-ecg": {
    label: "Stylized ECG progression from peaked T waves to QRS widening",
    markup: `<svg viewBox="0 0 720 180" aria-hidden="true"><path class="visual-muted" d="M20 110H700"/><path class="visual-alert" d="M25 110h60l10-15 10 15 15-65 18 105 20-40h90l25-80 25 80h80l10-18 13 18 30-45 35 45h85l20-35 35 35h75"/><text x="185" y="165">peaked T</text><text x="415" y="165">PR/QRS widening</text></svg>`
  },
  "pericarditis-ecg": {
    label: "Stylized diffuse ST elevation and PR depression",
    markup: `<svg viewBox="0 0 700 180" aria-hidden="true"><path class="visual-muted" d="M20 110H680"/><path class="visual-line" d="M25 110h75l15-25 12 25 16-70 20 112 18-42h50q45-55 120-10h80q45-55 120-10h95"/><text x="245" y="35" class="visual-label">diffuse concave ST elevation</text><text x="60" y="155">PR depression</text></svg>`
  },
  "nephron": {
    label: "Simplified nephron with afferent and efferent arterioles around the glomerulus",
    markup: `<svg viewBox="0 0 700 250" aria-hidden="true"><circle class="visual-fill" cx="175" cy="85" r="48"/><path class="visual-line" d="M35 85H125M223 85H315"/><path class="visual-muted" d="M175 133q-80 55 0 90q85-30 130-5q70 35 130-20q60-55 150-25"/><text x="30" y="70">afferent</text><text x="238" y="70">efferent</text><text x="135" y="88" class="visual-label">glomerulus</text><text x="340" y="230">tubule → collecting duct</text></svg>`
  },
  "granuloma": {
    label: "Organized macrophage granuloma containing an intracellular pathogen",
    markup: `<svg viewBox="0 0 560 240" aria-hidden="true"><circle cx="280" cy="120" r="42" fill="#b6293b" opacity=".75"/><g class="visual-tissue"><circle cx="280" cy="55" r="35"/><circle cx="345" cy="82" r="35"/><circle cx="365" cy="145" r="35"/><circle cx="320" cy="190" r="35"/><circle cx="240" cy="190" r="35"/><circle cx="195" cy="145" r="35"/><circle cx="215" cy="82" r="35"/></g><text x="248" y="124" fill="#fff" class="visual-label">TB</text><text x="390" y="70">organized macrophages</text></svg>`
  },
  "brachial-plexus": {
    label: "Simplified upper brachial plexus showing C5 and C6 joining the upper trunk",
    markup: `<svg viewBox="0 0 700 250" aria-hidden="true"><g class="visual-line"><path d="M55 45H180L270 95H430"/><path d="M55 95H180L270 95"/><path class="visual-muted" d="M55 145H180L270 145H430M55 195H180L270 145"/></g><text x="25" y="50" class="visual-label">C5</text><text x="25" y="100" class="visual-label">C6</text><text x="25" y="150">C7</text><text x="25" y="200">C8–T1</text><text x="275" y="75" class="visual-label">upper trunk</text><text x="448" y="100">shoulder / elbow flexion</text></svg>`
  },
  "cord-tracts": {
    label: "Spinal cord cross-section with ipsilateral dorsal column and corticospinal tracts and contralateral spinothalamic loss",
    markup: `<svg viewBox="0 0 620 300" aria-hidden="true"><path class="visual-fill" d="M310 30C170 30 110 115 145 225q45 65 165 45q120 20 165-45q35-110-165-195Z"/><path class="visual-alert" d="M310 45V270M180 105q55-35 105-15M175 205q55 35 105 18"/><text x="205" y="72" class="visual-label">dorsal column</text><text x="155" y="115">corticospinal</text><text x="335" y="215">spinothalamic</text><text x="185" y="292">right hemicord lesion</text></svg>`
  },
  "brain-territories": {
    label: "Lateral cerebral hemisphere with the middle cerebral artery territory highlighted",
    markup: `<svg viewBox="0 0 650 260" aria-hidden="true"><path class="visual-fill" d="M100 150Q80 55 205 35q105-35 220 10q100 20 115 105q-5 80-120 70q-135 35-240 0q-65-15-80-70Z"/><path fill="#b6293b" opacity=".58" d="M180 68q120-55 255 5q85 35 70 100q-80 48-185 20q-110 25-180-25q5-60 40-100Z"/><path class="visual-line" d="M305 210q45-75 160-90"/><text x="305" y="110" fill="#fff" class="visual-label">MCA territory</text><text x="420" y="235">lateral cortex</text></svg>`
  },
  "pharyngeal": {
    label: "Third and fourth pharyngeal pouches pointing to thymus and parathyroid derivatives",
    markup: `<svg viewBox="0 0 720 250" aria-hidden="true"><path class="visual-muted" d="M90 40q90 80 0 165"/><path class="visual-line" d="M135 95H280M135 155H280"/><rect class="visual-fill" x="300" y="58" width="165" height="68" rx="8"/><rect class="visual-tissue" x="300" y="142" width="165" height="68" rx="8"/><text x="86" y="102" class="visual-label">3rd</text><text x="86" y="162" class="visual-label">4th</text><text x="330" y="85" class="visual-label">thymus</text><text x="322" y="108">inferior parathyroid</text><text x="325" y="170" class="visual-label">superior parathyroid</text><text x="330" y="193">ultimobranchial body</text></svg>`
  },
  "etc": {
    label: "Electron transport chain showing electron flow to oxygen at complex IV",
    markup: `<svg viewBox="0 0 760 210" aria-hidden="true"><g class="visual-fill"><rect x="50" y="70" width="95" height="65" rx="7"/><rect x="205" y="70" width="95" height="65" rx="7"/><rect x="360" y="70" width="95" height="65" rx="7"/><rect x="515" y="70" width="95" height="65" rx="7"/></g><path class="visual-line" d="M145 102H200M300 102H355M455 102H510M610 102H700"/><text x="78" y="108" class="visual-label">I</text><text x="230" y="108" class="visual-label">II</text><text x="385" y="108" class="visual-label">III</text><text x="540" y="108" class="visual-label">IV</text><text x="660" y="92">O₂</text><text x="650" y="125">H₂O</text></svg>`
  },
  "heme-pathway": {
    label: "Heme synthesis pathway with the two lead-sensitive enzyme steps marked",
    markup: `<svg viewBox="0 0 760 210" aria-hidden="true"><rect class="visual-fill" x="35" y="75" width="135" height="55" rx="7"/><rect class="visual-fill" x="240" y="75" width="135" height="55" rx="7"/><rect class="visual-tissue" x="445" y="75" width="135" height="55" rx="7"/><path class="visual-line" d="M170 102H235M375 102H440M580 102H700"/><path class="visual-alert" d="M205 55V145M410 55V145"/><text x="68" y="108">ALA</text><text x="258" y="108">porphobilinogen</text><text x="482" y="108">protoporphyrin</text><text x="655" y="108" class="visual-label">heme</text><text x="175" y="32">lead</text><text x="382" y="32">lead</text></svg>`
  },
  "urea-cycle": {
    label: "Urea cycle entry showing carbamoyl phosphate and ornithine forming citrulline",
    markup: `<svg viewBox="0 0 720 240" aria-hidden="true"><rect class="visual-fill" x="45" y="70" width="170" height="62" rx="8"/><rect class="visual-fill" x="275" y="70" width="150" height="62" rx="8"/><rect class="visual-tissue" x="505" y="70" width="150" height="62" rx="8"/><path class="visual-line" d="M215 101H270M425 101H500"/><path class="visual-alert" d="M450 55V150"/><text x="68" y="96" class="visual-label">carbamoyl phosphate</text><text x="96" y="118">+ ornithine</text><text x="318" y="108">OTC</text><text x="552" y="108" class="visual-label">citrulline</text><text x="430" y="178">block → orotic acid ↑</text></svg>`
  },
  "pedigree": {
    label: "Pedigree showing transmission from an affected mother to all children and no transmission from an affected father",
    markup: `<svg viewBox="0 0 760 260" aria-hidden="true"><circle cx="180" cy="55" r="25" fill="#b6293b"/><path class="visual-muted" d="M205 55H255M217 55V100M90 100H345"/><g fill="#b6293b"><rect x="78" y="125" width="48" height="48"/><circle cx="180" cy="149" r="24"/><rect x="235" y="125" width="48" height="48"/><circle cx="337" cy="149" r="24"/></g><rect x="520" y="30" width="50" height="50" fill="#b6293b"/><path class="visual-muted" d="M570 55H620M595 55V115M520 115H680"/><rect x="505" y="140" width="44" height="44" fill="#fff" stroke="#8da2b8" stroke-width="2"/><circle cx="600" cy="162" r="22" fill="#fff" stroke="#8da2b8" stroke-width="2"/><rect x="655" y="140" width="44" height="44" fill="#fff" stroke="#8da2b8" stroke-width="2"/><text x="105" y="230" class="visual-label">affected mother → all</text><text x="500" y="230" class="visual-label">affected father → none</text></svg>`
  },
  "temporal-lobe": {
    label: "Lateral brain diagram with the temporal lobe highlighted",
    markup: `<svg viewBox="0 0 620 250" aria-hidden="true"><path class="visual-fill" d="M90 130Q80 45 210 35q120-25 235 35q75 45 35 115q-95 40-210 20q-120 35-180-75Z"/><path fill="#b6293b" opacity=".68" d="M195 155q120-25 245 5q-65 70-190 42q-70 22-115-2q20-35 60-45Z"/><text x="270" y="190" fill="#fff" class="visual-label">temporal lobe</text></svg>`
  },
  "burn-map": {
    label: "Parkland resuscitation formula and first-eight-hour split",
    markup: `<div class="mini-flow">4 mL × 70 kg × 40% TBSA = 11,200 mL / 24 h<br>First 8 h from burn time: ½ total<br>Next 16 h: remaining ½</div>`
  },
  "virus-map": {
    label: "Virus classification map organized by genome, envelope, and segmented families",
    markup: `<svg viewBox="0 0 760 300" aria-hidden="true"><rect class="visual-fill" x="30" y="35" width="330" height="225" rx="10"/><rect class="visual-tissue" x="400" y="35" width="330" height="225" rx="10"/><text x="55" y="65" class="visual-label">DNA</text><text x="425" y="65" class="visual-label">RNA</text><path class="visual-muted" d="M45 85H345M415 85H715"/><text x="55" y="112">Naked: adeno · papilloma/polyoma · parvo</text><text x="55" y="145">Enveloped: herpes · hepadna · pox</text><text x="55" y="188">Nucleus — except pox in cytoplasm</text><text x="425" y="112">+ sense can translate directly</text><text x="425" y="145">− sense carries polymerase</text><text x="425" y="188">Segmented = BOAR</text><text x="425" y="220">Bunya · Orthomyxo · Arena · Reo</text><path class="visual-alert" d="M380 20V278"/></svg>`
  },
  "bacteria-map": {
    label: "Gram stain decision map showing purple positive organisms and pink negative organisms by shape",
    markup: `<svg viewBox="0 0 760 300" aria-hidden="true"><text x="280" y="30" class="visual-label">Gram stain → color + shape + arrangement</text><rect x="30" y="55" width="330" height="210" rx="10" fill="#eee7fa" stroke="#68459c" stroke-width="2"/><rect x="400" y="55" width="330" height="210" rx="10" fill="#fff0f2" stroke="#b6293b" stroke-width="2"/><text x="55" y="85" class="visual-label">Gram positive — purple</text><text x="425" y="85" class="visual-label">Gram negative — pink</text><g fill="#68459c"><circle cx="75" cy="125" r="13"/><circle cx="101" cy="118" r="13"/><circle cx="95" cy="145" r="13"/><circle cx="125" cy="138" r="13"/></g><text x="155" y="137">clusters → Staph</text><g fill="#68459c"><circle cx="75" cy="195" r="11"/><circle cx="100" cy="195" r="11"/><circle cx="125" cy="195" r="11"/></g><text x="155" y="201">chains/pairs → Strep</text><g fill="#b6293b"><circle cx="455" cy="128" r="16"/><circle cx="487" cy="128" r="16"/></g><text x="530" y="134">diplococci → Neisseria</text><g fill="#b6293b"><rect x="440" y="185" width="58" height="20" rx="10"/><rect x="455" y="218" width="58" height="20" rx="10"/></g><text x="530" y="213">rods → enterics / others</text></svg>`
  },
  "rbc-smear": {
    label: "Comparison of spherocytes, schistocytes, target cells, and bite cells",
    markup: `<svg viewBox="0 0 760 245" aria-hidden="true"><g stroke="#b6293b" stroke-width="5" fill="#fff5f6"><circle cx="100" cy="100" r="42" fill="#d65867"/><path d="M265 57l38 34-20 42-48 16-31-40 18-38Z"/><circle cx="430" cy="100" r="44"/><circle cx="430" cy="100" r="25" fill="none"/><circle cx="430" cy="100" r="10" fill="#b6293b"/><path d="M560 100a44 44 0 1 0 31-42a25 25 0 0 1-31 42Z"/></g><text x="62" y="180" class="visual-label">spherocyte</text><text x="218" y="180" class="visual-label">schistocyte</text><text x="392" y="180" class="visual-label">target cell</text><text x="563" y="180" class="visual-label">bite cell</text><text x="40" y="215">membrane loss</text><text x="210" y="215">shear fragment</text><text x="375" y="215">membrane:Hb ↑</text><text x="550" y="215">Heinz removed</text></svg>`
  },
  "cyanotic-circuits": {
    label: "Tetralogy of Fallot right-to-left shunt and the effect of increased systemic resistance",
    markup: `<svg viewBox="0 0 760 270" aria-hidden="true"><rect class="visual-fill" x="55" y="75" width="180" height="115" rx="12"/><rect class="visual-tissue" x="525" y="75" width="180" height="115" rx="12"/><text x="95" y="110" class="visual-label">right ventricle</text><text x="565" y="110" class="visual-label">left ventricle</text><path class="visual-alert" d="M235 130H520"/><text x="320" y="112">VSD: R → L</text><path class="visual-line" d="M145 75Q290 15 390 55Q495 15 615 75"/><text x="275" y="33">overriding aorta</text><path class="visual-muted" d="M145 190v55M615 190v55"/><text x="48" y="260">RV outflow obstruction</text><text x="535" y="225" class="visual-label">squat → SVR ↑</text><text x="510" y="250">less R→L, more lung flow</text></svg>`
  },
  "nephron-clearance": {
    label: "Renal handling diagram relating filtration, secretion, reabsorption, and clearance",
    markup: `<svg viewBox="0 0 760 260" aria-hidden="true"><ellipse class="visual-fill" cx="115" cy="72" rx="75" ry="42"/><path class="visual-line" d="M190 72H640Q705 72 705 145Q705 215 625 215H125"/><text x="72" y="78" class="visual-label">glomerulus</text><path class="visual-alert" d="M115 115v55"/><text x="30" y="150">filtered load</text><path class="visual-line" d="M320 55v75"/><text x="282" y="45">secretion</text><path class="visual-line" d="M490 130V55"/><text x="448" y="155">reabsorption</text><text x="520" y="205" class="visual-label">urine: U × V</text><text x="40" y="238">Clearance &gt; GFR → net secretion · Clearance &lt; GFR → net reabsorption</text></svg>`
  },
  "embryo-timeline": {
    label: "Early embryology timeline from fertilization through organogenesis",
    markup: `<svg viewBox="0 0 760 225" aria-hidden="true"><path class="visual-line" d="M55 110H700"/><g class="visual-fill"><circle cx="70" cy="110" r="20"/><circle cx="200" cy="110" r="20"/><circle cx="330" cy="110" r="20"/><circle cx="465" cy="110" r="20"/><circle cx="650" cy="110" r="20"/></g><text x="38" y="70" class="visual-label">day 0</text><text x="145" y="70" class="visual-label">day 3–5</text><text x="285" y="70" class="visual-label">day 6–7</text><text x="430" y="70" class="visual-label">week 3</text><text x="605" y="70" class="visual-label">weeks 3–8</text><text x="28" y="155">fertilization</text><text x="143" y="155">morula/blastocyst</text><text x="285" y="155">implantation</text><text x="425" y="155">gastrulation</text><text x="596" y="155">organogenesis</text><rect x="430" y="180" width="250" height="22" rx="11" fill="#f8dfe4" stroke="#b6293b"/><text x="476" y="197" class="visual-label">major structural risk</text></svg>`
  },
  "visual-field": {
    label: "Visual pathway showing optic nerves, chiasm, tracts, temporal Meyer loops, and occipital cortex",
    markup: `<svg viewBox="0 0 760 285" aria-hidden="true"><ellipse class="visual-fill" cx="90" cy="65" rx="45" ry="30"/><ellipse class="visual-fill" cx="90" cy="215" rx="45" ry="30"/><text x="63" y="70">R eye</text><text x="63" y="220">L eye</text><path class="visual-line" d="M135 65L300 140L135 215M135 65L250 65L300 140L250 215L135 215"/><circle class="visual-tissue" cx="300" cy="140" r="24"/><text x="265" y="112">chiasm</text><path class="visual-line" d="M324 140L455 75M324 140L455 205"/><path class="visual-alert" d="M455 75Q555 25 675 85M455 205Q555 255 675 195"/><text x="470" y="45">temporal loop carries</text><text x="490" y="62" class="visual-label">superior field</text><text x="640" y="145">occipital</text><text x="642" y="162">cortex</text></svg>`
  },
  "ocular-motor": {
    label: "Extraocular muscle action map for cranial nerves three, four, and six",
    markup: `<svg viewBox="0 0 760 240" aria-hidden="true"><circle class="visual-fill" cx="210" cy="120" r="70"/><circle class="visual-tissue" cx="210" cy="120" r="26"/><path class="visual-line" d="M210 120H70M210 120H350M210 120L120 35M210 120L300 205"/><text x="22" y="125" class="visual-label">LR — VI</text><text x="360" y="125" class="visual-label">MR — III</text><text x="78" y="28" class="visual-label">SO — IV</text><text x="305" y="220" class="visual-label">most others — III</text><rect x="470" y="55" width="235" height="125" rx="10" class="visual-fill"/><text x="495" y="85" class="visual-label">CN III palsy</text><text x="495" y="113">down + out · ptosis</text><text x="495" y="140">pupil involved → compression</text><text x="495" y="167">check PCom aneurysm</text></svg>`
  },
  "cord-cross-section": {
    label: "Spinal cord hemisection showing ipsilateral motor and vibration loss with contralateral pain loss",
    markup: `<svg viewBox="0 0 760 285" aria-hidden="true"><ellipse class="visual-fill" cx="375" cy="135" rx="145" ry="110"/><path class="visual-alert" d="M375 25V245"/><path d="M375 30Q270 45 240 135Q270 225 375 245Z" fill="#f8dfe4" opacity=".9"/><text x="265" y="90" class="visual-label">right hemicord lesion</text><text x="70" y="78">below lesion:</text><text x="55" y="110" class="visual-label">ipsilateral</text><text x="40" y="135">motor loss</text><text x="40" y="158">vibration loss</text><text x="565" y="110" class="visual-label">contralateral</text><text x="555" y="135">pain/temp loss</text><path class="visual-line" d="M225 135H105M520 135H650"/><text x="285" y="272">Brown-Séquard crossing logic</text></svg>`
  },
  "nerve-fractures": {
    label: "Humerus landmarks mapped to axillary, radial, ulnar, and median nerve injuries",
    markup: `<svg viewBox="0 0 760 330" aria-hidden="true"><path d="M350 45q30-25 60 0l-12 58l22 155q6 42-40 42t-40-42l22-155Z" fill="#fff4dc" stroke="#8d6d3d" stroke-width="4"/><path class="visual-alert" d="M332 88H428M325 168H435M320 270H440"/><text x="60" y="92" class="visual-label">surgical neck → axillary</text><path class="visual-muted" d="M270 88H330"/><text x="475" y="172" class="visual-label">midshaft → radial</text><path class="visual-muted" d="M435 168H465"/><text x="55" y="270" class="visual-label">medial epicondyle → ulnar</text><path class="visual-muted" d="M270 267H320"/><text x="475" y="285" class="visual-label">supracondylar → median/AIN</text><path class="visual-muted" d="M440 270H465"/></svg>`
  },
  "torch-map": {
    label: "Congenital infection comparison emphasizing calcification distribution and classic organ findings",
    markup: `<svg viewBox="0 0 760 285" aria-hidden="true"><rect class="visual-fill" x="30" y="35" width="215" height="210" rx="10"/><rect class="visual-tissue" x="272" y="35" width="215" height="210" rx="10"/><rect x="515" y="35" width="215" height="210" rx="10" fill="#fff4dc" stroke="#8d6d3d" stroke-width="2"/><text x="75" y="68" class="visual-label">Toxoplasma</text><text x="322" y="68" class="visual-label">CMV</text><text x="565" y="68" class="visual-label">Rubella</text><circle cx="135" cy="125" r="40" fill="none" stroke="#1769aa" stroke-width="3"/><g fill="#b6293b"><circle cx="110" cy="112" r="5"/><circle cx="150" cy="100" r="5"/><circle cx="125" cy="145" r="5"/><circle cx="160" cy="140" r="5"/></g><text x="64" y="190">diffuse calcifications</text><text x="65" y="215">hydrocephalus · eye</text><circle cx="380" cy="125" r="40" fill="none" stroke="#19896f" stroke-width="3"/><g fill="#b6293b"><circle cx="372" cy="105" r="5"/><circle cx="390" cy="105" r="5"/><circle cx="370" cy="125" r="5"/><circle cx="392" cy="128" r="5"/></g><text x="303" y="190">periventricular</text><text x="302" y="215">microcephaly · hearing</text><text x="555" y="118">PDA</text><text x="555" y="148">cataracts</text><text x="555" y="178">deafness</text></svg>`
  },
  "milestones": {
    label: "Child-development anchor timeline from six months through three years",
    markup: `<svg viewBox="0 0 760 235" aria-hidden="true"><path class="visual-line" d="M65 105H700"/><g class="visual-fill"><circle cx="90" cy="105" r="22"/><circle cx="235" cy="105" r="22"/><circle cx="385" cy="105" r="22"/><circle cx="535" cy="105" r="22"/><circle cx="675" cy="105" r="22"/></g><text x="70" y="60" class="visual-label">6 mo</text><text x="215" y="60" class="visual-label">9 mo</text><text x="360" y="60" class="visual-label">1 yr</text><text x="510" y="60" class="visual-label">2 yr</text><text x="650" y="60" class="visual-label">3 yr</text><text x="42" y="150">sit/support</text><text x="195" y="150">sit alone</text><text x="350" y="150">steps + word</text><text x="495" y="150">2-word phrase</text><text x="638" y="150">tricycle</text><text x="490" y="185">parallel play</text><text x="625" y="185">imaginative play</text><text x="230" y="220" class="visual-label">loss of any acquired skill = red flag</text></svg>`
  },
  "pulmonary-exam-map": {
    label: "Pulmonary examination matrix comparing consolidation, effusion, pneumothorax, and atelectasis",
    markup: `<svg viewBox="0 0 760 305" aria-hidden="true"><rect class="visual-fill" x="30" y="35" width="165" height="230" rx="8"/><rect class="visual-tissue" x="208" y="35" width="165" height="230" rx="8"/><rect x="386" y="35" width="165" height="230" rx="8" fill="#fff4dc" stroke="#8d6d3d" stroke-width="2"/><rect x="564" y="35" width="165" height="230" rx="8" fill="#f8dfe4" stroke="#b6293b" stroke-width="2"/><text x="59" y="68" class="visual-label">Consolidation</text><text x="245" y="68" class="visual-label">Effusion</text><text x="420" y="68" class="visual-label">Pneumothorax</text><text x="600" y="68" class="visual-label">Atelectasis</text><text x="58" y="110">dull</text><text x="58" y="145">fremitus ↑</text><text x="58" y="180">bronchial</text><text x="235" y="110">dull</text><text x="235" y="145">fremitus ↓</text><text x="235" y="180">quiet</text><text x="410" y="110">hyperresonant</text><text x="410" y="145">fremitus ↓</text><text x="410" y="180">quiet</text><text x="590" y="110">dull</text><text x="590" y="145">volume loss</text><text x="590" y="180">trachea → lesion</text><text x="80" y="245">transmits</text><text x="235" y="245">fluid blocks</text><text x="420" y="245">air blocks</text><text x="590" y="245">loss pulls</text></svg>`
  }
};

function questionVisual(key) {
  const visual = questionVisuals[key];
  return visual ? `<figure class="question-visual" role="img" aria-label="${visual.label}">${visual.markup}</figure>` : "";
}

function setupQuestionNavigation() {
  const groups = [...new Set(cards.map(card => card.system))];
  el.nav.innerHTML = `<h2 class="nav-heading">Question index</h2><div class="nav-groups">${groups.map((group, groupIndex) => {
    const items = cards.filter(card => card.system === group);
    return `<details class="nav-group" ${groupIndex < 2 ? "open" : ""}><summary>${group}<span class="nav-count">${items.length}</span></summary><ul>${items.map(card => `<li><a href="?view=questions&q=${card.id}" data-question-nav="${card.id}">${card.title}</a></li>`).join("")}</ul></details>`;
  }).join("")}</div>`;

  el.nav.querySelectorAll("a[data-question-nav]").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      state.questionSystem = "all";
      el.questionSystem.value = "all";
      goToQuestion(link.dataset.questionNav);
      if (window.innerWidth <= 760) toggleMobileNav(false);
    });
  });
}

function setupQuestionControls() {
  const systems = [...new Set(cards.map(card => card.system))];
  el.questionSystem.innerHTML = `<option value="all">System: All</option>${systems.map(system => `<option value="${system}">${system}</option>`).join("")}`;
  el.questionSystem.value = state.questionSystem;
  el.questionTabCount.textContent = questionBank.length;
}

function visibleQuestions() {
  if (state.questionSystem === "all") return questionBank;
  const ids = new Set(cards.filter(card => card.system === state.questionSystem).map(card => card.id));
  return questionBank.filter(question => ids.has(question.id));
}

function currentQuestion() {
  const visible = visibleQuestions();
  let question = visible.find(item => item.id === state.questionId);
  if (!question) {
    question = visible[0];
    state.questionId = question?.id;
  }
  return question;
}

function updateQuestionURL() {
  if (!state.questionId) return;
  history.replaceState(null, "", `?view=questions&q=${state.questionId}`);
}

function goToQuestion(id) {
  if (!questionBank.some(question => question.id === id)) return;
  state.questionId = id;
  updateQuestionURL();
  renderQuestion();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function moveQuestion(direction) {
  const visible = visibleQuestions();
  if (!visible.length) return;
  const currentIndex = Math.max(0, visible.findIndex(question => question.id === state.questionId));
  const nextIndex = (currentIndex + direction + visible.length) % visible.length;
  goToQuestion(visible[nextIndex].id);
}

function questionAnswerHTML(question, card, progress) {
  if (!progress?.checked) return "";
  const correctIndex = question.options.findIndex(option => option.correct);
  const answerText = question.options[correctIndex].text;
  return `<section class="answer-review" id="answerReview" aria-live="polite">
    <div class="answer-banner ${progress.correct ? "" : "incorrect"}">${progress.correct ? "Correct." : `Not quite. The best answer is ${String.fromCharCode(65 + correctIndex)}: ${answerText}.`}</div>
    <ol class="answer-list">${question.options.map((option, index) => `<li class="answer-item ${option.correct ? "is-correct" : ""}"><strong>${String.fromCharCode(65 + index)}</strong><p>${option.correct ? "<strong>Correct — </strong>" : "<strong>Not this — </strong>"}${option.rationale}</p></li>`).join("")}</ol>
    <div class="answer-evidence">
      <div class="trap"><span class="fact-label">Common trap</span>${card.trap}</div>
      <div class="comparison"><span class="fact-label">Key comparison</span>${card.comparison}</div>
    </div>
  </section>`;
}

function questionStatusButtons(questionId) {
  const current = state.questionProgress[questionId]?.rating || "";
  const buttons = [["know", "K", "Keep"], ["again", "A", "Again"], ["confusing", "C", "Confusing"]];
  return buttons.map(([value, key, label]) => `<button type="button" class="status-button ${current === value ? "selected" : ""}" data-question-id="${questionId}" data-question-status="${value}" aria-keyshortcuts="${key}" aria-pressed="${current === value}"><kbd>${key}</kbd>${label}</button>`).join("");
}

function setQuestionStatus(questionId, rating) {
  const progress = state.questionProgress[questionId] || {};
  const selected = progress.rating !== rating;
  state.questionProgress[questionId] = { ...progress, rating: selected ? rating : "" };
  saveQuestionProgress();
  if (selected && state.questionAutoMove) {
    moveQuestion(1);
    return;
  }
  el.questionStage.querySelectorAll(`[data-question-id="${questionId}"]`).forEach(button => {
    const isSelected = state.questionProgress[questionId]?.rating === button.dataset.questionStatus;
    button.classList.toggle("selected", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });
}

function renderQuestion() {
  const question = currentQuestion();
  if (!question) return;
  const card = cards.find(item => item.id === question.id);
  const progress = state.questionProgress[question.id] || {};
  const visible = visibleQuestions();
  const index = visible.findIndex(item => item.id === question.id);
  const hasSelection = Number.isInteger(progress.selected);
  el.questionPosition.textContent = `Question ${index + 1} of ${visible.length}`;
  el.questionStage.innerHTML = `<header class="question-header">
      <div class="question-kicker"><span>${card.system}</span><span>Linked concept · ${card.title}</span></div>
      <p class="question-stem">${question.stem}</p>
      ${questionVisual(question.visual)}
      <p class="question-lead">${question.lead}</p>
    </header>
    <form class="question-form" id="questionForm">
      <fieldset class="question-options" aria-label="Response options">${question.options.map((option, optionIndex) => {
        const selected = progress.selected === optionIndex;
        const correct = progress.checked && option.correct;
        const incorrect = progress.checked && selected && !option.correct;
        return `<label class="option-choice ${selected ? "selected" : ""} ${correct ? "correct" : ""} ${incorrect ? "incorrect" : ""}">
          <input type="radio" name="question-option" value="${optionIndex}" ${selected ? "checked" : ""} ${progress.checked ? "disabled" : ""}>
          <span class="option-letter">${String.fromCharCode(65 + optionIndex)}</span><span class="option-text">${option.text}</span>
        </label>`;
      }).join("")}</fieldset>
      <div class="question-submit-row">
        <a class="question-link" data-review-card="${card.id}" href="?view=review#${card.id}">Review the rapid-review card</a>
        ${progress.checked ? `<button class="button button-quiet" id="retryQuestion" type="button">Try again</button>` : `<button class="button button-primary" id="checkAnswer" type="button" ${hasSelection ? "" : "disabled"}>Check answer</button>`}
      </div>
      ${questionAnswerHTML(question, card, progress)}
      <div class="question-rating-bar"><span>Rate this concept</span>${questionStatusButtons(question.id)}</div>
    </form>
    <footer class="question-footer">
      <a class="question-link" data-review-card="${card.id}" href="?view=review#${card.id}">← Review ${card.title}</a>
      <div class="question-footer-group"><button class="button button-quiet" id="questionPrev" type="button">← Previous</button><button class="button button-primary" id="questionNext" type="button">Next →</button></div>
    </footer>`;
  bindQuestionEvents(question);
  renderProgress();
}

function selectQuestionOption(index) {
  const question = currentQuestion();
  if (!question || state.questionProgress[question.id]?.checked || !question.options[index]) return;
  state.questionProgress[question.id] = { ...state.questionProgress[question.id], selected: index, checked: false, correct: false };
  saveQuestionProgress();
  renderQuestion();
}

function checkCurrentAnswer() {
  const question = currentQuestion();
  const progress = question && state.questionProgress[question.id];
  if (!question || !Number.isInteger(progress?.selected) || progress.checked) return;
  progress.checked = true;
  progress.correct = Boolean(question.options[progress.selected]?.correct);
  saveQuestionProgress();
  renderQuestion();
  requestAnimationFrame(() => document.querySelector("#answerReview")?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
}

function bindQuestionEvents(question) {
  el.questionStage.querySelectorAll('input[name="question-option"]').forEach(input => {
    input.addEventListener("change", () => selectQuestionOption(Number(input.value)));
  });
  document.querySelector("#checkAnswer")?.addEventListener("click", checkCurrentAnswer);
  document.querySelector("#retryQuestion")?.addEventListener("click", () => {
    const rating = state.questionProgress[question.id]?.rating || "";
    state.questionProgress[question.id] = rating ? { rating } : {};
    saveQuestionProgress();
    renderQuestion();
  });
  el.questionStage.querySelectorAll("[data-question-status]").forEach(button => {
    button.addEventListener("click", () => setQuestionStatus(button.dataset.questionId, button.dataset.questionStatus));
  });
  el.questionStage.querySelectorAll("[data-review-card]").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      openLinkedReview(link.dataset.reviewCard, link);
    });
  });
  document.querySelector("#questionPrev")?.addEventListener("click", () => moveQuestion(-1));
  document.querySelector("#questionNext")?.addEventListener("click", () => moveQuestion(1));
}

function activateView() {
  el.reviewView.hidden = state.view !== "review";
  el.questionView.hidden = state.view !== "questions";
  el.reviewHeaderActions.hidden = state.view !== "review";
  el.skipLink.href = state.view === "questions" ? "#questionStage" : "#cardGrid";
  el.skipLink.textContent = state.view === "questions" ? "Skip to question" : "Skip to review cards";
  document.querySelectorAll("[data-view-link]").forEach(link => {
    const active = link.dataset.viewLink === state.view;
    link.classList.toggle("active", active);
    active ? link.setAttribute("aria-current", "page") : link.removeAttribute("aria-current");
  });
  setupNavigation();
  if (state.view === "questions") {
    setupQuestionControls();
    if (!questionBank.some(question => question.id === state.questionId)) state.questionId = questionBank[0].id;
    updateQuestionURL();
    renderQuestion();
  } else {
    renderProgress();
    if (window.location.hash) requestAnimationFrame(() => {
      const target = document.querySelector(window.location.hash);
      if (target?.classList.contains("topic-card")) {
        target.open = true;
        target.scrollIntoView({ block: "start" });
      }
    });
  }
}

function resetView(focusSearch = true) {
  state.search = "";
  state.filters.clear();
  state.system = "all";
  el.search.value = "";
  el.filterRow.querySelectorAll("button[data-filter]").forEach(button => {
    button.classList.remove("active");
    button.setAttribute("aria-pressed", "false");
  });
  if (el.systemSelect) el.systemSelect.value = "all";
  render();
  if (focusSearch) el.search.focus();
}

function startRapid() {
  if (!state.visible.length) return;
  state.rapidContext = "review";
  state.rapidIndex = 0;
  renderRapid();
  el.rapidDialog.showModal();
}

function rapidCards() {
  return state.rapidContext === "linked" ? cards : state.visible;
}

function openLinkedReview(cardId, trigger) {
  const index = cards.findIndex(card => card.id === cardId);
  if (index < 0) return;
  state.rapidContext = "linked";
  state.rapidIndex = index;
  state.linkedReviewTrigger = trigger;
  renderRapid();
  el.rapidDialog.showModal();
}

function renderRapid() {
  const reviewCards = rapidCards();
  if (!reviewCards.length) { el.rapidDialog.close(); return; }
  state.rapidIndex = (state.rapidIndex + reviewCards.length) % reviewCards.length;
  const card = reviewCards[state.rapidIndex];
  const linked = state.rapidContext === "linked";
  el.rapidLabel.textContent = linked ? "Linked review card" : "Rapid mode";
  el.rapidCounter.textContent = linked ? "Question stays open" : `${state.rapidIndex + 1} / ${reviewCards.length}`;
  el.rapidContent.innerHTML = `<div class="badge-row">${priorityBadge(card)}${tagBadges(card)}</div><p class="card-code">${card.system}</p><h2>${card.title}</h2>${cardSections(card)}`;
  el.rapidStatus.innerHTML = statusButtons(card, true);
  bindStatusButtons(el.rapidStatus);
  document.querySelector("#rapidPrev").hidden = linked;
  document.querySelector("#rapidNext").hidden = linked;
  document.querySelector("#rapidPrev").disabled = reviewCards.length < 2;
  document.querySelector("#rapidNext").disabled = reviewCards.length < 2;
  el.rapidAutoMoveControl.hidden = linked;
  el.rapidFooter.classList.toggle("linked-review-footer", linked);
  el.rapidContent.scrollTop = 0;
}

function moveFocus(direction) {
  if (!state.visible.length || el.rapidDialog.open) return;
  const cardEls = [...el.grid.querySelectorAll(".topic-card")];
  cardEls.forEach(card => card.classList.remove("focused"));
  state.focusedIndex = state.focusedIndex < 0
    ? (direction > 0 ? 0 : cardEls.length - 1)
    : (state.focusedIndex + direction + cardEls.length) % cardEls.length;
  const target = cardEls[state.focusedIndex];
  target.classList.add("focused");
  target.querySelector("summary")?.focus({ preventScroll: true });
  target.scrollIntoView({ behavior: "smooth", block: "center" });
}

function activeReviewCardId() {
  const cardsInView = [...el.grid.querySelectorAll(".topic-card")];
  const focused = cardsInView[state.focusedIndex];
  return focused?.id || cardsInView.find(card => card.open)?.id || cardsInView[0]?.id;
}

function rateActiveReview(status) {
  const cardId = el.rapidDialog.open ? rapidCards()[state.rapidIndex]?.id : activeReviewCardId();
  if (cardId) setStatus(cardId, status);
}

function toggleMobileNav(force) {
  const button = document.querySelector("#mobileNavToggle");
  const open = force ?? button.getAttribute("aria-expanded") !== "true";
  button.setAttribute("aria-expanded", String(open));
  el.nav.classList.toggle("mobile-open", open);
}

function bindGlobalEvents() {
  let searchTimer;
  el.search.addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => { state.search = el.search.value; render(); }, 40);
  });
  document.querySelector("#resetFilters").addEventListener("click", () => resetView());
  document.querySelector("#emptyReset").addEventListener("click", () => resetView());
  document.querySelector("#rapidModeButton").addEventListener("click", startRapid);
  document.querySelector("#closeRapid").addEventListener("click", () => el.rapidDialog.close());
  document.querySelector("#rapidPrev").addEventListener("click", () => { state.rapidIndex--; renderRapid(); });
  document.querySelector("#rapidNext").addEventListener("click", () => { state.rapidIndex++; renderRapid(); });
  el.reviewAutoMoveToggle.addEventListener("change", () => setReviewAutoMove(el.reviewAutoMoveToggle.checked));
  el.rapidAutoMoveToggle.addEventListener("change", () => setReviewAutoMove(el.rapidAutoMoveToggle.checked));
  el.questionAutoMoveToggle.addEventListener("change", () => setQuestionAutoMove(el.questionAutoMoveToggle.checked));
  document.querySelector("#mobileNavToggle").addEventListener("click", () => toggleMobileNav());
  el.questionSystem.addEventListener("change", () => {
    state.questionSystem = el.questionSystem.value;
    state.questionId = visibleQuestions()[0]?.id;
    updateQuestionURL();
    renderQuestion();
  });
  document.querySelector("#randomQuestion").addEventListener("click", () => {
    const visible = visibleQuestions();
    if (visible.length < 2) return;
    const candidates = visible.filter(question => question.id !== state.questionId);
    goToQuestion(candidates[Math.floor(Math.random() * candidates.length)].id);
  });
  document.querySelector("#clearProgress").addEventListener("click", () => {
    if (state.view === "questions") {
      if (!Object.keys(state.questionProgress).length) return;
      if (window.confirm("Clear every saved question answer?")) {
        state.questionProgress = {};
        saveQuestionProgress();
        renderQuestion();
      }
      return;
    }
    if (!Object.values(state.progress).some(Boolean)) return;
    if (window.confirm("Clear every saved review status?")) { state.progress = {}; saveProgress(); render(); }
  });

  el.rapidDialog.addEventListener("click", event => {
    if (event.target === el.rapidDialog) el.rapidDialog.close();
  });
  el.rapidDialog.addEventListener("close", () => {
    const trigger = state.linkedReviewTrigger;
    state.linkedReviewTrigger = null;
    state.rapidContext = "review";
    if (trigger?.isConnected) trigger.focus();
  });

  document.addEventListener("keydown", event => {
    const activeElement = document.activeElement;
    const questionRadio = activeElement?.matches?.('input[name="question-option"]');
    const typing = Boolean(activeElement?.matches?.('textarea, select, [contenteditable="true"], input:not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"])')) && !questionRadio;
    if (el.rapidDialog.open) {
      const key = event.key.toLowerCase();
      if (["k", "a", "c"].includes(key)) { event.preventDefault(); rateActiveReview({ k: "know", a: "again", c: "confusing" }[key]); }
      else if (state.rapidContext === "review" && (["ArrowRight", "ArrowDown"].includes(event.key) || key === "j")) { event.preventDefault(); state.rapidIndex++; renderRapid(); }
      else if (state.rapidContext === "review" && ["ArrowLeft", "ArrowUp"].includes(event.key)) { event.preventDefault(); state.rapidIndex--; renderRapid(); }
      return;
    }
    if (state.view === "questions" && !typing) {
      const key = event.key.toLowerCase();
      if (/^[1-5]$/.test(event.key)) { event.preventDefault(); selectQuestionOption(Number(event.key) - 1); }
      else if (["k", "a", "c"].includes(key)) {
        event.preventDefault();
        setQuestionStatus(state.questionId, { k: "know", a: "again", c: "confusing" }[key]);
      }
      else if (event.key === "Enter") { event.preventDefault(); checkCurrentAnswer(); }
      else if (event.key === "ArrowRight" || event.key === "ArrowDown") { event.preventDefault(); moveQuestion(1); }
      else if (event.key === "ArrowLeft" || event.key === "ArrowUp") { event.preventDefault(); moveQuestion(-1); }
      return;
    }
    if (event.key === "/" && !typing) { event.preventDefault(); el.search.focus(); }
    const key = event.key.toLowerCase();
    if (!typing && ["k", "a", "c"].includes(key)) { event.preventDefault(); rateActiveReview({ k: "know", a: "again", c: "confusing" }[key]); }
    else if (!typing && (["ArrowRight", "ArrowDown"].includes(event.key) || key === "j")) { event.preventDefault(); moveFocus(1); }
    else if (!typing && ["ArrowLeft", "ArrowUp"].includes(event.key)) { event.preventDefault(); moveFocus(-1); }
    if (!typing && event.key === "Enter" && state.focusedIndex >= 0) {
      event.preventDefault();
      const target = el.grid.querySelectorAll(".topic-card")[state.focusedIndex];
      if (target) target.open = !target.open;
    }
  });
}

setupFilters();
bindGlobalEvents();
syncStudySettings();
render();
activateView();
