/* Original Step 1-style practice items linked one-to-one with rapid-review cards. */

function shuffledOptions(id, options) {
  let seed = [...id].reduce((value, character) => ((value * 31) + character.charCodeAt(0)) >>> 0, 2166136261);
  const result = options.map(([text, rationale, correct = false]) => ({ text, rationale, correct }));
  for (let index = result.length - 1; index > 0; index--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const swapIndex = seed % (index + 1);
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

const makeQuestion = (id, stem, lead, options, visual = "") => ({
  id, stem, lead, visual, options: shuffledOptions(id, options)
});

const questionBank = [
  makeQuestion("biostats-core",
    "A new screening test is studied in 1,000 adults. Of 200 adults with disease, 180 test positive. Of 800 adults without disease, 160 test positive.",
    "Which of the following is the sensitivity of this test?",
    [["90%", "Sensitivity is TP/(TP+FN) = 180/200 = 90%.", true], ["80%", "This uses the proportion without disease and does not calculate sensitivity."], ["69%", "This is the positive predictive value: 180/(180+160)."], ["97%", "This is not obtained from either diseased row count."], ["20%", "This is the false-positive rate: 160/800."]], "two-by-two"),

  makeQuestion("trial-analysis",
    "In a randomized trial of a daily medication, 18% of participants assigned to the medication stop taking it because of nausea. All outcome data remain available.",
    "Which analysis best preserves the benefit of randomization?",
    [["Analyze participants in the groups to which they were originally assigned", "Intention-to-treat preserves baseline comparability despite nonadherence.", true], ["Exclude all participants who stopped treatment", "A per-protocol exclusion can create selection bias."], ["Move nonadherent participants into the control group", "Reassignment destroys randomization and misclassifies exposure."], ["Match adherent participants by age after the trial", "Post hoc matching cannot restore the original randomized comparison."], ["Analyze only participants with the desired outcome", "Conditioning on outcome creates severe selection bias."]]),

  makeQuestion("pharmacokinetics",
    "A patient needs an intravenous antibiotic to reach a target plasma concentration immediately. The drug has a volume of distribution of 40 L, and the desired concentration is 10 mg/L.",
    "Which dose should be given as the loading dose?",
    [["400 mg", "For IV dosing, loading dose = target concentration × volume of distribution = 10 × 40.", true], ["4 mg", "This incorrectly divides concentration by volume."], ["40 mg", "This ignores the target concentration multiplier."], ["800 mg", "No bioavailability correction is needed for an IV drug."], ["The dose cannot be determined without clearance", "Clearance determines maintenance dosing, not the IV loading dose."]]),

  makeQuestion("enzyme-kinetics",
    "An inhibitor competes with substrate for an enzyme active site. Increasing substrate concentration restores the original maximum reaction velocity.",
    "Which change is produced by this inhibitor?",
    [["Increased apparent Km with unchanged Vmax", "Competitive inhibition lowers apparent affinity but can be overcome at high substrate concentration.", true], ["Unchanged Km with decreased Vmax", "This is the pure noncompetitive pattern."], ["Decreased Km with decreased Vmax", "This is the uncompetitive pattern."], ["Decreased Km with unchanged Vmax", "Competitive inhibition shifts Km in the opposite direction."], ["Unchanged Km with increased Vmax", "An inhibitor does not raise the enzyme's maximum capacity."]], "enzyme-plot"),

  makeQuestion("nutrition-calories",
    "A severely malnourished man develops weakness, confusion, and ventricular ectopy 24 hours after tube feeding is started. Serum glucose is normal.",
    "Which electrolyte abnormality most directly explains this presentation?",
    [["Hypophosphatemia", "Refeeding raises insulin and rapidly shifts phosphate into cells, impairing ATP production.", true], ["Hyperphosphatemia", "Total-body phosphate is depleted and serum phosphate typically falls."], ["Hypernatremia", "Water balance does not explain the characteristic refeeding arrhythmia and weakness."], ["Hypercalcemia", "This is not the signature intracellular shift of refeeding syndrome."], ["Hypermagnesemia", "Magnesium may fall, not rise, and phosphate is the central tested abnormality."]]),

  makeQuestion("receptors",
    "A hormone binds a membrane receptor and activates phospholipase C, producing IP3 and diacylglycerol.",
    "Which receptor is most likely activated?",
    [["α1-adrenergic receptor", "α1 is Gq-coupled and activates PLC, IP3/DAG, and intracellular calcium.", true], ["β1-adrenergic receptor", "β1 is Gs-coupled and raises cAMP."], ["α2-adrenergic receptor", "α2 is Gi-coupled and lowers cAMP."], ["D2 dopamine receptor", "D2 is Gi-coupled."], ["Insulin receptor", "The insulin receptor is a receptor tyrosine kinase."]]),

  makeQuestion("acid-base",
    "A 23-year-old woman with type 1 diabetes has pH 7.20, HCO3− 12 mEq/L, and PCO2 27 mm Hg.",
    "Which interpretation is most accurate?",
    [["Metabolic acidosis with appropriate respiratory compensation", "Winter's formula predicts PCO2 26 ±2, so 27 is appropriate.", true], ["Metabolic acidosis with superimposed respiratory acidosis", "A superimposed respiratory acidosis would have a PCO2 above the expected range."], ["Metabolic acidosis with superimposed respiratory alkalosis", "A superimposed respiratory alkalosis would have a PCO2 below the expected range."], ["Primary respiratory acidosis", "The low bicarbonate and acidemia identify metabolic acidosis as primary."], ["Primary respiratory alkalosis", "Respiratory alkalosis would produce alkalemia unless a larger mixed disorder were present."]], "acid-base"),

  makeQuestion("diabetes-drugs",
    "A man with type 2 diabetes starts a medication and later develops genital candidiasis and ketoacidosis despite a serum glucose of 190 mg/dL.",
    "Which drug was most likely prescribed?",
    [["Empagliflozin", "SGLT2 inhibition causes glycosuria, genital infections, and euglycemic DKA.", true], ["Glipizide", "Sulfonylureas primarily cause hypoglycemia and weight gain."], ["Pioglitazone", "TZDs cause edema, weight gain, fractures, and heart-failure worsening."], ["Sitagliptin", "DPP-4 inhibitors do not cause glycosuria."], ["Acarbose", "α-glucosidase inhibition causes gas and diarrhea."]]),

  makeQuestion("hpg-axis",
    "A 28-year-old man has infertility. Testosterone is low, and both LH and FSH are elevated.",
    "Which process best explains these findings?",
    [["Primary testicular failure", "Loss of testicular testosterone and inhibin removes negative feedback, increasing LH and FSH.", true], ["Hypothalamic GnRH deficiency", "Central GnRH deficiency causes low or inappropriately normal gonadotropins."], ["Pituitary gonadotroph destruction", "Pituitary failure lowers LH and FSH."], ["Exogenous testosterone use", "Exogenous androgen suppresses LH and FSH."], ["Isolated prolactin deficiency", "Prolactin deficiency does not produce this hypergonadotropic pattern."]]),

  makeQuestion("amenorrhea",
    "A 19-year-old distance runner has secondary amenorrhea. Pregnancy testing is negative; TSH and prolactin are normal. Estradiol is low, and FSH is low-normal.",
    "Which diagnosis is most likely?",
    [["Functional hypothalamic amenorrhea", "Low energy availability suppresses pulsatile GnRH, lowering estrogen with low-normal gonadotropins.", true], ["Primary ovarian insufficiency", "Ovarian failure would raise FSH."], ["Polycystic ovary syndrome", "PCOS usually preserves estrogen and has hyperandrogenic features."], ["Asherman syndrome", "Outflow scarring does not itself lower estradiol and gonadotropins."], ["Pregnancy", "The pregnancy test is negative and the hormone pattern is central suppression."]]),

  makeQuestion("meiosis-arrest",
    "A normal oocyte is released from the ovary at ovulation.",
    "At which stage is this cell arrested?",
    [["Metaphase of meiosis II", "The secondary oocyte remains in metaphase II until fertilization.", true], ["Prophase of meiosis I", "Primary oocytes are arrested here from fetal life until the LH surge."], ["Metaphase of meiosis I", "The primary oocyte completes meiosis I just before ovulation."], ["Prophase of meiosis II", "This is not the normal ovulatory arrest point."], ["Telophase of meiosis II", "Meiosis II finishes only after fertilization."]]),

  makeQuestion("repro-drugs",
    "A man taking isosorbide mononitrate for angina asks for treatment of erectile dysfunction.",
    "Which medication is contraindicated?",
    [["Sildenafil", "PDE5 inhibition with nitrates can cause profound hypotension through excessive cGMP.", true], ["Oxybutynin", "This antimuscarinic treats urge incontinence and has no nitrate-specific interaction."], ["Leuprolide", "This GnRH agonist is unrelated to the nitrate-cGMP interaction."], ["Clomiphene", "This estrogen-receptor modulator does not synergize with nitrates."], ["Tamsulosin", "Although it can lower blood pressure, the classic absolute exam contraindication is nitrate plus PDE5 inhibitor."]]),

  makeQuestion("pituitary-patterns",
    "A woman has fatigue, amenorrhea, and failure to lactate after massive postpartum hemorrhage. Blood pressure is low.",
    "Which lesion is most likely?",
    [["Ischemic necrosis of the anterior pituitary", "Sheehan syndrome follows postpartum hypoperfusion of the enlarged anterior pituitary.", true], ["Prolactin-secreting pituitary adenoma", "A prolactinoma causes galactorrhea rather than failure to lactate."], ["Posterior pituitary infarction only", "Posterior injury causes central diabetes insipidus, not panhypopituitarism."], ["Autoimmune thyroid destruction", "Primary hypothyroidism does not explain postpartum agalactia with hypotension."], ["Adrenal medullary necrosis", "Catecholamine loss is not the cause of this pituitary hormone pattern."]]),

  makeQuestion("thyroid-drugs",
    "A patient with thyroid storm is given propylthiouracil. One hour later, an iodine solution is administered.",
    "Why is iodine given after the thioamide?",
    [["To avoid providing substrate for new thyroid hormone synthesis", "Blocking organification first prevents iodine from fueling additional hormone production.", true], ["To increase peripheral conversion of T4 to T3", "Treatment aims to decrease, not increase, peripheral T3 generation."], ["To stimulate TSH release", "TSH is already suppressed and stimulation would worsen hormone output."], ["To activate thyroid peroxidase", "Thioamides inhibit thyroid peroxidase; iodine later blocks release."], ["To prevent β-blocker toxicity", "The sequencing is about thyroid hormone synthesis, not β-blocker metabolism."]]),

  makeQuestion("adrenal-cah",
    "A newborn girl has virilized external genitalia, hypotension, hyponatremia, hyperkalemia, and elevated 17-hydroxyprogesterone.",
    "Which enzyme is deficient?",
    [["21-hydroxylase", "Loss of cortisol and aldosterone causes salt wasting while precursors are diverted to androgens.", true], ["11β-hydroxylase", "This causes androgen excess with hypertension from deoxycorticosterone."], ["17α-hydroxylase", "This causes hypertension with low sex steroids and undervirilization."], ["Aromatase", "Aromatase deficiency does not cause mineralocorticoid salt wasting."], ["5α-reductase", "This affects DHT formation in 46,XY individuals, not adrenal cortisol/aldosterone synthesis."]]),

  makeQuestion("men-syndromes",
    "A patient with medullary thyroid carcinoma has mucosal neuromas and a marfanoid habitus.",
    "Which additional tumor is most strongly associated with this syndrome?",
    [["Pheochromocytoma", "MEN2B is caused by RET activation and includes medullary thyroid cancer, pheochromocytoma, and mucosal neuromas.", true], ["Parathyroid adenoma", "Hyperparathyroidism is typical of MEN2A, not MEN2B."], ["Pituitary adenoma", "Pituitary tumors are part of MEN1."], ["Pancreatic gastrinoma", "Enteropancreatic tumors are part of MEN1."], ["Renal cell carcinoma", "This suggests von Hippel-Lindau rather than MEN2B."]]),

  makeQuestion("repro-cancers",
    "A 64-year-old woman has postmenopausal bleeding. Endometrial biopsy shows adenocarcinoma. She has obesity, hypertension, and diabetes.",
    "Which mechanism most likely contributed to this malignancy?",
    [["Prolonged unopposed estrogen exposure", "Peripheral aromatization and chronic anovulatory estrogen drive type I endometrioid cancer.", true], ["Persistent high-risk HPV infection", "HPV drives cervical squamous and glandular cancers, not typical endometrial adenocarcinoma."], ["BRCA2 loss in tubal epithelium", "This is linked to high-grade serous ovarian cancer."], ["DHT-dependent prostatic growth", "This mechanism is relevant to prostate tissue."], ["Prolactin-mediated ductal proliferation", "Prolactin does not explain the classic endometrial risk cluster."]]),

  makeQuestion("pregnancy-patterns",
    "A woman at 34 weeks has painless bright-red vaginal bleeding. The uterus is nontender, and fetal status is reassuring.",
    "Which diagnosis is most likely?",
    [["Placenta previa", "Painless third-trimester bleeding with a nontender uterus is classic for previa.", true], ["Placental abruption", "Abruption usually causes painful bleeding and uterine tenderness or hypertonicity."], ["Uterine rupture", "Rupture causes severe pain, fetal distress, and loss of station, often during labor."], ["Vasa previa rupture", "Vasa previa often follows membrane rupture and rapidly causes fetal compromise."], ["Chorioamnionitis", "This causes fever, uterine tenderness, and fetal tachycardia rather than painless bleeding."]]),

  makeQuestion("incontinence",
    "A 72-year-old woman has a sudden compelling need to void followed by urine leakage. Postvoid residual volume is low.",
    "Which treatment is most appropriate?",
    [["Bladder training with or without an antimuscarinic", "This is urge incontinence from detrusor overactivity.", true], ["Pelvic floor exercises only for urethral hypermobility", "This is the main initial pattern for stress incontinence."], ["Intermittent catheterization", "This treats overflow from retention, which would have a high residual."], ["α1-adrenergic blockade", "This can worsen outlet resistance and is used for BPH-related obstruction."], ["Immediate surgical sling", "A sling treats stress incontinence, not detrusor urgency."]]),

  makeQuestion("thyroid-anatomy",
    "After thyroidectomy, a patient can speak normally but cannot produce high-pitched sounds. One laryngeal nerve was injured near the superior thyroid pole.",
    "Which muscle is denervated?",
    [["Cricothyroid", "The external branch of the superior laryngeal nerve innervates cricothyroid and controls pitch.", true], ["Posterior cricoarytenoid", "This vocal-cord abductor is innervated by the recurrent laryngeal nerve."], ["Lateral cricoarytenoid", "This adductor is supplied by the recurrent laryngeal nerve."], ["Thyroarytenoid", "This intrinsic laryngeal muscle is supplied by the recurrent laryngeal nerve."], ["Transverse arytenoid", "This adductor is also recurrent-laryngeal innervated."]]),

  makeQuestion("autonomic-agonists",
    "A patient in cardiogenic shock is given dobutamine. Cardiac output increases with a modest change in systemic vascular resistance.",
    "Which receptor action is primarily responsible?",
    [["β1 stimulation increasing cAMP in cardiac myocytes", "Dobutamine is primarily a β1 agonist that increases contractility and heart rate.", true], ["β2 stimulation relaxing bronchial smooth muscle", "This describes albuterol's main therapeutic action."], ["α1 stimulation causing systemic vasoconstriction", "A pure α1 effect would mainly raise afterload."], ["M2 stimulation slowing the sinoatrial node", "M2 activation decreases heart rate."], ["D2 blockade in the chemoreceptor trigger zone", "This is an antiemetic mechanism, not an inotrope mechanism."]]),

  makeQuestion("cholinergic-drugs",
    "A farm worker has diaphoresis, salivation, diarrhea, bronchospasm, miosis, fasciculations, and bradycardia after pesticide exposure.",
    "Which treatment combination is most appropriate?",
    [["Atropine plus pralidoxime", "Atropine blocks muscarinic effects; early pralidoxime regenerates acetylcholinesterase and improves nicotinic toxicity.", true], ["Naloxone plus oxygen", "Naloxone treats opioid toxicity, which causes miosis but not secretions and fasciculations."], ["Physostigmine alone", "Physostigmine raises acetylcholine and would worsen organophosphate poisoning."], ["Flumazenil plus atropine", "Flumazenil reverses benzodiazepines and does not restore acetylcholinesterase."], ["Dantrolene plus bromocriptine", "These treat malignant hyperthermia and neuroleptic malignant syndrome patterns."]]),

  makeQuestion("sedatives-ssri",
    "A patient taking sertraline develops agitation, hyperreflexia, clonus, diaphoresis, and fever shortly after linezolid is added.",
    "Which diagnosis is most likely?",
    [["Serotonin syndrome", "Serotonergic excess produces rapid-onset clonus and hyperreflexia with autonomic findings.", true], ["Neuroleptic malignant syndrome", "NMS has lead-pipe rigidity and evolves after dopamine blockade."], ["Malignant hyperthermia", "This follows triggering anesthetics and causes rigidity with high CO2."], ["Anticholinergic toxicity", "Anticholinergic patients are dry with decreased bowel sounds, not sweaty with clonus."], ["Benzodiazepine withdrawal", "Withdrawal can cause agitation and seizures but not the classic clonus-hyperreflexia pattern."]]),

  makeQuestion("toxidromes",
    "An unconscious patient has respiratory depression, pinpoint pupils, and bowel sounds that are markedly decreased.",
    "Which antidote should be administered first?",
    [["Naloxone", "This rapidly reverses opioid-induced respiratory depression.", true], ["Flumazenil", "This reverses benzodiazepines and can precipitate seizures in dependent or mixed-overdose patients."], ["Atropine", "Atropine treats muscarinic excess; opioid toxicity is not a cholinergic syndrome."], ["N-acetylcysteine", "This treats acetaminophen toxicity, which lacks this immediate toxidrome."], ["Fomepizole", "This treats toxic alcohol ingestion."]]),

  makeQuestion("antiparasitics",
    "A child has intense nocturnal perianal pruritus. A transparent tape test shows oval eggs flattened on one side.",
    "Which medication is most appropriate?",
    [["Albendazole", "Enterobius vermicularis is treated with albendazole, mebendazole, or pyrantel, with repeat dosing and household hygiene.", true], ["Permethrin", "Permethrin treats scabies and lice."], ["Ivermectin", "Ivermectin is central for Strongyloides and onchocerciasis, and sometimes scabies."], ["Praziquantel", "Praziquantel treats most trematodes and cestodes, not pinworm first-line."], ["Metronidazole", "Metronidazole treats selected anaerobes and protozoa such as Giardia and Trichomonas."]]),

  makeQuestion("antivirals",
    "A kidney-transplant recipient develops rising creatinine and decoy cells in urine. Biopsy shows viral inclusions without features of acute rejection.",
    "Which pathogen is most likely?",
    [["BK polyomavirus", "BK reactivation causes transplant nephropathy and decoy cells.", true], ["JC polyomavirus", "JC causes progressive multifocal leukoencephalopathy."], ["Cytomegalovirus", "CMV can affect transplant patients but does not classically cause BK decoy-cell nephropathy."], ["Herpes simplex virus", "HSV causes painful mucocutaneous lesions or encephalitis."], ["Parvovirus B19", "Parvovirus can cause pure red-cell aplasia, not decoy-cell nephropathy."]]),

  makeQuestion("chemotherapy",
    "A woman receiving chemotherapy for ovarian cancer develops sensory neuropathy. Her drug stabilizes microtubules and prevents their depolymerization.",
    "Which drug is responsible?",
    [["Paclitaxel", "Taxanes freeze microtubules in the polymerized state and commonly cause neuropathy.", true], ["Vincristine", "Vinca alkaloids prevent microtubule polymerization rather than depolymerization."], ["Methotrexate", "Methotrexate inhibits dihydrofolate reductase."], ["Cyclophosphamide", "Cyclophosphamide cross-links DNA and can cause hemorrhagic cystitis."], ["Bleomycin", "Bleomycin causes free-radical DNA breaks and pulmonary fibrosis."]]),

  makeQuestion("transplant-drugs",
    "A transplant recipient taking a new immunosuppressant develops hyperlipidemia, thrombocytopenia, and poor wound healing without prominent nephrotoxicity.",
    "Which drug is most likely responsible?",
    [["Sirolimus", "mTOR inhibition causes myelosuppression, hyperlipidemia, pneumonitis, and poor wound healing.", true], ["Tacrolimus", "Tacrolimus is a calcineurin inhibitor with nephrotoxicity, neurotoxicity, and diabetes."], ["Cyclosporine", "Cyclosporine commonly causes nephrotoxicity, hypertension, hirsutism, and gingival hyperplasia."], ["Mycophenolate", "Mycophenolate causes GI and marrow toxicity but not the signature mTOR wound-healing pattern."], ["Rituximab", "Rituximab depletes CD20-positive B cells and is linked to infusion reactions, HBV reactivation, and PML."]]),

  makeQuestion("lipid-drugs",
    "A patient with severe hypertriglyceridemia begins a medication that activates PPAR-α and increases lipoprotein lipase activity.",
    "Which adverse effect should be discussed?",
    [["Cholesterol gallstones and myopathy", "Fibrates lower triglycerides but increase gallstone and myopathy risk.", true], ["Dry cough and angioedema", "These are ACE-inhibitor effects."], ["Flushing relieved by aspirin", "This is characteristic of niacin."], ["Tendon rupture", "This is associated with fluoroquinolones."], ["Pulmonary fibrosis and thyroid dysfunction", "These are major amiodarone toxicities."]]),

  makeQuestion("diuretics-ace",
    "A hypertensive patient with bilateral renal artery stenosis begins lisinopril and has a sharp increase in serum creatinine.",
    "Which renal hemodynamic change caused this finding?",
    [["Efferent arteriolar dilation lowering intraglomerular pressure", "ACE inhibition removes angiotensin II-mediated efferent constriction.", true], ["Afferent arteriolar dilation raising renal blood flow", "Afferent dilation tends to support filtration, not cause this abrupt fall."], ["Efferent arteriolar constriction raising filtration fraction", "This is an angiotensin II effect blocked by lisinopril."], ["Mesangial contraction increasing filtration surface area", "Mesangial contraction decreases available surface area."], ["Proximal sodium-glucose cotransport blockade", "This is the action of SGLT2 inhibitors."]], "nephron"),

  makeQuestion("shock",
    "A patient with fever and gram-negative bacteremia is hypotensive with warm extremities. Cardiac output is high and systemic vascular resistance is low.",
    "Which shock state is present?",
    [["Early distributive septic shock", "Vasodilation lowers SVR while cardiac output is often high early in sepsis.", true], ["Cardiogenic shock", "Cardiogenic shock has low output and high SVR with elevated filling pressures."], ["Hypovolemic shock", "Hypovolemia produces low output and high SVR with low filling pressures."], ["Obstructive shock from tamponade", "Tamponade has low output, high SVR, and elevated venous pressure."], ["Neurogenic shock with bradycardia", "Neurogenic shock may be warm with low SVR but the bacteremia and typical high-output state favor sepsis."]]),

  makeQuestion("cardiac-conduction",
    "An ECG shows progressively lengthening PR intervals followed by a dropped QRS complex.",
    "Which conduction abnormality is present?",
    [["Second-degree AV block, Mobitz I", "Wenckebach shows progressive PR prolongation before a dropped beat.", true], ["First-degree AV block", "First-degree block has a prolonged but constant PR with every beat conducted."], ["Second-degree AV block, Mobitz II", "Mobitz II has fixed PR intervals with sudden dropped QRS complexes."], ["Third-degree AV block", "Complete block has AV dissociation."], ["Sinoatrial exit block", "This causes pauses involving absent atrial depolarization rather than progressive PR change."]], "ecg-block"),

  makeQuestion("murmurs",
    "A 76-year-old man has exertional syncope and a harsh crescendo-decrescendo systolic murmur radiating to the carotids.",
    "Which valvular lesion is most likely?",
    [["Aortic stenosis", "The carotid-radiating systolic ejection murmur with syncope is classic.", true], ["Mitral regurgitation", "MR is holosystolic and radiates to the axilla."], ["Aortic regurgitation", "AR is an early diastolic decrescendo murmur."], ["Mitral stenosis", "MS produces an opening snap and diastolic rumble."], ["Hypertrophic cardiomyopathy", "HCM is a dynamic systolic murmur that increases with Valsalva and usually does not radiate to the carotids."]], "murmur"),

  makeQuestion("hcm-cardiomyopathy",
    "A young athlete has exertional presyncope. A systolic murmur becomes louder during Valsalva and quieter with squatting.",
    "Which mechanism explains the murmur?",
    [["Dynamic left ventricular outflow obstruction worsened by reduced preload", "Lower ventricular volume brings the septum and mitral apparatus closer, increasing HCM obstruction.", true], ["Fixed calcific narrowing of the aortic valve", "Aortic stenosis is fixed and generally becomes louder with increased flow, not Valsalva."], ["Acute papillary muscle rupture", "This causes sudden severe mitral regurgitation after infarction."], ["Right-to-left shunting through a septal defect", "This does not create the classic preload-sensitive HCM murmur."], ["Pericardial constraint limiting ventricular filling", "Constrictive physiology does not cause this dynamic ejection murmur."]]),

  makeQuestion("heart-failure-jvp",
    "A patient has elevated jugular venous pressure with large v waves and a holosystolic murmur that increases with inspiration.",
    "Which lesion is most likely?",
    [["Tricuspid regurgitation", "Systolic backflow into the right atrium produces large v waves and an inspiratory holosystolic murmur.", true], ["Tricuspid stenosis", "This produces a diastolic murmur and prominent a waves."], ["Mitral regurgitation", "MR causes large left-atrial v waves and an axillary murmur that does not increase with inspiration."], ["Aortic stenosis", "AS causes a carotid-radiating systolic ejection murmur."], ["Complete heart block", "AV dissociation can cause cannon a waves, not large regurgitant v waves."]]),

  makeQuestion("pulmonary-patterns",
    "A lifelong nonsmoker has panacinar emphysema most severe at the lung bases and chronic liver disease.",
    "Which abnormality is most likely?",
    [["α1-antitrypsin deficiency", "Loss of antiprotease activity causes basilar panacinar emphysema and misfolded-protein liver injury.", true], ["CFTR dysfunction", "Cystic fibrosis causes bronchiectasis and recurrent infections rather than panacinar emphysema."], ["Smoking-induced elastase release", "Smoking classically causes centriacinar upper-lobe emphysema."], ["Surfactant deficiency", "This causes neonatal respiratory distress with low compliance."], ["Pulmonary arterial smooth-muscle hypertrophy", "This is a feature of pulmonary hypertension, not the primary emphysema mechanism."]]),

  makeQuestion("rta",
    "A patient with diabetes has a normal-anion-gap metabolic acidosis, hyperkalemia, and urine pH 5.0. Renin and aldosterone are low.",
    "Which renal tubular acidosis is present?",
    [["Type IV RTA", "Hypoaldosteronism causes hyperkalemia and impaired ammonium excretion; urine can still be acidic.", true], ["Type I distal RTA", "Distal RTA has hypokalemia and urine pH persistently above 5.5."], ["Type II proximal RTA", "Proximal bicarbonate wasting usually causes hypokalemia."], ["Respiratory acidosis", "The primary abnormality is low bicarbonate with a normal anion gap."], ["Lactic acidosis", "Lactate produces an elevated anion gap."]]),

  makeQuestion("nephritic-nephrotic",
    "A child develops periorbital edema and cola-colored urine 2 weeks after impetigo. Urinalysis shows red-cell casts and complement is low.",
    "Which diagnosis is most likely?",
    [["Poststreptococcal glomerulonephritis", "The delayed nephritic syndrome after skin infection with low complement is classic.", true], ["IgA nephropathy", "IgA nephropathy occurs within days of a mucosal infection and usually has normal complement."], ["Minimal change disease", "This causes nephrotic proteinuria without red-cell casts."], ["Alport syndrome", "Alport causes hereditary hematuria with hearing and eye findings."], ["Acute interstitial nephritis", "AIN causes pyuria, white-cell casts, and drug-related hypersensitivity findings."]]),

  makeQuestion("renal-injury",
    "A hospitalized patient develops fever, rash, eosinophilia, pyuria, and white-cell casts after starting a proton-pump inhibitor.",
    "Which diagnosis is most likely?",
    [["Acute interstitial nephritis", "Drug-triggered hypersensitivity with WBC casts and eosinophilia is classic AIN.", true], ["Acute tubular necrosis", "ATN produces muddy brown granular casts and lacks the hypersensitivity triad."], ["Prerenal azotemia", "Prerenal disease has bland sediment and concentrated urine."], ["Rapidly progressive glomerulonephritis", "RPGN produces hematuria and red-cell casts."], ["Postrenal obstruction", "Obstruction causes hydronephrosis or retention rather than rash and eosinophilia."]]),

  makeQuestion("kidney-stones",
    "A patient with recurrent urinary infections caused by urease-positive bacteria has a large branching renal calculus. Urine pH is 8.0.",
    "Which stone is most likely?",
    [["Magnesium ammonium phosphate", "Struvite stones form in alkaline urine with urease-positive infection and can create staghorn calculi.", true], ["Uric acid", "Uric-acid stones are radiolucent and form in acidic urine."], ["Cystine", "Cystine stones are hexagonal and result from COLA transporter defects."], ["Calcium oxalate", "These are envelope/dumbbell stones and are not specifically linked to urease infection."], ["Calcium phosphate", "These form in alkaline urine but do not have the infection-staghorn association of struvite."]]),

  makeQuestion("adpkd",
    "A 42-year-old man has hypertension, bilateral enlarged cystic kidneys, and a family history of subarachnoid hemorrhage.",
    "Which associated lesion should be considered?",
    [["Berry aneurysm in the circle of Willis", "ADPKD is associated with intracranial saccular aneurysms.", true], ["Renal angiomyolipoma", "This is associated with tuberous sclerosis."], ["Retinal hemangioblastoma", "This suggests von Hippel-Lindau disease."], ["Medullary sponge kidney", "This is a distinct collecting-duct abnormality."], ["Wilms tumor", "Wilms tumor is a childhood neoplasm associated with WAGR and related syndromes."]]),

  makeQuestion("oxygen-curve",
    "A patient with sepsis develops fever, acidosis, and increased erythrocyte 2,3-BPG.",
    "What happens to the hemoglobin-oxygen dissociation curve?",
    [["It shifts right, increasing oxygen unloading", "Heat, acid, CO2, and 2,3-BPG stabilize deoxyhemoglobin and promote tissue delivery.", true], ["It shifts left, increasing oxygen unloading", "A left shift increases affinity and reduces unloading."], ["It shifts right, decreasing P50", "A right shift increases P50."], ["It remains unchanged because saturation depends only on PO2", "Affinity modifiers substantially change saturation at a given PO2."], ["It shifts left because fetal hemoglobin rises", "Acute sepsis does not increase fetal hemoglobin."]], "oxygen-curve"),

  makeQuestion("anemia-patterns",
    "A woman has fatigue, pica, hemoglobin 9 g/dL, MCV 70 fL, low ferritin, high total iron-binding capacity, and increased red-cell distribution width.",
    "Which diagnosis is most likely?",
    [["Iron-deficiency anemia", "Low stores with high binding capacity and anisocytosis identify iron deficiency.", true], ["Anemia of chronic inflammation", "This has low iron but high ferritin and low TIBC."], ["β-thalassemia trait", "Thalassemia often has normal iron stores, target cells, and relatively uniform microcytosis."], ["Sideroblastic anemia", "This has increased iron and ring sideroblasts."], ["Hereditary spherocytosis", "This is a normocytic hemolytic anemia with spherocytes and elevated MCHC."]]),

  makeQuestion("coagulation-ttp",
    "A woman has confusion, fever, thrombocytopenia, renal injury, anemia, and schistocytes. PT and PTT are normal.",
    "Which mechanism is most likely?",
    [["Reduced ADAMTS13 activity causing large vWF multimers", "TTP causes platelet-rich microthrombi with normal coagulation tests.", true], ["Diffuse tissue-factor activation consuming clotting factors", "This describes DIC, which prolongs PT/PTT and lowers fibrinogen."], ["Factor VIII deficiency", "Hemophilia A prolongs PTT and causes deep bleeding without schistocytes."], ["Autoantibodies to platelet glycoproteins", "ITP causes isolated thrombocytopenia without microangiopathic hemolysis."], ["Vitamin K deficiency", "This impairs clotting-factor synthesis and prolongs PT before causing schistocytes."]]),

  makeQuestion("heme-neoplasms",
    "An older adult has fatigue, splenomegaly, very high leukocyte count, basophilia, and a low leukocyte alkaline phosphatase score. Cells carry t(9;22).",
    "Which molecular abnormality drives this disease?",
    [["Constitutively active BCR-ABL tyrosine kinase", "The Philadelphia chromosome drives chronic myeloid leukemia.", true], ["JAK2 activation", "JAK2 is typical of polycythemia vera and other Philadelphia-negative myeloproliferative neoplasms."], ["PML-RARA fusion", "This defines acute promyelocytic leukemia."], ["MYC translocation", "MYC activation is characteristic of Burkitt lymphoma."], ["BCL2 translocation", "BCL2 overexpression is characteristic of follicular lymphoma."]]),

  makeQuestion("cancer-genes-markers",
    "A child has bilateral retinoblastomas. Years later, an osteosarcoma develops after radiation therapy.",
    "Which tumor-suppressor function was lost?",
    [["Restriction of the G1-to-S cell-cycle transition", "RB normally binds E2F and prevents entry into S phase.", true], ["DNA mismatch repair", "Mismatch repair loss causes Lynch syndrome and microsatellite instability."], ["Homologous recombination repair", "BRCA1/2 loss impairs double-strand break repair."], ["Degradation of β-catenin", "APC loss activates Wnt signaling in colorectal neoplasia."], ["Inhibition of mTOR", "TSC1/2 restrain mTOR and are implicated in tuberous sclerosis."]]),

  makeQuestion("bone-tumors",
    "A 13-year-old boy has fever and a painful diaphyseal femur mass. Imaging shows an onion-skin periosteal reaction; biopsy shows small round blue cells.",
    "Which genetic change is most likely?",
    [["t(11;22) creating EWS-FLI1", "This translocation is characteristic of Ewing sarcoma.", true], ["RB1 loss", "RB1 loss predisposes to osteosarcoma, usually metaphyseal with osteoid."], ["GNAS activation", "This is linked to fibrous dysplasia."], ["EXT gene loss", "EXT mutations cause hereditary multiple exostoses."], ["IDH mutation", "IDH mutations occur in many central cartilaginous tumors, not classic Ewing sarcoma."]]),

  makeQuestion("bacteria-map",
    "A patient with pneumonia has rust-colored sputum. Sputum shows lancet-shaped gram-positive diplococci that are optochin sensitive and bile soluble.",
    "Which organism is most likely?",
    [["Streptococcus pneumoniae", "The morphology and optochin/bile profile are diagnostic.", true], ["Viridans streptococci", "Viridans organisms are optochin resistant and not bile soluble."], ["Enterococcus faecalis", "Enterococci grow in bile and salt but are not lancet-shaped optochin-sensitive diplococci."], ["Staphylococcus aureus", "S aureus forms catalase-positive clusters."], ["Klebsiella pneumoniae", "Klebsiella is a gram-negative encapsulated rod."]]),

  makeQuestion("bacterial-virulence",
    "A child develops bloody diarrhea after eating undercooked beef. Several days later, anemia, thrombocytopenia, and acute kidney injury develop. The bacterial toxin inactivates the 60S ribosomal subunit.",
    "Which virulence mechanism is responsible?",
    [["Removal of adenine from 28S rRNA", "Shiga-like toxin is an AB toxin that depurinates 28S rRNA and halts protein synthesis.", true], ["ADP-ribosylation of Gs", "This is the mechanism of cholera and heat-labile E coli toxins."], ["ADP-ribosylation of Gi", "Pertussis toxin inactivates Gi."], ["Cleavage of SNARE proteins", "Botulinum and tetanus toxins cleave SNARE proteins."], ["Activation of guanylate cyclase", "Heat-stable E coli toxin raises cGMP and causes watery diarrhea."]]),

  makeQuestion("ecoli-neisseria",
    "A college student develops fever, petechiae, hypotension, and bilateral adrenal hemorrhage. Cerebrospinal fluid contains gram-negative diplococci.",
    "Which bacterial component most directly triggered the shock?",
    [["Lipid A of lipooligosaccharide", "Neisserial endotoxin activates TLR4 and drives cytokine-mediated shock and DIC.", true], ["Polysaccharide capsule alone", "The capsule prevents phagocytosis but is not the principal endotoxin trigger."], ["Protein A", "Protein A is a Staphylococcus aureus virulence factor."], ["M protein", "M protein inhibits phagocytosis in Streptococcus pyogenes."], ["Diphtheria toxin", "This inhibits EF-2 and causes pseudomembrane and myocarditis."]]),

  makeQuestion("viruses-genetics",
    "Two influenza A strains infect the same host cell and exchange entire genome segments, producing a novel hemagglutinin-neuraminidase combination.",
    "Which process occurred?",
    [["Antigenic shift by reassortment", "Segment exchange can cause abrupt major change in influenza A and pandemics.", true], ["Antigenic drift by point mutation", "Drift is gradual accumulation of small mutations."], ["Complementation", "Complementation is functional rescue without permanent genome exchange."], ["Phenotypic mixing", "Phenotypic mixing changes the coat temporarily without altering progeny genotype."], ["Homologous recombination in a DNA virus", "Influenza is a segmented negative-sense RNA virus and this event is reassortment."]]),

  makeQuestion("hiv-drugs",
    "An antiretroviral drug prevents HIV DNA from integrating into the host chromosome. The drug name ends in -gravir.",
    "Which viral step is inhibited?",
    [["Integrase strand transfer", "Raltegravir, dolutegravir, and bictegravir block integration of viral DNA.", true], ["Reverse transcription", "NRTIs and NNRTIs block RNA-to-DNA synthesis."], ["Proteolytic cleavage of viral polyproteins", "Protease inhibitors block maturation after budding."], ["CCR5-mediated entry", "Maraviroc blocks host CCR5."], ["Fusion through gp41", "Enfuvirtide blocks gp41-mediated fusion."]]),

  makeQuestion("fungi",
    "A spelunker from the Ohio River valley develops fever, cough, and hilar lymphadenopathy. Biopsy shows small yeasts inside macrophages.",
    "Which organism is most likely?",
    [["Histoplasma capsulatum", "Histoplasma is a dimorphic fungus associated with bird/bat droppings and intracellular yeast in macrophages.", true], ["Blastomyces dermatitidis", "Blastomyces shows broad-based budding yeast and can cause skin and bone lesions."], ["Coccidioides immitis", "Coccidioides forms spherules in tissue and is linked to the Southwest."], ["Cryptococcus neoformans", "Cryptococcus is an encapsulated narrow-budding yeast associated with meningitis."], ["Aspergillus fumigatus", "Aspergillus has septate acute-angle branching hyphae."]], "fungal-morphology"),

  makeQuestion("pelvic-infections",
    "A 22-year-old woman has fever, lower abdominal pain, cervical motion tenderness, and purulent cervical discharge.",
    "Which complication is most directly caused by the underlying process?",
    [["Tubal scarring with ectopic pregnancy risk", "Pelvic inflammatory disease damages fallopian tubes and predisposes to infertility and ectopic pregnancy.", true], ["Endometrial carcinoma from unopposed estrogen", "This is unrelated to ascending infection."], ["Ovarian torsion from enlarged follicles", "Torsion is a mechanical event, not the expected sequel of PID."], ["Vesicovaginal fistula", "This usually follows obstructed labor, surgery, or radiation."], ["Imperforate hymen", "This is a congenital outflow abnormality."]]),

  makeQuestion("croup",
    "A 2-year-old child has a barking cough, inspiratory stridor, hoarseness, and a steeple sign on neck radiograph.",
    "Which pathogen is most likely?",
    [["Parainfluenza virus", "Parainfluenza is the classic cause of laryngotracheobronchitis and subglottic narrowing.", true], ["Respiratory syncytial virus", "RSV classically causes bronchiolitis in infants."], ["Epstein-Barr virus", "EBV causes infectious mononucleosis."], ["Adenovirus", "Adenovirus commonly causes pharyngoconjunctival fever but not the classic steeple-sign syndrome."], ["Haemophilus influenzae type b", "Hib epiglottitis causes drooling, tripod positioning, and a thumbprint sign."]]),

  makeQuestion("cytokines",
    "A macrophage infected with an intracellular pathogen secretes IL-12. This activates NK and T cells to produce a cytokine that strengthens macrophage killing.",
    "Which cytokine is produced?",
    [["Interferon-γ", "IFN-γ activates macrophages and reinforces Th1 immunity.", true], ["IL-4", "IL-4 promotes Th2 differentiation and IgE switching."], ["IL-5", "IL-5 activates eosinophils and promotes IgA."], ["IL-10", "IL-10 suppresses macrophage and Th1 responses."], ["TGF-β", "TGF-β is immunoregulatory and promotes fibrosis and IgA switching."]]),

  makeQuestion("tb-granuloma",
    "A patient with latent tuberculosis receives a TNF-α inhibitor and develops disseminated disease.",
    "Loss of which immune function most directly allowed reactivation?",
    [["Maintenance of organized granulomas", "TNF-α recruits and maintains macrophages within granulomas that contain mycobacteria.", true], ["Class switching to IgE", "IgE is relevant to parasites and immediate hypersensitivity."], ["Formation of membrane attack complexes", "Terminal complement kills susceptible extracellular bacteria such as Neisseria."], ["Neutralization by secretory IgA", "Mucosal antibody is not the principal controller of latent TB."], ["Eosinophil degranulation", "Eosinophils target helminths rather than intracellular mycobacteria."]], "granuloma"),

  makeQuestion("immunodeficiencies",
    "A boy has recurrent Serratia and Aspergillus infections. Neutrophil oxidative burst testing is abnormal, and prophylactic interferon-γ is considered.",
    "Which defect is most likely?",
    [["NADPH oxidase deficiency", "Chronic granulomatous disease causes impaired respiratory burst and catalase-positive infections.", true], ["Myeloperoxidase deficiency", "MPO deficiency is often mild and oxidative burst testing remains normal."], ["C5-C9 deficiency", "Terminal complement deficiency predisposes to Neisseria."], ["BTK mutation", "X-linked agammaglobulinemia causes absent mature B cells and encapsulated bacterial infections."], ["CD40 ligand deficiency", "Hyper-IgM syndrome causes impaired class switching and opportunistic infections."]]),

  makeQuestion("hypersensitivity",
    "A patient receives antivenom and 8 days later develops fever, urticaria, arthralgia, proteinuria, and low complement.",
    "Which hypersensitivity mechanism is responsible?",
    [["Circulating immune-complex deposition", "Serum sickness is a systemic type III hypersensitivity reaction.", true], ["IgE-mediated mast-cell degranulation", "Type I reactions occur within minutes and cause anaphylaxis or urticaria."], ["Antibody-mediated receptor blockade", "This is a type II mechanism, as in myasthenia gravis."], ["Direct cytotoxic T-cell killing", "Type IV reactions are delayed and cell mediated."], ["Immune-complex deposition confined to an injection site", "That describes an Arthus reaction, not systemic serum sickness."]]),

  makeQuestion("autoantibodies",
    "A woman has proximal muscle weakness, mechanic's hands, and interstitial lung disease.",
    "Which antibody is most strongly associated with this disorder?",
    [["Anti-Jo-1", "Antisynthetase antibodies can occur in inflammatory myopathy and are linked to interstitial lung disease.", true], ["Anti-centromere", "This is associated with limited systemic sclerosis."], ["Anti-mitochondrial", "This is associated with primary biliary cholangitis."], ["Anti-GBM", "This causes Goodpasture syndrome."], ["Anti-desmoglein", "This is associated with pemphigus vulgaris."]]),

  makeQuestion("vasculitis",
    "A 72-year-old woman has a new temporal headache, jaw claudication, elevated ESR, and transient monocular vision loss.",
    "What is the most appropriate immediate action?",
    [["Begin high-dose glucocorticoids", "Suspected giant-cell arteritis requires immediate steroids to prevent irreversible blindness.", true], ["Wait for temporal-artery biopsy before treatment", "Biopsy should be arranged but treatment must not be delayed."], ["Begin cyclophosphamide only", "Cyclophosphamide is used for selected severe vasculitides but does not replace urgent steroids here."], ["Administer aspirin alone", "Antiplatelet therapy cannot adequately suppress the arterial inflammation."], ["Reassure because the vision loss was transient", "Transient visual symptoms are a warning of impending permanent ischemia."]]),

  makeQuestion("transplant-gvhd",
    "Two weeks after an allogeneic hematopoietic stem-cell transplant, a patient develops diffuse rash, profuse diarrhea, and jaundice.",
    "Which cells mediate this process?",
    [["Donor T lymphocytes attacking recipient tissues", "Acute graft-versus-host disease targets skin, gut, and liver.", true], ["Recipient T lymphocytes attacking donor marrow", "This describes graft rejection rather than GVHD."], ["Recipient antibodies binding donor vascular endothelium", "This is a mechanism of antibody-mediated graft rejection."], ["Donor neutrophils releasing myeloperoxidase", "Neutrophils are not the principal GVHD effector."], ["Recipient NK cells attacking virus-infected hepatocytes", "This does not explain the post-allogeneic skin-gut-liver triad."]]),

  makeQuestion("hbv-serology",
    "A patient has HBsAg negative, anti-HBs positive, and anti-HBc negative.",
    "Which interpretation is most accurate?",
    [["Immunity due to vaccination", "Vaccination produces surface antibody without core antibody.", true], ["Resolved natural infection", "Resolved infection has both anti-HBs and anti-HBc."], ["Acute infection in the window period", "The window period has anti-HBc IgM without HBsAg or anti-HBs."], ["Chronic infection", "Chronic infection has persistent HBsAg and no anti-HBs."], ["Early acute infection", "Early acute infection shows HBsAg and usually anti-HBc IgM."]], "hbv-serology"),

  makeQuestion("ibd-celiac-diverticular",
    "A young adult has chronic bloody diarrhea and urgency. Colonoscopy shows continuous inflammation beginning at the rectum and limited to the mucosa.",
    "Which diagnosis is most likely?",
    [["Ulcerative colitis", "Continuous rectal mucosal disease with bloody diarrhea is classic UC.", true], ["Crohn disease", "Crohn disease is transmural with skip lesions and can affect any GI segment."], ["Celiac disease", "Celiac disease causes small-bowel villous atrophy and malabsorption."], ["Diverticulitis", "Diverticulitis causes focal left-lower-quadrant pain and fever."], ["Irritable bowel syndrome", "IBS does not cause bleeding or mucosal inflammation."]]),

  makeQuestion("liver-biliary",
    "A middle-aged woman has fatigue, pruritus, elevated alkaline phosphatase, and antimitochondrial antibodies.",
    "Which disease is most likely?",
    [["Primary biliary cholangitis", "Autoimmune destruction of small intrahepatic bile ducts causes this cholestatic pattern.", true], ["Primary sclerosing cholangitis", "PSC affects intra- and extrahepatic ducts and is associated with UC and p-ANCA."], ["Acute cholecystitis", "This causes right-upper-quadrant pain and a positive Murphy sign."], ["Alcoholic hepatitis", "This is a hepatocellular AST-predominant injury pattern."], ["Hemochromatosis", "Iron overload causes high transferrin saturation and systemic iron deposition."]]),

  makeQuestion("gi-anatomy",
    "A thrombus occludes the superior mesenteric artery.",
    "Which structure is most likely to become ischemic?",
    [["Proximal two thirds of the transverse colon", "The SMA supplies midgut from distal duodenum through proximal two thirds of transverse colon.", true], ["Distal one third of the transverse colon", "This is hindgut supplied by the inferior mesenteric artery."], ["Stomach", "The stomach is foregut supplied by celiac branches."], ["Distal rectum", "The distal rectum has systemic supply from internal iliac branches."], ["Liver", "The liver receives hepatic arterial and portal venous blood."]]),

  makeQuestion("cf-malabsorption",
    "A child with cystic fibrosis has bulky greasy stools and low serum vitamins A, D, E, and K. A D-xylose absorption test is normal.",
    "Which mechanism best explains the malabsorption?",
    [["Pancreatic enzyme deficiency", "Normal D-xylose suggests intact mucosa; CF causes pancreatic insufficiency and fat maldigestion.", true], ["Diffuse small-intestinal mucosal injury", "Mucosal disease such as celiac lowers D-xylose absorption."], ["Terminal ileal resection", "This causes bile-acid and B12 malabsorption rather than global pancreatic enzyme loss."], ["Lactase deficiency", "This causes osmotic diarrhea after lactose without fat-soluble vitamin deficiency."], ["Bacterial destruction of brush-border villi only", "This would impair mucosal D-xylose uptake."]]),

  makeQuestion("pancreatitis",
    "A patient with acute pancreatitis develops periumbilical ecchymosis and hypocalcemia.",
    "Which pathologic process causes the low calcium?",
    [["Fat necrosis with saponification", "Released lipase creates calcium soaps in necrotic peripancreatic fat.", true], ["Parathyroid hormone resistance", "This is not the acute mechanism in pancreatitis."], ["Renal calcium wasting from Fanconi syndrome", "This would produce proximal tubular abnormalities."], ["Calcitonin secretion by a tumor", "No medullary-thyroid pattern is present."], ["Reduced vitamin D activation", "This is a chronic kidney disease mechanism, not acute pancreatitis."]]),

  makeQuestion("vitamins-rickets",
    "A child has bowed legs, rachitic rosary, and widened growth plates. Calcium is low-normal, phosphate is low, alkaline phosphatase is high, and PTH is high.",
    "Which deficiency is most likely?",
    [["Vitamin D", "Vitamin D deficiency lowers mineral absorption, causing secondary hyperparathyroidism and rickets.", true], ["Vitamin C", "Vitamin C deficiency causes bleeding gums, poor wound healing, and defective collagen."], ["Vitamin B12", "B12 deficiency causes megaloblastic anemia and neurologic findings."], ["Vitamin K", "Vitamin K deficiency impairs clotting-factor γ-carboxylation."], ["Vitamin E", "Vitamin E deficiency causes hemolysis and neurologic dysfunction."]]),

  makeQuestion("brachial-plexus",
    "A newborn has an adducted, internally rotated arm with an extended elbow after shoulder dystocia.",
    "Which roots are most likely injured?",
    [["C5-C6", "Erb palsy affects the upper trunk and produces the waiter's-tip posture.", true], ["C8-T1", "Lower-trunk injury causes Klumpke palsy with intrinsic-hand weakness."], ["C7-T1", "This is not the classic upper-trunk shoulder-dystocia pattern."], ["C3-C5", "These roots contribute to the phrenic nerve."], ["T1-T4", "These thoracic roots do not form the brachial plexus pattern described."]], "brachial-plexus"),

  makeQuestion("lower-limb-nerves",
    "A patient fractures the fibular neck and subsequently has foot drop with loss of eversion and dorsiflexion.",
    "Which nerve is injured?",
    [["Common fibular nerve", "The common fibular nerve wraps around the fibular neck and supplies deep and superficial branches.", true], ["Tibial nerve", "Tibial injury impairs plantarflexion and inversion and causes sole sensory loss."], ["Femoral nerve", "Femoral injury weakens knee extension and hip flexion."], ["Obturator nerve", "Obturator injury weakens thigh adduction."], ["Superior gluteal nerve", "Superior gluteal injury causes Trendelenburg gait."]]),

  makeQuestion("spinal-cord",
    "A hemisection of the right spinal cord at T10 causes neurologic deficits below the lesion.",
    "Which finding is expected on the right side below T10?",
    [["Loss of vibration and proprioception with upper-motor-neuron weakness", "Dorsal columns and corticospinal tracts have already crossed outside the spinal cord and are affected ipsilaterally.", true], ["Loss of pain and temperature only", "Pain and temperature loss occurs contralaterally beginning a few levels below."], ["Flaccid paralysis of both legs", "Bilateral flaccid paralysis is not the chronic pattern of a unilateral cord lesion."], ["Loss of all sensation on the face", "Facial sensation localizes to the brainstem/trigeminal system."], ["Contralateral loss of vibration", "Dorsal-column fibers cross in the medulla, so cord injury causes ipsilateral loss."]], "cord-tracts"),

  makeQuestion("stroke-localization",
    "A patient suddenly develops right face and arm weakness greater than leg weakness, right hemisensory loss, and aphasia.",
    "Which artery is occluded?",
    [["Left middle cerebral artery", "The dominant MCA supplies language cortex and lateral motor-sensory regions for face and arm.", true], ["Left anterior cerebral artery", "ACA stroke primarily affects the contralateral leg and may cause abulia."], ["Right middle cerebral artery", "A right-sided lesion would cause left deficits and neglect rather than aphasia in most patients."], ["Posterior cerebral artery", "PCA stroke causes visual-field deficits and memory syndromes."], ["Posterior inferior cerebellar artery", "PICA stroke produces lateral medullary findings."]], "brain-territories"),

  makeQuestion("cranial-nerves",
    "A patient has right facial paralysis, decreased lacrimation, hyperacusis, and loss of taste from the anterior tongue.",
    "Which nerve is affected?",
    [["Facial nerve proximal to the geniculate ganglion", "A proximal CN VII lesion affects facial movement, stapedius, taste, and parasympathetic fibers.", true], ["Trigeminal nerve", "CN V carries facial sensation and mastication but not facial expression or taste."], ["Glossopharyngeal nerve", "CN IX carries posterior-tongue taste and parotid parasympathetics."], ["Vagus nerve", "CN X affects palate, voice, and visceral function."], ["Hypoglossal nerve", "CN XII controls tongue movement."]]),

  makeQuestion("neurodevelopment-sma",
    "An infant has profound hypotonia, tongue fasciculations, absent reflexes, and progressive respiratory weakness. Sensation is intact.",
    "Which cells are degenerating?",
    [["Anterior horn motor neurons", "Spinal muscular atrophy from SMN1 loss is a lower-motor-neuron disease.", true], ["Dorsal root ganglion neurons", "This would produce sensory deficits."], ["Upper motor neurons in motor cortex", "Upper-motor-neuron injury causes spasticity and hyperreflexia."], ["Cerebellar Purkinje cells", "Purkinje loss causes ataxia, not fasciculating flaccid weakness."], ["Oligodendrocytes", "Central demyelination causes a different multifocal syndrome."]]),

  makeQuestion("sarcomere",
    "A skeletal muscle fiber contracts maximally while filament lengths remain unchanged.",
    "Which sarcomere band remains the same length?",
    [["A band", "The A band equals the length of thick filaments and does not change during contraction.", true], ["I band", "The I band shortens as thin filaments slide inward."], ["H zone", "The H zone shortens and may disappear."], ["Distance between Z lines", "Z lines move closer together."], ["Entire sarcomere", "Sarcomere length decreases during contraction."]], "sarcomere"),

  makeQuestion("uterus-pelvis",
    "During hysterectomy, a surgeon ligates the uterine artery near the cervix.",
    "Which structure is at greatest risk immediately inferior to the artery?",
    [["Ureter", "Water passes under the bridge: the ureter travels beneath the uterine artery.", true], ["Ovarian artery", "The ovarian artery travels in the suspensory ligament and is not directly under the uterine artery near the cervix."], ["Round ligament", "The round ligament travels toward the inguinal canal."], ["External iliac vein", "This vessel is lateral and not the classic structure under the uterine artery."], ["Femoral nerve", "The femoral nerve lies in the posterior abdomen and thigh route."]]),

  makeQuestion("pharyngeal-arches",
    "A congenital syndrome causes abnormal development of the third and fourth pharyngeal pouches.",
    "Which finding is most likely?",
    [["Hypocalcemic tetany with recurrent viral and fungal infections", "Thymic and parathyroid aplasia in DiGeorge syndrome causes T-cell deficiency and hypocalcemia.", true], ["Conductive deafness from malleus loss only", "First-arch derivatives include malleus and incus, but this does not reflect pouch 3/4 failure."], ["Absent stapes and facial-expression muscles", "These are second-arch structures."], ["Loss of stylopharyngeus function", "Stylopharyngeus is a third-arch muscle, not a third-pouch derivative."], ["Failure of thyroid follicular cells", "Follicular cells arise from endoderm near the foramen cecum, not pouches 3/4."]], "pharyngeal"),

  makeQuestion("tca-etc",
    "An inhibitor blocks complex IV of the electron-transport chain.",
    "Which immediate change is expected?",
    [["Decreased oxygen consumption and increased reduced electron carriers", "Complex IV transfers electrons to oxygen; blockade backs up NADH/FADH2 and halts oxygen reduction.", true], ["Increased oxygen consumption", "Electron flow to oxygen stops rather than accelerates."], ["Increased proton pumping by complexes I, III, and IV", "The chain backs up and proton pumping falls."], ["Direct inhibition of ATP synthase with continued electron flow", "That describes oligomycin; complex IV blockade stops electron flow itself."], ["Uncoupling with heat generation", "Uncouplers dissipate the proton gradient while oxygen use rises."]], "etc"),

  makeQuestion("heme-synthesis",
    "A child exposed to old paint has abdominal pain, cognitive changes, microcytic anemia, and basophilic stippling.",
    "Which enzymes are inhibited?",
    [["ALA dehydratase and ferrochelatase", "Lead blocks two steps of heme synthesis and raises zinc protoporphyrin.", true], ["Porphobilinogen deaminase only", "This enzyme is deficient in acute intermittent porphyria."], ["Uroporphyrinogen decarboxylase", "This is deficient in porphyria cutanea tarda."], ["ALA synthase", "This rate-limiting enzyme requires vitamin B6 and is not the pair inhibited by lead."], ["Heme oxygenase", "This enzyme participates in heme breakdown, not synthesis."]], "heme-pathway"),

  makeQuestion("urea-cycle",
    "A newborn develops lethargy, vomiting, respiratory alkalosis, and very high ammonia. Orotic acid is elevated, but there is no megaloblastic anemia.",
    "Which enzyme is deficient?",
    [["Ornithine transcarbamylase", "OTC deficiency diverts carbamoyl phosphate to orotic acid and causes hyperammonemia.", true], ["UMP synthase", "UMP synthase deficiency causes orotic aciduria with megaloblastic anemia but no hyperammonemia."], ["Arginase", "Arginase deficiency causes hyperargininemia and typically less severe neonatal hyperammonemia."], ["Phenylalanine hydroxylase", "This causes phenylketonuria."], ["Branched-chain α-ketoacid dehydrogenase", "This causes maple syrup urine disease."]], "urea-cycle"),

  makeQuestion("alcohol-metabolism",
    "After heavy alcohol intake, a fasting patient develops hypoglycemia and lactic acidosis.",
    "Which metabolic change explains both findings?",
    [["Increased NADH/NAD+ ratio", "Excess NADH drives pyruvate to lactate and oxaloacetate to malate, inhibiting gluconeogenesis.", true], ["Decreased acetyl-CoA formation", "Ethanol metabolism produces acetate and acetyl-CoA; the redox shift is central."], ["Increased conversion of lactate to pyruvate", "High NADH drives the reaction toward lactate."], ["Increased oxaloacetate availability", "Oxaloacetate is depleted toward malate."], ["Direct activation of glucose-6-phosphatase", "Alcohol does not prevent hypoglycemia through this mechanism."]]),

  makeQuestion("genetics-patterns",
    "A woman with a mitochondrial disorder has four children; all are affected. Her affected brother has three children, none affected.",
    "Which inheritance pattern is illustrated?",
    [["Maternal mitochondrial inheritance", "Affected mothers transmit mitochondrial DNA to all children; affected fathers transmit none.", true], ["Autosomal dominant inheritance", "Both affected mothers and fathers can transmit an autosomal dominant allele."], ["X-linked dominant inheritance", "Affected fathers transmit to all daughters, unlike this pedigree."], ["X-linked recessive inheritance", "Affected mothers do not necessarily transmit to every child, and affected fathers transmit the allele to daughters."], ["Genomic imprinting", "Imprinting depends on parent of origin but does not follow the universal maternal mitochondrial pattern."]], "pedigree"),

  makeQuestion("nf1-nf2",
    "A young adult has bilateral vestibular schwannomas and multiple meningiomas.",
    "Which gene product is defective?",
    [["Merlin", "NF2 encodes merlin and causes bilateral vestibular schwannomas, meningiomas, and ependymomas.", true], ["Neurofibromin", "NF1 encodes neurofibromin and causes café-au-lait spots, neurofibromas, and optic gliomas."], ["Fibrillin", "FBN1 defects cause Marfan syndrome."], ["Hamartin", "TSC1 encodes hamartin and is linked to tuberous sclerosis."], ["VHL protein", "VHL loss causes hemangioblastomas, renal-cell carcinoma, and pheochromocytoma."]]),

  makeQuestion("behavioral-patterns",
    "A woman has multiple years of distressing pain, fatigue, and gastrointestinal symptoms. Extensive evaluation has not found a unifying disease, but the symptoms are not intentionally produced and dominate her life.",
    "Which diagnosis is most likely?",
    [["Somatic symptom disorder", "The diagnosis centers on excessive thoughts and behavior related to genuine symptoms, not absence of symptoms or deception.", true], ["Illness anxiety disorder", "Illness anxiety has minimal somatic symptoms but intense fear of disease."], ["Factitious disorder", "Factitious disorder involves intentional symptom production without external reward."], ["Malingering", "Malingering involves intentional production for external gain."], ["Conversion disorder", "Conversion disorder causes neurologic symptoms incompatible with recognized pathways."]]),

  makeQuestion("communication-ethics",
    "A patient who speaks limited English arrives with an adult daughter. The patient needs informed consent for a nonemergency procedure.",
    "Which approach is most appropriate?",
    [["Use a qualified medical interpreter and address the patient directly", "Professional interpretation supports accuracy, autonomy, and confidentiality.", true], ["Ask the daughter to provide the complete interpretation", "Family interpretation can introduce errors and coercion and is not preferred for consent."], ["Obtain the daughter's consent instead", "A capable adult patient retains decision-making authority."], ["Proceed because consent is implied by arrival", "Implied consent does not apply to a planned nonemergency procedure."], ["Give written English instructions only", "Written material in an unconfirmed language does not establish understanding."]]),

  makeQuestion("left-shift",
    "A patient with bacterial pneumonia has neutrophilia and increased band forms in peripheral blood.",
    "What does this left shift indicate?",
    [["Early release of immature neutrophils from marrow", "Bands are less mature neutrophils recruited during acute demand.", true], ["Expansion of monoclonal lymphoblasts", "This would suggest acute lymphoblastic leukemia."], ["Increased reactive CD8 lymphocytes", "Reactive lymphocytes occur in infections such as EBV and are not bands."], ["Megaloblastic nuclear maturation", "This causes hypersegmented neutrophils, not a left shift."], ["Loss of splenic filtration", "Asplenia causes Howell-Jolly bodies and other inclusions."]]),

  makeQuestion("antimicrobials",
    "An antibiotic is bactericidal, binds the 30S ribosomal subunit irreversibly, causes misreading of mRNA, and requires oxygen-dependent uptake.",
    "Which drug class is described?",
    [["Aminoglycosides", "Aminoglycosides uniquely combine 30S misreading, bactericidal action, and oxygen-dependent entry.", true], ["Tetracyclines", "Tetracyclines reversibly block aminoacyl-tRNA attachment and are bacteriostatic."], ["Macrolides", "Macrolides bind 50S and inhibit translocation."], ["Fluoroquinolones", "Fluoroquinolones inhibit DNA gyrase and topoisomerase IV."], ["β-lactams", "β-lactams inhibit cell-wall transpeptidation."]]),

  makeQuestion("pressure-volume",
    "An experimental drug acutely increases left-ventricular contractility without changing preload or afterload.",
    "Which change occurs on the pressure-volume loop?",
    [["End-systolic volume decreases and stroke volume increases", "Greater contractility steepens ESPVR and empties the ventricle more completely.", true], ["End-diastolic volume increases with unchanged end-systolic volume", "This is a preload increase."], ["End-systolic volume increases and stroke volume decreases", "This is the direction expected with increased afterload or reduced contractility."], ["Both end-diastolic and end-systolic volumes increase", "This does not represent an isolated contractility increase."], ["Loop width decreases with a lower ejection fraction", "Contractility raises stroke volume and ejection fraction."]], "pv-loop"),

  makeQuestion("cell-injury",
    "A renal infarct is examined 2 days after an arterial occlusion.",
    "Which pattern of necrosis is expected?",
    [["Coagulative necrosis", "Ischemia in solid organs except the brain preserves tissue architecture temporarily.", true], ["Liquefactive necrosis", "This is typical of brain infarction and abscesses."], ["Caseous necrosis", "This occurs in tuberculosis and selected fungal infections."], ["Fat necrosis", "This occurs with pancreatitis or traumatic fat injury."], ["Fibrinoid necrosis", "This occurs in immune-mediated vascular injury."]]),

  makeQuestion("pathology-patterns",
    "A myocardial biopsy contains extracellular eosinophilic material that shows apple-green birefringence after Congo-red staining.",
    "Which structural feature characterizes this material?",
    [["β-pleated sheet configuration", "Amyloid fibrils share a β-pleated sheet structure responsible for Congo-red birefringence.", true], ["Triple-helical collagen", "Collagen has a triple helix and does not show this stain pattern."], ["Intermediate-filament aggregates", "Mallory-Denk bodies are intracellular keratin aggregates."], ["Laminated calcium spheres", "Psammoma bodies are calcified concentric structures."], ["Intracellular glycogen rosettes", "Glycogen does not produce apple-green Congo-red birefringence."]]),

  makeQuestion("beta-lactams",
    "A patient with MSSA endocarditis is switched from vancomycin to a narrow-spectrum β-lactam that is resistant to staphylococcal penicillinase.",
    "Which drug is most appropriate?",
    [["Nafcillin", "Antistaphylococcal penicillins such as nafcillin or oxacillin are preferred MSSA anchors.", true], ["Ampicillin", "Ampicillin adds Enterococcus and Listeria coverage but is vulnerable to staphylococcal penicillinase."], ["Aztreonam", "Aztreonam covers aerobic gram-negative organisms only."], ["Ceftazidime", "Ceftazidime emphasizes gram-negative and Pseudomonas coverage, not narrow MSSA therapy."], ["Penicillin G", "Most S aureus produces penicillinase and is resistant to natural penicillin."]]),

  makeQuestion("ribosome-antibiotics",
    "A hospitalized patient receiving an antidepressant develops thrombocytopenia and serotonin toxicity after treatment for resistant gram-positive pneumonia.",
    "Which antibiotic is most likely responsible?",
    [["Linezolid", "Linezolid blocks 50S initiation and can cause marrow suppression and serotonin syndrome.", true], ["Doxycycline", "Doxycycline causes photosensitivity, esophagitis, and teeth/bone effects."], ["Gentamicin", "Gentamicin causes nephrotoxicity, ototoxicity, and neuromuscular blockade."], ["Clindamycin", "Clindamycin is most associated with C difficile colitis."], ["Azithromycin", "Azithromycin can prolong QT but is less associated with marrow suppression and serotonin toxicity."]]),

  makeQuestion("dna-folate-antibiotics",
    "A patient treated for Pneumocystis pneumonia develops hyperkalemia and bone-marrow suppression.",
    "Which microbial pathway was sequentially inhibited?",
    [["Folate synthesis", "Sulfamethoxazole blocks dihydropteroate synthase and trimethoprim blocks dihydrofolate reductase.", true], ["Peptidoglycan cross-linking", "This is inhibited by β-lactams."], ["DNA gyrase and topoisomerase IV", "These are fluoroquinolone targets."], ["RNA polymerase", "Rifampin blocks bacterial RNA polymerase."], ["Mycolic-acid synthesis", "Isoniazid blocks mycolic-acid synthesis."]]),

  makeQuestion("antibiotic-anchors",
    "An older adult with fever, neck stiffness, and altered mental status is treated empirically for bacterial meningitis. Listeria coverage is required.",
    "Which drug should be added to ceftriaxone and vancomycin?",
    [["Ampicillin", "Ampicillin is the standard Listeria monocytogenes coverage anchor.", true], ["Azithromycin", "Macrolides are used for atypical respiratory pathogens, not Listeria meningitis."], ["Metronidazole", "Metronidazole targets anaerobes and selected protozoa."], ["Daptomycin", "Daptomycin is not a meningitis anchor and has limited CNS penetration."], ["Nitrofurantoin", "Nitrofurantoin concentrates in urine and does not treat CNS infection."]]),

  makeQuestion("antibiotic-resistance",
    "A methicillin-resistant Staphylococcus aureus isolate produces a new penicillin-binding protein with low affinity for most β-lactams.",
    "Which genetic element encodes this resistance mechanism?",
    [["mecA", "mecA encodes PBP2a, the altered target responsible for methicillin resistance.", true], ["vanA", "vanA changes D-Ala-D-Ala to D-Ala-D-Lac in vancomycin-resistant enterococci."], ["rpoB", "rpoB mutations cause rifampin resistance."], ["katG", "katG loss prevents isoniazid activation."], ["erm", "erm-mediated methylation of 23S rRNA causes macrolide-lincosamide resistance."]]),

  makeQuestion("tb-drugs",
    "A patient beginning treatment for tuberculosis is warned to report visual changes. At follow-up, red-green color discrimination is impaired.",
    "Which drug caused this adverse effect?",
    [["Ethambutol", "Ethambutol can cause optic neuritis with red-green color loss.", true], ["Isoniazid", "Isoniazid causes hepatitis and B6-responsive neuropathy."], ["Rifampin", "Rifampin causes orange fluids, CYP induction, and hepatotoxicity."], ["Pyrazinamide", "Pyrazinamide causes hyperuricemia and hepatotoxicity."], ["Streptomycin", "Streptomycin causes ototoxicity and nephrotoxicity."]]),

  makeQuestion("antifungal-drugs",
    "A neutropenic patient develops invasive pulmonary aspergillosis. Treatment is begun with a drug that inhibits fungal 14α-demethylase and can cause visual disturbances.",
    "Which drug was prescribed?",
    [["Voriconazole", "Voriconazole is a first-line Aspergillus anchor and can cause transient visual effects.", true], ["Fluconazole", "Fluconazole lacks reliable mold coverage."], ["Caspofungin", "Echinocandins inhibit β-1,3-glucan synthesis rather than ergosterol demethylation."], ["Amphotericin B", "Amphotericin binds ergosterol and forms pores."], ["Terbinafine", "Terbinafine inhibits squalene epoxidase and is used mainly for dermatophytes."]]),

  makeQuestion("tacrolimus-sirolimus",
    "Two transplant drugs bind FK-binding protein. Drug X prevents IL-2 transcription; drug Y blocks lymphocyte proliferation in response to IL-2.",
    "Which pairing is correct?",
    [["X tacrolimus; Y sirolimus", "Tacrolimus inhibits calcineurin upstream, whereas sirolimus inhibits mTOR downstream.", true], ["X sirolimus; Y tacrolimus", "This reverses the upstream calcineurin and downstream mTOR steps."], ["X cyclosporine; Y tacrolimus", "Cyclosporine binds cyclophilin, not FKBP."], ["X mycophenolate; Y cyclosporine", "Mycophenolate inhibits IMP dehydrogenase and neither pairing matches both FKBP drugs."], ["X rituximab; Y sirolimus", "Rituximab targets CD20 and does not bind FKBP."]], "tacro-siro"),

  makeQuestion("insulin-dka",
    "A patient with diabetic ketoacidosis has serum potassium 2.8 mEq/L after initial fluids. Glucose remains 480 mg/dL.",
    "Which next step is most appropriate before starting insulin?",
    [["Replace potassium", "Insulin would shift potassium into cells and can trigger a fatal arrhythmia when serum K is severely low.", true], ["Give an IV insulin bolus immediately", "Insulin must be delayed until severe hypokalemia is corrected."], ["Administer sodium bicarbonate routinely", "Bicarbonate is reserved for extreme acidemia and does not address the immediate potassium danger."], ["Restrict isotonic fluids", "DKA has major volume depletion and requires continued fluid management."], ["Give a sulfonylurea", "Oral secretagogues do not treat DKA."]]),

  makeQuestion("antiarrhythmics",
    "A patient with recurrent ventricular arrhythmia is treated with a drug that prolongs repolarization and later develops pulmonary fibrosis, thyroid dysfunction, corneal deposits, and blue-gray skin.",
    "Which drug is responsible?",
    [["Amiodarone", "Amiodarone is a class III-predominant drug with characteristic multiorgan toxicity.", true], ["Lidocaine", "Class IB lidocaine causes CNS effects and shortens action potential duration."], ["Flecainide", "Class IC flecainide causes proarrhythmia and conduction slowing."], ["Adenosine", "Adenosine has a very short half-life and causes flushing, chest discomfort, and bronchospasm."], ["Verapamil", "Verapamil causes bradycardia, constipation, edema, and heart-failure worsening."]]),

  makeQuestion("heart-failure-drugs",
    "A patient with symptomatic heart failure and reduced ejection fraction is started on a drug that blocks aldosterone receptors. Several weeks later, hyperkalemia and gynecomastia develop.",
    "Which drug was prescribed?",
    [["Spironolactone", "Spironolactone improves HFrEF outcomes but blocks androgen receptors and can raise potassium.", true], ["Eplerenone", "Eplerenone also raises potassium but causes fewer endocrine effects."], ["Furosemide", "Loop diuretics cause hypokalemia and ototoxicity rather than gynecomastia."], ["Hydralazine", "Hydralazine can cause reflex tachycardia and a lupus-like syndrome."], ["Digoxin", "Digoxin can cause arrhythmias, GI symptoms, and color-vision changes."]]),

  makeQuestion("anticoagulants",
    "A patient taking warfarin has life-threatening intracranial bleeding and a markedly elevated INR.",
    "Which reversal strategy is most appropriate?",
    [["Four-factor prothrombin complex concentrate plus vitamin K", "PCC rapidly replaces vitamin K-dependent factors while vitamin K provides sustained reversal.", true], ["Protamine sulfate", "Protamine reverses unfractionated heparin and partially reverses LMWH."], ["Idarucizumab", "Idarucizumab reverses dabigatran."], ["Andexanet alfa", "Andexanet reverses selected factor Xa inhibitors."], ["Desmopressin", "Desmopressin raises vWF and factor VIII and is not definitive warfarin reversal."]]),

  makeQuestion("asthma-copd-drugs",
    "A child with asthma uses an inhaled medication daily. Several weeks later, painless white plaques appear in the mouth and scrape off.",
    "Which medication most likely caused this finding?",
    [["Inhaled fluticasone", "Inhaled glucocorticoids can cause oral candidiasis and dysphonia; rinsing/spacer use reduces risk.", true], ["Albuterol", "Short-acting β2 agonists cause tremor, tachycardia, and hypokalemia."], ["Ipratropium", "Inhaled antimuscarinics cause dry mouth and urinary retention."], ["Montelukast", "Leukotriene-receptor antagonists carry neuropsychiatric warnings but do not cause thrush."], ["Omalizumab", "Anti-IgE therapy can cause anaphylaxis but not local oral candidiasis."]]),

  makeQuestion("psych-drugs",
    "A man taking an antipsychotic develops fever, autonomic instability, confusion, and severe generalized rigidity. Creatine kinase is markedly elevated.",
    "Which treatment is most appropriate?",
    [["Stop the drug and give supportive care with dantrolene or bromocriptine", "This is neuroleptic malignant syndrome from dopamine blockade.", true], ["Continue the drug and add cyproheptadine", "Cyproheptadine treats serotonin syndrome, which has clonus and hyperreflexia."], ["Give physostigmine", "Physostigmine is used selectively for severe pure anticholinergic toxicity."], ["Administer flumazenil", "Flumazenil reverses benzodiazepines."], ["Give naloxone", "Naloxone reverses opioid respiratory depression."]]),

  makeQuestion("neuro-drugs",
    "A patient with absence seizures is started on a medication that blocks thalamic T-type calcium channels.",
    "Which adverse effect is most associated with this drug?",
    [["Fatigue and gastrointestinal upset", "Ethosuximide is first-line for pure absence seizures and commonly causes fatigue and GI symptoms.", true], ["Gingival hyperplasia and hirsutism", "These are classic phenytoin effects."], ["Nephrolithiasis and angle-closure glaucoma", "These occur with topiramate."], ["Aplastic anemia and agranulocytosis", "These are major carbamazepine risks."], ["Hemorrhagic cystitis", "This occurs with cyclophosphamide."]]),

  makeQuestion("gi-drugs",
    "A patient with chronic kidney disease takes an over-the-counter antacid and develops weakness, hyporeflexia, and bradycardia.",
    "Which agent is most likely responsible?",
    [["Magnesium hydroxide", "Renal impairment can permit magnesium accumulation and neuromuscular/cardiac toxicity.", true], ["Calcium carbonate", "Calcium antacids more often cause constipation and milk-alkali syndrome."], ["Bismuth subsalicylate", "Bismuth can darken stool/tongue and salicylate toxicity is a separate risk."], ["Omeprazole", "PPIs are linked to low magnesium over time but are not magnesium-containing antacids."], ["Famotidine", "H2 blockers do not directly cause hypermagnesemia."]]),

  makeQuestion("bone-steroid-drugs",
    "A woman with osteoporosis begins an oral medication that binds bone and inhibits osteoclast-mediated resorption. She is told to remain upright after taking it.",
    "Which adverse effect is this instruction intended to prevent?",
    [["Esophagitis", "Oral bisphosphonates can injure the esophagus and should be taken with water while upright.", true], ["Osteosarcoma", "This concern is associated with teriparatide in selected contexts."], ["Hypercalcemia", "Bisphosphonates lower serum calcium rather than raise it."], ["Nephrogenic diabetes insipidus", "This is associated with lithium."], ["Pulmonary fibrosis", "This is not a signature oral bisphosphonate toxicity."]]),

  makeQuestion("adrenal-syndromes",
    "A patient has resistant hypertension, muscle weakness, potassium 2.9 mEq/L, metabolic alkalosis, high aldosterone, and suppressed renin.",
    "Which diagnosis is most likely?",
    [["Primary hyperaldosteronism", "Autonomous aldosterone causes hypertension, potassium/H+ loss, and renin suppression.", true], ["Renal artery stenosis", "Secondary aldosterone excess from renal hypoperfusion raises renin."], ["Primary adrenal insufficiency", "Addison disease causes hypotension, hyperkalemia, and high renin."], ["SIADH", "SIADH causes euvolemic hyponatremia without this potassium/renin pattern."], ["Pheochromocytoma", "Pheochromocytoma causes catecholamine spells but not the classic aldosterone-renin profile."]]),

  makeQuestion("thyroid-diagnosis",
    "A patient has palpitations, tremor, diffuse goiter, eye proptosis, low TSH, high free T4, and diffuse radioactive iodine uptake.",
    "Which antibody is responsible?",
    [["TSH-receptor stimulating immunoglobulin", "Graves disease is caused by stimulatory antibodies to the TSH receptor.", true], ["Anti-thyroid peroxidase antibody alone", "Anti-TPO is common in Hashimoto disease and may coexist but does not explain receptor stimulation."], ["Anti-thyroglobulin antibody", "This is another autoimmune thyroid marker, not the direct Graves effector."], ["Anti-centromere antibody", "This is associated with limited systemic sclerosis."], ["Anti-acetylcholine receptor antibody", "This causes myasthenia gravis."]]),

  makeQuestion("lysosomal-storage",
    "An infant has progressive neurodegeneration, exaggerated startle, and a cherry-red macula. There is no hepatosplenomegaly.",
    "Which enzyme is deficient?",
    [["Hexosaminidase A", "Tay-Sachs causes GM2 accumulation and lacks organomegaly.", true], ["Sphingomyelinase", "Niemann-Pick also has a cherry-red macula but usually includes hepatosplenomegaly."], ["Glucocerebrosidase", "Gaucher disease causes bone crises, pancytopenia, and crumpled-paper macrophages."], ["α-Galactosidase A", "Fabry disease causes angiokeratomas and acroparesthesias and is X-linked."], ["Arylsulfatase A", "Metachromatic leukodystrophy causes central and peripheral demyelination."]], "lysosomal"),

  makeQuestion("glycogen-storage",
    "An infant has hypotonia, macroglossia, and hypertrophic cardiomyopathy. Blood glucose is normal. Lysosomes contain excess glycogen.",
    "Which enzyme is deficient?",
    [["Acid α-glucosidase", "Pompe disease is the lysosomal glycogenosis and causes cardiomyopathy with normal glucose.", true], ["Glucose-6-phosphatase", "Von Gierke disease causes severe fasting hypoglycemia and lactic acidosis."], ["Debranching enzyme", "Cori disease causes a milder hepatic fasting-hypoglycemia syndrome."], ["Muscle glycogen phosphorylase", "McArdle disease causes exercise intolerance and myoglobinuria."], ["Branching enzyme", "Andersen disease produces abnormal glycogen and progressive cirrhosis."]]),

  makeQuestion("metabolic-diseases",
    "An infant develops vomiting, jaundice, hepatomegaly, cataracts, and E coli sepsis after milk feeding begins.",
    "Which enzyme is deficient?",
    [["Galactose-1-phosphate uridyltransferase", "Classic galactosemia causes severe liver disease, cataracts, and E coli sepsis.", true], ["Galactokinase", "Galactokinase deficiency causes cataracts but not the severe liver/sepsis picture."], ["Aldolase B", "Hereditary fructose intolerance begins after fruit or sucrose exposure."], ["Fructokinase", "Essential fructosuria is benign."], ["Phenylalanine hydroxylase", "PKU causes musty odor, hypopigmentation, and neurodevelopmental injury."]]),

  makeQuestion("structural-proteins",
    "A tall young man has pectus deformity, long fingers, an upward-displaced lens, and aortic-root dilation.",
    "Which protein is abnormal?",
    [["Fibrillin-1", "Marfan syndrome results from FBN1 mutation and dysregulated TGF-β signaling.", true], ["Type I collagen", "Type I collagen defects cause osteogenesis imperfecta."], ["Type III collagen", "Type III collagen defects cause vascular Ehlers-Danlos syndrome."], ["Dystrophin", "Dystrophin loss causes Duchenne muscular dystrophy."], ["Cystathionine β-synthase", "Homocystinuria can be marfanoid but causes downward lens displacement and thrombosis."]]),

  makeQuestion("electrolytes",
    "A patient with renal failure has potassium 7.2 mEq/L and a widening QRS complex.",
    "Which treatment should be administered first to reduce immediate arrhythmia risk?",
    [["Intravenous calcium gluconate", "Calcium stabilizes the cardiac membrane before potassium is shifted or removed.", true], ["Insulin with glucose", "This shifts potassium intracellularly but does not stabilize the membrane as rapidly as calcium."], ["Sodium zirconium cyclosilicate", "This removes potassium more slowly and is not the first response to ECG instability."], ["Furosemide", "Diuresis may remove potassium if renal function allows but does not immediately stabilize the heart."], ["Hemodialysis", "Dialysis definitively removes potassium but membrane stabilization should not wait."]], "hyperk-ecg"),

  makeQuestion("aging-physiology",
    "An 82-year-old man has a serum creatinine of 0.9 mg/dL. Compared with his value at age 30, his muscle mass is substantially lower.",
    "Which interpretation is most accurate?",
    [["His GFR may be reduced despite a normal creatinine", "Lower muscle mass decreases creatinine generation and can mask age-related renal decline.", true], ["His GFR must be normal because creatinine is normal", "Serum creatinine alone can overestimate renal function in older adults."], ["Normal aging commonly causes nephrotic-range proteinuria", "Heavy proteinuria is pathologic, not expected aging."], ["Normal aging causes an active urine sediment", "Hematuria and cellular casts require evaluation."], ["Creatinine production increases with age", "Creatinine generation usually falls as lean mass declines."]]),

  makeQuestion("statistical-significance",
    "A trial reports a relative risk of 0.78 with a 95% confidence interval of 0.60 to 1.04.",
    "Which interpretation is most accurate?",
    [["The result is not statistically significant at the 0.05 level", "A ratio confidence interval crossing 1 includes the null value.", true], ["The treatment definitely reduces risk by 22%", "The point estimate suggests reduction, but the interval includes no effect."], ["The result is significant because the interval does not cross 0", "For ratios, the null is 1, not 0."], ["The p value must be less than 0.01", "An interval crossing the null implies p is above 0.05 for the corresponding two-sided test."], ["The study proves equivalence", "Failure to show superiority does not establish equivalence."]]),

  makeQuestion("colon-polyps",
    "A patient has hundreds of colonic adenomas beginning in adolescence. Genetic testing shows a germline APC mutation.",
    "Which additional change commonly occurs next in the conventional adenoma-carcinoma sequence?",
    [["KRAS activation", "APC loss is followed by growth-promoting KRAS activation and later p53 loss.", true], ["Mismatch-repair loss as the defining first event", "This describes Lynch syndrome rather than the APC-driven sequence."], ["RET activation", "RET activation drives MEN2."], ["VHL loss", "VHL loss is central to clear-cell renal carcinoma."], ["BCR-ABL fusion", "This drives chronic myeloid leukemia."]]),

  makeQuestion("breast-pathology",
    "A breast carcinoma biopsy shows discohesive malignant cells infiltrating in a single-file pattern. The tumor is frequently multifocal and bilateral.",
    "Which protein is most likely lost?",
    [["E-cadherin", "Invasive lobular carcinoma characteristically loses E-cadherin.", true], ["HER2", "HER2 may be amplified in several breast-cancer phenotypes but does not create the single-file pattern."], ["BRCA1", "BRCA1 loss predisposes to breast and ovarian cancer but is not the histologic adhesion marker here."], ["Estrogen receptor", "ER status predicts endocrine response but not the defining morphology."], ["Desmoglein", "Desmoglein loss causes pemphigus, not lobular carcinoma."]]),

  makeQuestion("testicular-tumors",
    "A man has a painless intratesticular mass. Serum AFP is elevated.",
    "Which conclusion is most accurate?",
    [["The tumor cannot be a pure seminoma", "Pure seminoma never raises AFP; a nonseminomatous component must be present.", true], ["The tumor must be a pure seminoma", "Seminoma can raise hCG but not AFP."], ["The tumor is necessarily a Leydig-cell tumor", "Leydig tumors produce sex steroids rather than AFP."], ["The mass should undergo transscrotal biopsy", "Testicular cancer is approached by radical inguinal orchiectomy, not scrotal biopsy."], ["AFP elevation proves choriocarcinoma", "Choriocarcinoma primarily raises hCG."]]),

  makeQuestion("liver-cirrhosis",
    "A patient with cirrhosis and ascites develops fever and abdominal pain. Paracentesis shows 420 neutrophils/µL.",
    "Which diagnosis is most likely?",
    [["Spontaneous bacterial peritonitis", "An ascitic neutrophil count of at least 250/µL establishes the diagnosis in this setting.", true], ["Hepatorenal syndrome", "Hepatorenal syndrome causes renal dysfunction with bland urine, not neutrocytic ascites."], ["Portal-vein thrombosis", "This can worsen portal hypertension but does not explain the diagnostic neutrophil threshold."], ["Hepatic encephalopathy", "Encephalopathy causes cognitive changes and asterixis rather than peritoneal neutrophilia."], ["Budd-Chiari syndrome", "Hepatic-vein thrombosis causes painful hepatomegaly and ascites but not this infection criterion."]]),

  makeQuestion("bowel-obstruction-ischemia",
    "An older patient with atrial fibrillation develops sudden severe abdominal pain out of proportion to examination findings and an elevated lactate.",
    "Which diagnosis is most likely?",
    [["Acute mesenteric ischemia", "An embolus to the SMA classically causes abrupt disproportionate pain and lactic acidosis.", true], ["Small-bowel obstruction from adhesions", "Obstruction causes colicky pain, vomiting, and dilated loops rather than the embolic pain-out-of-proportion pattern."], ["Sigmoid diverticulitis", "Diverticulitis produces focal left-lower-quadrant tenderness and fever."], ["Intussusception", "This is most typical in children with intermittent pain and currant-jelly stool."], ["Pyloric stenosis", "This causes nonbilious projectile vomiting in infants."]]),

  makeQuestion("arthritis-patterns",
    "A patient has an acutely swollen painful knee. Synovial fluid contains weakly positively birefringent rhomboid crystals.",
    "Which diagnosis is most likely?",
    [["Calcium pyrophosphate deposition disease", "CPPD crystals are rhomboid and positively birefringent.", true], ["Gout", "Monosodium urate crystals are needle-shaped and strongly negatively birefringent."], ["Rheumatoid arthritis", "RA causes chronic symmetric inflammatory polyarthritis without crystals."], ["Osteoarthritis", "OA is degenerative and produces noninflammatory fluid."], ["Septic arthritis", "Septic joints have very high inflammatory cells and organisms may be present; crystals define a different mechanism."]], "crystals"),

  makeQuestion("msk-trauma-congenital",
    "A child with a supracondylar humerus fracture develops severe forearm pain with passive finger extension, paresthesia, and tense swelling.",
    "Which next step is most appropriate?",
    [["Urgent fasciotomy", "These are compartment-syndrome findings; definitive decompression must not be delayed.", true], ["Apply a tighter cast", "Increasing external pressure can worsen ischemia."], ["Observe until pulses disappear", "Pulses can remain present despite dangerous compartment pressure."], ["Begin physical therapy", "Movement does not relieve an acute closed-compartment emergency."], ["Schedule elective nerve conduction studies", "Diagnostic delay risks muscle and nerve necrosis."]]),

  makeQuestion("cns-infections",
    "A young adult has fever, altered behavior, focal seizures, and temporal-lobe abnormalities on MRI. Cerebrospinal fluid has lymphocytes and red blood cells.",
    "Which treatment should be started immediately?",
    [["Intravenous acyclovir", "HSV encephalitis affects temporal lobes and requires empiric acyclovir.", true], ["Oral vancomycin", "Oral vancomycin treats C difficile and does not reach the CNS adequately."], ["Amphotericin B alone", "This is used for severe fungal disease, not the classic hemorrhagic temporal encephalitis."], ["Isoniazid monotherapy", "Active CNS tuberculosis requires multidrug treatment and has a different subacute pattern."], ["No treatment until PCR returns", "Delaying acyclovir can worsen neurologic outcome."]], "temporal-lobe"),

  makeQuestion("head-trauma",
    "After head trauma, a patient briefly loses consciousness, has a lucid interval, and then rapidly deteriorates. CT shows a biconvex extra-axial collection.",
    "Which vessel is most likely injured?",
    [["Middle meningeal artery", "An epidural hematoma is classically caused by temporal-bone injury to the middle meningeal artery.", true], ["Bridging veins", "Bridging-vein rupture causes a crescent-shaped subdural hematoma."], ["Anterior cerebral artery", "ACA infarction causes leg-predominant deficits, not this traumatic biconvex bleed."], ["Charcot-Bouchard microaneurysm", "These cause hypertensive intraparenchymal hemorrhage."], ["Posterior communicating artery", "Aneurysm rupture causes subarachnoid hemorrhage and may compress CN III."]], "head-ct"),

  makeQuestion("renal-obstruction",
    "An older man with urinary hesitancy has a distended bladder, bilateral hydronephrosis, and rising creatinine.",
    "Which type of kidney injury is present?",
    [["Postrenal acute kidney injury", "Bladder-outlet obstruction can back pressure into both kidneys and lower GFR.", true], ["Prerenal azotemia", "Prerenal injury results from low perfusion without collecting-system dilation."], ["Acute tubular necrosis", "ATN causes muddy brown casts and intrinsic tubular injury."], ["Acute interstitial nephritis", "AIN causes pyuria/WBC casts and hypersensitivity clues."], ["Rapidly progressive glomerulonephritis", "RPGN produces nephritic sediment and crescents."]]),

  makeQuestion("respiratory-infections",
    "A patient develops fever, dry cough, hyponatremia, diarrhea, and confusion after staying at a hotel. Sputum Gram stain shows many neutrophils but few organisms.",
    "Which pathogen is most likely?",
    [["Legionella pneumophila", "Water exposure with atypical pneumonia, GI symptoms, and hyponatremia is classic Legionella.", true], ["Mycoplasma pneumoniae", "Mycoplasma causes walking pneumonia and cold agglutinins but not this water-GI-hyponatremia cluster."], ["Streptococcus pneumoniae", "Pneumococcus causes typical lobar pneumonia with visible gram-positive diplococci."], ["Klebsiella pneumoniae", "Klebsiella causes currant-jelly sputum and bulging fissure patterns."], ["Pneumocystis jirovecii", "PJP causes diffuse hypoxemic pneumonia in immunocompromised patients."]]),

  makeQuestion("skin-viruses-burns",
    "A 70-kg adult has partial- and full-thickness burns over 40% of total body surface area. Using the Parkland formula, how much crystalloid is given in the first 8 hours from the time of burn?",
    "Which volume is most appropriate?",
    [["5.6 L", "Total 24-hour volume is 4 × 70 × 40 = 11.2 L; half is given in the first 8 hours.", true], ["11.2 L", "This is the total first-24-hour volume, not the first-8-hour portion."], ["2.8 L", "This is one quarter of the calculated 24-hour volume."], ["16.8 L", "This does not follow the 4 mL/kg/%TBSA formula."], ["28 L", "This incorrectly treats 40% as a decimal or misapplies the formula."]], "burn-map"),

  makeQuestion("labor-fetal-tracing",
    "During labor, fetal heart-rate decelerations begin after each uterine contraction starts, reach their nadir after the contraction peak, and recover after the contraction ends.",
    "Which mechanism is most likely?",
    [["Uteroplacental insufficiency", "Late decelerations reflect impaired fetal oxygenation during contractions.", true], ["Fetal head compression", "Head compression causes early decelerations that mirror contractions."], ["Umbilical-cord compression", "Cord compression causes abrupt variable decelerations."], ["Fetal movement", "Accelerations with movement are reassuring."], ["Severe fetal anemia", "Anemia can cause a sinusoidal tracing rather than recurrent late decelerations."]], "fetal-tracing"),

  makeQuestion("newborn-puerperium",
    "A newborn develops jaundice 10 hours after birth. Direct antiglobulin testing is positive.",
    "Which interpretation is most accurate?",
    [["Pathologic hemolytic jaundice", "Jaundice within the first 24 hours is pathologic, and a positive test supports immune hemolysis.", true], ["Physiologic jaundice", "Physiologic jaundice begins after 24 hours and peaks several days later."], ["Breast-milk jaundice", "Breast-milk jaundice develops later and is not Coombs positive."], ["Biliary atresia", "Biliary atresia causes conjugated jaundice and pale stools over ensuing weeks."], ["Gilbert syndrome", "Gilbert syndrome causes mild intermittent unconjugated hyperbilirubinemia later in life."]]),

  makeQuestion("cytopenias",
    "A patient has pancytopenia, very low reticulocytes, and a markedly hypocellular bone marrow replaced by fat. The spleen is not enlarged.",
    "Which diagnosis is most likely?",
    [["Aplastic anemia", "Global marrow failure causes pancytopenia, low reticulocytes, and a fatty hypocellular marrow.", true], ["Hypersplenism", "Hypersplenism requires splenomegaly and sequestration with a functioning marrow."], ["Immune thrombocytopenia", "ITP causes isolated thrombocytopenia with preserved other lines."], ["Thrombotic thrombocytopenic purpura", "TTP causes thrombocytopenia and hemolysis with schistocytes, not hypocellular marrow."], ["Myelophthisic anemia", "Marrow infiltration causes tear drops and a leukoerythroblastic smear rather than empty fatty marrow."]]),

  makeQuestion("substance-patterns",
    "A patient has agitation, hypertension, hyperthermia, diaphoresis, mydriasis, and chest pain after using a recreational drug.",
    "Which initial medication is most appropriate for agitation and sympathetic excess?",
    [["Benzodiazepine", "Benzodiazepines reduce central sympathetic outflow in stimulant intoxication.", true], ["Pure β-blocker alone", "Classic exam framing avoids unopposed α effects in acute cocaine toxicity."], ["Naloxone", "Naloxone reverses opioid toxicity with respiratory depression and miosis."], ["Flumazenil", "Flumazenil reverses benzodiazepines and can precipitate seizures."], ["Physostigmine", "Physostigmine is reserved for severe pure anticholinergic toxicity."]]),

  makeQuestion("autonomic-antagonists",
    "A patient with pheochromocytoma is being prepared for surgery.",
    "Which drug sequence is most appropriate?",
    [["Phenoxybenzamine before a β-blocker", "α blockade must precede β blockade to avoid unopposed vasoconstriction.", true], ["Propranolol before phenoxybenzamine", "β blockade first can precipitate a hypertensive crisis."], ["Metoprolol alone", "β1 selectivity does not make preoperative monotherapy safe."], ["Clonidine followed by abrupt withdrawal", "Withdrawal causes rebound sympathetic hypertension."], ["Tamsulosin alone", "α1A selectivity targets the prostate and is not adequate pheochromocytoma preparation."]]),

  makeQuestion("acs-pericarditis",
    "A patient has sharp pleuritic chest pain relieved by leaning forward. ECG shows diffuse ST-segment elevations and PR depressions.",
    "Which diagnosis is most likely?",
    [["Acute pericarditis", "Positional pleuritic pain with diffuse ST elevation and PR depression is classic.", true], ["ST-elevation myocardial infarction", "STEMI produces territorial ST changes with reciprocal patterns rather than diffuse PR depression."], ["Pulmonary embolism", "PE can cause pleuritic pain but not this diffuse ECG pattern."], ["Aortic dissection", "Dissection causes abrupt tearing pain and pulse deficits."], ["Stable angina", "Stable angina is exertional pressure relieved by rest and lacks inflammatory ECG changes."]], "pericarditis-ecg"),

  makeQuestion("endocarditis",
    "A person who injects drugs develops fever, a new holosystolic murmur at the left lower sternal border, and multiple peripheral pulmonary nodules.",
    "Which organism and valve pairing is most likely?",
    [["Staphylococcus aureus; tricuspid valve", "Injection-associated acute endocarditis commonly involves the tricuspid valve and causes septic pulmonary emboli.", true], ["Viridans streptococci; mitral valve", "This is a subacute pattern after oral bacteremia on damaged left-sided valves."], ["Staphylococcus epidermidis; native aortic valve", "S epidermidis is especially associated with prosthetic material."], ["Enterococcus; pulmonic valve", "Enterococcal endocarditis is linked to GI/GU sources, usually on left-sided valves."], ["S gallolyticus; tricuspid valve", "S gallolyticus points to colonic neoplasia and typically affects left-sided valves."]]),

  makeQuestion("lung-cancers",
    "A smoker has a central lung mass, hyponatremia, and proximal muscle weakness that improves with repeated use.",
    "Which tumor is most likely?",
    [["Small-cell lung carcinoma", "Small cell can cause SIADH and Lambert-Eaton syndrome and is usually central.", true], ["Squamous-cell carcinoma", "Squamous tumors are central and cause PTHrP hypercalcemia, not this neuroendocrine pair."], ["Adenocarcinoma", "Adenocarcinoma is usually peripheral and is less linked to these paraneoplastic syndromes."], ["Large-cell carcinoma", "Large-cell tumors are peripheral and may produce β-hCG."], ["Mesothelioma", "Mesothelioma arises from pleura and is linked to asbestos exposure."]]),

  makeQuestion("heavy-metals",
    "A battery worker has abdominal pain, wrist drop, microcytic anemia, and basophilic stippling.",
    "Which chelator is appropriate for a nonencephalopathic patient with moderate toxicity?",
    [["Succimer", "Succimer is an oral chelator used for mild-to-moderate lead poisoning.", true], ["Deferoxamine", "Deferoxamine chelates iron."], ["Penicillamine", "Penicillamine is used for copper overload."], ["Prussian blue", "Prussian blue treats thallium and radioactive cesium."], ["Hydroxocobalamin", "Hydroxocobalamin treats cyanide toxicity."]]),

  makeQuestion("rheum-pain-drugs",
    "A patient taking azathioprine for inflammatory disease begins allopurinol for gout and develops profound pancytopenia.",
    "Which interaction caused this toxicity?",
    [["Xanthine-oxidase inhibition reduced 6-mercaptopurine breakdown", "Azathioprine is converted to 6-MP, whose clearance is reduced by allopurinol.", true], ["Allopurinol increased renal urate secretion", "Allopurinol reduces urate production rather than increasing secretion."], ["Azathioprine activated cyclooxygenase", "Azathioprine is a purine antimetabolite, not a COX drug."], ["Both drugs blocked folate absorption", "The interaction is metabolic inhibition of 6-MP breakdown."], ["Allopurinol induced CYP3A4", "Allopurinol is not causing toxicity by CYP induction."]]),

  makeQuestion("other-antivirals",
    "A patient with influenza receives a drug within 24 hours of symptom onset that inhibits viral neuraminidase.",
    "Which viral process is blocked?",
    [["Release of progeny virions from infected cells", "Oseltamivir and zanamivir inhibit neuraminidase-mediated release.", true], ["Uncoating through the M2 channel", "Amantadine and rimantadine target M2 but resistance limits use."], ["Cap-dependent endonuclease activity", "Baloxavir blocks cap-snatching endonuclease."], ["Viral DNA polymerase", "Acyclovir-family drugs target herpesvirus DNA replication."], ["Integration into the host genome", "HIV integrase inhibitors block this step."]]),

  makeQuestion("contraception-teratogens",
    "A woman taking lisinopril discovers she is 8 weeks pregnant.",
    "Which fetal complication is most associated with continued exposure later in pregnancy?",
    [["Renal failure with oligohydramnios", "ACE inhibitors disrupt the fetal renin-angiotensin system and can cause renal dysgenesis and oligohydramnios.", true], ["Ebstein anomaly", "This association is classically linked to lithium."], ["Neural-tube defect", "Valproate and folate antagonism are major neural-tube risks."], ["Nasal hypoplasia with stippled epiphyses", "This is fetal warfarin syndrome."], ["Craniofacial, cardiac, and thymic malformations", "This pattern is associated with isotretinoin."]]),

  makeQuestion("virus-structure-map",
    "An RNA virus has a segmented genome, a helical nucleocapsid, and an envelope. Its replication includes an essential nuclear step.",
    "Which virus family best fits these properties?",
    [["Orthomyxoviridae", "Influenza viruses are enveloped, helical, segmented negative-sense RNA viruses with nuclear replication steps.", true], ["Reoviridae", "Reoviruses are segmented double-stranded RNA viruses but are naked and replicate in the cytoplasm."], ["Picornaviridae", "Picornaviruses are naked, positive-sense RNA viruses with an unsegmented genome."], ["Parvoviridae", "Parvovirus is a naked single-stranded DNA virus."], ["Poxviridae", "Poxviruses are enveloped DNA viruses that replicate in the cytoplasm, not segmented RNA viruses."]], "virus-map"),

  makeQuestion("bacteria-visual-map",
    "A blood culture shows purple spherical organisms arranged in grape-like clusters. The isolate is catalase positive.",
    "Which next test most efficiently separates the major pathogenic organisms in this visual bucket?",
    [["Coagulase test", "Coagulase separates S aureus from the coagulase-negative staphylococci after Gram-positive clusters and catalase positivity are established.", true], ["Optochin sensitivity", "Optochin separates alpha-hemolytic streptococci, which are catalase-negative chains or pairs."], ["Oxidase test", "Oxidase is especially useful for organisms such as Neisseria and Pseudomonas, not staphylococci."], ["Acid-fast stain", "Acid-fast staining detects mycolic-acid-rich mycobacteria, which do not appear as Gram-positive cocci in clusters."], ["Urease breath test", "This detects H pylori infection and does not distinguish staphylococcal species."]], "bacteria-map"),

  makeQuestion("rbc-morphology",
    "A patient has anemia, jaundice, splenomegaly, an increased MCHC, and numerous spherocytes. Direct antiglobulin testing is negative.",
    "Which diagnosis is most likely?",
    [["Hereditary spherocytosis", "Membrane-cytoskeleton loss causes DAT-negative spherocytes, splenic hemolysis, and often an increased MCHC.", true], ["Warm autoimmune hemolytic anemia", "Warm AIHA also produces spherocytes but should have a positive direct antiglobulin test."], ["G6PD deficiency", "G6PD deficiency produces bite cells and Heinz bodies after oxidative stress."], ["Thrombotic thrombocytopenic purpura", "TTP produces schistocytes with thrombocytopenia rather than isolated spherocytes."], ["Beta-thalassemia minor", "Thalassemia causes microcytosis and target cells, not this membrane-loss pattern."]], "rbc-smear"),

  makeQuestion("thalassemia",
    "An asymptomatic adult has hemoglobin 11 g/dL, MCV 61 fL, a normal ferritin, and an RBC count above the reference range. Hemoglobin electrophoresis shows increased HbA2.",
    "Which diagnosis is most likely?",
    [["Beta-thalassemia minor", "Marked microcytosis with a relatively high RBC count, normal iron, and HbA2 elevation is classic for beta-thalassemia trait.", true], ["Alpha-thalassemia trait", "Alpha trait can cause this CBC pattern, but electrophoresis is often normal rather than showing elevated HbA2."], ["Iron-deficiency anemia", "Iron deficiency lowers ferritin and usually does not raise HbA2."], ["Anemia of chronic inflammation", "This usually causes milder microcytosis with low serum iron and low TIBC, not a high RBC count and HbA2."], ["Sideroblastic anemia", "Sideroblastic anemia often has increased iron stores and ring sideroblasts, not the characteristic HbA2 shift."]]),

  makeQuestion("acute-leukemias",
    "A patient presents with gingival bleeding, bruising, thrombocytopenia, low fibrinogen, and circulating abnormal promyelocytes containing multiple Auer rods.",
    "Which treatment should be started immediately while cytogenetic confirmation is pending?",
    [["All-trans retinoic acid", "Suspected APL with DIC is an emergency; ATRA overcomes the PML-RARA differentiation block and should not await final confirmation.", true], ["Imatinib", "Imatinib targets BCR-ABL and is central to CML, not the t(15;17) APL emergency."], ["Rituximab", "Rituximab targets CD20-positive B cells and does not differentiate promyelocytes."], ["Methotrexate alone", "Methotrexate is used in several malignancies but is not the immediate disease-specific rescue for APL-associated DIC."], ["Platelet transfusion as sole treatment", "Blood-product support may be needed, but it does not treat the malignant driver and cannot replace immediate ATRA."]]),

  makeQuestion("multiple-myeloma",
    "An older adult has back pain, anemia, renal insufficiency, a high protein gap, and multiple punched-out skull lesions.",
    "Which mechanism most directly produces the bone lesions?",
    [["Osteoclast activation with relative osteoblast suppression", "Myeloma cells alter cytokine signaling to activate osteoclasts and suppress osteoblasts, producing lytic lesions.", true], ["Osteoblast activation by tumor-derived endothelin", "This is more characteristic of osteoblastic prostate metastases."], ["Defective type I collagen formation", "This causes osteogenesis imperfecta, not an acquired monoclonal-protein syndrome."], ["Excess unmineralized osteoid from vitamin D deficiency", "This causes osteomalacia with diffuse demineralization rather than punched-out lesions."], ["Subperiosteal bone resorption from PTH alone", "Hyperparathyroidism can cause bone resorption, but the monoclonal protein and marrow findings identify myeloma."]]),

  makeQuestion("hus-vs-ttp",
    "A child develops pallor, oliguria, thrombocytopenia, and schistocytes several days after bloody diarrhea from undercooked beef. PT and PTT are normal.",
    "Which management is most appropriate?",
    [["Supportive care with careful renal and fluid management", "Typical Shiga toxin-associated HUS is treated primarily with supportive care, including dialysis if needed.", true], ["Immediate plasma exchange for presumed TTP", "Plasma exchange is lifesaving for TTP, but the diarrhea-predominant pediatric renal syndrome fits typical HUS."], ["Broad-spectrum antibiotics to eliminate toxin production", "Antibiotics and antimotility drugs may worsen toxin release in classic enterohemorrhagic infection and are not routine HUS therapy."], ["High-dose factor VIII replacement", "Factor VIII replacement treats hemophilia A, which causes deep bleeding without MAHA."], ["Vitamin K administration", "Vitamin K corrects deficiency-related factor impairment; this patient has normal coagulation times and platelet microthrombi."]]),

  makeQuestion("bleeding-disorders",
    "A patient has recurrent hemarthroses and an isolated prolonged PTT. A 1:1 mixing study immediately corrects the PTT.",
    "Which abnormality is most likely?",
    [["Factor VIII deficiency", "Deep bleeding, isolated PTT prolongation, and correction with mixing support an intrinsic-pathway factor deficiency such as hemophilia A.", true], ["Factor VIII inhibitor", "An inhibitor typically prevents sustained correction on mixing, sometimes after incubation."], ["Lupus anticoagulant", "Lupus anticoagulant usually fails to correct and is more associated with thrombosis than hemarthroses."], ["Platelet GPIIb/IIIa deficiency", "Glanzmann thrombasthenia causes mucosal bleeding with normal PT and PTT."], ["Factor VII deficiency", "Factor VII deficiency prolongs PT, not isolated PTT."]]),

  makeQuestion("cyanotic-heart-defects",
    "A cyanotic child with tetralogy of Fallot becomes intensely blue and tachypneic while crying. Squatting improves the episode.",
    "Which hemodynamic change explains the improvement?",
    [["Increased systemic vascular resistance reduces right-to-left shunting", "Squatting raises SVR, which directs more right-ventricular blood toward the pulmonary circulation instead of across the VSD.", true], ["Decreased systemic vascular resistance increases left-ventricular output", "Lower SVR would favor more right-to-left shunting and worsen cyanosis."], ["Decreased venous return eliminates the ventricular septal defect", "The structural VSD remains; reduced preload is not the beneficial mechanism."], ["Closure of the ductus arteriosus increases pulmonary flow", "Ductal closure does not explain immediate squatting relief and may be harmful in duct-dependent lesions."], ["Increased pulmonary vascular resistance improves oxygenation", "Higher pulmonary resistance reduces pulmonary flow and generally worsens right-to-left shunting."]], "cyanotic-circuits"),

  makeQuestion("restrictive-cardiomyopathy",
    "A patient has progressive right-sided congestion, biatrial enlargement, thick-appearing ventricular walls, preserved ejection fraction, and very low ECG voltage.",
    "Which process best explains these findings?",
    [["Myocardial amyloid infiltration", "Amyloid causes a stiff restrictive ventricle; apparent wall thickening with low ECG voltage is a classic mismatch.", true], ["Asymmetric septal hypertrophy", "Hypertrophic cardiomyopathy can thicken walls but usually produces increased voltage and a dynamic outflow pattern."], ["Chronic volume overload", "Volume overload more often dilates chambers rather than causing a nondilated stiff ventricle with low voltage."], ["Acute viral myocarditis", "Myocarditis can cause systolic dysfunction and dilation but does not classically produce this infiltrative mismatch."], ["Isolated pericardial inflammation", "Acute pericarditis causes pleuritic pain and diffuse ECG changes, not chronic biatrial enlargement from stiff myocardium."]]),

  makeQuestion("lipid-disorders",
    "A child has recurrent pancreatitis, eruptive xanthomas, creamy plasma, and extremely elevated fasting triglycerides without premature atherosclerosis.",
    "Which defect is most likely?",
    [["Lipoprotein lipase deficiency", "Failure to clear chylomicron triglyceride produces severe hypertriglyceridemia, eruptive xanthomas, and pancreatitis.", true], ["LDL receptor deficiency", "Familial hypercholesterolemia produces tendon xanthomas and premature atherosclerosis from high LDL."], ["Apolipoprotein E2 homozygosity", "Dysbetalipoproteinemia causes remnant accumulation and palmar/tuberoeruptive xanthomas, usually later in life."], ["ABCA1 deficiency", "Tangier disease causes very low HDL, orange tonsils, and neuropathy."], ["HMG-CoA reductase deficiency", "This is not the classic inherited cause of isolated chylomicron accumulation."]]),

  makeQuestion("renal-physiology",
    "A freely filtered substance has a renal clearance of 180 mL/min when the measured GFR is 120 mL/min.",
    "Which renal handling must be occurring?",
    [["Net tubular secretion", "Clearance above GFR means more substance appears in urine than filtration alone supplies, so net secretion occurs.", true], ["Net tubular reabsorption", "Reabsorption would lower clearance below GFR."], ["Complete protein binding", "Strong protein binding would reduce filtration and generally lower clearance unless offset by secretion."], ["No filtration at the glomerulus", "A freely filtered substance enters Bowman space; absent filtration contradicts the premise."], ["Urine flow must equal GFR", "Clearance is a virtual plasma volume and does not require urine flow to match GFR."]], "nephron-clearance"),

  makeQuestion("renal-vasculitis",
    "An adult has chronic sinusitis, hemoptysis, cavitary lung nodules, rapidly progressive glomerulonephritis, and PR3-ANCA positivity.",
    "Which renal biopsy pattern is most likely?",
    [["Crescentic pauci-immune glomerulonephritis", "GPA causes a PR3-ANCA-associated pauci-immune necrotizing crescentic glomerulonephritis.", true], ["Linear IgG deposition along the GBM", "Linear IgG suggests anti-GBM disease, which lacks granulomatous ENT disease."], ["Mesangial IgA deposition", "IgA nephropathy causes episodic hematuria often after mucosal infection but not this pulmonary-ENT vasculitis."], ["Full-house granular immune deposits", "Full-house staining is characteristic of lupus nephritis."], ["Subepithelial humps with low complement", "This pattern supports postinfectious glomerulonephritis rather than ANCA vasculitis."]]),

  makeQuestion("hyperparathyroidism",
    "A patient with longstanding chronic kidney disease develops marked parathyroid hyperplasia. Years later, calcium is high, phosphate is high, and PTH remains extremely elevated despite medical control of phosphate.",
    "Which diagnosis best explains the current state?",
    [["Tertiary hyperparathyroidism", "Longstanding secondary stimulation can produce autonomous PTH secretion, causing hypercalcemia despite CKD-associated hyperphosphatemia.", true], ["Primary hyperparathyroidism", "Primary disease usually lowers phosphate through renal wasting when kidney function allows and is not defined by longstanding CKD stimulation."], ["Secondary hyperparathyroidism", "Secondary CKD hyperparathyroidism usually has low or normal calcium rather than autonomous hypercalcemia."], ["Familial hypocalciuric hypercalcemia", "FHH is a lifelong calcium-sensing disorder with low urine calcium, not acquired gland autonomy after CKD."], ["Hypoparathyroidism", "Hypoparathyroidism causes low PTH and hypocalcemia."]]),

  makeQuestion("vasopressin-disorders",
    "A patient taking lithium has polyuria, hypernatremia, and very dilute urine. Desmopressin produces little change in urine osmolality.",
    "Which treatment most directly targets this drug-induced disorder?",
    [["Amiloride", "Amiloride blocks ENaC-mediated lithium entry into collecting-duct cells and is useful for lithium-induced nephrogenic DI.", true], ["More desmopressin", "Poor response already localizes nephrogenic rather than central DI."], ["Tolvaptan", "V2 antagonists promote free-water excretion and are used in selected SIADH states, which would worsen DI."], ["Hypertonic saline", "The patient is hypernatremic and water-depleted; hypertonic saline would worsen the disturbance."], ["Acetazolamide", "Acetazolamide causes bicarbonate diuresis and is not the targeted therapy for lithium entry."]]),

  makeQuestion("early-embryogenesis",
    "A teratogenic exposure occurs during the fourth week after fertilization.",
    "Which developmental process is at greatest risk?",
    [["Major structural organ formation", "Weeks 3–8 are the core organogenesis window and carry the greatest risk of major structural malformations.", true], ["An all-or-none loss without malformation", "The classic all-or-none period is earlier, before organogenesis."], ["Completion of implantation", "Implantation begins around day 6–7, well before week 4."], ["Formation of the bilaminar disc only", "The bilaminar disc is the week-2 stage; gastrulation has already created three layers by week 3."], ["Only functional growth impairment", "Later fetal exposures more often affect growth/function, whereas week 4 is highly vulnerable to structural defects."]], "embryo-timeline"),

  makeQuestion("visual-pathways",
    "A right temporal-lobe mass compresses Meyer loop.",
    "Which visual-field defect is expected?",
    [["Left superior homonymous quadrantanopia", "Right temporal optic radiations carry the left superior visual field, producing a contralateral pie-in-the-sky defect.", true], ["Right superior monocular quadrantanopia", "Postchiasmal lesions cause homonymous defects involving the same side of the visual field in both eyes."], ["Left inferior homonymous quadrantanopia", "Inferior-field defects follow parietal optic-radiation lesions, not Meyer loop."], ["Bitemporal hemianopia", "This localizes to the optic chiasm."], ["Right monocular blindness", "This requires a right optic-nerve lesion before the chiasm."]], "visual-field"),

  makeQuestion("ocular-motor-palsies",
    "A patient develops sudden painful diplopia, ptosis, a down-and-out eye, and a dilated nonreactive pupil.",
    "Which lesion must be urgently excluded?",
    [["Posterior communicating artery aneurysm", "A compressive pupil-involving CN III palsy is a classic presentation of a PCom aneurysm.", true], ["Diabetic microvascular ischemia", "Diabetic third-nerve palsy often spares the superficial parasympathetic pupillary fibers."], ["Trochlear nerve injury", "CN IV palsy causes vertical diplopia worse looking down and in without ptosis or a dilated pupil."], ["Abducens nerve injury", "CN VI palsy prevents abduction but does not cause down-and-out eye, ptosis, or mydriasis."], ["Optic neuritis", "Optic neuritis causes painful visual loss and an afferent pupillary defect, not ophthalmoplegia with ptosis."]], "ocular-motor"),

  makeQuestion("multiple-sclerosis",
    "A young adult has a prior episode of painful monocular vision loss and now has diplopia. On left gaze, the right eye fails to adduct and the left eye has abducting nystagmus.",
    "Which structure is affected in the current episode?",
    [["Right medial longitudinal fasciculus", "A right INO causes impaired right-eye adduction with nystagmus of the abducting left eye; MS is a classic cause in young adults.", true], ["Right oculomotor nerve", "CN III palsy also affects ptosis, pupil, and multiple movements rather than producing isolated INO."], ["Left abducens nerve", "A left CN VI palsy would prevent left-eye abduction instead of causing abducting nystagmus."], ["Optic chiasm", "Chiasmal disease produces bitemporal visual loss, not conjugate-gaze discoordination."], ["Cerebellar vermis", "Vermis lesions cause truncal ataxia rather than this internuclear eye-movement pattern."]]),

  makeQuestion("neurocutaneous-syndromes",
    "A child has seizures, hypopigmented ash-leaf macules, facial angiofibromas, and a renal angiomyolipoma.",
    "Which signaling pathway is abnormally activated?",
    [["mTOR", "Loss of TSC1 or TSC2 removes inhibition of mTOR, producing hamartomas in multiple organs.", true], ["RAS through loss of neurofibromin", "This is the mechanism of NF1, which causes café-au-lait macules and neurofibromas."], ["HIF degradation", "VHL loss prevents HIF degradation and causes hemangioblastomas and clear-cell RCC."], ["RET tyrosine kinase", "Activating RET mutations cause MEN2 syndromes."], ["Mismatch repair", "Mismatch-repair defects cause Lynch syndrome, not this hamartoma and skin pattern."]]),

  makeQuestion("incomplete-cord-syndromes",
    "A knife injury damages the right half of the spinal cord at T10. Below the lesion there is right leg weakness and loss of vibration; pain and temperature are lost on the left beginning a few levels lower.",
    "Which syndrome is present?",
    [["Brown-Séquard syndrome", "A hemicord lesion causes ipsilateral corticospinal/dorsal-column loss and contralateral spinothalamic loss below.", true], ["Anterior cord syndrome", "Anterior cord syndrome causes bilateral motor and pain-temperature loss with dorsal-column sparing."], ["Central cord syndrome", "Central lesions preferentially affect crossing pain-temperature fibers and often upper limbs more than lower limbs."], ["Posterior cord syndrome", "Posterior cord disease primarily impairs vibration/proprioception without the crossed hemicord pattern."], ["Cauda equina syndrome", "Cauda equina produces peripheral root deficits, saddle anesthesia, and areflexia rather than long-tract hemicord signs."]], "cord-cross-section"),

  makeQuestion("brain-tumors",
    "A middle-aged adult has new focal seizures. MRI shows a well-circumscribed extra-axial mass attached to the dura with a dural tail.",
    "Which histologic finding is most likely?",
    [["Whorled cells with psammoma bodies", "This is the classic histology of a meningioma, a dural-based extra-axial tumor.", true], ["Pseudopalisading necrosis", "This characterizes glioblastoma, an infiltrative intra-axial tumor that may cross the corpus callosum."], ["Fried-egg cells and chicken-wire vessels", "This describes oligodendroglioma, typically an intra-axial frontal-lobe tumor."], ["Antoni A and B areas with Verocay bodies", "This describes schwannoma, often at the cerebellopontine angle when vestibular."], ["Perivascular pseudorosettes", "These suggest ependymoma, often near the fourth ventricle in children."]]),

  makeQuestion("sleep-disorders",
    "A student has irresistible daytime sleep attacks and brief knee buckling triggered by laughter while remaining fully conscious.",
    "Loss of which neuronal product is most associated with this disorder?",
    [["Orexin", "Narcolepsy with cataplexy is associated with loss of orexin-producing lateral hypothalamic neurons.", true], ["Dopamine from substantia nigra", "Nigrostriatal dopamine loss causes parkinsonism, not emotion-triggered cataplexy."], ["Acetylcholine from nucleus basalis", "Loss of basal forebrain cholinergic neurons is associated with Alzheimer disease."], ["Serotonin from raphe nuclei", "Serotonergic systems influence sleep but are not the signature missing peptide in narcolepsy."], ["Histamine from mast cells", "Central histaminergic wakefulness arises from the tuberomammillary nucleus, but narcolepsy is classically tied to orexin loss."]]),

  makeQuestion("peripheral-demyelination",
    "A patient develops rapidly progressive ascending weakness and areflexia two weeks after gastroenteritis. Sensation is mildly abnormal, and heart rate fluctuates widely.",
    "Which next assessment is most urgent?",
    [["Serial forced vital capacity", "GBS can cause rapid neuromuscular respiratory failure; bedside respiratory mechanics and autonomic monitoring are urgent.", true], ["Serum creatine kinase", "CK may help in myopathy, but the areflexic postinfectious neuropathy threatens ventilation regardless of CK."], ["Brain MRI with contrast", "The pattern is peripheral and does not require brain imaging before respiratory assessment."], ["Muscle biopsy", "Biopsy is not first-line for a demyelinating polyradiculoneuropathy."], ["Wait for albuminocytologic dissociation", "CSF protein may rise after a week, but treatment and respiratory monitoring must not wait for confirmation."]]),

  makeQuestion("dementia-patterns",
    "An older adult has progressive cognitive decline with recurrent detailed visual hallucinations, fluctuating attention, parkinsonism, and dream enactment during sleep.",
    "Which diagnosis is most likely?",
    [["Dementia with Lewy bodies", "Early hallucinations, fluctuation, parkinsonism, and REM behavior disorder form the classic Lewy-body pattern.", true], ["Alzheimer disease", "Alzheimer disease usually begins with progressive episodic-memory impairment rather than this early quartet."], ["Vascular dementia", "Vascular dementia often declines stepwise with focal neurologic signs."], ["Frontotemporal dementia", "Frontotemporal disease begins with behavior, executive, or language changes, often at a younger age."], ["Normal-pressure hydrocephalus", "NPH features gait dysfunction, urinary incontinence, and cognitive slowing with ventriculomegaly."]]),

  makeQuestion("upper-limb-fracture-nerves",
    "After a midshaft humeral fracture, a patient cannot extend the wrist or fingers and has sensory loss in the dorsal first web space. Elbow extension is largely preserved.",
    "Which nerve is injured?",
    [["Radial nerve in the spiral groove", "The radial nerve contacts the midshaft in the spiral groove; distal injury causes wrist drop while proximal triceps branches may be spared.", true], ["Axillary nerve", "Axillary injury follows surgical-neck fracture and causes weak shoulder abduction with lateral-shoulder numbness."], ["Ulnar nerve", "Ulnar injury affects finger abduction/adduction and sensation in the medial 1.5 digits."], ["Median nerve", "Median injury affects thenar function, lateral-digit sensation, and possibly the OK sign."], ["Musculocutaneous nerve", "Musculocutaneous injury weakens elbow flexion and causes lateral forearm sensory loss."]], "nerve-fractures"),

  makeQuestion("defense-mechanisms",
    "A resident angry after being criticized by an attending remains polite at work, then goes home and yells at a family member over a minor issue.",
    "Which defense mechanism is illustrated?",
    [["Displacement", "The emotion is redirected from a threatening target to a safer substitute.", true], ["Projection", "Projection attributes one's own unacceptable impulse to someone else."], ["Reaction formation", "Reaction formation transforms an impulse into exaggerated opposite behavior."], ["Sublimation", "Sublimation channels an impulse into a socially constructive activity."], ["Suppression", "Suppression is a conscious decision to postpone thinking about distressing material."]]),

  makeQuestion("psychosis-diagnosis",
    "A patient has hallucinations, delusions, and functional decline for 8 months. Several major depressive episodes occurred during the illness, but records document a 3-week period of psychosis when no mood symptoms were present. Mood episodes occupied most of the total course.",
    "Which diagnosis is most likely?",
    [["Schizoaffective disorder", "Independent psychosis for at least 2 weeks plus major mood episodes during most of the illness supports schizoaffective disorder.", true], ["Major depressive disorder with psychotic features", "In mood disorder with psychotic features, psychosis occurs only during mood episodes."], ["Schizophrenia", "Schizophrenia can include mood symptoms, but mood episodes are present for a minority rather than most of the total illness."], ["Schizophreniform disorder", "Schizophreniform lasts 1–6 months, shorter than this 8-month course."], ["Brief psychotic disorder", "Brief psychotic disorder lasts less than 1 month with full return to baseline."]]),

  makeQuestion("mood-disorders",
    "A patient has 5 days of elevated energy, decreased need for sleep, pressured speech, and increased goal-directed activity. The change is noticeable but causes no marked impairment, hospitalization, or psychosis. The patient also has prior major depressive episodes.",
    "Which diagnosis is most likely?",
    [["Bipolar II disorder", "A hypomanic episode lasting at least 4 days plus major depression and no history of mania defines bipolar II disorder.", true], ["Bipolar I disorder", "Bipolar I requires a manic episode with marked impairment, hospitalization, psychosis, or the usual 1-week duration."], ["Cyclothymic disorder", "Cyclothymia involves chronic fluctuating subthreshold symptoms rather than full major depressive episodes."], ["Major depressive disorder", "The presence of hypomania changes the diagnosis from unipolar major depression."], ["Schizoaffective disorder", "No psychosis independent of mood symptoms is described."]]),

  makeQuestion("lithium",
    "A patient stable on lithium starts hydrochlorothiazide and later develops coarse tremor, ataxia, vomiting, and confusion.",
    "Which mechanism most directly increased the lithium level?",
    [["Increased proximal sodium and lithium reabsorption after volume contraction", "Thiazide-associated sodium loss leads the proximal tubule to reclaim more sodium and lithium, reducing lithium clearance.", true], ["Induction of hepatic CYP metabolism", "Lithium is renally eliminated and is not cleared by hepatic CYP enzymes."], ["Blockade of distal lithium entry through ENaC", "ENaC blockade by amiloride can help lithium-induced nephrogenic DI and would not explain rising serum lithium."], ["Increased glomerular filtration", "Higher GFR would tend to increase rather than decrease lithium clearance."], ["Chelation of lithium in the intestinal lumen", "Thiazides do not chelate lithium; the interaction is renal."]]),

  makeQuestion("torch-infections",
    "A newborn has microcephaly, petechiae, sensorineural hearing loss, and periventricular intracranial calcifications.",
    "Which congenital infection is most likely?",
    [["Cytomegalovirus", "Congenital CMV classically causes periventricular calcifications, microcephaly, petechiae, and hearing loss.", true], ["Toxoplasmosis", "Toxoplasmosis more often causes diffuse intracranial calcifications, hydrocephalus, and chorioretinitis."], ["Rubella", "Rubella classically causes PDA, cataracts, and deafness rather than periventricular calcifications."], ["Herpes simplex virus", "Neonatal HSV often causes vesicular disease, encephalitis, or disseminated infection."], ["Syphilis", "Congenital syphilis causes snuffles, rash, hepatosplenomegaly, and later teeth/bone findings."]], "torch-map"),

  makeQuestion("child-development",
    "A 24-month-old child runs, walks up stairs with both feet on each step, and uses two-word phrases. The child plays beside but not cooperatively with peers.",
    "Which interpretation is most appropriate?",
    [["Development is appropriate for age", "Two-word phrases, parallel play, running, and two-feet-per-step stair climbing are 2-year anchors.", true], ["Expressive language delay", "Two-word combinations by age 2 are expected and are present."], ["Gross motor delay", "Running and the described stair pattern are appropriate at this age."], ["Autism spectrum disorder is established", "Parallel play is normal at age 2; diagnosis requires persistent social-communication deficits and restricted behavior."], ["Precocious cooperative play", "Cooperative play develops later; parallel play is the expected pattern here."]], "milestones"),

  makeQuestion("pcos-menopause",
    "A patient has irregular menses, hirsutism, obesity, and insulin resistance. Pregnancy, thyroid disease, hyperprolactinemia, and nonclassic CAH are excluded.",
    "Which long-term complication is most directly increased by the menstrual pattern?",
    [["Endometrial hyperplasia", "Chronic anovulation removes regular progesterone exposure and leaves the endometrium under prolonged estrogen stimulation.", true], ["Cervical squamous carcinoma", "Cervical cancer is driven mainly by persistent high-risk HPV, not anovulation."], ["Premature depletion of ovarian follicles", "PCOS has disordered follicular maturation, not the high-FSH follicle-depletion pattern of ovarian failure."], ["Vaginal atrophy from estrogen deficiency", "PCOS generally has ongoing estrogen exposure; low-estrogen atrophy is more typical of menopause."], ["Prolactinoma", "Hyperprolactinemia was excluded and is a differential diagnosis, not a consequence of PCOS."]]),

  makeQuestion("sex-development",
    "A phenotypic female adolescent has primary amenorrhea, normal breast development, sparse pubic hair, a blind-ending vagina, absent uterus, and intra-abdominal testes. Testosterone is in the male range.",
    "Which diagnosis is most likely?",
    [["Complete androgen insensitivity syndrome", "An XY patient with testes makes AMH, so the uterus is absent; androgen resistance produces female external phenotype and sparse body hair.", true], ["Müllerian agenesis", "Müllerian agenesis also lacks a uterus but occurs in XX patients with ovaries, normal female-range testosterone, and normal pubic hair."], ["5-alpha-reductase deficiency", "These XY patients often have Wolffian structures and virilize at puberty rather than having complete androgen resistance."], ["21-hydroxylase deficiency", "An XX patient with CAH retains a uterus because no testicular AMH is present."], ["Turner syndrome", "Turner syndrome causes streak ovaries, poor breast development, and a present uterus."]]),

  makeQuestion("adenomyosis-endometriosis",
    "A multiparous patient has progressively heavy, painful menses. Examination shows a symmetrically enlarged, globular, boggy, tender uterus.",
    "Which diagnosis is most likely?",
    [["Adenomyosis", "Endometrial glands within myometrium cause dysmenorrhea, heavy bleeding, and a diffusely boggy enlarged uterus.", true], ["Endometriosis", "Endometriosis causes ectopic implants, infertility, and nodularity or a fixed retroverted uterus rather than uniform boggy enlargement."], ["Leiomyoma", "Leiomyomas usually produce an irregular, firm enlarged uterus from discrete smooth-muscle masses."], ["Endometrial carcinoma", "Cancer can cause abnormal bleeding but does not classically produce this boggy tender uterine pattern."], ["Pelvic inflammatory disease", "PID causes cervical motion/adnexal tenderness and infection clues, not cyclic heavy bleeding with globular enlargement."]]),

  makeQuestion("scrotal-abnormalities",
    "An adolescent has sudden severe unilateral testicular pain, nausea, a high-riding horizontal testis, and an absent cremasteric reflex.",
    "Which next step is most appropriate?",
    [["Immediate surgical exploration and bilateral fixation", "The classic torsion presentation requires urgent detorsion and orchiopexy without delaying for imaging.", true], ["Scrotal ultrasound before any consultation", "Ultrasound is useful when the diagnosis is uncertain, but classic torsion should go directly to surgery."], ["Ceftriaxone and doxycycline", "This treats likely STI epididymitis, which is usually gradual with a preserved reflex."], ["Needle aspiration", "Aspiration is not treatment for torsion and risks injury."], ["Reassurance and outpatient follow-up", "Testicular salvage falls quickly; observation is unsafe."]]),

  makeQuestion("pulmonary-exam",
    "A patient with fever and productive cough has dullness to percussion, bronchial breath sounds, egophony, and increased tactile fremitus over the right lower lung.",
    "Which process best explains these findings?",
    [["Alveolar consolidation", "Fluid-filled consolidated lung transmits voice vibrations and bronchial sounds better while producing percussion dullness.", true], ["Pleural effusion", "Pleural fluid causes dullness but dampens fremitus and breath sounds."], ["Pneumothorax", "Pleural air causes hyperresonance with reduced fremitus and breath sounds."], ["Tension pneumothorax", "Tension physiology causes hyperresonance, absent sounds, instability, and tracheal shift away."], ["Obstructive atelectasis", "Atelectasis causes volume loss and tracheal pull toward the lesion, often with reduced rather than increased sound transmission."]], "pulmonary-exam-map"),

  makeQuestion("sarcoid-ild",
    "A young adult has dry cough, bilateral hilar adenopathy, uveitis, erythema nodosum, and hypercalcemia.",
    "Which cellular process most directly causes the hypercalcemia?",
    [["Macrophage expression of 1-alpha-hydroxylase", "Activated granuloma macrophages convert more vitamin D to calcitriol, increasing intestinal calcium absorption.", true], ["Tumor secretion of PTH-related peptide", "PTHrP is a humoral malignancy mechanism, classically squamous carcinoma."], ["Parathyroid adenoma secretion of PTH", "Primary hyperparathyroidism is possible generally, but this multisystem granulomatous pattern points to extrarenal calcitriol production."], ["Osteolysis by plasma-cell cytokines", "Myeloma causes lytic lesions, anemia, renal disease, and monoclonal protein rather than hilar adenopathy and uveitis."], ["Loss of calcitonin secretion", "Calcitonin has a minor role in adult calcium balance and does not explain sarcoid hypercalcemia."]]),

  makeQuestion("epidemiology-risk",
    "Investigators select 300 patients with pancreatic cancer and 300 without it, then compare prior smoking exposure between the groups.",
    "Which measure of association is most appropriate?",
    [["Odds ratio", "A case-control study begins with disease status and compares prior exposure, so the odds ratio is the appropriate association measure.", true], ["Relative risk", "Direct risk/incidence cannot generally be calculated because the numbers of cases and controls were selected by design."], ["Prevalence ratio", "Cross-sectional sampling at one time point is used for prevalence comparisons."], ["Hazard ratio only", "Hazard ratios require time-to-event follow-up; this retrospective case-control design does not provide that structure."], ["Number needed to treat", "NNT measures the absolute effect of an intervention and is not appropriate for this observational exposure study."]])
];
