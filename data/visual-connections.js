// One comparison per row. Each pair names the two drawings in the scene.
// Keep the illustrated cues short. The last field explains the connection.
(function () {
  "use strict";
  // Keys are zero-based scene positions. Explore can replace a tour
  // illustration with a manipulable model without changing the tour itself.
  const diagrams = {
    "u2-t02": { 2:"fungi", 3:"fungi" },
    "u2-t03": { 1:"fungi", 2:"fungi" },
    "u2-t04": { 1:"fungi", 2:"fungi" },
    "u2-t05": { 3:"fungi" },
    "u2-t06": { 1:"fungi", 2:"fungi", 3:"fungi", 4:"fungi" },
    "u3-t04": { 1:"blot", 2:"blot", 3:"blot", 4:"blot" },
    "u3-t07": { 1:"library", 2:"library", 3:"library", 4:"library" },
    "u4-t03": { 2:"transfer", 3:"transfer", 4:"transfer" },
    "u4-t11": { 1:"display", 3:"display" },
    "u4-t13": { 1:"display", 2:"display", 3:"display" }
  };
  const structures = {
    "u3-t01": {0:"dna"}, "u3-t02": {0:"plasmid"}, "u3-t04": {1:"dna",2:"rna"},
    "u3-t06": {0:"dna"}, "u3-t07": {1:"dna"}, "u3-t08": {0:"dna"},
    "p3-t02": {0:"plasmid"}, "p3-t03": {0:"dna"}
  };
  function lesson(id, question, answer, rows) {
    const story = rows.trim().split("\n").map((row, i) => {
      const [icons, subject, cue, why] = row.trim().split("|");
      const model = structures[id]?.[i];
      return [model ? "model:" + model : "duo:" + icons, subject, cue, why];
    });
    window.visualReviews[id] = [question, ...story];
    window.visualTakeaways[id] = answer;
    window.lessonExplorers[id] = {
      question, action: "Tap a clue to see its connection",
      recall: question, answer,
      options: story.map(([, label, result, why], index) => ({label, index, result, why, diagram: diagrams[id]?.[index]}))
    };
  }

  lesson("u2-t01", "How can a fungus look like a cell or a forest?", "Start with a nucleus and a wall. A yeast grows as individual cells, a mould as a branching network. Some fungi change form with their surroundings.", `
cell wall|Fungal cell|Nucleus and wall|A nucleus makes fungi eukaryotes. Chitin and glucans help support the wall.
wall membrane|Cell boundary|Ergosterol inside|The membrane lies beneath the wall. Ergosterol is a typical fungal membrane sterol.
yeast bud|Yeast|Cells can bud|A small daughter cell grows from the mother in budding yeasts.
hypha net|Mould|Hyphae form mycelium|One filament is a hypha. A mass of branching hyphae forms the mycelium.
hypha yeast|Dimorphism|Two growth forms|Some species shift between filamentous and yeast forms. Shape alone does not define a taxonomic group.`);

  lesson("u2-t02", "Where does the next fungal cell come from?", "Trace the daughter cell back to its origin. A bud grows out, conidia form externally, and sporangiospores form inside a sac. Sexual reproduction involves nuclear fusion and meiosis.", `
hypha fork|Tip growth|A branching network|Hyphae extend at their tips. Branches add more growing ends.
yeast bud|Budding|A smaller daughter|A daughter can separate or remain attached. Elongated cells joined at narrow necks can form pseudohyphae.
brush dots|Conidia|Outside a sac|These asexual spores are borne externally. Compare their exposed chains with a closed sporangium.
sac dots|Sporangium|Spores inside|A sac encloses the developing sporangiospores. The enclosing wall is the useful visual clue.
pair split|Sexual cycle|Fusion and meiosis|Nuclear fusion brings genetic material together. Meiosis reduces the chromosome number again.`);

  lesson("u2-t03", "Two budding yeasts. What separates them?", "Remember attached, elongated cells for Candida and a conspicuous capsule for Cryptococcus. Relate the first to mucosal disease and the second to nasal disease in cats, sometimes with wider spread.", `
yeast bud|Candida|Budding yeast|Candida can be present on mucosa without causing disease. Look for evidence of tissue involvement.
pseudo mouth|Pseudohyphae|Oral plaques|C. albicans can form chains with pinched junctions and true hyphae. Candidiasis may produce plaques in the mouth.
capsule yeast|Cryptococcus|A capsule around yeast|A polysaccharide capsule surrounds the cell. It can appear as a clear halo in negative contrast.
paw nose|Cat|Nasal disease|Persistent nasal discharge and swelling over the nose can occur in feline cryptococcosis.
capsule brain|Dissemination|Possible CNS disease|Cryptococcosis can extend beyond the nose to involve the eyes or central nervous system.`);

  lesson("u2-t04", "Does the stalk end in a head or a brush?", "A swollen terminal vesicle supports the Aspergillus head. Penicillium branches like a brush. Separate tissue invasion from illness caused by a fungal toxin.", `
hypha fork|Shared feature|Septate hyphae|Both moulds can have cross-walls. A filament alone rarely separates the genera.
head dots|Aspergillus|Head on a vesicle|Spore-bearing cells arise on a swollen tip, directly or on supporting cells.
brush dots|Penicillium|Branched brush|Branches end in rows of spore-bearing cells without the typical Aspergillus vesicle.
bird lung|Aspergillosis|Lungs and air sacs|Respiratory nodules in birds illustrate tissue disease. Dogs can develop a nasal form.
grain liver|Mycotoxicosis|Toxin in feed|Some moulds make toxins. Aflatoxins from certain Aspergillus species can injure the liver without fungal invasion.`);

  lesson("u2-t05", "Hair loss or itchy ears. Where is the fungus?", "Dermatophytes occupy keratinised structures. Compare spores on or in the hair shaft with the budding Malassezia yeast associated with skin and ear inflammation.", `
skin hair|Dermatophytes|Keratin as habitat|Skin scales, hair and claws contain keratin. Broken hairs can contribute to patchy alopecia.
spindle hair|Microsporum|Spindle-shaped clue|M. canis typically has rough, spindle-shaped macroconidia. Its hair invasion is usually external.
tube dots|Trichophyton|Variable conidia|Some species have smooth, slender macroconidia. Others produce very few, so shape alone is insufficient.
outside inside|Hair invasion|Ectothrix vs endothrix|Ectothrix spores surround the shaft. Endothrix spores lie inside it.
peanut ear|Malassezia|Ear canal and skin|M. pachydermatis is a budding yeast with a characteristic peanut shape. Overgrowth can accompany canine otitis.`);

  lesson("u2-t06", "Do all dimorphic fungi become yeasts in tissue?", "Picture small intracellular yeasts, a broad bud, a wheel of buds and a sphere full of endospores. The sphere is the exception to the yeast rule.", `
hypha cell|Dimorphism|Environment vs tissue|A filamentous environmental form can look very different from the form found in an animal.
cell tiny|Histoplasma|Yeasts in macrophages|Small intracellular yeasts are typical of classical histoplasmosis. Equine epizootic lymphangitis is a distinct presentation.
wide bud|Blastomyces|Broad bud base|Look at the width of the bridge between the large mother cell and its bud.
wheel yeast|Paracoccidioides|Multiple buds|Buds around one central cell can form a wheel-like outline.
sphere dots|Coccidioides|Spherule, not a yeast|The large tissue spherule contains endospores. It breaks the simple mould-to-yeast rule.`);

  lesson("u2-t07", "One nasal polyp and a line of skin nodules. Why different shapes?", "Rhinosporidiosis can make a polyp studded with sporangia. Sporotrichosis can follow lymphatic drainage, leaving a line of nodules.", `
nose polyp|Rhinosporidiosis|Nasal polyp|Rhinosporidium is an aquatic protist historically studied with fungi. Nasal lesions may bleed easily.
polyp sphere|Pale dots|Large sporangia|Round sporangia containing endospores can give the surface its dotted appearance.
cigar skin|Sporothrix|Cigar-shaped yeast|This dimorphic fungus can appear as elongated budding cells in tissue. Shapes vary.
skin chain|Lymphatic spread|A row of nodules|Nodules along draining lymphatics explain the linear pattern of lymphocutaneous sporotrichosis.
paw person|Feline disease|Zoonotic concern|Cats with sporotrichosis can transmit infection to people. The shared risk matters beyond the skin lesion.`);

  lesson("u2-t08", "What distinguishes a broad filament from a grain in tissue?", "Mucorales are recognised as broad, sparsely septate filaments in tissue. Mycetoma describes a lesion pattern with grains and draining tracts that can have fungal or bacterial causes.", `
broad sac|Mucorales|Broad, few septa|The older term zygomycetes includes moulds now placed in Mucorales. Their hyphae often have few cross-walls.
sac fork|Mucor|No typical rhizoids|A sporangium sits on a stalk. Typical Mucor lacks the root-like rhizoids seen in Rhizopus.
roots offset|Rhizoid position|Opposite vs between|Rhizopus typically has stalks opposite rhizoids. In the classical Absidia pattern stalks arise between rhizoid groups.
broad blood|Angioinvasion|Interrupted blood flow|Invasive mucormycosis can involve vessels, causing thrombosis and tissue death.
skin cluster|Mycetoma|Swelling, tracts, grains|Grains are compact aggregates of organisms. Fungi cause eumycetoma and bacteria cause actinomycetoma.`);

  lesson("u2-t09", "How does the site of inflammation change the outcome in a cow?", "In the udder, inflammation changes milk. In the placenta it can compromise fetal support. Evidence of fungal invasion strengthens the link between a fungus and reproductive loss.", `
cow udder|Mastitis|Inflamed udder|Fungi are one possible cause of mammary inflammation. Clinical signs overlap with bacterial disease.
yeast drop|Yeasts|Altered milk|Candida species can be associated with mastitis. A yeast finding needs clinical context.
cow placenta|Placentitis|Fetal support at risk|Placental inflammation can compromise exchange between dam and fetus and contribute to abortion.
head placenta|Aspergillus|Placental lesions|Aspergillus species are important causes of bovine mycotic abortion. Thickened placental areas may occur.
hypha skin|Fetal lesions|Possible skin plaques|Skin plaques may accompany fungal abortion. Filaments within affected tissue support invasion.`);

  lesson("u2-t10", "Same feed history, different organs. Which pattern fits?", "Link aflatoxin to liver, ochratoxin A to kidney, fumonisin to equine brain, T-2 to mucosal injury and zearalenone to oestrogenic effects. These are clues, not diagnoses.", `
grain liver|Aflatoxins|Liver injury|Liver damage can disrupt protein synthesis and clotting. Effects vary with dose and species.
grain kidney|Ochratoxin A|Kidney injury|Renal tubular injury is a major feature, especially in pigs and poultry.
brain lung|Fumonisins|Horse brain, pig lung|Fumonisins are linked to equine leukoencephalomalacia and porcine pulmonary oedema.
grain mouth|T-2 toxin|Oral lesions|Inhibition of protein synthesis can injure rapidly renewing tissues. Poultry may develop oral lesions.
grain pig|Zearalenone|Oestrogenic effects|Oestrogen receptor activity helps explain vulval swelling and reproductive changes in pigs.`);

  lesson("u3-t01", "What makes DNA recombinant?", "Recombinant describes how DNA segments are combined. A vector carries DNA, a copied sequence preserves information and a protein represents an expressed product.", `
dna blocks|DNA|Information in order|The order of bases carries information. A change in sequence can change a gene product.
blocks mixed|Recombinant DNA|A new combination|The coloured blocks represent DNA segments of different origins in one molecule.
split link|Enzymes|Cutting vs joining|Restriction enzymes recognise particular DNA sites. Ligases seal breaks in the sugar-phosphate backbone.
ring mixed|Vector|Carrier and cargo|A vector is a carrier. The segment it carries is called the insert.
rna protein|Expression|Information to product|For protein-coding genes, RNA carries a message that can be translated into a protein, such as a diagnostic antigen.`);

  lesson("u3-t02", "Is having a gene the same as making its protein?", "Think of a DNA carrier and its cargo. Copying preserves the sequence. Expression also requires a readable message and, for protein products, translation.", `
ring dna|Plasmid|A DNA carrier|Plasmid vectors commonly have a circular DNA backbone. The insert is only part of the whole molecule.
ring rings|Replication|Maintaining copies|An origin of replication relates to DNA copying. A marker gives a detectable property.
phage blocks|Vector types|Different capacities|Plasmids, phage vectors and artificial chromosomes differ in the amount of DNA they can carry.
mixed blocks|Cloning vector|Preserve DNA|The purpose is to maintain a DNA segment. Its presence does not establish that a protein is made.
rna protein|Expression vector|Read the gene|Regulatory signals govern expression. Protein production is a separate outcome from DNA maintenance.`);

  lesson("u3-t03", "What does a marker actually tell you?", "Distinguish entry, marker status and insert identity. Each answers a different question. A marker alone cannot confirm the identity or function of a DNA segment.", `
dna rod|Transformation|Bacterial uptake|In bacterial genetics, transformation means uptake of free DNA. Uptake and stable inheritance are distinct.
dna cell|Transfection|Eukaryotic context|Transfection commonly describes nonviral introduction of nucleic acid into eukaryotic cells.
cell target|Selection|A shared property|Selection distinguishes a population by a trait. That trait may belong to the carrier alone.
lens dots|Screening|Differences in a group|Screening distinguishes variants within a population. A reporter colour is an indirect clue.
mixed lens|Identity|Evidence about sequence|A change in a reporter such as lacZ can have several explanations. Colour alone cannot establish sequence identity.`);

  lesson("u3-t04", "Which molecule does each blot detect?", "Southern asks about DNA, Northern about RNA and Western about protein. The first two use base pairing. A Western relies on antibody recognition.", `
bands sheet|Blot|Pattern on a support|A blot preserves the relative positions of separated molecules on a support.
dna match|Southern|DNA and probe|Complementary base pairing identifies a particular DNA sequence. This can establish gene presence.
rna match|Northern|RNA and probe|The RNA signal can reveal transcript size and relative abundance. It does not measure protein.
protein antibody|Western|Protein and antibody|An antibody recognises an epitope on a protein. Band position can suggest apparent molecular mass.
dna protein|Interpretation|Presence vs expression|A gene can be present without detectable transcript or protein. The three blots answer different questions.`);

  lesson("u3-t05", "What does a positive PCR signal mean?", "PCR detects amplified DNA. Reverse transcription connects RNA to DNA, real-time detection follows the signal and multiplexing distinguishes several targets. A signal alone cannot prove viability.", `
dna rings|PCR|More target copies|PCR amplifies a defined DNA region. Primers give target specificity and a polymerase synthesises DNA.
rna dna|RT-PCR|RNA represented by DNA|RT means reverse transcription. An RNA target is represented by complementary DNA.
curve lens|qPCR|Signal over cycles|Real-time detection tracks fluorescence. An earlier threshold generally suggests more starting target in comparable reactions.
blocks bands|Multiplex|Several targets|Distinct signals can represent different targets in one assay. Multiplex describes target number.
target cell|Interpretation|Sequence vs viability|Nucleic acid can persist after organisms lose viability. Detection alone does not establish active disease.`);

  lesson("u3-t06", "How can one short probe pick out a message?", "Complementary bases explain recognition. The label makes binding visible. A spot preserves an address on a support and an in situ signal preserves the tissue location.", `
dna match|Complementarity|Bases pair|Complementary nucleic acid strands associate through base pairing. The two strands run in opposite directions.
rna glow|Probe|Recognition plus label|A probe carries sequence information for recognition and a detectable label for reporting.
match gap|Mismatch|Pairing interrupted|A mismatch can weaken a duplex. Cross-reaction with related sequences can complicate interpretation.
dots sheet|Dot blot|Location on a support|A spot records a signal at a known position. It gives no size separation by itself.
cell glow|In situ|Location in tissue|A signal can be linked to a particular cell or region while tissue architecture is preserved.`);

  lesson("u3-t07", "Why can two tissues share a genome but have different libraries?", "A genomic library samples genomic DNA. A cDNA library reflects the RNA present in a particular sample, so tissue and time matter.", `
blocks stack|Library|A collection of fragments|A DNA library represents many sequences. Any single entry covers only part of the collection.
dna blocks|Genomic DNA|Coding and noncoding|A genomic library can include introns, regulatory regions and intergenic DNA.
rna dna|cDNA|A copy of RNA|Reverse transcription makes complementary DNA from RNA. Mature spliced messages lack the removed introns.
liver brain|Tissue choice|Different transcripts|Liver and brain cells can share genomic sequences while expressing different sets of genes.
stack lens|Searching|Absence needs context|Missing a sequence in a cDNA library may reflect low expression or sampling. It does not prove genomic absence.`);

  lesson("u3-t08", "Are you reading letters or comparing patterns?", "Sequencing describes base order. Fingerprinting compares selected features. Similar patterns support relatedness within the resolution of the method.", `
dna blocks|Sequence|Ordered bases|A sequence records base identity and order along a strand.
bands blocks|Sanger principle|Ends encode letters|Chain termination produces fragments whose endpoints carry information about individual bases.
trace blocks|Chromatogram|Peaks represent calls|In a sequencing trace, successive peaks represent base calls. Overlapping peaks can make a call uncertain.
bands lens|Fingerprint|A pattern of markers|A DNA profile compares selected variable regions. It usually contains less information than a complete genome.
pair cow|Parentage|Inherited markers|Offspring inherit markers from their parents. Multiple informative markers make comparisons more discriminating.`);

  lesson("u3-t09", "What can you infer from a database match?", "Choose a record by the question it answers. Sequence, function and structure are different evidence. Similarity helps form a hypothesis that still needs verification.", `
stack dna|GenBank|Nucleotide records|A sequence entry has an accession and annotations. A version can distinguish updates to the sequence.
stack protein|UniProt|Protein information|Protein entries connect sequences to information such as domains and reported functions. Evidence levels vary.
protein rings|PDB|Spatial structure|A three-dimensional structure shows how distant residues can sit close together in a folded molecule.
blocks match|Alignment|Shared regions|Alignment places corresponding positions together. BLAST highlights local similarities rather than proving identical function.
lens shield|Prediction|Candidate vs evidence|Computational predictions can suggest antigens for research. A sequence match alone cannot establish protective immunity.`);

  lesson("u3-t10", "Why can a valid idea still need independent review?", "Credit, rights, safety and welfare answer separate questions. Permission in one area does not automatically settle the others.", `
paper target|Patent|Claims about inventions|A patent concerns defined claims in a jurisdiction. Scientific merit and legal protection are different questions.
paper pen|Copyright|Original expression|Distinguish an author’s wording or figure from the biological fact it describes.
shield lens|Biosafety|Risk assessment|Hazard and potential exposure both matter. Oversight considers people, animals and the environment.
paper shield|Regulation|Independent oversight|Ethics and biosafety committees have different responsibilities. Applicable requirements depend on the activity and jurisdiction.
paw heart|Animal welfare|The three Rs|Replacement seeks alternatives, reduction limits animal numbers and refinement minimises harm.`);

  lesson("u4-t01", "Which observation changed how we think about protection?", "Vaccination showed protection could be acquired. Phagocytes and serum factors explained two arms of defence. Clonal selection connected specificity to memory.", `
shield person|Jenner|Protection across diseases|Jenner’s cowpox work demonstrated protection against smallpox before antibodies were understood.
paw shield|Pasteur|Vaccination in animals|Pasteur’s work on veterinary vaccines extended the principle of acquired protection to other infections.
engulf cell|Metchnikoff|Cellular defence|Mobile cells engulf foreign material. Phagocytosis gave a visible mechanism for cellular defence.
drop antibody|Behring and Kitasato|Serum antitoxins|Protection against toxins could be transferred in serum. This pointed to soluble factors.
target clone|Burnet|Clonal selection|An antigen selects cells bearing matching receptors. Expansion and memory explain a stronger later response.`);

  lesson("u4-t02", "Where do lymphocytes mature and where do they meet antigen?", "Primary organs support maturation. Secondary tissues bring mature lymphocytes and antigens together. Follow lymph to nodes, blood to spleen and mucosal surfaces to local lymphoid tissue.", `
bone cell|Bone marrow|Mammalian B cells|Marrow makes blood cells and is a major site of mammalian B-cell development. Some species rely heavily on gut lymphoid tissues.
bird bursa|Bursa|Avian B cells|The bursa of Fabricius is a primary lymphoid organ in birds. B-cell development explains its importance in young chickens.
thymus cell|Thymus|T-cell selection|Developing T cells are selected for appropriate recognition of self MHC and against strong self-reactivity.
node blood|Node vs spleen|Lymph vs blood|Nodes survey lymph from tissues. The spleen surveys blood-borne antigens.
gut antibody|MALT|Mucosal defence|Mucosa-associated lymphoid tissue samples local antigens and supports responses such as secretory IgA production.`);

  lesson("u4-t03", "Why does a calf need colostrum if it can make antibodies?", "Innate protection starts immediately. Colostrum supplies ready-made antibodies while the calf builds its own adaptive responses. Passive protection fades without creating the calf’s own memory.", `
skin engulf|Innate defence|Barrier and rapid response|Skin limits entry. Phagocytes use receptors for shared patterns and can respond rapidly.
target clone|Adaptive defence|Specific clones expand|Matching B and T cells expand after activation. The first response takes time.
cow drop|Colostrum|Maternal antibodies|Very little maternal antibody crosses the bovine placenta. Colostrum supplies an important early source of IgG.
antibody clock|Passive immunity|Borrowed protection fades|Ready-made antibody can act immediately but is gradually lost. Its transfer does not create memory cells.
cell curve|Active immunity|Faster recall|Infection or vaccination can stimulate the animal’s own response. Memory cells can respond faster on re-exposure.`);

  lesson("u4-t04", "Can an antibody bind something that cannot start a response alone?", "An epitope is the recognised part. A hapten can bind antibody yet usually needs a carrier to elicit its own response. Recognition and immunogenicity are different properties.", `
protein target|Epitope|Recognised patch|One antigen can carry several distinct epitopes. Different antibodies may recognise different patches.
antibody dots|Hapten|Binding without priming|A small hapten can fit a specific antibody yet be poorly immunogenic alone.
mixed protein|Carrier|Help becomes available|A linked protein carrier can supply peptides for helper T cells. This supports an antibody response against the hapten.
cell shield|Immunogen|A response is induced|Size, complexity, host factors and context influence whether recognition leads to an immune response.
burst clone|Mitogen|Many clones divide|A mitogen can stimulate many lymphocytes irrespective of their particular antigen specificity.`);

  lesson("u4-t05", "What changes when a B cell gets T-cell help?", "T-cell help generally supports class switching, affinity maturation and memory. Shared epitopes can cause cross-reactions, including antibodies binding red cells.", `
protein talk|T-dependent|Helper signals|B cells present peptide from a protein antigen to helper T cells. Their signals support germinal centre responses.
repeat bcr|T-independent|Repeated patterns|Repetitive antigens can link many B-cell receptors. Responses often favour IgM with more limited memory.
pair target|Heterophile|Shared epitope|Unrelated organisms can display similar epitopes. A single antibody may then react with both.
blood antibody|Blood groups|Red-cell antigens|Inherited surface differences matter when antibodies recognise another animal’s red cells.
drop broken|Neonatal haemolysis|Maternal antibody injury|In a susceptible foal or kitten, colostral antibodies can recognise inherited red-cell antigens and cause neonatal isoerythrolysis.`);

  lesson("u4-t06", "What does an adjuvant add to an antigen?", "The antigen supplies the target. An adjuvant can change antigen delivery or innate signals, shaping the strength and character of the adaptive response.", `
target antibody|Antigen|Specificity|Antigenic epitopes determine what the responding lymphocytes recognise.
burst cell|Innate signals|Cell activation|Some adjuvants trigger innate pathways that promote antigen-presenting cell activation.
dots engulf|Aluminium salts|Particle association|Antigen association with particles can influence uptake. A depot alone cannot explain all adjuvant effects.
drop cell|Emulsions|Delivery and recruitment|Emulsions can change local antigen distribution and immune cell recruitment. Formulations differ.
talk clone|Adaptive effect|Magnitude and quality|Signals from activated presenting cells influence helper responses and subsequent antibody production.`);

  lesson("u4-t07", "Why does the same Y shape do so many jobs?", "The tips bind the antigen and the constant region helps determine the response. Link IgM to early multivalent binding, IgG to serum, IgA to surfaces, IgE to mast cells and IgD to B cells.", `
fab fc|Fab vs Fc|Binding vs action|Two heavy and two light chains make a typical antibody unit. Variable tips recognise antigen. The Fc stem engages effector systems.
pentamer chain|IgM|Early, multivalent|Secreted IgM is often a pentamer. Multiple binding sites help it link particles and activate complement.
antibody cow|IgG|Serum and colostrum|IgG is abundant in serum and especially important in bovine colostrum. It can promote phagocytosis.
dimer gut|IgA|Mucosal protection|Secretory IgA often forms a dimer and helps block attachment at mucosal surfaces.
mast bcr|IgE vs IgD|Mast cell vs B cell|IgE can arm mast cells for immediate reactions. In many species IgD serves as a receptor on naïve B cells.`);

  lesson("u4-t08", "Where do different antibody shapes come from?", "Rearrangement and chain pairing create variety before exposure. Antigen selects a clone. Later mutation and selection can improve binding, while class switching changes the effector role.", `
blocks mixed|V(D)J|Segments combine|Heavy chains use V, D and J segments. Light chains use V and J. Variation at junctions adds diversity.
fab antibody|Chain pairing|A binding site|Heavy and light variable regions together form a typical antigen-binding site.
target clone|Clonal selection|A pre-existing fit|An antigen favours cells with matching receptors. It does not mould a new receptor from scratch.
gap match|Affinity maturation|Better binding|Somatic hypermutation creates variants. Selection can favour B cells with higher affinity.
fc dimer|Class switching|Different constant region|Switching changes the heavy-chain constant region while retaining the rearranged variable region.`);

  lesson("u4-t09", "Why are monoclonal antibodies so consistent?", "A hybridoma combines antibody production with sustained cell division. One selected clone supplies one specificity. A mixture of clones recognises multiple epitopes.", `
target cell|B-cell lineage|Specific recognition|The antibody-producing partner contributes the rearranged genes for a particular antibody.
clone clock|Myeloma|Continued growth|The tumour-cell partner contributes the capacity for sustained proliferation.
pair cell|Hybridoma|Two properties together|The hybrid can retain both antibody secretion and prolonged growth. Metabolic selection and antibody specificity are separate concepts.
clone antibody|Monoclonal|One clone|Antibodies from one clone share a binding specificity. A similar epitope elsewhere can still cross-react.
dots protein|Polyclonal|Several epitopes|A mixture can recognise multiple regions of the same antigen. This changes how the signal responds to variation.`);

  lesson("u4-t10", "How does invisible binding become a visible result?", "Particles clump, soluble antigens can form a precipitate and labels turn binding into light or colour. In conventional complement fixation, absence of indicator haemolysis can be positive.", `
antibody cluster|Agglutination|Particles clump|Antibodies bridge particles such as red cells, producing visible aggregates.
net bands|Precipitation|Soluble lattice|Soluble multivalent antigens and antibodies can form a large insoluble network near equivalence.
shield blood|Complement fixation|Indicator cells intact|Complement bound by the test complexes is unavailable to lyse indicator cells in a valid positive reaction.
antibody glow|Fluorescence|Location lights up|A fluorescent label reveals the distribution of bound antibody under suitable illumination.
antibody drop|ELISA|Enzyme signal|An enzyme label generates a measurable signal. Its direction depends on whether the format is competitive or noncompetitive.`);

  lesson("u4-t11", "Which T cell can read the displayed peptide?", "Class I usually displays intracellular peptides to CD8 cells. Class II usually displays material from vesicles to CD4 cells. Different inherited MHC variants bind different sets of peptides.", `
mhc1 cell|MHC I|Most nucleated cells|A heavy chain associates with beta-2 microglobulin. The groove binds a short peptide.
mhc1 cd8|Class I reader|CD8 T cell|A conventional cytotoxic T cell recognises peptide with class I. CD8 acts as a co-receptor.
mhc2 engulf|MHC II|Professional presenters|Two transmembrane chains form a groove open at both ends. Dendritic cells, macrophages and B cells express class II.
mhc2 cd4|Class II reader|CD4 T cell|Helper T cells can coordinate other immune cells after recognising peptide with class II.
dna pair|MHC diversity|Different peptide sets|Both parental haplotypes can be expressed. The class III region contains other immune genes, including complement genes.`);

  lesson("u4-t12", "What can a B cell see that a conventional T cell cannot?", "B-cell receptors can bind intact antigen. Conventional alpha-beta T-cell receptors recognise peptide together with MHC. Associated proteins carry the signal inward.", `
bcr protein|BCR|Intact antigen|Membrane immunoglobulin can bind exposed surfaces of an intact antigen, including three-dimensional epitopes.
bcr burst|Igα and Igβ|B-cell signalling|The associated CD79 proteins carry the recognition signal across the membrane.
tcr mhc1|TCR|Peptide plus MHC|The conventional alpha-beta receptor contacts both the peptide and the presenting MHC molecule.
cd4 cd8|Co-receptors|CD4 or CD8|CD4 associates with MHC II and CD8 with MHC I. CD3 proteins transmit TCR signals.
talk clone|Co-stimulation|A second signal|Naïve T-cell activation usually requires co-stimulation in addition to antigen recognition. Inhibitory signals can restrain it.`);

  lesson("u4-t13", "How does a protein’s location change who sees it?", "Cytosolic proteins usually reach class I and CD8 cells. Vesicular proteins usually reach class II and CD4 cells. Cross-presentation lets external antigen reach class I.", `
protein blocks|Cytosol|Peptide fragments|Proteasomes break down cytosolic proteins. TAP transports many resulting peptides into the endoplasmic reticulum.
mhc1 cd8|Class I|CD8 surveillance|Peptide-loaded class I travels to the cell surface. CD8 T cells can inspect the displayed fragment.
engulf mhc2|Endosome|Class II loading|Internalised proteins are broken down in vesicles. Peptides can replace CLIP on class II for display to CD4 cells.
engulf mhc1|Cross-presentation|External to class I|Some dendritic cells display peptides from external material on class I. This exception supports CD8 responses.
drop tcr|CD1|Lipid presentation|CD1 molecules can present lipid antigens to specialised T cells. Classic peptide presentation is only part of the story.`);

  lesson("u4-t14", "Why do three complement pathways give similar effects?", "Three starting signals converge on C3 cleavage. C3b coats surfaces, C3a and C5a promote inflammation, and C5b–9 can form a membrane pore.", `
antibody target|Classical|Bound antibodies|C1 can recognise clustered Fc regions of antigen-bound IgM or certain IgG subclasses.
repeat target|Lectin|Carbohydrate patterns|Recognition proteins such as mannose-binding lectin bind particular sugar patterns.
membrane loop|Alternative|Surface amplification|C3 activation can be amplified on susceptible surfaces. Host regulatory proteins restrain the process.
split engulf|C3 cleavage|Tags and signals|C3b helps phagocytes recognise coated material. C3a promotes inflammation, as does C5a after C5 cleavage.
pore broken|Terminal pathway|A membrane pore|C5b recruits terminal components to assemble C5b–9. Pores can disrupt susceptible membranes.`);

  lesson("u4-t15", "How does a tiny signal organise a whole immune response?", "A cytokine matters when a cell has the right receptor. Follow the responding cell to predict the effect. Excessive signalling can also cause injury.", `
talk target|Communication|Receptors decide|One cytokine can affect several cell types. Different cytokines can also produce overlapping effects.
burst blood|Inflammation|Local and systemic|TNF, IL-1 and IL-6 contribute to inflammation. Excessive systemic signalling can injure tissues.
virus shield|Type I interferons|Antiviral state|IFN-alpha and IFN-beta signal to nearby cells and induce antiviral programmes.
cd4 engulf|Th1|Macrophage activation|IFN-gamma promotes macrophage activation. This is important in responses to intracellular microbes.
mast cell|Th2 vs Th17|Different recruits|Th2 cytokines support IgE and eosinophil responses. IL-17 from Th17 cells promotes neutrophil recruitment.`);

  lesson("u4-t16", "Is injury caused by a cell, a complex or an antibody on a surface?", "Type I releases mast-cell mediators, II targets a fixed antigen, III deposits soluble complexes and IV depends on T cells. Follow where recognition occurs.", `
mast burst|Type I|Immediate release|Allergen cross-linking of IgE on sensitised mast cells can release mediators rapidly, as in anaphylaxis.
antibody broken|Type II|Fixed target|Antibodies bind cell surfaces or tissue structures. Red-cell destruction is one example.
net blood|Type III|Deposited complexes|Soluble antigen–antibody complexes can lodge in vessel walls and trigger complement-dependent inflammation.
cd4 clock|Type IV|Delayed T-cell injury|T cells can recruit macrophages or kill target cells. A delayed skin response illustrates the cellular mechanism.
broken blood|II vs III|Target vs deposit|In type II the antigen is already at the site. In type III a complex formed from soluble antigen can settle there.`);

  lesson("u4-t17", "What stops immune cells attacking their own animal?", "Central selection reduces self-reactive clones. Peripheral controls restrain those that remain. Failure of these safeguards can allow autoimmunity.", `
thymus target|Central tolerance|Selection during development|Strong self-recognition can eliminate developing lymphocytes. Some developing B cells can edit their receptors.
cell moon|Anergy|A silent clone|Recognition without adequate co-stimulation can leave a lymphocyte functionally unresponsive.
talk shield|Regulatory cells|Active restraint|Regulatory T cells can suppress other immune responses and help maintain peripheral tolerance.
cow pair|Fetal chimerism|Tolerance to shared cells|Cattle twins sharing placental blood vessels may tolerate blood cells derived from the other twin.
antibody broken|Autoimmunity|Self becomes a target|Immune-mediated destruction of an animal’s own red cells illustrates how loss of tolerance can damage tissue.`);

  lesson("u4-t18", "Why does the location of a microbe change the defence?", "Antibodies work in accessible spaces. T cells help control infected cells. Fungi often recruit neutrophils, while helminths favour type 2 responses.", `
antibody engulf|Extracellular|Coat and engulf|Antibody and complement can coat extracellular bacteria, helping phagocytes take them up.
cd4 engulf|Inside phagocytes|Activate macrophages|Th1-derived IFN-gamma can strengthen macrophage responses to organisms within phagocytes.
virus cd8|Viruses|Outside vs inside|Antibody can neutralise free particles. Cytotoxic T cells can recognise and eliminate infected cells.
hypha cell|Fungi|Neutrophil defence|Neutrophils are important against many invasive fungi. Th17 responses help protect mucosal barriers.
worm mast|Helminths|Type 2 response|Large worms resist simple engulfment. IgE, mast cells, eosinophils and mucus can contribute to defence.`);

  lesson("u4-t19", "Why might protection differ between two vaccinated animals?", "A vaccine stimulates active immunity. The platform, host, maternal antibodies and timing influence protection. Marker vaccines can help distinguish exposure histories with a companion test.", `
shield antibody|Active vs passive|Memory vs ready antibody|Vaccination aims to stimulate the animal’s own immunity. Antiserum supplies temporary antibodies.
virus protein|Platforms|Whole agent or part|Live attenuated vaccines can replicate. Inactivated and protein subunit vaccines present nonreplicating antigen.
drop clock|Timing|Maternal interference|Maternal antibodies may reduce a young animal’s vaccine response. Schedules account for this variable window.
target lens|DIVA|A distinguishing marker|A matching test can distinguish infection from vaccination by detecting a response absent after marker vaccination alone.
cow shield|Protection|Several influences|Health, antigen match and vaccine handling all matter. Schedules depend on species, product and local guidance.`);

  // Practical reviews emphasise observations and the limits of interpretation.
  lesson("p2-t01", "Why does the source of a fungal finding matter?", "Link the finding to the animal, the site and tissue changes. A surface finding and invasion of a lesion carry different weight.", `
paper paw|Identity|Animal and history|A result belongs to a particular animal and clinical history.
hair skin|Hair and scales|Keratinised tissue|Dermatophyte disease involves hair or surface keratin.
ear peanut|Ear|Resident yeast|Malassezia can occur in a healthy ear as well as an inflamed one.
clock paper|Transport history|Sample integrity|Changes before examination can affect the meaning of a finding.
hypha cell|Tissue|Evidence of invasion|Fungal structures within lesions strengthen a causal interpretation.`);

  lesson("p2-t02", "What does a colony tell you about a fungus?", "A medium influences what becomes visible. Surface texture, colour and microscopic structure offer complementary clues. Growth alone cannot establish disease.", `
paper dots|Medium|SDA is a medium|Sabouraud dextrose agar is a laboratory medium, not an identification test.
yeast drop|Yeast|Often smooth|Yeast colonies can look smooth or creamy.
hypha net|Mould|Filamentous texture|Aerial hyphae can give colonies a fuzzy appearance.
rings eye|Pigment|Two different faces|Surface colour and reverse pigmentation can differ.
lens target|Identity|More evidence needed|Unrelated fungi can produce similar-looking colonies.`);

  lesson("p2-t03", "What information disappears when spores detach?", "A detached spore loses its address. The stalk, tip and attachment pattern put it back in context.", `
hypha fork|Hypha|Branching filament|A hypha forms the supporting network.
fork head|Stalk|Shape at the tip|The conidiophore supports spore-bearing structures.
head dots|Head|Swollen tip|A vesicle helps distinguish the typical Aspergillus head.
brush dots|Brush|Branched tip|Penicillium has a branched arrangement.
dots lens|Loose spores|Lost context|A scattered group of spores cannot show its original attachment pattern.`);

  lesson("p2-t04", "What does a blue fungal outline reveal?", "LPCB highlights fungal walls. Read the outline, cross-walls and spore arrangement together. Colour alone carries little taxonomic information.", `
wall eye|Cotton blue|Wall contrast|The dye makes fungal walls easier to distinguish.
hypha broad|Septation|Cross-walls|Septate hyphae show divisions. Other hyphae have few visible septa.
fork net|Branching|Network shape|Branches belong to a connected filament. Crossing lines can mimic branching.
head brush|Spore arrangement|Head or brush|Attachment pattern adds information beyond the colour.
lens target|Limits|Morphology only|A stained outline does not demonstrate viability or prove a species.`);

  lesson("p2-t05", "Does the largest clear zone always mean the best drug?", "Zone diameter and MIC measure different effects. Interpretation depends on validated criteria for the organism, drug and method. Neither result alone predicts clinical success.", `
rings scale|Zone|A diameter|The clear area describes inhibition under particular test conditions.
dots scale|MIC|A concentration|The minimum inhibitory concentration describes an inhibition endpoint.
scale pair|Units|Length vs concentration|A diameter and a concentration cannot be compared as raw numbers.
paper target|Breakpoint|Context matters|Clinical categories require applicable interpretive standards. Some combinations lack them.
paw heart|Patient|Outcome varies|Host health and the site of disease also influence response.`);

  lesson("p2-t06", "Is the key feature a branching filament or a budding cell?", "Compare septate hyphae with budding yeasts and pseudohyphae, then relate the morphology to the affected tissue.", `
bird lung|Bird|Respiratory lesions|Aspergillosis may involve lungs and air sacs.
fork hypha|Aspergillus|Septate branching|Similar branching can occur in other moulds.
mouth yeast|Mucosa|Candida association|Candida may be a commensal or be associated with mucosal plaques.
pseudo bud|Pseudohypha|Pinched junctions|Attached elongated buds show constrictions at the joins.
cell lens|Invasion|Clinical context|Tissue injury and fungal location help separate infection from incidental presence.`);

  lesson("p2-t07", "How many clues can you get from one outline?", "Read the overall growth form first. Then compare the bud, capsule, spore outline or stalk tip.", `
spindle tube|Macroconidia|Spindle vs slender|Compare typical M. canis with the slender macroconidia of some Trichophyton species.
yeast capsule|Capsule|A clear halo|Cryptococcus can show a prominent capsule.
peanut ear|Bud|Peanut shape|Malassezia is a familiar yeast in canine ear cytology.
head brush|Stalk|Head vs brush|Aspergillus and Penicillium differ in spore-bearing architecture.
broad sac|Sporangium|Enclosed spores|A sac with many spores is a typical clue to Mucorales.`);

  lesson("p3-t01", "Can a large absorbance reading hide poor DNA quality?", "Amount, optical purity and integrity are separate questions. A single reading cannot settle all three.", `
cell dna|Source|Mixed cellular material|Cells contain proteins and RNA as well as DNA.
dna wave|Absorbance|Signal near 260 nm|Nucleic acids absorb ultraviolet light. DNA and RNA can both contribute.
scale drop|Concentration|Amount per volume|Equal concentrations can represent different total amounts if volumes differ.
wave pair|Ratios|Optical purity|Absorbance ratios offer clues to contamination but do not establish integrity.
bands lens|Integrity|Fragment distribution|A broad fragment distribution can reflect degradation or other sample features.`);

  lesson("p3-t02", "Can one plasmid account for several bands?", "A circular DNA molecule can occur in several conformations. Shape affects migration, so a band count alone is a poor plasmid count.", `
ring dna|Plasmid|Usually circular DNA|Plasmids are genetic elements distinct from the main chromosome.
loop ring|Supercoiling|Compact shape|Twisting can change how much space a molecule occupies.
ring gap|Open circle|Relaxed structure|A break in one strand can relax a supercoiled plasmid.
blocks scale|Linear DNA|Different reference|A linear size standard need not predict circular DNA mobility accurately.
bands lens|Profile|More than one form|Different bands can represent different conformations of the same plasmid.`);

  lesson("p3-t03", "Why do two DNA fragments travel different distances?", "Charge explains direction. The gel network separates many linear DNA fragments by size. A reference ladder relates position to approximate length.", `
dna out|Charge|Negative backbone|Phosphate groups give DNA a net negative charge.
net blocks|Agarose|Molecular sieve|The network impedes larger linear fragments more strongly.
bands scale|Ladder|Known lengths|Reference bands relate migration distance to approximate fragment length.
bands glow|Brightness|Signal intensity|Brightness reflects staining and DNA amount. It is distinct from position.
ring loop|Shape|An exception|Circular and supercoiled forms may migrate differently from linear standards.`);

  lesson("p3-t04", "Why can a folded protein look smaller on a gel?", "SDS disrupts folding and gives a broadly similar charge-to-mass ratio. The gel estimates apparent subunit mass. Native shape and assembly are separate properties.", `
protein unfolded|Folding|Compact vs extended|The same polypeptide can change shape without a change in its sequence.
repeat protein|SDS|Negative charge|Bound SDS largely masks variation in intrinsic protein charge.
link split|Disulphides|Subunits may separate|Reduction breaks disulphide bonds. SDS alone does not cleave those bonds.
net bands|PAGE|Size-dependent mobility|Smaller denatured polypeptides generally move farther through the gel.
scale pair|Mass|Apparent subunit size|A band can represent a subunit rather than the whole native complex.`);

  lesson("p3-t05", "How can a model help without fooling the eye?", "A sequence shows order, a diagram shows relationships and a 3D view shows spatial proximity. Check what the representation leaves out.", `
blocks dna|Sequence|Order|A sequence shows neighbours along a strand.
protein rings|Structure|Distance in space|Folding can bring distant residues close together.
clock curve|Animation|Order over time|A playback speed need not match biological time.
scale lens|Scale|Relative dimensions|Schematic symbols can exaggerate small features for clarity.
paper target|Evidence|Prediction vs observation|A model supplies an interpretation. Its source determines what claims it supports.`);

  lesson("p3-t06", "Does a band prove that the right sequence is present?", "A band suggests a fragment of a particular apparent length. Identity, control validity and clinical meaning are separate questions.", `
dna blocks|Amplicon|Amplified region|An amplicon represents the amplified stretch of nucleic acid.
bands scale|Position|Approximate size|Position is compared with fragments of known lengths.
shield target|Controls|Interpretability|An invalid control pattern limits conclusions about the sample.
pair blocks|Same length|Different sequences|Two different sequences can produce fragments of equal length.
lens paw|Meaning|Clinical context|A molecular signal alone cannot establish viability or disease.`);

  lesson("p4-t01", "Which anatomical compartment does the route name describe?", "Translate the name into a compartment. The surface, dermis, subcutaneous tissue, muscle and circulation are distinct. Animal procedures require approved supervision.", `
mouth gut|Oral|Digestive tract|Oral exposure involves mucosal and digestive barriers.
skin target|Intradermal|Dermis|The dermis is a layer within skin.
skin dots|Subcutaneous|Beneath skin|Subcutaneous tissue lies below the dermis.
muscle cell|Intramuscular|Muscle tissue|Muscle is a different tissue compartment from the layer beneath skin.
blood heart|Intravenous|Venous circulation|Intravenous refers to the venous bloodstream. Welfare and oversight apply to every route.`);

  lesson("p4-t02", "What does an antibody recognise on a bacterial antigen?", "Separate the carrier particle from the recognised epitope. A single bacterial surface can display many epitopes, some shared with other organisms.", `
rod wall|Whole cell|Multiple components|A bacterial surface can contain proteins and carbohydrates.
protein target|Epitope|A small region|A single antibody recognises a particular molecular feature.
dots net|Soluble antigen|Possible precipitation|Soluble multivalent antigen can form an insoluble lattice with antibody.
rod cluster|Particulate antigen|Possible clumping|Antibody bridges can link particles into a visible aggregate.
pair target|Cross-reaction|Shared feature|Two distinct organisms may share a recognised epitope.`);

  lesson("p4-t03", "What remains in serum and what does its activity mean?", "Serum is the fluid remaining after clotting. Antiserum contains antibodies of interest. Their binding activity and the volume of serum are different properties.", `
blood drop|Serum|Fluid after clotting|Cells and the clot are separate from serum.
drop net|Plasma|Clotting factors retained|Plasma retains fibrinogen, much of which is consumed during clotting.
cell antibody|Antiserum|Specific antibodies|Plasma cells secrete antibodies. Antiserum contains antibodies recognising a particular antigen.
antibody scale|Titre|An assay endpoint|A titre describes detectable activity under a defined assay, not simply protein mass.
clock protein|Stability|Function can change|Protein degradation can reduce binding even when the liquid looks unchanged.`);

  lesson("p4-t04", "Can a concentrated sample still be impure?", "Concentration asks how much is present per volume. Purity asks what fraction is the desired material. Specific activity asks whether it works.", `
drop dots|Serum|Mixed proteins|Serum contains albumin and other proteins alongside immunoglobulins.
scale drop|Concentration|Amount per volume|Reducing volume can concentrate several proteins together.
dots antibody|Purity|Fraction of interest|A greater proportion of antibody means higher antibody purity.
bands lens|Protein pattern|Components visible|Several bands may represent contaminants or different chains of an antibody.
target antibody|Activity|Specific binding|Protein amount alone cannot demonstrate retained antigen recognition.`);

  lesson("p4-t05", "Why can a clumping reaction become weak at either extreme?", "Visible agglutination needs bridges between particles. Excess antibody or excess antigen can limit bridging. A titre reports the last positive dilution under the assay criteria.", `
dots antibody|Particles|Surface epitopes|Antibodies bind features on particle surfaces.
chain cluster|Bridging|Visible clumps|Multiple binding sites allow particles to join into aggregates.
antibody dots|Prozone|Antibody excess|High occupancy can limit bridges between particles.
dots pair|Postzone|Antigen excess|Too few antibody bridges may form across the abundant antigen.
eye scale|Slide vs tube|Screen vs titre|A slide reaction shows visible clumping. A tube series can give an endpoint titre.`);

  lesson("p4-t06", "How can a red button mean two different things?", "HA asks whether cells are linked. HI asks whether a known linking activity was blocked. A button can indicate inhibition only when the relevant controls support it.", `
blood chain|HA|Red-cell linking|Haemagglutination connects red cells into a network.
net mat|Mat|Cells stay spread|A network can give a diffuse red layer across the well.
dots button|Button|Cells settle together|Unlinked cells settle into a compact deposit in a suitable well.
antibody shield|HI|Linking blocked|Specific antibody can prevent haemagglutinin from linking red cells.
mat button|Interpretation|Check the question|A button means no visible HA. In valid HI conditions this can indicate inhibition.`);

  lesson("p4-t07", "Why can two precipitation lines fuse, cross or form a spur?", "A fused line reflects shared recognised antigens, crossing reflects nonidentity and a spur indicates partial identity for that antiserum.", `
dots net|Diffusion|Soluble partners meet|Antigens and antibodies move through gel.
net bands|Equivalence|Visible lattice|A precipitin line forms where proportions permit extensive cross-linking.
fused pair|Identity|Continuous arc|A smooth joined line indicates shared reactivity in this system.
cross split|Nonidentity|Crossing lines|Independent reactions give lines that cross.
spur target|Partial identity|A spur|The spur points towards the antigen lacking the additional recognised determinant.`);

  lesson("p4-t08", "Why does one gel show rings and another show arcs?", "Endpoint radial immunodiffusion relates squared ring diameter to concentration. Immunoelectrophoresis combines separation and immune recognition to produce arcs.", `
drop rings|SRID|Radial diffusion|Antigen spreads through antibody-containing gel.
ring net|Precipitate|Circular boundary|A ring marks the region where an insoluble lattice forms.
scale curve|Endpoint|Diameter squared|Within a calibrated range, squared endpoint diameter relates to concentration.
bands out|Electrophoresis|Separated proteins|Different electrophoretic mobilities separate protein components.
fused protein|Immune arcs|Multiple reactions|Precipitin arcs reflect recognition of separated components by antibodies.`);

  lesson("p4-t09", "Why can a stronger ELISA colour mean less target?", "Follow the enzyme label. In a sandwich format more captured antigen usually retains more label. In a competitive format more sample target can leave less label bound.", `
antibody target|Recognition|Specific binding|Antigen and antibody recognition supplies specificity.
protein drop|Enzyme|Visible signal|An enzyme converts a substrate into a detectable product.
antibody pair|Indirect|Often detects antibody|A labelled secondary antibody can detect bound sample antibody.
sandwich glow|Sandwich|More target, more signal|Within range, captured antigen retains detection antibody and signal rises.
pair gap|Competitive|Signal can fall|Competition can reduce bound label as sample target increases. Interpret with assay controls.`);

  lesson("p4-t10", "Why does delayed swelling take time?", "A sensitised T-cell response recruits and activates other cells. Cellular accumulation explains the delayed firm reaction. It differs from immediate mast-cell release.", `
cell clock|Sensitisation|Memory cells|Prior recognition can leave antigen-specific memory T cells.
mhc2 cd4|Recognition|Presented peptide|A presenting cell can activate a matching helper T cell.
talk engulf|Cytokines|Cell recruitment|Local signals recruit and activate inflammatory cells.
skin clock|Induration|Firm swelling|An infiltrate builds over time and contributes to tissue thickening.
mast burst|Immediate reaction|A different mechanism|Rapid mast-cell mediator release is characteristic of type I hypersensitivity.`);

  lesson("p4-t11", "What makes a veterinary biological traceable?", "Identity, purity, safety and potency describe different aspects of quality. Batch records connect that evidence to the particular product in use.", `
paper target|Identity|Correct product|A product needs a defined identity and intended use.
lens dots|Purity|Unwanted material|Purity concerns material that should not be present.
shield heart|Safety|Adverse effects|Safety evaluation asks about potential harm in the intended use.
scale shield|Potency|Biological activity|Potency concerns the ability to produce a defined biological effect.
paper clock|Traceability|Batch history|A batch identifier connects the product with release records and later reports.`);
})();

// Offline atlas. Coordinates are percentages of the full, uncropped image.
// Each reference uses the existing atlas file and source page. The credits
// below identify the individual creators and institutions shown by those pages.
(function () {
  const photos = window.reviewPhotos = {};
  function link(ids, key, x, y, feature, observation, by) {
    ids.split(" ").forEach(id => { photos[id] = [key, x, y, feature, observation, by]; });
  }
  link("u1-t03 u1-t30", "u1-t03_1", 77, 43, "Leptospira · fine coils",
    "Trace the tight turns along one organism. You need enough resolution to separate neighbouring turns.", "CDC PHIL · Janice Carr");
  link("u1-t05 u1-t21", "u1-t03_2", 42, 44, "E. coli · rod shape",
    "Follow one cell from end to end. The rods are colourised. Shape alone cannot tell you which strain causes disease.", "USDA ARS · Eric Erbe and Christopher Pooley");
  link("u1-t02 u1-t04 p1-t07", "u1-t04_0", 25, 45, "Gram stain · round coccus",
    "Compare the purple sphere with the pink rod. Stain reaction and shape describe two different properties.", "Mikael Häggström");
  link("u1-t07 u1-t09 u1-t12", "u1-t09_0", 41, 33, "S. aureus · biofilm",
    "Find the attached cell clusters. A community in a matrix can tolerate stress through properties that differ from inherited drug resistance.", "CDC PHIL 7488 · Rodney Donlan and Janice Carr");
  link("u1-t13 p1-t13", "u1-t13_0", 62, 55, "S. aureus · clustered cocci",
    "Follow the round cells in several directions. Their grape-like arrangement is the clue. The colours were added to this micrograph.", "CDC PHIL · Matthew Arduino and Janice Haney Carr");
  link("u1-t16", "u1-t16_0", 44, 42, "Listeria · short rod",
    "A small rod tells you little about which organ is affected. Follow the tissue clues in the next scenes.", "CDC PHIL 2287 · Elizabeth White");
  link("u2-t02 p2-t03", "u2-t02_0", 42, 50, "Alternaria · chain of conidia",
    "Follow the joins between the larger, divided spores. Their arrangement is easier to recognise while they remain attached.", "CDC PHIL 3963 · Lucille K. Georg");
  link("u2-t04 p2-t06", "u2-t04_0", 43, 27, "Aspergillus · rounded head",
    "Trace the stalk up to its expanded tip. Compare the rounded head with the branching Penicillium brush in the tour.", "US HHS · CDC");
  link("u2-t05 p2-t07", "u2-t05_0", 63, 43, "M. canis · macroconidium",
    "Trace a spindle from end to end. The bright lines across it are partitions within a single large spore.", "Medmyco · James Scott");
  link("u2-t01 p2-t01", "p2-t01_0", 72, 66, "Microsporum · terminal spore",
    "Follow a blue filament to the rounded cell at its end. The fine threads are hyphae.", "CDC PHIL 3054 · Lucille K. Georg");
  link("p2-t04", "p2-t04_0", 37, 51, "Aspergillus · blue fungal head",
    "Look beyond the blue colour. A stalk and a dense rounded head give the useful shape clues.", "Ajay Kumar Chaurasiya");
  link("u3-t04 p3-t03", "u3-t04_0", 49, 58, "Southern blot · gel",
    "A gel keeps fragments in different positions. A blot preserves that pattern on a support for detection.", "National Cancer Institute · Linda Bartlett");
  link("u4-t10 p4-t09 p5-t15", "u4-t10_0", 54, 49, "ELISA · colour signal",
    "Compare the intensity of neighbouring wells. Interpretation depends on the assay format and its controls.", "Ajpolino");
  link("u4-t11 u4-t12 u4-t13 u4-t18 u5-t07", "u4-t18_0", 49, 50, "T cells around a target",
    "The central blue cell is a cancer cell. The surrounding killer T cells illustrate recognition of an altered host cell.", "US National Institutes of Health");
  link("u5-t01 u5-t02 u5-t25 u5-t26 u5-t27", "u5-t25_0", 50, 25, "Herpesvirus particles",
    "Compare the inner and outer contours. These are human herpesviruses illustrating family structure, not the animal cases that follow.", "CDC PHIL 2171 · E. L. Palmer");
  link("u5-t20", "u5-t20_0", 57, 33, "Eastern equine encephalitis virus",
    "Look for the small dark particles. The micrograph shows the agent. The following scenes explain the roles of its hosts.", "CDC PHIL · Fred Murphy and Sylvia Whitfield");
  link("u4-t03 u4-t07 u4-t19", "calf", 70, 29, "Colostrum · passive protection",
    "A newborn calf receives maternal IgG in colostrum. Follow what happens as that borrowed protection fades.");
})();
