// Each choice links to a corresponding zero-based scene in visual-reviews.js.
// A diagram key requests a hands-on model instead of the annotated tour scene.
window.lessonExplorers = {
  "u1-t01": {
    question: "What did each discovery actually prove?",
    action: "Change the evidence",
    recall: "Why can a microbe be present without explaining illness?",
    answer: "Healthy carriers show that presence and disease can come apart. Seeing an organism is the start of a causal argument.",
    options: [
      {"label":"A lens","index":0,"result":"Microbes exist","why":"Seeing tiny living things established their presence. It could not explain what made an animal ill."},
      {"label":"A curved flask","index":1,"result":"Air alone was insufficient","why":"Air entered, but the bend trapped dust. Clear broth challenged spontaneous generation."},
      {"label":"A healthy carrier","index":3,"result":"Presence alone is insufficient","why":"The same agent may occur in an apparently healthy animal. Koch’s question was whether it caused the disease."}
    ]
  },
  "u1-t02": {
    question: "How much does a bacterial name tell you?",
    action: "Read further into the name",
    recall: "What changes when you add a strain designation?",
    answer: "A strain designation narrows a species to a particular lineage. Two strains may share a species name but differ in properties.",
    options: [
      {"label":"Genus","index":0,"diagram":"name","result":"A whole group","why":"Escherichia includes several species. The capital letter marks the start of the genus."},
      {"label":"Species","index":1,"diagram":"name","result":"One species","why":"Adding the lower-case word coli narrows the group. Both words together name the species."},
      {"label":"Strain","index":3,"diagram":"name","result":"One lineage within it","why":"A strain label narrows the identity again. Two E. coli strains can have different properties."}
    ]
  },
  "u1-t03": {
    question: "Why can a bigger image still be blurry?",
    action: "Move both controls independently",
    recall: "How would you explain a large blur and a smaller, sharper image?",
    answer: "Magnification changes how large a spot looks. Resolution determines whether two close spots can be seen separately.",
    options: [
      {"label":"Magnification","index":0,"diagram":"optics","result":"Size changes","why":"Enlarging a blur increases its size without recovering missing detail."},
      {"label":"Resolution","index":1,"diagram":"optics","result":"Detail changes","why":"Two close points become distinguishable when the image can resolve the gap."}
    ]
  },
  "u1-t04": {
    question: "What becomes visible when the colour changes?",
    action: "Switch the source of contrast",
    recall: "What can a differential stain tell you that a simple stain cannot?",
    answer: "A simple stain shows outlines. A differential stain also separates groups according to a property such as cell envelope structure.",
    options: [
      {"label":"Cell body","index":0,"result":"Shape and grouping","why":"Colour inside the cells makes their outlines stand out. The shape alone does not tell you the Gram reaction."},
      {"label":"Envelope","index":1,"diagram":"gram","result":"Two colour groups","why":"Typical Gram-positive walls retain the purple complex. Gram-negative cells take the pink counterstain."},
      {"label":"Background","index":3,"result":"A clear silhouette","why":"Colour around the cell defines its edge. A halo outside the cell differs from a body inside it."}
    ]
  },
  "u1-t05": {
    question: "What does each layer of a bacterium do?",
    action: "Peel back the cell",
    recall: "Which part supports shape and which part carries the instructions?",
    answer: "Peptidoglycan supports shape. DNA in the nucleoid carries instructions. The capsule, when present, lies outside the wall.",
    options: [
      {"label":"Outer coat","index":0,"diagram":"cut","result":"A barrier to engulfment","why":"A capsule surrounds the wall and can make it harder for a host cell to engulf the bacterium."},
      {"label":"Wall","index":1,"diagram":"cut","result":"Mechanical support","why":"The peptidoglycan mesh resists outward pressure. The membrane underneath regulates passage of substances."},
      {"label":"Interior","index":2,"diagram":"cut","result":"Instructions and protein production","why":"DNA occupies the nucleoid. Ribosomes use messages copied from DNA to build proteins."}
    ]
  },
  "u1-t06": {
    question: "Can a flat line hide a busy population?",
    action: "Drag through the four phases",
    recall: "Why can two flat stretches have different meanings?",
    answer: "In lag, cells are adjusting before rapid division. On the plateau, divisions can balance deaths. Both give little net change.",
    options: [
      {"label":"Lag","index":1,"diagram":"growth","result":"Cells adjust","why":"The count stays nearly flat while cells adjust their metabolism. A flat line alone cannot tell you why."},
      {"label":"Log","index":2,"diagram":"growth","result":"Divisions outpace losses","why":"Repeated doubling gives a straight climb on a logarithmic scale. The slope is the clue."},
      {"label":"Plateau","index":3,"diagram":"growth","result":"Gains balance losses","why":"Divisions can continue even though the total stays level. Compare this with the first flat stretch."},
      {"label":"Decline","index":4,"diagram":"growth","result":"Losses exceed divisions","why":"The count of viable cells falls. The curve tracks living cells, not the total material present."}
    ]
  },
  "u1-t07": {
    question: "Can a normal resident become a problem?",
    action: "Change where the microbe is",
    recall: "Why does the anatomical site matter as much as the name?",
    answer: "A microbe that belongs on a surface can cause inflammation beyond that surface. Location changes the meaning of its presence.",
    options: [
      {"label":"Gut surface","index":0,"diagram":"barrier","result":"Competition helps the host","why":"Resident microbes occupy attachment sites and use nutrients, leaving fewer opportunities for newcomers."},
      {"label":"Beyond the lining","index":2,"diagram":"barrier","result":"A new site changes the risk","why":"A resident that reaches deeper tissue may cause inflammation. Location changes the meaning of the finding."},
      {"label":"Dead material","index":3,"result":"Nutrients return to the environment","why":"A saprophyte uses dead organic material. It is described by what it feeds on."}
    ]
  },
  "u1-t08": {
    question: "What connects two infected animals?",
    action: "Change the link between hosts",
    recall: "How could animals be connected without ever meeting?",
    answer: "A shared object can link two animals at different times. A parent and offspring are linked across generations.",
    options: [
      {"label":"Contact","index":1,"result":"Direct transmission","why":"The animals themselves provide the contact. No shared object is needed to explain the link."},
      {"label":"Shared object","index":2,"result":"Indirect transmission","why":"An object can connect animals separated in time. That object is called a fomite."},
      {"label":"Parent to young","index":3,"result":"Vertical transmission","why":"The link crosses generations. This classification describes who passes infection to whom."}
    ]
  },
  "u1-t09": {
    question: "Why are attachment and injury different ideas?",
    action: "Follow the interaction",
    recall: "How does remaining on a surface differ from causing harm?",
    answer: "Attachment explains why a cell stays. Injury explains why the host loses function. One does not automatically imply the other.",
    options: [
      {"label":"Attachment","index":0,"result":"A microbe stays on a surface","why":"Adhesion explains persistence at a site. It does not by itself establish tissue injury."},
      {"label":"Evasion","index":1,"result":"Host clearance is harder","why":"A capsule can hinder engulfment. The effect is on a defence mechanism."},
      {"label":"Damage","index":3,"result":"Tissue function changes","why":"Injury is what the host experiences. Pathogenicity describes capacity for disease and virulence its degree."}
    ]
  },
  "u1-t10": {
    question: "What exactly is travelling in the blood?",
    action: "Change the finding",
    recall: "Why can a local infection have effects far away?",
    answer: "A toxin can circulate while bacteria remain at a local site. The location of the effect can differ from the location of the bacteria.",
    options: [
      {"label":"Bacteria","index":0,"result":"Bacteraemia","why":"Viable bacteria may circulate briefly. Their presence alone does not establish sepsis."},
      {"label":"Toxins","index":2,"result":"Toxaemia","why":"A toxin can have an effect far from its source while the bacteria remain local."},
      {"label":"Systemic illness","index":1,"result":"The host response matters","why":"Septicaemia is an older term for systemic illness associated with bloodstream infection. Sepsis can occur even without detectable bacteria in blood."}
    ]
  },
  "u1-t11": {
    question: "What distinguishes the three routes of DNA transfer?",
    action: "Change the carrier",
    recall: "Can you name the routes by their carriers alone?",
    answer: "Free DNA means transformation, a phage means transduction and direct cell contact means conjugation.",
    options: [
      {"label":"Free DNA","index":1,"result":"Transformation","why":"The defining clue is DNA outside a cell. Mutation differs because the change arises within an existing sequence."},
      {"label":"Phage","index":2,"result":"Transduction","why":"A bacterial virus carries genetic material. The carrier differentiates this route from free DNA."},
      {"label":"Cell contact","index":3,"result":"Conjugation","why":"The connection between donor and recipient defines the route. A plasmid is genetic material, not the name of the route."}
    ]
  },
  "u1-t12": {
    question: "Why might a drug fail to reach its target?",
    action: "Compare the explanation",
    recall: "What is changing in each case, the drug, the target or the amount?",
    answer: "Inactivation changes the drug, altered binding changes the target, and reduced entry or increased efflux lowers the amount inside.",
    options: [
      {"label":"Drug changed","index":0,"result":"The molecule loses activity","why":"An enzyme can alter the drug itself. A target can still be present even when the drug no longer works."},
      {"label":"Target changed","index":1,"result":"Binding weakens","why":"A change at the binding site reduces the fit. The drug molecule may be intact."},
      {"label":"Less inside","index":2,"result":"Exposure falls","why":"Reduced entry and increased removal are distinct explanations for a low concentration inside a cell."}
    ]
  },
  "u1-t13": {
    question: "Why do staphylococci look like grapes?",
    action: "Change the scale",
    recall: "Which feature explains the purple colour and which explains the bunch?",
    answer: "The thick Gram-positive wall explains the purple reaction. Division in several planes explains the grape-like groups.",
    options: [
      {"label":"One cell","index":1,"result":"A round Gram-positive cell","why":"A thick wall helps explain the purple reaction. It does not explain the bunch shape."},
      {"label":"Many cells","index":0,"result":"Irregular clusters","why":"Division in several planes and incomplete separation leave an irregular group of spheres."},
      {"label":"Whole animal","index":3,"result":"An udder infection","why":"S. aureus is associated with contagious mastitis. Other bacteria also cause mastitis, so clinical signs cannot identify the species."}
    ]
  },
  "u1-t14": {
    question: "What can a chain of cocci leave unanswered?",
    action: "Change the host and site",
    recall: "Why is a chain shape insufficient to predict the disease?",
    answer: "Chains tell you how cells are arranged. Host, tissue and antigen group help explain which disease association fits.",
    options: [
      {"label":"Cow’s udder","index":1,"result":"Contagious mastitis","why":"Group B S. agalactiae is associated with mammary infection. The group letter describes a wall antigen."},
      {"label":"Horse’s throat","index":2,"result":"Strangles","why":"S. equi subsp. equi affects the upper airway and regional lymph nodes. Swelling there helps explain difficulty swallowing."},
      {"label":"Intestine","index":3,"result":"A normal habitat","why":"Enterococci can occur in pairs or short chains. An intestinal resident may cause disease at another site."}
    ]
  },
  "u1-t15": {
    question: "Where has the abscess formed?",
    action: "Switch the patient",
    recall: "How do the host and site separate three pus-forming diseases?",
    answer: "Layered nodes in sheep suggest caseous lymphadenitis. Summer mastitis involves the cow’s udder. Foal abscesses often involve lungs.",
    options: [
      {"label":"Sheep","index":0,"diagram":"node","result":"Layered lymph node","why":"Repeated layers of caseous material give caseous lymphadenitis its onion-like appearance. Link it with C. pseudotuberculosis."},
      {"label":"Dairy cow","index":2,"result":"Pus in the udder","why":"Trueperella pyogenes is associated with summer mastitis. The same tendency to form pus can affect other tissues."},
      {"label":"Foal","index":3,"diagram":"lung","result":"Lung abscesses","why":"Rhodococcus equi is associated with pneumonia in young foals. Pockets of inflammation reduce functioning lung tissue."}
    ]
  },
  "u1-t16": {
    question: "Why might one animal circle and another go lame?",
    action: "Choose the affected tissue",
    recall: "Which organ connects the lesion with each sign?",
    answer: "An asymmetric brainstem lesion can explain circling. Skin vessel injury can explain diamond lesions, and inflamed joints can explain lameness.",
    options: [
      {"label":"Brainstem","index":0,"result":"Circling in a ruminant","why":"Listerial inflammation can affect one side of the brainstem more than the other. This helps explain uneven facial signs."},
      {"label":"Skin vessels","index":2,"result":"Diamond-shaped lesions in a pig","why":"In acute erysipelas, vascular injury can interrupt blood supply to patches of skin."},
      {"label":"Joints or valves","index":3,"result":"Lameness or heart disease","why":"Persistent inflammation in chronic erysipelas can affect joints and heart valves."}
    ]
  },
  "u1-t17": {
    question: "How can one cell persist without multiplying?",
    action: "Follow a Bacillus cell",
    recall: "Why does making an endospore not double the population?",
    answer: "One cell produces one dormant spore. That spore can return to one vegetative cell, unlike division into two daughters.",
    options: [
      {"label":"Vegetative rod","index":0,"result":"An active cell","why":"A rod describes the shape. Bacillus species are typically Gram-positive and some can form endospores."},
      {"label":"Spore inside","index":2,"result":"One protected body","why":"The dormant structure develops inside a mother cell. This is survival, not division into two daughters."},
      {"label":"Herd","index":3,"result":"A separate disease question","why":"B. anthracis causes anthrax. A shared bacterial shape does not mean that every member of the genus causes anthrax."}
    ]
  },
  "u1-t18": {
    question: "Why might a cow keep eating yet lose weight?",
    action: "Change the disease site",
    recall: "How does the site explain the difference between wasting and respiratory disease?",
    answer: "Intestinal damage reduces absorption even when intake continues. Lung damage reduces the functioning area for gas exchange.",
    options: [
      {"label":"Intestine","index":2,"diagram":"villi","result":"Less absorption","why":"In Johne’s disease, chronic intestinal inflammation impairs absorption. Enough food may enter the gut while too little reaches the body."},
      {"label":"Lungs","index":1,"diagram":"lung","result":"Granulomas in lung tissue","why":"Bovine tuberculosis often involves lungs and draining lymph nodes. A granuloma is a pattern of inflammation, not proof of one cause."},
      {"label":"Bird organs","index":3,"result":"A different host pattern","why":"Avian tuberculosis can involve liver, spleen and intestine. The waxy envelope is a shared feature across these mycobacteria."}
    ]
  },
  "u1-t19": {
    question: "How can nerve disorders produce opposite muscle signs?",
    action: "Change the affected function",
    recall: "How do excess contraction, failed activation and muscle injury differ?",
    answer: "Tetanus removes restraint on contraction. Botulism impairs activation. Blackleg damages the muscle tissue itself.",
    options: [
      {"label":"Tetanus","index":1,"diagram":"tone","result":"Rigid spasms","why":"Loss of normal inhibition leaves muscles contracting excessively. The problem is too much sustained activity."},
      {"label":"Botulism","index":4,"diagram":"tone","result":"Flaccid weakness","why":"The muscle fails to receive its normal activating signal. Less contraction produces weakness rather than stiffness."},
      {"label":"Blackleg","index":2,"diagram":"tone","result":"Damaged muscle","why":"Blackleg injures muscle tissue itself. Enterotoxaemia is a different pattern in which toxins originate in the gut."}
    ]
  },
  "u1-t20": {
    question: "A cow has a swollen jaw. Is the bone involved?",
    action: "Compare lesion sites",
    recall: "Why does a branching outline leave several possibilities?",
    answer: "Branching describes appearance. Several bacterial genera can branch, and their tissue associations differ. Bone and soft tissue are distinct clues.",
    options: [
      {"label":"Jawbone","index":1,"result":"Lumpy jaw","why":"Actinomyces bovis causes chronic bony inflammation. This differs from wooden tongue, which involves soft tissue."},
      {"label":"Lung","index":2,"result":"Branching filaments","why":"Nocardia may cause pulmonary disease. Partial acid-fastness helps distinguish it from other branching bacteria."},
      {"label":"Skin","index":3,"result":"Crusted lesions","why":"Dermatophilus forms rows of coccoid cells. A branching appearance does not by itself make an organism a fungus."}
    ]
  },
  "u1-t21": {
    question: "What changes when an enteric rod is found elsewhere?",
    action: "Change the context",
    recall: "Why can the same species name occur in health and disease?",
    answer: "Strains have different properties, and location matters. A gut resident and an organism in an inflamed udder have different significance.",
    options: [
      {"label":"Normal gut","index":1,"result":"A resident population","why":"Many E. coli strains live in the large intestine without causing illness."},
      {"label":"Neonatal gut","index":2,"diagram":"villi","result":"Water moves into the lumen","why":"Enterotoxigenic E. coli disturbs fluid balance. Secretion can cause watery diarrhoea without first destroying villi."},
      {"label":"Udder","index":4,"result":"Environmental mastitis","why":"Both E. coli and Klebsiella may cause udder inflammation. The site changes the significance of the finding."}
    ]
  },
  "u1-t22": {
    question: "How can enteric relatives cause different syndromes?",
    action: "Choose the clinical link",
    recall: "What connects Proteus to stones rather than diarrhoea?",
    answer: "Urea breakdown can raise urinary pH. The alkaline environment favours precipitation of minerals such as struvite.",
    options: [
      {"label":"Salmonella","index":0,"result":"Enteric or systemic disease","why":"Some lineages have strong host associations. A genus name alone does not tell you whether disease stays in the bowel."},
      {"label":"Yersinia","index":2,"result":"A vector connection","why":"Y. pestis is associated with rodents and fleas. Other Yersinia species can cause intestinal disease."},
      {"label":"Proteus","index":3,"result":"Urinary calculi","why":"Urea breakdown can raise urinary pH and favour struvite formation. The chemistry helps explain the site."}
    ]
  },
  "u1-t23": {
    question: "Which host and tissue make the association memorable?",
    action: "Switch the patient",
    recall: "Which two very different sites can involve Pseudomonas?",
    answer: "An inflamed dog’s ear and wet, damaged sheep fleece can both involve P. aeruginosa.",
    options: [
      {"label":"Dog’s ear","index":0,"result":"Persistent otitis","why":"Pseudomonas aeruginosa can persist in an inflamed ear. A biofilm can contribute to persistence."},
      {"label":"Sheep’s fleece","index":1,"result":"Dermatitis and fleece damage","why":"Prolonged wetting predisposes sheep to fleece rot. The same species can be associated with this different site."},
      {"label":"Equid","index":2,"result":"Glanders","why":"Burkholderia mallei is associated with airway and skin lesions in equids. B. pseudomallei instead causes melioidosis."}
    ]
  },
  "u1-t24": {
    question: "Why is respiratory disease alone a poor discriminator?",
    action: "Switch the pattern",
    recall: "Which two syndromes share an organism across hosts?",
    answer: "Haemorrhagic septicaemia in cattle or buffaloes and fowl cholera in birds both involve P. multocida.",
    options: [
      {"label":"Buffalo or cow","index":0,"result":"Haemorrhagic septicaemia","why":"Systemic P. multocida infection can cause marked throat swelling. The process extends beyond the airways."},
      {"label":"Poultry","index":1,"result":"Fowl cholera","why":"P. multocida also causes systemic disease in birds. Different hosts can give the same species a different disease name."},
      {"label":"Bovine lung","index":3,"diagram":"lung","result":"Shipping fever","why":"Mannheimia haemolytica is important in the bovine respiratory disease complex. Lung inflammation compromises gas exchange."}
    ]
  },
  "u1-t25": {
    question: "What does the affected tissue tell you?",
    action: "Switch the lesion",
    recall: "How do the words pleuro and poly explain the difference?",
    answer: "Pleuropneumonia involves lung and pleura. Polyserositis means several serosal surfaces are inflamed.",
    options: [
      {"label":"Hard tongue","index":0,"result":"Soft tissue inflammation","why":"A. lignieresii produces wooden tongue. The tongue can feel firm even though the lesion is not in bone."},
      {"label":"Pig’s chest","index":1,"diagram":"lung","result":"Pleuropneumonia","why":"A. pleuropneumoniae affects both the lung and the membrane covering it. Both are named in the syndrome."},
      {"label":"Several surfaces","index":2,"result":"Polyserositis","why":"Glässer’s disease can affect multiple serosal surfaces. The distribution is wider than a single pleural lesion."}
    ]
  },
  "u1-t26": {
    question: "How does changing the host change the Brucella association?",
    action: "Select a usual host",
    recall: "Why does reproductive loss alone fail to identify a Brucella species?",
    answer: "Pregnancy loss is shared across species and has many possible causes. Host preference helps narrow the association without proving it.",
    options: [
      {"label":"Cattle","index":0,"result":"B. abortus","why":"Pregnancy loss is a classic association in cattle. Host preference is a clue, not an absolute species barrier."},
      {"label":"Sheep or goats","index":1,"result":"B. melitensis","why":"Small ruminants are important hosts. The zoonotic connection links herd health with human health."},
      {"label":"Pigs","index":2,"result":"B. suis","why":"Reproductive disease can affect both sexes. A history of abortion alone is therefore incomplete."},
      {"label":"Dogs","index":3,"result":"B. canis","why":"Male reproductive inflammation and pregnancy loss can both occur in dogs."}
    ]
  },
  "u1-t27": {
    question: "How much can a curved outline tell you?",
    action: "Switch the clue",
    recall: "Which extra clue separates intestinal and reproductive disease?",
    answer: "C. jejuni is associated with enteritis. Repeat breeding in cattle points toward a reproductive problem such as genital campylobacteriosis.",
    options: [
      {"label":"Single bend","index":0,"result":"Comma-like Vibrio","why":"The outline suggests a shape group. Many vibrios are associated with aquatic environments."},
      {"label":"Curved pair","index":1,"result":"Gull-wing appearance","why":"Paired Campylobacter rods can give this outline. C. jejuni is linked to enteritis."},
      {"label":"Repeat breeding","index":3,"result":"An early pregnancy problem","why":"Genital C. fetus subsp. venerealis infection can disrupt early pregnancy, which may appear as repeat breeding."}
    ]
  },
  "u1-t28": {
    question: "Why does one surface cause cough and another cause tearing?",
    action: "Change the surface",
    recall: "How does the damaged surface predict the sign?",
    answer: "Impaired airway clearance contributes to cough. Injury to a sensitive cornea causes pain and tearing.",
    options: [
      {"label":"Dog airway","index":0,"result":"Cough","why":"Bordetella bronchiseptica affects the ciliated lining. Impaired clearance contributes to respiratory signs."},
      {"label":"Pig nose","index":1,"result":"Turbinate changes","why":"B. bronchiseptica can contribute to nonprogressive atrophic rhinitis. Changes are in nasal structures."},
      {"label":"Bovine cornea","index":3,"result":"Pain and tearing","why":"Moraxella bovis affects the cornea. A painful ulcer explains why the eye waters."}
    ]
  },
  "u1-t29": {
    question: "Why are two cases of footrot not interchangeable?",
    action: "Change species or site",
    recall: "What changes when you move from hoof horn to the tissue between claws?",
    answer: "Ovine footrot can undermine the horn. Bovine footrot involves soft tissue between the claws. The shared word hides different lesions.",
    options: [
      {"label":"Sheep’s hoof","index":2,"result":"Horn separates","why":"Dichelobacter nodosus is linked to contagious ovine footrot. Separation of hoof horn helps explain severe lameness."},
      {"label":"Cattle’s foot","index":4,"result":"Soft tissue inflammation","why":"Bovine footrot involves interdigital soft tissues. Fusobacterium necrophorum can contribute."},
      {"label":"Cattle’s liver","index":3,"result":"An abscess away from the foot","why":"F. necrophorum also contributes to liver abscesses following damage to the rumen lining."}
    ]
  },
  "u1-t30": {
    question: "What differs when the spiral shape stays the same?",
    action: "Choose the system",
    recall: "What can the tissue tell you that the spiral shape cannot?",
    answer: "The spiral outline is shared. Renal carriage, joint inflammation and large-bowel injury explain different clinical patterns.",
    options: [
      {"label":"Kidneys","index":1,"result":"Renal carriage","why":"Leptospira can persist in renal tissue. This explains the association with urinary shedding."},
      {"label":"Joints","index":2,"result":"Shifting lameness","why":"Joint inflammation can change which limb appears most painful in dogs with Lyme disease."},
      {"label":"Colon","index":3,"result":"Mucus and blood","why":"Brachyspira hyodysenteriae injures the large bowel. Colonic inflammation helps explain the nature of the diarrhoea."}
    ]
  },
  "u1-t31": {
    question: "Why does one missing structure explain two clues?",
    action: "Compare cell envelopes",
    recall: "Why do shape and drug response change together?",
    answer: "Mycoplasmas lack a rigid peptidoglycan wall. Their outline can vary and drugs targeting wall synthesis lack their usual target.",
    options: [
      {"label":"Rigid wall","index":1,"diagram":"wall","result":"Shape support and a drug target","why":"Peptidoglycan supports the cell. Beta-lactam activity depends on a process that builds this wall."},
      {"label":"No wall","index":0,"diagram":"wall","result":"Variable outline and no usual target","why":"Mycoplasmas lack peptidoglycan. Both their variable shape and intrinsic beta-lactam resistance follow from this absence."}
    ]
  },
  "u1-t32": {
    question: "Which cell is affected and what does the animal lose?",
    action: "Choose the cell",
    recall: "Why does red-cell loss give a different pattern from vessel injury?",
    answer: "Fewer red cells reduce oxygen carriage. Injury to the vessel lining alters vascular integrity and can affect many organs.",
    options: [
      {"label":"Red cell","index":0,"result":"Oxygen-carrying capacity","why":"Loss of affected red cells in bovine anaplasmosis helps explain anaemia. Breakdown products contribute to jaundice."},
      {"label":"Monocyte","index":1,"result":"An intracellular cluster","why":"E. canis can form morulae within canine monocytes. These are distinct from the cell’s own nucleus."},
      {"label":"Vessel lining","index":2,"result":"Vascular integrity","why":"Injury to endothelial cells can affect vessels in many organs. This helps explain widespread signs in spotted fevers."}
    ]
  },
  "u1-t33": {
    question: "How can the same bacterium have two different jobs?",
    action: "Change the developmental form",
    recall: "Which form travels, which divides and which structure houses them?",
    answer: "The compact elementary body travels. The larger reticulate body divides. An inclusion is the compartment housing the cycle.",
    options: [
      {"label":"Between cells","index":0,"result":"Compact elementary body","why":"This form is adapted to travel between host cells. The compact dots represent infectious bodies."},
      {"label":"Inside a cell","index":1,"result":"Larger reticulate body","why":"Division takes place in the larger form. The increase in number occurs inside a host cell."},
      {"label":"Both forms","index":2,"result":"Shared compartment","why":"An inclusion is the membrane-bound space in which the forms occur. It is not a third developmental stage."}
    ]
  },
  "u1-t34": {
    question: "Does crossing a border mean a disease is new?",
    action: "Change the pattern",
    recall: "Can a familiar disease be both re-emerging and transboundary?",
    answer: "Yes. Re-emergence describes a return after decline. Transboundary spread describes geography. Both can happen together.",
    options: [
      {"label":"First increase","index":0,"result":"Emergence","why":"New recognition or an increase in a population can indicate emergence. Geography alone does not define it."},
      {"label":"Return after decline","index":1,"result":"Re-emergence","why":"An earlier decline followed by renewed occurrence distinguishes this pattern."},
      {"label":"Border crossing","index":2,"result":"Transboundary spread","why":"A disease can cross borders even when it is familiar on both sides. Time and geography answer different questions."}
    ]
  },
  "u5-t01": {
    question: "Why does a virus need a living cell?",
    action: "Look at what is present",
    recall: "Which component carries instructions and which reads them?",
    answer: "The genome carries instructions. Ribosomes in a living cell translate messenger RNA into protein.",
    options: [
      {"label":"Genome","index":0,"result":"A set of instructions","why":"Tobacco mosaic virus packages RNA in a helical protein coat. The instructions alone cannot make proteins."},
      {"label":"Virion","index":2,"result":"A package for travel","why":"A protein shell protects the genome outside a cell. It does not replace the machinery needed for translation."},
      {"label":"Host cell","index":3,"result":"A source of ribosomes","why":"Host ribosomes translate viral messages into proteins. This dependence explains why an intact particle cannot multiply independently."}
    ]
  },
  "u5-t02": {
    question: "Can a virus be helical and enveloped at the same time?",
    action: "Change the layer in view",
    recall: "Which word describes symmetry and which describes a covering?",
    answer: "Helical and icosahedral describe nucleocapsid architecture. Enveloped describes a separate covering. A virus can have both a helix and an envelope.",
    options: [
      {"label":"Helix","index":1,"result":"The protein follows a spiral","why":"Helical describes the arrangement of protein around nucleic acid. It does not describe the outermost surface."},
      {"label":"Icosahedron","index":2,"result":"Twenty triangular faces","why":"The capsid forms a closed shell. Five triangular faces meet at each vertex."},
      {"label":"Complex","index":3,"result":"A more elaborate core","why":"Poxviruses have a complex core and additional structures. Their architecture differs from a simple helix or regular shell."},
      {"label":"Envelope","index":4,"result":"A separate outer covering","why":"An envelope can surround different nucleocapsid shapes. Rabies virus has an envelope and a helical nucleocapsid."}
    ]
  },
  "u5-t03": {
    question: "Why can one virus have several correct descriptions?",
    action: "Change the question",
    recall: "Why can’t a photograph alone tell you the Baltimore group?",
    answer: "An image can show external shape but cannot show the route from a genome to messenger RNA. That route defines the Baltimore group.",
    options: [
      {"label":"What is it called?","index":0,"result":"ICTV taxonomy","why":"A family contains genera, and a genus contains species. This describes the naming hierarchy."},
      {"label":"How is mRNA obtained?","index":1,"result":"Baltimore group","why":"Cells read messenger RNA. This classification asks how each genome type gives rise to that message."},
      {"label":"What does it look like?","index":3,"result":"Particle architecture","why":"Capsid shape and an outer envelope are physical features. Two similar silhouettes can enclose different genome types."}
    ]
  },
  "u5-t04": {
    question: "Why does one virus enter but many can leave?",
    action: "Slide through one cell’s story",
    recall: "How is assembly different from a bacterial cell dividing?",
    answer: "A bacterium divides into daughter cells. Viral genomes and proteins are made separately and assembled into new particles.",
    options: [
      {"label":"Entry","index":0,"diagram":"cycle","result":"One complete particle","why":"The shell protects the genome during travel. The instructions must then become accessible inside the cell."},
      {"label":"Uncoating","index":1,"diagram":"cycle","result":"The genome is exposed","why":"The incoming shell does not grow into a larger virus. The cell now has access to the instructions."},
      {"label":"Assembly","index":3,"diagram":"cycle","result":"Many sets of parts","why":"Genome copies and proteins are made separately. Packaging those parts gives rise to new particles."},
      {"label":"Release","index":4,"diagram":"cycle","result":"Several complete particles","why":"New virions leave the cell. This simplified example illustrates the outcome, not a universal exit route."}
    ]
  },
  "u5-t05": {
    question: "What actually changes when viruses interact?",
    action: "Track the coloured material",
    recall: "Which change can leave the genome untouched?",
    answer: "Phenotypic mixing can change external proteins temporarily without changing the packaged genome. Reassortment changes whole segments.",
    options: [
      {"label":"Sequence","index":0,"result":"Part of one molecule","why":"A stretch of sequence changes origin. The result is a continuous molecule containing material from different sources."},
      {"label":"Segments","index":1,"result":"Whole pieces change groups","why":"A segmented genome is like a set of separate pages. In reassortment, entire pages move together."},
      {"label":"Coat","index":2,"result":"Appearance changes temporarily","why":"External proteins can differ while the genetic instructions remain unchanged. The new covering need not be inherited."}
    ]
  },
  "u5-t06": {
    question: "Does a larger cell mean there are more cells?",
    action: "Change the visible effect",
    recall: "What would you count to distinguish a syncytium from an inclusion?",
    answer: "Count boundaries as well as nuclei. Several nuclei inside one boundary suggest fusion. A local deposit within one cell is an inclusion.",
    options: [
      {"label":"Fusion","index":2,"result":"Several nuclei, one boundary","why":"Cell membranes join. What looks like one enormous cell is a shared cytoplasm containing several nuclei."},
      {"label":"Inclusion","index":3,"result":"A collection inside one cell","why":"Material accumulates in a compartment. This is different from the joining of neighbouring cells."},
      {"label":"Lysis","index":1,"result":"The boundary is lost","why":"The membrane breaks and cell contents disperse. Some infections produce no obvious visible injury at all."}
    ]
  },
  "u5-t07": {
    question: "Why might illness return after signs disappear?",
    action: "Change the time or consequence",
    recall: "How is absence of signs different from absence of a viral genome?",
    answer: "An animal can recover clinically while a latent genome remains in its cells. Later reactivation can bring disease back.",
    options: [
      {"label":"Tissue preference","index":1,"result":"Some cells are suitable hosts","why":"Cell properties influence where infection can occur. This preference is called tropism."},
      {"label":"Quiet period","index":2,"result":"A genome remains","why":"In latency, the viral genome persists with limited expression. Signs can disappear without complete loss of the genome."},
      {"label":"Inflammation","index":4,"result":"The response can injure tissue","why":"Damage can also come from immune activity. Visible injury and the amount of virus need not follow the same course."}
    ]
  },
  "u5-t08": {
    question: "What disappears as you move from a host to a cell layer?",
    action: "Change the scale",
    recall: "Which question requires the context of an intact animal?",
    answer: "Effects involving circulation, immunity and distant organs need whole-animal context. A cell layer shows local cellular changes.",
    options: [
      {"label":"Animal","index":0,"result":"Whole-body effects","why":"Circulation and immunity connect distant tissues. A change in one organ can influence others."},
      {"label":"Embryo","index":1,"result":"Different developing tissues","why":"Membranes, fluid and embryonic tissue occupy distinct spaces. A fluid compartment is not a tissue."},
      {"label":"Cell layer","index":3,"result":"Individual boundaries become clear","why":"Cell shape is easy to see. A sheet of cells cannot reproduce an animal’s whole-body response."}
    ]
  },
  "u5-t09": {
    question: "Why might a recovered chick still have weak defences?",
    action: "Trace the missing link",
    recall: "How do you get from bursal damage to reduced antibody responses?",
    answer: "The bursa supports developing B cells. Injury removes part of that population, leaving fewer cells able to support antibody responses.",
    options: [
      {"label":"Bursa","index":1,"result":"B cells develop here","why":"The bursa of Fabricius is a lymphoid organ in young birds. Its function explains the consequence of injury."},
      {"label":"B-cell loss","index":2,"result":"Fewer developing B cells","why":"Damage removes cells that would normally contribute to the antibody-producing population."},
      {"label":"After recovery","index":3,"result":"Responses may stay weak","why":"Visible illness can subside before the immune system recovers. Fewer functional B cells can mean weaker antibody responses."}
    ]
  },
  "u5-t10": {
    question: "Why can related viruses cause swelling in one host and diarrhoea in another?",
    action: "Change the tissue",
    recall: "Which two patterns share leakage and which involves lost absorption?",
    answer: "Bluetongue and African horse sickness can involve vascular leakage. Rotavirus damages villi and reduces intestinal absorption.",
    options: [
      {"label":"Sheep vessels","index":1,"diagram":"leak","result":"Fluid leaves vessels","why":"Vascular injury in bluetongue can cause swelling and oral lesions. The site of leakage matters."},
      {"label":"Horse lungs","index":2,"diagram":"lung","result":"Fluid compromises breathing","why":"In African horse sickness, pulmonary oedema can interfere with gas exchange."},
      {"label":"Calf intestine","index":4,"diagram":"villi","result":"Less water is absorbed","why":"Rotavirus injures mature villus cells. Reduced absorptive surface helps explain neonatal diarrhoea."}
    ]
  },
  "u5-t11": {
    question: "Why can Newcastle disease look like three different illnesses?",
    action: "Follow the organ involved",
    recall: "Why are the three patterns not three fixed stages?",
    answer: "Respiratory, intestinal and neurological signs reflect the tissues involved. Several can occur together and need not appear in order.",
    options: [
      {"label":"Airways","index":1,"result":"Gasping or coughing","why":"Airway inflammation makes breathing difficult. A respiratory sign does not exclude disease elsewhere."},
      {"label":"Intestine","index":2,"result":"Intestinal injury","why":"Severe visceral disease can affect lymphoid tissue associated with the digestive tract."},
      {"label":"Nerves","index":3,"result":"Abnormal posture","why":"Disturbed nervous control can twist the neck or impair movement. Several patterns can occur together."}
    ]
  },
  "u5-t12": {
    question: "What links a goat with mouth lesions and a dog with muscle twitches?",
    action: "Change the patient",
    recall: "What shared effect could explain a second illness?",
    answer: "Morbilliviruses can deplete lymphocytes. The loss of immune defences makes secondary infections more likely.",
    options: [
      {"label":"Goat","index":1,"result":"PPR can affect several surfaces","why":"Oral erosions, respiratory signs and diarrhoea reflect involvement of more than one system."},
      {"label":"Dog","index":2,"result":"Distemper can outlast the cough","why":"Nervous system injury can leave rhythmic jerking even after respiratory signs improve."},
      {"label":"Shared effect","index":3,"result":"Loss of immune cells","why":"Both morbilliviruses can deplete lymphocytes. Secondary infections become more likely when defences weaken."}
    ]
  },
  "u5-t13": {
    question: "What does the bullet outline tell you, and what can’t it tell you?",
    action: "Move from family to illness",
    recall: "Why does a family name not predict the main organ affected?",
    answer: "Virus family describes shared properties of the agent. The affected tissues and their functions help explain the clinical syndrome.",
    options: [
      {"label":"Particle","index":0,"result":"A family resemblance","why":"The familiar rhabdovirus profile includes a helical nucleocapsid. Particle shape alone cannot predict the syndrome."},
      {"label":"Rabies","index":1,"result":"Progressive nervous disease","why":"Brain involvement can alter behaviour. Weakness and paralysis can dominate even without aggression."},
      {"label":"Ephemeral fever","index":3,"result":"Fever and stiffness in cattle","why":"The short febrile syndrome differs from progressive rabies despite the shared family."}
    ]
  },
  "u5-t14": {
    question: "Why is the nucleus worth noticing in Borna disease?",
    action: "Change the scale",
    recall: "Which detail is unusual for an RNA virus?",
    answer: "The unusual feature is nuclear RNA synthesis. The neurological signs reflect brain involvement at the level of the animal.",
    options: [
      {"label":"RNA","index":0,"result":"A continuous strand","why":"Bornaviruses carry non-segmented negative-sense RNA. Most RNA viruses use the cytoplasm for RNA synthesis."},
      {"label":"Nucleus","index":1,"result":"An unusual location","why":"Much of bornaviral RNA synthesis occurs in the nucleus. Nuclear inclusions can also occur."},
      {"label":"Brain","index":3,"result":"Behaviour and gait change","why":"Central nervous system inflammation affects behaviour and coordination. Cellular location and organ involvement describe different scales."}
    ]
  },
  "u5-t15": {
    question: "What is the difference between drift and shift?",
    action: "Change how influenza A varies",
    recall: "How can you distinguish a change in a page from an exchange of whole pages?",
    answer: "A small change within a sequence illustrates drift. Whole-segment reassortment can contribute to shift if it produces a major antigenic change.",
    options: [
      {"label":"Genome","index":0,"result":"Eight separate RNA segments","why":"Separate segments make whole-segment exchange possible. Each segment is a continuous molecule."},
      {"label":"Drift","index":1,"result":"Small changes accumulate","why":"A few positions change while most stay the same. Antibody recognition can gradually become less effective."},
      {"label":"Shift","index":2,"result":"A major antigenic change","why":"Reassortment can bring a different surface antigen into influenza A. Not every reassortment produces an antigenic shift."}
    ]
  },
  "u5-t16": {
    question: "How can viruses with the same crown cause different signs?",
    action: "Switch the species",
    recall: "What explains the sign better than the family’s shape?",
    answer: "The target tissue predicts function lost. Airway inflammation, villus injury and leakage into body cavities explain different signs.",
    options: [
      {"label":"Chicken","index":1,"result":"Airways and egg changes","why":"Infectious bronchitis can affect the respiratory tract and the reproductive system. The result may include poor shell quality."},
      {"label":"Piglet","index":2,"diagram":"villi","result":"Severe water loss","why":"TGE damages the absorptive lining of the small intestine. Fewer mature cells means less fluid is recovered."},
      {"label":"Cat","index":3,"diagram":"leak","result":"Fluid can collect in cavities","why":"Inflammation and vascular leakage in effusive FIP can cause fluid to accumulate in the abdomen or chest."}
    ]
  },
  "u5-t17": {
    question: "Why might a horse with inflamed vessels develop swollen legs?",
    action: "Follow the fluid",
    recall: "Where does the extra fluid in the tissue come from?",
    answer: "Fluid moves out of vessels into surrounding tissue when vascular injury increases permeability. This accumulation produces swelling.",
    options: [
      {"label":"Vessel wall","index":1,"diagram":"leak","result":"The boundary is injured","why":"Arteritis means inflammation of arteries. Injury to small vessel walls can alter permeability."},
      {"label":"Leakage","index":2,"diagram":"leak","result":"Fluid leaves the circulation","why":"Fluid accumulating between tissues is oedema. Swelling can be particularly visible in the lower limbs."},
      {"label":"Other effects","index":3,"result":"The disease can affect reproduction","why":"Pregnancy loss and persistent infection in some stallions show why the history extends beyond the swollen limbs."}
    ]
  },
  "u5-t18": {
    question: "How can mouth and foot lesions belong to one disease?",
    action: "Switch the site",
    recall: "Which mechanism connects the first two signs?",
    answer: "Both are consequences of pain. Oral lesions interfere with swallowing and foot lesions discourage weight bearing.",
    options: [
      {"label":"Mouth","index":2,"result":"Saliva accumulates","why":"Oral vesicles and erosions make swallowing painful. Salivation can reflect pain rather than extra secretion alone."},
      {"label":"Foot","index":1,"result":"The animal avoids weight bearing","why":"Painful foot lesions make loading the limb uncomfortable. This explains lameness in affected cloven-hoofed animals."},
      {"label":"Duckling liver","index":3,"result":"A different picornavirus","why":"Duck hepatitis A virus shares a family with FMD virus but has a different host and organ association."}
    ]
  },
  "u5-t19": {
    question: "Why might a sneezing cat refuse food or limp?",
    action: "Switch the site of injury",
    recall: "Why might reluctance to eat reflect oral pain?",
    answer: "Oral ulcers can make eating painful. A cat can still be interested in food but avoid chewing or swallowing.",
    options: [
      {"label":"Tongue","index":1,"result":"Eating can hurt","why":"Painful ulcers make chewing and swallowing uncomfortable even when the animal is interested in food."},
      {"label":"Airways","index":2,"result":"Sneezing and nasal discharge","why":"Inflammation at the upper airway surface produces a different set of signs."},
      {"label":"Joints","index":3,"result":"Transient lameness","why":"Joint involvement can make walking painful. The same infection can affect more than one site."}
    ]
  },
  "u5-t20": {
    question: "Why do horses play different roles in equine encephalitis cycles?",
    action: "Follow a host connection",
    recall: "Why is an ill horse not always an amplifying host?",
    answer: "Disease severity and the ability to maintain transmission are separate. Horses are generally dead-end hosts for eastern and western viruses.",
    options: [
      {"label":"Reservoir","index":1,"result":"Maintenance in nature","why":"Birds are important in eastern and western cycles. Rodents feature in some Venezuelan cycles."},
      {"label":"Mosquito","index":2,"result":"A link between vertebrates","why":"The vector connects hosts. An animal that develops disease is not necessarily one that maintains the cycle."},
      {"label":"Horse","index":3,"result":"The role depends on the virus","why":"Horses are usually dead-end hosts for eastern and western viruses. Some epidemic Venezuelan strains differ."}
    ]
  },
  "u5-t21": {
    question: "How can the timing of infection affect a calf’s future?",
    action: "Change the clinical setting",
    recall: "Why is the earlier fetal history important in mucosal disease?",
    answer: "Early fetal infection can produce persistent BVD infection. That background is central to the later development of mucosal disease.",
    options: [
      {"label":"Fetal life","index":2,"result":"Persistent infection can begin early","why":"Early fetal exposure to noncytopathic BVD virus can result in tolerance to that virus. The calf may remain infected."},
      {"label":"Later in life","index":3,"result":"Mucosal disease can follow","why":"In a persistently infected animal, a related cytopathic virus can be associated with severe erosive disease."},
      {"label":"Other hosts","index":4,"result":"Development can also be affected","why":"Fetal border disease in sheep can disturb myelin and fleece development. Classical swine fever is another pestivirus disease."}
    ]
  },
  "u5-t22": {
    question: "Why can a retroviral genome remain after the original particle is gone?",
    action: "Follow the information",
    recall: "Which step connects an RNA virus to a host chromosome?",
    answer: "Reverse transcription makes DNA from RNA. The DNA copy can integrate into a host chromosome as a provirus.",
    options: [
      {"label":"RNA to DNA","index":0,"result":"A DNA copy is made","why":"Reverse transcription changes the form of the information. The DNA can integrate into the host chromosome as a provirus."},
      {"label":"Cell growth","index":1,"result":"Some infections affect growth control","why":"Bovine and avian leukosis illustrate tumour-associated outcomes. Integration alone does not mean a tumour must form."},
      {"label":"Slow disease","index":4,"result":"Persistent inflammation","why":"Maedi–visna is a lentivirus disease. Chronic lung and nervous signs illustrate a different outcome of persistence."}
    ]
  },
  "u5-t23": {
    question: "How does lesion location change the appearance of pox?",
    action: "Switch the surface",
    recall: "Why can two forms of fowlpox look different?",
    answer: "Dry pox affects exposed skin and forms scabs. Wet pox affects moist mucosal surfaces and can form plaques.",
    options: [
      {"label":"Cattle skin","index":1,"result":"Raised nodules","why":"Lumpy skin disease affects cattle. Related capripoxviruses cause sheep and goat pox."},
      {"label":"Chicken","index":2,"result":"Scabs or oral plaques","why":"Exposed skin and moist mucosal surfaces can give dry and wet fowlpox different appearances."},
      {"label":"Lamb’s lips","index":3,"result":"Crusted lesions","why":"Orf is a parapoxvirus infection. Crusts alone do not establish that all these lesions share one virus."}
    ]
  },
  "u5-t24": {
    question: "Can bleeding in a pig distinguish the two swine fevers?",
    action: "Switch the kind of evidence",
    recall: "Why is visible similarity a weak basis for classification?",
    answer: "Overlapping haemorrhagic signs can arise from different agents. ASF virus has DNA and CSF virus has RNA. Laboratory confirmation matters.",
    options: [
      {"label":"Visible signs","index":1,"result":"The syndromes overlap","why":"Fever and haemorrhage can occur in both diseases. Similar appearance does not establish a common agent."},
      {"label":"Internal lesions","index":2,"result":"More context, still overlap","why":"Dark enlargement of the spleen and haemorrhagic lymph nodes can accompany ASF. They are not specific enough alone."},
      {"label":"Genome","index":4,"result":"The agents are fundamentally different","why":"ASF virus contains DNA. Classical swine fever virus contains RNA. Laboratory confirmation is important."}
    ]
  },
  "u5-t25": {
    question: "Why can herpesvirus disease return after recovery?",
    action: "Change the setting",
    recall: "Why does clinical recovery not necessarily mean the genome is gone?",
    answer: "The signs can disappear while the genome remains latent inside cells. Later reactivation is possible.",
    options: [
      {"label":"Cattle","index":1,"result":"Upper airway inflammation","why":"BoHV-1 can cause infectious bovine rhinotracheitis. The disease can also involve genital tissue."},
      {"label":"Horse","index":2,"result":"More than respiratory disease","why":"Vascular injury associated with EHV-1 can affect the placenta or spinal cord. EHV-4 mainly affects airways."},
      {"label":"Between episodes","index":3,"result":"Genetic material remains","why":"During latency the genome persists with little expression. Reactivation can therefore occur after signs disappear."}
    ]
  },
  "u5-t26": {
    question: "How can the same virus family affect a leg, a windpipe or a gut?",
    action: "Compare bird diseases",
    recall: "Which tissue explains each sign?",
    answer: "Peripheral nerve injury disrupts limb control, airway damage interferes with airflow and intestinal injury causes digestive signs.",
    options: [
      {"label":"Marek’s","index":1,"result":"Poor control of a limb","why":"Enlargement of peripheral nerves can explain uneven paralysis. T-cell tumours are another part of the disease."},
      {"label":"Laryngotracheitis","index":2,"result":"Air cannot move freely","why":"Damage and material in the upper airway help explain gasping. This is a mechanical effect of airway narrowing."},
      {"label":"Duck plague","index":3,"result":"Vascular and gut injury","why":"Duck viral enteritis affects waterfowl and can produce haemorrhagic intestinal lesions."}
    ]
  },
  "u5-t27": {
    question: "Why can a healthy-looking animal matter to a sick one?",
    action: "Change the host’s role",
    recall: "How is the reservoir different from the animal showing the worst signs?",
    answer: "A reservoir can maintain a virus with few signs. Another susceptible species can develop much more severe disease.",
    options: [
      {"label":"Pig","index":0,"result":"A reservoir for pseudorabies","why":"Swine maintain the virus. Other mammals can develop severe neurological disease with intense itching."},
      {"label":"Sheep","index":2,"result":"A reservoir for an MCF virus","why":"Sheep may carry ovine herpesvirus 2 without obvious illness. A different animal can suffer severe disease."},
      {"label":"Susceptible cow","index":3,"result":"Eye and mouth injury","why":"Vascular inflammation in malignant catarrhal fever connects corneal opacity with lesions on other surfaces."}
    ]
  },
  "u5-t28": {
    question: "Why might a dog with hepatitis have a blue eye?",
    action: "Switch the association",
    recall: "How can a host response link two distant organs?",
    answer: "Immune complexes associated with canine adenovirus 1 infection can contribute to corneal oedema, producing a blue appearance.",
    options: [
      {"label":"CAV-1","index":1,"result":"A cloudy cornea","why":"Immune complexes can contribute to corneal oedema. Fluid in the cornea reduces transparency even though the disease is named for the liver."},
      {"label":"CAV-2","index":4,"result":"Respiratory signs","why":"The other major canine adenovirus is linked mainly to airways. Closely related names do not guarantee the same target."},
      {"label":"Poultry","index":2,"result":"Changes in the egg","why":"Egg drop syndrome affects shell quality and laying. Other avian adenoviruses can affect the liver."}
    ]
  },
  "u5-t29": {
    question: "What makes a wart rise and then flatten?",
    action: "Follow the tissue",
    recall: "What changes in the balance between growth and immune control?",
    answer: "Local proliferation builds the projection. As cellular immunity brings growth under control, the wart can regress.",
    options: [
      {"label":"Local growth","index":1,"result":"More epithelial cells","why":"Altered control of cell division allows local tissue to project above the surrounding surface."},
      {"label":"Mouth","index":3,"result":"A visible projection","why":"In young dogs the oral growth can resemble a cauliflower. In cattle similar growths can occur on the hide or teats."},
      {"label":"Regression","index":4,"result":"The projection shrinks","why":"Cellular immunity can bring the proliferation under control. This explains spontaneous regression in many cases."}
    ]
  },
  "u5-t30": {
    question: "Why can one virus cause diarrhoea and low white-cell counts?",
    action: "Switch the dividing population",
    recall: "What do crypts, marrow and the developing cerebellum have in common?",
    answer: "All contain rapidly dividing cells at vulnerable times. Loss of their precursors interrupts renewal or development.",
    options: [
      {"label":"Intestinal crypts","index":2,"diagram":"villi","result":"The lining stops renewing","why":"Crypt cells replace lost villus cells. When that supply fails, the barrier and absorptive surface deteriorate."},
      {"label":"Bone marrow","index":3,"result":"White-cell production falls","why":"Damage to cell precursors reduces the supply of new blood cells. The affected organ differs but the need for cell division is shared."},
      {"label":"Developing brain","index":4,"result":"Coordination can be impaired","why":"During development, rapidly dividing cells in the feline cerebellum are vulnerable. The timing explains the lasting deficit."}
    ]
  },
  "u5-t31": {
    question: "Why can two small circular DNA viruses produce different signs?",
    action: "Compare the host and tissue",
    recall: "Why is genome shape only part of classification?",
    answer: "Similar circular genomes occur in different families. Chicken anaemia virus is an anellovirus and PCV2 is a circovirus.",
    options: [
      {"label":"Chick","index":1,"result":"Anaemia","why":"Chicken anaemia virus injures blood cell precursors. Reduced red-cell production helps explain pallor."},
      {"label":"Growing pig","index":3,"result":"Wasting","why":"PCV2 can involve several organs and cause lymphoid depletion. Weight loss reflects systemic illness."},
      {"label":"Genome","index":0,"result":"The same broad shape","why":"Small circular single-stranded genomes do not imply one family. The chicken virus belongs to Anelloviridae and PCV2 to Circoviridae."}
    ]
  },
  "u5-t32": {
    question: "How can a protein transmit a change without a genome?",
    action: "Switch the scale",
    recall: "How does a change in shape connect to a change in movement?",
    answer: "Abnormal protein folding promotes further misfolding. Progressive nervous tissue damage can disturb behaviour and coordination.",
    options: [
      {"label":"Protein","index":0,"result":"Shape changes","why":"The abnormal conformation can promote misfolding of other copies. The key change is in shape, not genetic sequence."},
      {"label":"Brain tissue","index":1,"result":"Vacuoles appear","why":"Small spaces give the tissue a sponge-like appearance. Progressive injury affects nervous function."},
      {"label":"Animal","index":2,"result":"Behaviour or movement changes","why":"Scrapie can cause rubbing and incoordination in sheep. BSE can alter behaviour and gait in cattle."}
    ]
  },
  "u5-t33": {
    question: "Which animal maintains the virus and which links it to people?",
    action: "Compare examples",
    recall: "Why should a reservoir and a bridge host be named separately?",
    answer: "A reservoir maintains infection in nature. A bridge host connects it to another population. The roles may belong to different species.",
    options: [
      {"label":"Nipah","index":0,"result":"Pigs in the Malaysian outbreak","why":"Fruit bats are reservoir hosts. Pigs played an amplifying role in that outbreak. These are different roles."},
      {"label":"Hendra","index":1,"result":"Horses as a bridge","why":"Flying foxes are reservoirs. Horses have linked them to human cases in Australia."},
      {"label":"Rift Valley fever","index":4,"result":"Pregnancy loss at herd scale","why":"Abortion storms and neonatal losses in ruminants may be important signals. A striking sign need not identify the reservoir."}
    ]
  },
  "p1-t01": {
    question: "What does each layer of protection act on?",
    action: "Change the layer",
    recall: "Which layer changes the physical environment?",
    answer: "An engineering control changes the physical boundary. Personal protection acts on the wearer and administrative controls organise work.",
    options: [
      {"label":"Person","index":1,"result":"A personal barrier","why":"Protective equipment acts at the person wearing it. It does not remove the hazard from the room."},
      {"label":"Equipment","index":2,"result":"A physical boundary","why":"An engineering control separates a source of harm from the workspace."},
      {"label":"Organisation","index":3,"result":"Safer behaviour","why":"Training, supervision and rules shape how people work. The three layers serve different purposes."}
    ]
  },
  "p1-t02": {
    question: "Why do clean and sterile mean different things?",
    action: "Compare the claim",
    recall: "Which word tells you about appearance and which makes a claim about spores?",
    answer: "Cleaning describes removal of material. Sterilisation includes elimination of bacterial spores. A clean appearance cannot establish sterility.",
    options: [
      {"label":"Cleaning","index":0,"result":"Material is removed","why":"A clean-looking surface can still carry microbes. Appearance alone does not establish sterility."},
      {"label":"Disinfection","index":2,"result":"An inanimate surface","why":"Disinfection reduces microbial hazards on objects but need not eliminate every spore. Antisepsis concerns living tissue."},
      {"label":"Sterilisation","index":1,"result":"All microbial life","why":"The definition includes bacterial spores. Its scope is broader than ordinary cleaning or disinfection."}
    ]
  },
  "p1-t03": {
    question: "Why is food only part of a cell’s environment?",
    action: "Explore one need",
    recall: "Why can two cells with food still have different needs?",
    answer: "Cells can differ in metabolism, including oxygen relationships. Adequate nutrients alone do not describe the whole environment.",
    options: [
      {"label":"Nutrients","index":0,"result":"Matter and energy","why":"Building a new cell needs both structural material and energy to organise it."},
      {"label":"Acidity","index":2,"result":"Enzymes depend on pH","why":"Buffers resist changes in acidity. They serve a different purpose from nutrients."},
      {"label":"Oxygen","index":3,"result":"Metabolism varies","why":"Different organisms relate to oxygen differently. Equal nutrient supply does not imply identical physiology."}
    ]
  },
  "p1-t04": {
    question: "What is the difference between material, environment and population?",
    action: "Change the noun",
    recall: "Which word describes the surroundings?",
    answer: "Medium describes the surroundings. Inoculum names the starting material and culture the population under study.",
    options: [
      {"label":"Inoculum","index":0,"result":"Starting material","why":"The word describes the biological material introduced into a system."},
      {"label":"Medium","index":1,"result":"Supporting environment","why":"The surrounding material and its properties constitute the environment. It is distinct from the cells."},
      {"label":"Culture","index":2,"result":"Population under study","why":"The population may contain one organism type or several. Culture does not by itself mean purity."}
    ]
  },
  "p1-t05": {
    question: "Does one visible group mean one kind of cell?",
    action: "Change the scale",
    recall: "Why can a uniform-looking population still leave uncertainty?",
    answer: "Different organisms can look alike and a colony may originate from several cells. One appearance alone cannot establish purity.",
    options: [
      {"label":"Single cell","index":0,"result":"A microscopic unit","why":"One cell is distinct from a visible population. A group of nearby cells can also act as a starting unit."},
      {"label":"Colony","index":1,"result":"A local population","why":"A colony contains many cells. Being visible as one group does not by itself establish one origin."},
      {"label":"Uniform outlines","index":3,"result":"Appearance can mislead","why":"Different organisms can share an outline. Purity is about identity, not just similarity of appearance."}
    ]
  },
  "p1-t06": {
    question: "Which side of the cell outline carries colour?",
    action: "Move the contrast",
    recall: "Why does a clear cell remain visible?",
    answer: "The coloured background creates contrast at the edge of an otherwise clear cell.",
    options: [
      {"label":"Inside","index":0,"result":"The cell body stands out","why":"A coloured cell against a pale background reveals individual shape."},
      {"label":"Outside","index":1,"result":"The silhouette stands out","why":"Colour in the background gives the cell a clear outline. The object and background have exchanged visual roles."},
      {"label":"Grouping","index":3,"result":"Relationships emerge","why":"Round cells can form chains or clusters. Shape describes one cell and arrangement describes neighbours."}
    ]
  },
  "p1-t07": {
    question: "How does the envelope explain two colours?",
    action: "Switch the wall type",
    recall: "Why is wall-less a separate case?",
    answer: "Gram-negative cells still have thin peptidoglycan and an outer membrane. Mycoplasmas lack the peptidoglycan wall itself.",
    options: [
      {"label":"Gram-positive","index":0,"diagram":"wall","result":"A thick supporting mesh","why":"The thick peptidoglycan layer usually retains the primary dye complex, giving a purple appearance."},
      {"label":"Gram-negative","index":2,"diagram":"wall","result":"Thin wall between membranes","why":"The thinner layer and outer membrane distinguish this envelope. The pink counterstain becomes visible."},
      {"label":"Wall-less","index":4,"diagram":"wall","result":"Neither classic pattern","why":"Without peptidoglycan the basis for this distinction is missing. A wall-less organism is not simply another Gram-negative rod."}
    ]
  },
  "p1-t08": {
    question: "Why does one rod remain pink against blue surroundings?",
    action: "Change the scale",
    recall: "What does the colour establish and what remains unknown?",
    answer: "Colour indicates a staining property. It cannot establish a species, viability or a clinical cause by itself.",
    options: [
      {"label":"Envelope","index":0,"result":"A lipid-rich layer","why":"Mycolic acids contribute to the distinctive staining behaviour of acid-fast organisms."},
      {"label":"Field","index":2,"result":"Two contrasting colours","why":"The primary colour remains in the pink rods while other material takes a contrasting colour."},
      {"label":"Meaning","index":4,"result":"A property, not a species","why":"Colour provides a clue about the envelope but cannot by itself establish which species is present."}
    ]
  },
  "p1-t09": {
    question: "Is the structure outside, inside or separate?",
    action: "Change its location",
    recall: "Why is this survival rather than reproduction?",
    answer: "One vegetative cell forms one dormant structure. Loss of the parent leaves a single spore without increasing cell number.",
    options: [
      {"label":"Capsule","index":0,"result":"Outside the whole cell","why":"The capsule surrounds the cell envelope. Its location distinguishes it from a body developing inside a rod."},
      {"label":"Endospore","index":2,"result":"Inside the parent","why":"A dormant survival structure forms within a vegetative cell. It is not a second daughter cell."},
      {"label":"Free spore","index":3,"result":"Separate from the parent","why":"Loss of the original cell leaves an independent dormant structure. There has been no increase in cell number."}
    ]
  },
  "p1-t10": {
    question: "Is the cell moving or is the whole field drifting?",
    action: "Change the movement",
    recall: "Why does the distance between cells matter?",
    answer: "Fluid drift can move every cell a long way while preserving their spacing. Independent travel changes relative positions.",
    options: [
      {"label":"Travel","index":1,"diagram":"paths","result":"Neighbours change position","why":"Independent trajectories alter the spacing between cells. Use the start marks as fixed references."},
      {"label":"Jitter","index":2,"diagram":"paths","result":"A short local trail","why":"Brownian motion produces small irregular displacements without sustained travel in one direction."},
      {"label":"Drift","index":3,"diagram":"paths","result":"Spacing stays similar","why":"The surrounding fluid carries several cells together. A long path alone does not establish independent motility."}
    ]
  },
  "p1-t11": {
    question: "Why is a bigger circle not automatically a better drug?",
    action: "Follow the report",
    recall: "Where does measurement end and clinical interpretation begin?",
    answer: "A diameter is a measured distance. Interpretation begins when it is compared with relevant criteria for that drug and organism.",
    options: [
      {"label":"Diameter","index":1,"result":"A measurement","why":"The diameter spans the zone through its centre. It is a physical distance, not a treatment ranking."},
      {"label":"Breakpoint","index":2,"result":"A contextual threshold","why":"Interpretation depends on the organism, drug and clinical context. Raw sizes are not interchangeable across drugs."},
      {"label":"Patient","index":4,"result":"An outcome requires more information","why":"The animal and the affected site matter. A laboratory category does not guarantee recovery."}
    ]
  },
  "p1-t12": {
    question: "Why can the same finding mean different things?",
    action: "Change the missing information",
    recall: "What information turns a result into evidence about a patient?",
    answer: "The patient, anatomical source, integrity of the material and clinical history connect the result to the actual case.",
    options: [
      {"label":"Identity","index":0,"result":"The result needs a patient","why":"A finding cannot answer a clinical question if the animal or source is uncertain."},
      {"label":"Site","index":2,"result":"The tissue matters","why":"A skin resident may have a different significance in inflamed mammary tissue."},
      {"label":"History","index":3,"result":"Findings need context","why":"Clinical signs and history help distinguish an incidental observation from one that explains the disease."}
    ]
  },
  "p1-t13": {
    question: "Why do round cells make different patterns?",
    action: "Switch the arrangement",
    recall: "How can identical individual shapes lead to different groups?",
    answer: "The plane of division and whether daughter cells stay attached determine whether round cells form chains or irregular clusters.",
    options: [
      {"label":"Clusters","index":1,"result":"Several planes of division","why":"Irregular grouping gives the grape-like appearance associated with staphylococci."},
      {"label":"Chains","index":2,"result":"One plane of division","why":"Daughter cells that stay linked produce bead-like strings associated with streptococci."},
      {"label":"Shared site","index":3,"result":"Both can cause mastitis","why":"An inflamed udder alone cannot separate these groups. Cell arrangement offers a different kind of information."}
    ]
  },
  "p1-t14": {
    question: "What does an enteric origin fail to predict?",
    action: "Choose a site",
    recall: "How does a chemical change help explain a urinary sign?",
    answer: "Urea breakdown can raise pH, favouring struvite formation. The link between a bacterial property and a sign is the urine chemistry.",
    options: [
      {"label":"Udder","index":1,"result":"Environmental mastitis","why":"Klebsiella can cause mammary inflammation. A prominent capsule is a separate structural clue."},
      {"label":"Urinary tract","index":2,"result":"Stone formation","why":"Proteus can raise urine pH through urea breakdown and favour struvite formation."},
      {"label":"Bowel","index":3,"result":"Overlapping syndromes","why":"E. coli and Salmonella can both cause diarrhoea. One sign cannot distinguish their different disease patterns."}
    ]
  },
  "p1-t15": {
    question: "What makes the clinical associations different?",
    action: "Switch the patient",
    recall: "Which example is local, which systemic and which involves muscle?",
    answer: "Pseudomonas otitis is local in this example. Fowl cholera can be systemic. Blackleg involves muscle injury.",
    options: [
      {"label":"Dog","index":1,"result":"External ear inflammation","why":"Pseudomonas may persist in an inflamed ear. The problem is local in this example."},
      {"label":"Bird","index":2,"result":"Systemic illness","why":"Pasteurella multocida can cause fowl cholera. The illness may involve the whole bird."},
      {"label":"Cattle","index":3,"result":"Muscle injury","why":"Blackleg involves damage to muscle associated with Clostridium chauvoei. Tissue type helps explain the signs."}
    ]
  },
  "p1-t16": {
    question: "What does a disease name tell you about the site?",
    action: "Change the tissue",
    recall: "What do these three terms leave unanswered?",
    answer: "The terms name inflamed tissues. They do not identify the cause of the inflammation.",
    options: [
      {"label":"Mammary gland","index":0,"result":"Mastitis","why":"Inflammation can affect milk production or quality even without visible changes."},
      {"label":"Lung","index":1,"diagram":"lung","result":"Pneumonia","why":"Inflamed lung tissue exchanges gases less effectively. That helps explain difficult breathing."},
      {"label":"Intestine","index":2,"diagram":"villi","result":"Enteritis","why":"Inflammation can impair absorption and increase fluid loss. The name tells you where, not which agent."}
    ]
  },
  "p5-t01": {
    question: "What kind of problem is being prevented?",
    action: "Change the concern",
    recall: "Why does an accurate record solve a different problem from containment?",
    answer: "A record protects traceability. Physical containment protects against exposure. Losing either causes a different problem.",
    options: [
      {"label":"Accidental harm","index":1,"result":"Biosafety","why":"The focus is accidental harm to workers, animals and the environment."},
      {"label":"Misuse","index":2,"result":"Biosecurity","why":"Access and accountability address unauthorised use of biological material."},
      {"label":"Wrong record","index":3,"result":"Quality assurance","why":"Traceability connects the right result with the right case. This protects the reliability of conclusions."}
    ]
  },
  "p5-t02": {
    question: "Why can two reports from one animal differ?",
    action: "Change the context",
    recall: "What three facts would help explain disagreement?",
    answer: "Different tissue sources, different stages of illness and loss of material integrity can all explain differing findings.",
    options: [
      {"label":"Tissue","index":1,"result":"Evidence belongs to a site","why":"The airway and bloodstream represent different compartments. Evidence from one does not automatically describe the other."},
      {"label":"Timing","index":3,"result":"Signals peak at different times","why":"Material from an agent and the host antibody response may follow different timelines."},
      {"label":"Integrity","index":2,"result":"Evidence can be lost","why":"Degradation can obscure biological material that was originally present."}
    ]
  },
  "p5-t03": {
    question: "How can one egg contain several different environments?",
    action: "Explore the cross-section",
    recall: "Which part protects, which cushions and which nourishes?",
    answer: "The shell protects, the amniotic fluid cushions and the yolk supplies nutrients to the developing embryo.",
    options: [
      {"label":"Shell","index":0,"result":"Protection and gas exchange","why":"The mineral shell is porous. The membranes beneath it form distinct living boundaries."},
      {"label":"Amniotic fluid","index":3,"result":"Cushioning","why":"The fluid surrounds the developing embryo. Fluid and the membrane that contains it have different functions."},
      {"label":"Yolk","index":4,"result":"Nutrition","why":"The yolk supplies reserves used by the developing embryo. It is separate from the cushioning fluid."}
    ]
  },
  "p5-t04": {
    question: "Why can a cell change volume without dividing?",
    action: "Change the kind of balance",
    recall: "Why does a bigger cell not necessarily mean more cells?",
    answer: "Water can change the volume of one cell without changing the number of cells.",
    options: [
      {"label":"Water","index":3,"result":"Size changes","why":"Water moves across the membrane. A swollen cell has increased its volume without creating another cell."},
      {"label":"Acidity","index":2,"result":"Enzyme function changes","why":"Buffers resist pH changes. They answer a different need from water balance."},
      {"label":"Nutrients","index":0,"result":"Metabolism needs support","why":"Cells need material and energy. Supplying nutrients alone cannot guarantee the right volume or acidity."}
    ]
  },
  "p5-t05": {
    question: "Can the cell count rise without a new passage?",
    action: "Change the measurement",
    recall: "Which measure changes when cells spread out without dividing?",
    answer: "Surface coverage can rise as existing cells spread. Their number and passage history may both stay the same.",
    options: [
      {"label":"Division","index":1,"result":"One cell becomes two","why":"Cell number rises during division. No transfer is implied by that count."},
      {"label":"Confluence","index":2,"result":"More area is covered","why":"Coverage depends on number, size and shape. It describes surface area rather than the number of generations."},
      {"label":"Passage","index":3,"result":"A transfer is recorded","why":"Passage number counts subculture events. It does not record each division between transfers."}
    ]
  },
  "p5-t06": {
    question: "Can two samples have the same viability but different concentrations?",
    action: "Change the numbers",
    recall: "Which denominator is cell number and which is volume?",
    answer: "Viability uses total cells as its denominator. Concentration uses volume. Changing volume alone changes only concentration.",
    options: [
      {"label":"Viability","index":1,"diagram":"count","result":"A fraction of all cells","why":"Viability divides the number alive by the total. Increasing the volume alone cannot change that fraction."},
      {"label":"Concentration","index":3,"diagram":"count","result":"A number per volume","why":"Concentration divides cell count by volume. The same population occupies more space when the volume increases."}
    ]
  },
  "p5-t07": {
    question: "Why can cold slow activity but still injure cells?",
    action: "Switch the effect",
    recall: "How do mechanical injury and water movement differ?",
    answer: "A crystal can physically disrupt a membrane. A solute imbalance moves water across that membrane and changes cell volume.",
    options: [
      {"label":"Slow metabolism","index":0,"result":"Less biochemical activity","why":"A lower metabolic rate describes function. It does not guarantee an intact membrane."},
      {"label":"Ice","index":2,"result":"Physical damage","why":"Crystals can disrupt a delicate boundary. This is a structural form of injury."},
      {"label":"Water shifts","index":3,"result":"Volume changes","why":"Changes in the surrounding solute concentration can move water across the membrane and distort cell volume."}
    ]
  },
  "p5-t08": {
    question: "Why is the source of a cell population important?",
    action: "Change the origin",
    recall: "Which two details describe the starting tissue?",
    answer: "The animal species and tissue source identify the origin. The tissue can contain more than one cell type.",
    options: [
      {"label":"Chick embryo","index":1,"result":"Elongated fibroblasts","why":"Spindle-shaped cells reflect a connective tissue lineage. A single tissue can contain several cell types."},
      {"label":"Lamb kidney","index":2,"result":"Closely packed cells","why":"Kidney-derived populations can include cells that form sheets. Tissue identity is more informative than species alone."},
      {"label":"Primary population","index":3,"result":"Finite division capacity","why":"Cells derived directly from tissue generally have limited capacity for continued division."}
    ]
  },
  "p5-t09": {
    question: "Did cells round up, fuse or break apart?",
    action: "Change the injury",
    recall: "How can fewer boundaries coexist with the same number of nuclei?",
    answer: "Fusion joins the cytoplasm of neighbouring cells. Several nuclei can now share one surrounding membrane.",
    options: [
      {"label":"Rounding","index":1,"result":"The outline changes","why":"The cell becomes rounder. Each visible nucleus still belongs to its own cell in this example."},
      {"label":"Fusion","index":2,"result":"Several nuclei share a boundary","why":"Neighbouring membranes merge into a syncytium. Counting nuclei alone now overestimates the number of cells."},
      {"label":"Lysis","index":3,"result":"The boundary breaks","why":"Material leaves the cell. Loss of the boundary distinguishes lysis from simple rounding."}
    ]
  },
  "p5-t10": {
    question: "What is actually being counted?",
    action: "Change the unit",
    recall: "Why are three numbers from these methods not interchangeable?",
    answer: "A local focus, a proportion of cultures and a physical particle count describe different units. Some particles are not infectious.",
    options: [
      {"label":"Plaque","index":0,"result":"A local focus","why":"A local region of damage represents an infectious event in a cell layer. A focus can contain many damaged cells."},
      {"label":"TCID₅₀","index":1,"result":"A proportion of cultures","why":"The statistical endpoint concerns half of test cultures. It is not a percentage of individual cells killed."},
      {"label":"Particle count","index":3,"result":"Physical particles","why":"A physical count includes particles without infectivity. It need not equal an infectious titre."}
    ]
  },
  "p5-t11": {
    question: "Does an antibody that binds always neutralise?",
    action: "Change the outcome",
    recall: "What extra claim does neutralisation make?",
    answer: "Neutralisation means infectivity is reduced. Binding only establishes recognition of an antigen.",
    options: [
      {"label":"Recognition","index":1,"result":"An antibody attaches","why":"An antibody can recognise a surface site without blocking an essential function."},
      {"label":"Blocking","index":2,"result":"A critical interaction is prevented","why":"Neutralisation describes loss of infectivity. The functional consequence matters more than attachment alone."},
      {"label":"Cell appearance","index":4,"result":"A separate observation","why":"An intact cell outline is indirect evidence. Some infections have little visible effect."}
    ]
  },
  "p5-t12": {
    question: "Why does a visible line require more than one bond?",
    action: "Change the scale",
    recall: "Why might binding occur without a visible line?",
    answer: "Small complexes can form without building a large enough lattice to become visible. Relative amounts influence cross-linking.",
    options: [
      {"label":"Binding","index":1,"result":"One site is recognised","why":"A single binding event is too small to see as a precipitin line."},
      {"label":"Bridging","index":2,"result":"Two molecules are connected","why":"Different arms of an antibody can connect separate antigens. Repeated connections extend the structure."},
      {"label":"Lattice","index":3,"result":"Many linked complexes","why":"A large network of complexes can become visible. Relative amounts influence whether a large network forms."}
    ]
  },
  "p5-t13": {
    question: "How can the same red cells make a dot or a sheet?",
    action: "Switch the links",
    recall: "What changes if cell number stays constant?",
    answer: "Linking changes the distribution rather than the number of cells. Linked cells form a mat and unlinked cells settle together.",
    options: [
      {"label":"Separate","index":1,"diagram":"red","result":"A compact button","why":"Unlinked red cells sediment together into a small area. The total number of cells need not change."},
      {"label":"Linked","index":2,"diagram":"red","result":"A spreading mat","why":"Connections between red cells distribute them across a wide area. HA measures linking activity, not infectious particle count."}
    ]
  },
  "p5-t14": {
    question: "Why can a button mean that antibodies had an effect?",
    action: "Change the interaction",
    recall: "How does changing the question from HA to HI change the meaning?",
    answer: "HA asks whether red cells link. HI asks whether antibodies prevented linking. A button can therefore indicate inhibition.",
    options: [
      {"label":"Linking","index":0,"diagram":"red","result":"A spreading network","why":"When red cells are linked, they form a mat. This is the agglutination readout."},
      {"label":"Blocking","index":2,"diagram":"red","result":"A compact button","why":"Blocking the linking interaction leaves red cells separate. They can settle into a button. The question in HI is whether linking was prevented."}
    ]
  },
  "p5-t15": {
    question: "Why might antibodies remain when viral material is no longer detected?",
    action: "Switch the evidence",
    recall: "Which result describes the animal and which describes the agent?",
    answer: "Antibody reflects the animal’s immune response. Antigen and nucleic acid are material from the agent. Neither alone proves infectivity.",
    options: [
      {"label":"Antibody","index":0,"result":"The host response","why":"Antibodies reflect immune recognition and can persist after recovery or vaccination."},
      {"label":"Antigen","index":1,"result":"Material from the agent","why":"Antigen detection concerns a viral component, such as a protein. It asks a different question from antibody detection."},
      {"label":"Nucleic acid","index":3,"result":"Genetic information","why":"A genetic signal indicates target nucleic acid. Its presence alone cannot establish that infectious particles remain."}
    ]
  }
};
