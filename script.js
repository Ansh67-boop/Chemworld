/* ChemSphere v5 — self-contained, no API key required. */
const C={R:'Chemical Reactions and Equations',A:'Acids, Bases and Salts',M:'Metals and Non-metals',C2:'Carbon and its Compounds'};
const rx=(chapter,type,name,eq,obs='—',cond='—')=>({chapter,type,name,eq,obs,cond});
const R=[
rx(C.R,'Combination','Quicklime + water','CaO + H₂O → Ca(OH)₂','Heat is released','—'),
rx(C.R,'Decomposition','Calcium carbonate on heating','CaCO₃ → CaO + CO₂↑','CO₂ evolves','Heat'),
rx(C.R,'Decomposition','Lead nitrate on heating','2Pb(NO₃)₂ → 2PbO + 4NO₂↑ + O₂↑','Yellow PbO; brown NO₂','Heat'),
rx(C.R,'Photodecomposition','Silver chloride in sunlight','2AgCl → 2Ag + Cl₂↑','White AgCl turns grey','Sunlight'),
rx(C.R,'Photodecomposition','Silver bromide in sunlight','2AgBr → 2Ag + Br₂','Pale yellow solid darkens','Sunlight'),
rx(C.R,'Redox','Copper + oxygen','2Cu + O₂ → 2CuO','Black CuO forms','Heat'),
rx(C.R,'Redox','Copper oxide + hydrogen','CuO + H₂ → Cu + H₂O','Black CuO becomes copper','Heat'),
rx(C.R,'Displacement','Iron + copper sulphate','Fe + CuSO₄ → FeSO₄ + Cu','Blue solution becomes pale green; Cu deposits','Aqueous'),
rx(C.R,'Double displacement','Barium chloride + sodium sulphate','BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl','White precipitate','Aqueous'),
rx(C.R,'Displacement','Zinc + hydrochloric acid','Zn + 2HCl → ZnCl₂ + H₂↑','Effervescence; H₂ evolves','Dilute HCl'),
rx(C.R,'Neutralisation','Hydrochloric acid + sodium hydroxide','HCl + NaOH → NaCl + H₂O','Salt and water form','—'),
rx(C.R,'Gas evolution','Sodium carbonate + hydrochloric acid','Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑','Effervescence; CO₂','Dilute HCl'),
rx(C.R,'Neutralisation','Copper oxide + hydrochloric acid','CuO + 2HCl → CuCl₂ + H₂O','Black solid dissolves; blue-green solution','—'),
rx(C.R,'Decomposition','Baking soda on heating','2NaHCO₃ → Na₂CO₃ + H₂O + CO₂↑','CO₂ evolves','Heat'),
rx(C.R,'Combination','Bleaching powder preparation','Ca(OH)₂ + Cl₂ → CaOCl₂ + H₂O','Bleaching powder forms','—'),
rx(C.R,'Hydration','Plaster of Paris + water','CaSO₄·½H₂O + 1½H₂O → CaSO₄·2H₂O','Hard gypsum forms','Water'),
rx(C.R,'Redox','Magnesium + oxygen','2Mg + O₂ → 2MgO','Bright white light; white MgO','Heat'),
rx(C.R,'Displacement','Sodium + water','2Na + 2H₂O → 2NaOH + H₂↑','Hydrogen evolves','—'),
rx(C.R,'Displacement','Zinc + copper sulphate','Zn + CuSO₄ → ZnSO₄ + Cu','Blue fades; copper forms','Aqueous'),
rx(C.R,'Redox','Thermite reaction','Fe₂O₃ + 2Al → Al₂O₃ + 2Fe','Iron forms','Ignition'),
rx(C.R,'Combustion','Hydrogen combustion','2H₂ + O₂ → 2H₂O','Water forms','Ignition'),
rx(C.R,'Combustion','Carbon combustion','C + O₂ → CO₂','CO₂ forms','Heat'),
rx(C.R,'Incomplete combustion','Carbon monoxide formation','2C + O₂ → 2CO','CO forms','Limited oxygen'),
rx(C.R,'Combustion','Sulphur combustion','S + O₂ → SO₂','Sulphur dioxide forms','Heat'),
rx(C.R,'Combustion','Phosphorus combustion','4P + 5O₂ → 2P₂O₅','White solid forms','Ignition'),
rx(C.R,'Combination','Iron + sulphur','Fe + S → FeS','Black iron sulphide','Heat'),
rx(C.R,'Displacement','Copper + silver nitrate','Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag','Silver deposits; solution turns blue','Aqueous'),
rx(C.R,'Displacement','Magnesium + hydrochloric acid','Mg + 2HCl → MgCl₂ + H₂↑','Hydrogen evolves','Dilute HCl'),
rx(C.R,'Displacement','Iron + hydrochloric acid','Fe + 2HCl → FeCl₂ + H₂↑','Hydrogen evolves','Dilute HCl'),
rx(C.R,'Displacement','Aluminium + hydrochloric acid','2Al + 6HCl → 2AlCl₃ + 3H₂↑','Hydrogen evolves','Dilute HCl'),
rx(C.R,'Displacement','Calcium + water','Ca + 2H₂O → Ca(OH)₂ + H₂↑','Hydrogen evolves','—'),
rx(C.R,'Double displacement','Lead nitrate + potassium iodide','Pb(NO₃)₂ + 2KI → PbI₂↓ + 2KNO₃','Bright yellow precipitate','Aqueous'),
rx(C.R,'Double displacement','Silver nitrate + sodium chloride','AgNO₃ + NaCl → AgCl↓ + NaNO₃','White precipitate','Aqueous'),
rx(C.R,'Double displacement','Copper sulphate + sodium hydroxide','CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄','Blue precipitate','Aqueous'),
rx(C.R,'Double displacement','Iron(III) chloride + sodium hydroxide','FeCl₃ + 3NaOH → Fe(OH)₃↓ + 3NaCl','Reddish-brown precipitate','Aqueous'),
rx(C.R,'Decomposition','Water electrolysis','2H₂O → 2H₂↑ + O₂↑','Hydrogen and oxygen form','Electricity'),
rx(C.R,'Decomposition','Potassium chlorate','2KClO₃ → 2KCl + 3O₂↑','Oxygen evolves','Heat'),
rx(C.R,'Decomposition','Mercuric oxide','2HgO → 2Hg + O₂↑','Mercury and oxygen form','Heat'),
rx(C.R,'Redox','Iron oxide + carbon monoxide','Fe₂O₃ + 3CO → 2Fe + 3CO₂','Iron is obtained','Blast furnace'),
rx(C.R,'Redox','Copper oxide + carbon','2CuO + C → 2Cu + CO₂','Copper forms','Heat'),
rx(C.R,'Redox','Copper oxide + carbon monoxide','CuO + CO → Cu + CO₂','Copper forms','Heat'),
rx(C.R,'Combination','Nitrogen + hydrogen','N₂ + 3H₂ ⇌ 2NH₃','Ammonia forms','Catalyst/pressure'),
rx(C.R,'Oxidation','Ferrous ion to ferric ion','4FeCl₂ + O₂ + 4HCl → 4FeCl₃ + 2H₂O','Fe²⁺ oxidised to Fe³⁺','Oxidising conditions'),
rx(C.R,'Precipitation','Calcium chloride + sodium carbonate','CaCl₂ + Na₂CO₃ → CaCO₃↓ + 2NaCl','White precipitate','Aqueous'),
rx(C.R,'Precipitation','Magnesium sulphate + sodium hydroxide','MgSO₄ + 2NaOH → Mg(OH)₂↓ + Na₂SO₄','White precipitate','Aqueous'),
rx(C.R,'Redox','Hydrogen sulphide oxidation','2H₂S + 3O₂ → 2SO₂ + 2H₂O','Sulphur compound oxidised','Oxygen'),
rx(C.R,'Combination','Calcium oxide + carbon dioxide','CaO + CO₂ → CaCO₃','Calcium carbonate forms','—'),
rx(C.R,'Decomposition','Carbonic acid','H₂CO₃ → H₂O + CO₂↑','CO₂ released','—'),
rx(C.R,'Displacement','Aluminium + iron(III) oxide','2Al + Fe₂O₃ → Al₂O₃ + 2Fe','Iron forms','Thermite'),
rx(C.R,'Redox','Copper + sulphur','Cu + S → CuS','Copper sulphide forms','Heat'),
rx(C.R,'Combination','Hydrogen chloride formation','H₂ + Cl₂ → 2HCl','Hydrogen chloride forms','Light/heat'),
rx(C.R,'Combination','Ammonia + hydrogen chloride','NH₃ + HCl → NH₄Cl','White fumes of ammonium chloride','—'),

rx(C.A,'Neutralisation','Hydrochloric acid + sodium hydroxide','HCl + NaOH → NaCl + H₂O','Neutralisation','—'),
rx(C.A,'Acid + metal','Zinc + hydrochloric acid','Zn + 2HCl → ZnCl₂ + H₂↑','Hydrogen evolves','Dilute HCl'),
rx(C.A,'Acid + metal','Magnesium + sulphuric acid','Mg + H₂SO₄ → MgSO₄ + H₂↑','Hydrogen evolves','Dilute acid'),
rx(C.A,'Acid + metal','Iron + sulphuric acid','Fe + H₂SO₄ → FeSO₄ + H₂↑','Hydrogen evolves','Dilute acid'),
rx(C.A,'Acid + carbonate','Sodium carbonate + HCl','Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑','CO₂ effervescence','—'),
rx(C.A,'Acid + hydrogencarbonate','Sodium hydrogencarbonate + HCl','NaHCO₃ + HCl → NaCl + H₂O + CO₂↑','CO₂ effervescence','—'),
rx(C.A,'Acid + carbonate','Calcium carbonate + HCl','CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑','CO₂ evolves','—'),
rx(C.A,'Acid + base','Sulphuric acid + sodium hydroxide','H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O','Neutralisation','—'),
rx(C.A,'Acid + base','Nitric acid + potassium hydroxide','HNO₃ + KOH → KNO₃ + H₂O','Neutralisation','—'),
rx(C.A,'Base + metal','Zinc + sodium hydroxide','Zn + 2NaOH → Na₂ZnO₂ + H₂↑','Hydrogen evolves','Strong base'),
rx(C.A,'Base + metal','Aluminium + sodium hydroxide','2Al + 2NaOH + 2H₂O → 2NaAlO₂ + 3H₂↑','Hydrogen evolves','Aqueous'),
rx(C.A,'Base + ammonium salt','Sodium hydroxide + ammonium chloride','NaOH + NH₄Cl → NaCl + NH₃↑ + H₂O','Ammonia evolves','Warm'),
rx(C.A,'Precipitation','Copper sulphate + sodium hydroxide','CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄','Blue precipitate','Aqueous'),
rx(C.A,'Precipitation','Iron(III) chloride + sodium hydroxide','FeCl₃ + 3NaOH → Fe(OH)₃↓ + 3NaCl','Reddish-brown precipitate','Aqueous'),
rx(C.A,'Salt preparation','Sodium hydroxide + chlorine','2NaOH + Cl₂ → NaCl + NaClO + H₂O','Bleaching compound forms','Cold dilute alkali'),
rx(C.A,'Salt preparation','Calcium hydroxide + chlorine','Ca(OH)₂ + Cl₂ → CaOCl₂ + H₂O','Bleaching powder forms','—'),
rx(C.A,'Decomposition','Sodium hydrogencarbonate','2NaHCO₃ → Na₂CO₃ + H₂O + CO₂↑','CO₂ evolves','Heat'),
rx(C.A,'Hydration','Plaster of Paris to gypsum','CaSO₄·½H₂O + 1½H₂O → CaSO₄·2H₂O','Hard gypsum forms','Water'),
rx(C.A,'Preparation','Washing soda crystallisation','Na₂CO₃ + 10H₂O → Na₂CO₃·10H₂O','Crystals of washing soda','Crystallisation'),
rx(C.A,'Preparation','Baking soda from sodium chloride','NaCl + H₂O + CO₂ + NH₃ → NH₄Cl + NaHCO₃','NaHCO₃ precipitates','Solvay process'),
rx(C.A,'Preparation','Sodium carbonate from baking soda','2NaHCO₃ → Na₂CO₃ + H₂O + CO₂↑','Sodium carbonate forms','Heat'),
rx(C.A,'Acidic oxide','Carbon dioxide + water','CO₂ + H₂O ⇌ H₂CO₃','Carbonic acid forms','—'),
rx(C.A,'Basic oxide + acid','Calcium oxide + hydrochloric acid','CaO + 2HCl → CaCl₂ + H₂O','Neutralisation','—'),
rx(C.A,'Basic oxide + acid','Magnesium oxide + hydrochloric acid','MgO + 2HCl → MgCl₂ + H₂O','Neutralisation','—'),
rx(C.A,'Basic oxide + acid','Copper oxide + sulphuric acid','CuO + H₂SO₄ → CuSO₄ + H₂O','Blue solution forms','Warm'),
rx(C.A,'Acid + indicator','Hydrochloric acid + sodium carbonate','2HCl + Na₂CO₃ → 2NaCl + H₂O + CO₂↑','Gas evolution','—'),
rx(C.A,'Neutralisation','Ethanoic acid + sodium hydroxide','CH₃COOH + NaOH → CH₃COONa + H₂O','Neutralisation','—'),
rx(C.A,'Neutralisation','Ethanoic acid + sodium carbonate','2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂↑','CO₂ evolves','—'),
rx(C.A,'Neutralisation','Ethanoic acid + sodium hydrogencarbonate','CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂↑','Effervescence','—'),
rx(C.A,'Salt reaction','Sodium carbonate + calcium chloride','Na₂CO₃ + CaCl₂ → CaCO₃↓ + 2NaCl','White precipitate','Aqueous'),
rx(C.A,'Salt reaction','Sodium sulphate + barium chloride','Na₂SO₄ + BaCl₂ → BaSO₄↓ + 2NaCl','White precipitate','Aqueous'),
rx(C.A,'Salt reaction','Sodium chloride + silver nitrate','NaCl + AgNO₃ → AgCl↓ + NaNO₃','White precipitate','Aqueous'),

rx(C.M,'Metal + oxygen','Magnesium + oxygen','2Mg + O₂ → 2MgO','White MgO forms','Heat'),
rx(C.M,'Metal + oxygen','Copper + oxygen','2Cu + O₂ → 2CuO','Black CuO forms','Heat'),
rx(C.M,'Metal + water','Sodium + water','2Na + 2H₂O → 2NaOH + H₂↑','Hydrogen evolves','—'),
rx(C.M,'Metal + water','Calcium + water','Ca + 2H₂O → Ca(OH)₂ + H₂↑','Hydrogen evolves','—'),
rx(C.M,'Metal + water','Magnesium + steam','Mg + H₂O(g) → MgO + H₂↑','Hydrogen evolves','Steam'),
rx(C.M,'Metal + steam','Iron + steam','3Fe + 4H₂O(g) → Fe₃O₄ + 4H₂↑','Hydrogen evolves','Steam'),
rx(C.M,'Metal + water','Aluminium + water','2Al + 3H₂O → Al₂O₃ + 3H₂↑','Protected by oxide layer','Generally no visible reaction'),
rx(C.M,'Metal + acid','Zinc + HCl','Zn + 2HCl → ZnCl₂ + H₂↑','Hydrogen evolves','Dilute acid'),
rx(C.M,'Metal + acid','Magnesium + HCl','Mg + 2HCl → MgCl₂ + H₂↑','Hydrogen evolves','Dilute acid'),
rx(C.M,'Metal + acid','Iron + HCl','Fe + 2HCl → FeCl₂ + H₂↑','Hydrogen evolves','Dilute acid'),
rx(C.M,'Metal + acid','Aluminium + HCl','2Al + 6HCl → 2AlCl₃ + 3H₂↑','Hydrogen evolves','Dilute acid'),
rx(C.M,'Metal + salt','Iron + CuSO₄','Fe + CuSO₄ → FeSO₄ + Cu','Blue → pale green','Aqueous'),
rx(C.M,'Metal + salt','Zinc + CuSO₄','Zn + CuSO₄ → ZnSO₄ + Cu','Copper deposits','Aqueous'),
rx(C.M,'Metal + salt','Copper + AgNO₃','Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag','Silver deposits','Aqueous'),
rx(C.M,'Metal + salt','Aluminium + Fe₂O₃','2Al + Fe₂O₃ → Al₂O₃ + 2Fe','Iron forms','Thermite'),
rx(C.M,'Extraction','Iron oxide reduction','Fe₂O₃ + 3CO → 2Fe + 3CO₂','Iron forms','Blast furnace'),
rx(C.M,'Extraction','Zinc oxide reduction','ZnO + C → Zn + CO','Zinc forms','Heat'),
rx(C.M,'Extraction','Copper oxide reduction','2CuO + C → 2Cu + CO₂','Copper forms','Heat'),
rx(C.M,'Roasting','Zinc sulphide roasting','2ZnS + 3O₂ → 2ZnO + 2SO₂','ZnO forms','Roasting'),
rx(C.M,'Roasting','Copper sulphide roasting','2Cu₂S + 3O₂ → 2Cu₂O + 2SO₂','Copper(I) oxide forms','Roasting'),
rx(C.M,'Reduction','Copper(I) oxide + copper sulphide','2Cu₂O + Cu₂S → 6Cu + SO₂','Copper forms','Heat'),
rx(C.M,'Corrosion','Iron rusting simplified','4Fe + 3O₂ → 2Fe₂O₃','Rust forms over time','Moist air'),
rx(C.M,'Corrosion','Copper surface oxidation','2Cu + O₂ → 2CuO','Black coating forms','Air/heat'),
rx(C.M,'Ionic compound','Sodium formation from sodium ion','Na⁺ + e⁻ → Na','Sodium atom forms','Reduction'),
rx(C.M,'Ionic compound','Chlorine formation from chloride ion','2Cl⁻ → Cl₂ + 2e⁻','Chlorine forms','Oxidation'),
rx(C.M,'Displacement','Copper + iron sulphate','Cu + FeSO₄ → No reaction','Copper is less reactive than iron','Aqueous'),
rx(C.M,'Displacement','Silver + copper sulphate','Ag + CuSO₄ → No reaction','No displacement','Aqueous'),
rx(C.M,'Displacement','Gold + copper sulphate','Au + CuSO₄ → No reaction','No displacement','Aqueous'),
rx(C.M,'Metal + acid','Copper + dilute HCl','Cu + HCl → No reaction','No H₂ with dilute non-oxidising acid','—'),
rx(C.M,'Metal + water','Copper + water','Cu + H₂O → No reaction','No reaction','—'),
rx(C.M,'Amphoteric oxide','Zinc oxide + HCl','ZnO + 2HCl → ZnCl₂ + H₂O','ZnO dissolves','—'),
rx(C.M,'Amphoteric oxide','Zinc oxide + NaOH','ZnO + 2NaOH → Na₂ZnO₂ + H₂O','Zincate forms','Strong base'),
rx(C.M,'Amphoteric hydroxide','Aluminium hydroxide + HCl','Al(OH)₃ + 3HCl → AlCl₃ + 3H₂O','Neutralisation','—'),
rx(C.M,'Amphoteric hydroxide','Aluminium hydroxide + NaOH','Al(OH)₃ + NaOH → NaAlO₂ + 2H₂O','Aluminate forms','Strong base'),
rx(C.M,'Extraction','Mercury(II) oxide decomposition','2HgO → 2Hg + O₂↑','Mercury forms','Heat'),
rx(C.M,'Extraction','Silver oxide decomposition','2Ag₂O → 4Ag + O₂↑','Silver forms','Heat'),
rx(C.M,'Extraction','Aluminium oxide electrolysis','2Al₂O₃ → 4Al + 3O₂','Aluminium obtained','Electricity'),
rx(C.M,'Combination','Calcium oxide formation','2Ca + O₂ → 2CaO','Calcium oxide forms','Heat'),
rx(C.M,'Combination','Potassium oxide formation','4K + O₂ → 2K₂O','Potassium oxide forms','—'),

rx(C.C2,'Combustion','Methane combustion','CH₄ + 2O₂ → CO₂ + 2H₂O','Heat and light','Oxygen'),
rx(C.C2,'Combustion','Ethane combustion','2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O','Heat and light','Oxygen'),
rx(C.C2,'Combustion','Propane combustion','C₃H₈ + 5O₂ → 3CO₂ + 4H₂O','Heat and light','Oxygen'),
rx(C.C2,'Combustion','Butane combustion','2C₄H₁₀ + 13O₂ → 8CO₂ + 10H₂O','Heat and light','Oxygen'),
rx(C.C2,'Combustion','Ethanol combustion','C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O','Heat and light','Ignition'),
rx(C.C2,'Combustion','Ethene combustion','C₂H₄ + 3O₂ → 2CO₂ + 2H₂O','Heat and light','Oxygen'),
rx(C.C2,'Combustion','Ethanoic acid combustion','CH₃COOH + 2O₂ → 2CO₂ + 2H₂O','Heat released','Ignition'),
rx(C.C2,'Oxidation','Ethanol to ethanoic acid','CH₃CH₂OH + 2[O] → CH₃COOH + H₂O','Ethanoic acid forms','Oxidising agent'),
rx(C.C2,'Addition','Ethene hydrogenation','C₂H₄ + H₂ → C₂H₆','Ethane forms','Ni catalyst'),
rx(C.C2,'Addition','Ethyne hydrogenation','C₂H₂ + 2H₂ → C₂H₆','Ethane forms','Catalyst'),
rx(C.C2,'Substitution','Methane chlorination','CH₄ + Cl₂ → CH₃Cl + HCl','Substitution product','Sunlight'),
rx(C.C2,'Substitution','Methane bromination','CH₄ + Br₂ → CH₃Br + HBr','Substitution product','Light'),
rx(C.C2,'Esterification','Ethanoic acid + ethanol','CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O','Fruity-smelling ester','Conc. H₂SO₄'),
rx(C.C2,'Hydrolysis','Ester hydrolysis','CH₃COOC₂H₅ + H₂O ⇌ CH₃COOH + C₂H₅OH','Acid and alcohol reform','Acid/base catalysis'),
rx(C.C2,'Acid + carbonate','Ethanoic acid + sodium carbonate','2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂↑','CO₂ evolves','—'),
rx(C.C2,'Acid + hydrogencarbonate','Ethanoic acid + sodium hydrogencarbonate','CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂↑','CO₂ evolves','—'),
rx(C.C2,'Neutralisation','Ethanoic acid + NaOH','CH₃COOH + NaOH → CH₃COONa + H₂O','Neutralisation','—'),
rx(C.C2,'Oxidation','Methanol oxidation','2CH₃OH + 3O₂ → 2CO₂ + 4H₂O','Complete combustion','Oxygen'),
rx(C.C2,'Addition','Ethene + bromine','C₂H₄ + Br₂ → C₂H₄Br₂','Addition product forms','—'),
rx(C.C2,'Addition','Ethene + HCl','C₂H₄ + HCl → C₂H₅Cl','Addition product','—'),
rx(C.C2,'Addition','Ethene + water','C₂H₄ + H₂O → C₂H₅OH','Ethanol forms','Acid catalyst'),
rx(C.C2,'Substitution','Ethane chlorination','C₂H₆ + Cl₂ → C₂H₅Cl + HCl','Substitution','Sunlight'),
rx(C.C2,'Functional group','Ethanol oxidation shorthand','C₂H₅OH + 2[O] → CH₃COOH + H₂O','Alcohol → carboxylic acid','Oxidising agent'),
rx(C.C2,'Dehydration','Ethanol to ethene','C₂H₅OH → C₂H₄ + H₂O','Ethene forms','Conc. H₂SO₄, heat'),
rx(C.C2,'Saponification','Ethyl ethanoate + NaOH','CH₃COOC₂H₅ + NaOH → CH₃COONa + C₂H₅OH','Ester hydrolysis','Alkali'),
rx(C.C2,'Soap chemistry','Sodium stearate formation','C₁₇H₃₅COOH + NaOH → C₁₇H₃₅COONa + H₂O','Soap salt forms','—'),
rx(C.C2,'Polymerisation','Ethene to polyethene','nCH₂=CH₂ → (–CH₂–CH₂–)ₙ','Polyethene forms','Catalyst/pressure'),
rx(C.C2,'Combustion','Propene combustion','2C₃H₆ + 9O₂ → 6CO₂ + 6H₂O','Heat and light','Oxygen'),
rx(C.C2,'Combustion','Ethyne combustion','2C₂H₂ + 5O₂ → 4CO₂ + 2H₂O','Heat and light','Oxygen'),
rx(C.C2,'Addition','Propene hydrogenation','C₃H₆ + H₂ → C₃H₈','Propane forms','Ni catalyst'),
rx(C.C2,'Substitution','Chloroethane hydrolysis','C₂H₅Cl + NaOH → C₂H₅OH + NaCl','Ethanol forms','Aqueous alkali'),
rx(C.C2,'Oxidation','Ethanal oxidation','2CH₃CHO + O₂ → 2CH₃COOH','Ethanoic acid forms','Oxidising conditions'),
rx(C.C2,'Esterification','Methanol + ethanoic acid','CH₃OH + CH₃COOH ⇌ CH₃COOCH₃ + H₂O','Methyl ethanoate forms','Acid catalyst'),
rx(C.C2,'Neutralisation','Benzoic acid + NaOH','C₆H₅COOH + NaOH → C₆H₅COONa + H₂O','Salt forms','—')
];

const types=[...new Set(R.map(x=>x.type))];
const chapters=[C.R,C.A,C.M,C.C2];
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
$('#reactionCount').textContent=R.length+'+';
$('#chapterFilters').innerHTML='<button class="filter-btn active" data-filter="All">All</button>'+chapters.map(c=>`<button class="filter-btn" data-filter="${c}">${c.replace('Chemical Reactions and Equations','Reactions & Equations').replace('Acids, Bases and Salts','Acids • Bases • Salts').replace('Metals and Non-metals','Metals • Non-metals').replace('Carbon and its Compounds','Carbon & Compounds')}</button>`).join('');
$('#typeFilter').innerHTML='<option value="All">All reaction types</option>'+types.map(t=>`<option>${t}</option>`).join('');
let activeChapter='All',activeType='All';
function esc(s){return String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]))}
function renderReactions(){const q=$('#reactionSearch').value.trim().toLowerCase();const data=R.filter(x=>(activeChapter==='All'||x.chapter===activeChapter)&&(activeType==='All'||x.type===activeType)&&(!q||[x.chapter,x.type,x.name,x.eq,x.obs,x.cond].join(' ').toLowerCase().includes(q)));$('#shownCount').textContent=data.length;$('#reactionGrid').innerHTML=data.map((x,i)=>`<article class="reaction-card"><div class="reaction-top"><span class="tag">${esc(x.type)}</span><span class="chapter-tag">${esc(x.chapter.replace('Chemical Reactions and Equations','CH 01').replace('Acids, Bases and Salts','CH 02').replace('Metals and Non-metals','CH 03').replace('Carbon and its Compounds','CH 04'))}</span></div><h3>${esc(x.name)}</h3><div class="eq">${esc(x.eq)}</div><div class="meta"><div><b>Observation:</b> ${esc(x.obs)}</div><div><b>Condition:</b> ${esc(x.cond)}</div></div><button class="copy-btn" data-eq="${esc(x.eq)}">Copy equation</button></article>`).join('');$('#emptyReactions').hidden=data.length!==0;$$('.copy-btn').forEach(b=>b.onclick=()=>copyText(b.dataset.eq));}
$$('.filter-btn').forEach(b=>b.onclick=()=>{activeChapter=b.dataset.filter;$$('.filter-btn').forEach(x=>x.classList.remove('active'));b.classList.add('active');renderReactions()});
$('#typeFilter').onchange=e=>{activeType=e.target.value;renderReactions()};$('#reactionSearch').oninput=renderReactions;
$$('.chapter-card').forEach(b=>b.onclick=()=>{activeChapter=b.dataset.chapter;$('#reactionSearch').value='';$$('.filter-btn').forEach(x=>x.classList.toggle('active',x.dataset.filter===activeChapter));$('#reactions').scrollIntoView({behavior:'smooth'});renderReactions()});
function copyText(t){if(navigator.clipboard)navigator.clipboard.writeText(t);else{const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();document.execCommand('copy');a.remove()}$('#toast').textContent='Equation copied ✓';$('#toast').classList.add('show');setTimeout(()=>$('#toast').classList.remove('show'),1500)}
renderReactions();

const knowledge=[
[/oxidation|reduction|redox/i,'**Oxidation** can mean gain of oxygen, loss of hydrogen or loss of electrons. **Reduction** is the reverse. A useful electron mnemonic is OIL RIG: Oxidation Is Loss, Reduction Is Gain.'],
[/balance|balancing|equation/i,'For a balanced chemical equation, the number of atoms of each element must be the same on both sides. Change coefficients, not chemical formula subscripts.'],
[/combination/i,'A combination reaction gives a single product from two or more reactants. Example: CaO + H₂O → Ca(OH)₂.'],
[/decomposition/i,'A decomposition reaction breaks one compound into two or more simpler substances. It may be caused by heat, light or electricity.'],
[/displacement/i,'In a displacement reaction, a more reactive element displaces a less reactive element from its compound. Example: Fe + CuSO₄ → FeSO₄ + Cu.'],
[/double displacement|precipitation/i,'Double displacement involves exchange of ions. If an insoluble solid forms, it is called a precipitation reaction.'],
[/zn.*hcl|zinc.*hydrochloric/i,'Zn + 2HCl → ZnCl₂ + H₂↑. Zinc displaces hydrogen from hydrochloric acid. The reaction is a displacement reaction.'],
[/co2|carbon dioxide|limewater/i,'Carbon dioxide turns limewater milky because calcium carbonate forms: CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O.'],
[/oxygen|o2|glowing splint/i,'Oxygen supports combustion and relights a glowing splint.'],
[/hydrogen|h2|pop/i,'Hydrogen gives a characteristic pop sound when tested with a flame.'],
[/chlorine|cl2|bleach/i,'Chlorine is a greenish-yellow gas and is associated with bleaching action in moist conditions. For Class 10, remember its role in bleaching powder preparation.'],
[/colour|color|blue|green|black|yellow/i,'High-value colours: CuSO₄ — blue; FeSO₄ — pale green; CuO — black; Cu — reddish-brown; Fe₂O₃ — reddish-brown; PbI₂ — yellow; AgCl — white and turns grey in sunlight.'],
[/acid|base|ph|pH/i,'Acids produce H⁺/H₃O⁺ in water; bases produce OH⁻ in water. pH below 7 is acidic, 7 neutral, above 7 basic.'],
[/baking soda|nahco3/i,'Baking soda is sodium hydrogencarbonate, NaHCO₃. On heating: 2NaHCO₃ → Na₂CO₃ + H₂O + CO₂↑.'],
[/washing soda|na2co3/i,'Washing soda is sodium carbonate decahydrate, Na₂CO₃·10H₂O. It is used for cleaning and softening hard water.'],
[/bleaching powder/i,'Bleaching powder is commonly represented as CaOCl₂ in Class 10 equations. A preparation equation is Ca(OH)₂ + Cl₂ → CaOCl₂ + H₂O.'],
[/plaster of paris|pop/i,'Plaster of Paris is CaSO₄·½H₂O. With water it changes to gypsum: CaSO₄·½H₂O + 1½H₂O → CaSO₄·2H₂O.'],
[/reactivity series|reactive/i,'A simplified Class 10 reactivity order is K > Na > Ca > Mg > Al > Zn > Fe > Pb > H > Cu > Hg > Ag > Au.'],
[/ionic|electrovalent/i,'Ionic compounds form through transfer of electrons and attraction between oppositely charged ions. They generally have high melting points and conduct electricity when molten or in aqueous solution.'],
[/corrosion|rust/i,'Corrosion is the slow deterioration of a metal due to environmental reactions. Rusting of iron needs oxygen and moisture. Painting, oiling, galvanising and alloying can help prevent corrosion.'],
[/carbon|ethanol|ethanoic|hydrocarbon/i,'Class 10 carbon chemistry focuses on covalent bonding, homologous series, hydrocarbons, functional groups, ethanol, ethanoic acid, combustion, oxidation, addition, substitution, soaps and detergents.'],
[/ester|esterification/i,'Esterification: ethanoic acid reacts with ethanol to form ethyl ethanoate and water: CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O.'],
[/soap|detergent/i,'Soaps are sodium or potassium salts of long-chain carboxylic acids. Detergents are generally salts of sulphonates or sulphates and work better than soaps in hard water.'],
[/define|definition/i,'A chemical reaction is a process in which one or more substances change into new substances with different properties.'],
[/quiz|mcq|question/i,'Quick MCQ: Which gas turns limewater milky? A) H₂  B) O₂  C) CO₂  D) N₂. Answer: C) CO₂.'],
[/important|exam|revision|tips/i,'Exam tip: write the balanced equation, add the condition above the arrow when needed, mention the observation, and identify the reaction type.']
];
function answer(q){const hit=knowledge.find(k=>k[0].test(q));if(hit)return hit[1];const words=q.toLowerCase().split(/\s+/).filter(w=>w.length>3);const matches=R.filter(x=>words.some(w=>x.name.toLowerCase().includes(w)||x.eq.toLowerCase().includes(w)));if(matches.length){const x=matches[0];return `Here’s a useful match: **${x.name}**\n\n${x.eq}\n\nType: ${x.type}. Observation: ${x.obs}. Condition: ${x.cond}.`;}return 'I can help with Class 10 Chemistry. Try: “Explain redox”, “zinc + HCl”, “important colours”, “reactivity series”, “ethanol”, “pH”, or “make a quiz”.'}
function md(s){return esc(s).replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>').replace(/\n/g,'<br>')}
function tutorAsk(q){q=q.trim();if(!q)return;$('#chat').insertAdjacentHTML('beforeend',`<div class="bubble user">${esc(q)}</div><div class="bubble bot">${md(answer(q))}</div>`);$('#chat').scrollTop=$('#chat').scrollHeight}
$('#tutorSend').onclick=()=>{tutorAsk($('#tutorInput').value);$('#tutorInput').value=''};$('#tutorInput').onkeydown=e=>{if(e.key==='Enter')$('#tutorSend').click()};$$('.prompt-grid button').forEach(b=>b.onclick=()=>tutorAsk(b.dataset.q));$('#clearChat').onclick=()=>$('#chat').innerHTML='<div class="bubble bot"><b>Fresh session.</b><br>Ask me a Class 10 Chemistry question.</div>';

const elements=[['H','Hydrogen',1,'1.008'],['He','Helium',2,'4.003'],['Li','Lithium',3,'6.94'],['Be','Beryllium',4,'9.012'],['B','Boron',5,'10.81'],['C','Carbon',6,'12.011'],['N','Nitrogen',7,'14.007'],['O','Oxygen',8,'15.999'],['F','Fluorine',9,'18.998'],['Ne','Neon',10,'20.180'],['Na','Sodium',11,'22.990'],['Mg','Magnesium',12,'24.305'],['Al','Aluminium',13,'26.982'],['Si','Silicon',14,'28.085'],['P','Phosphorus',15,'30.974'],['S','Sulfur',16,'32.06'],['Cl','Chlorine',17,'35.45'],['Ar','Argon',18,'39.948'],['K','Potassium',19,'39.098'],['Ca','Calcium',20,'40.078'],['Sc','Scandium',21,'44.956'],['Ti','Titanium',22,'47.867'],['V','Vanadium',23,'50.942'],['Cr','Chromium',24,'51.996'],['Mn','Manganese',25,'54.938'],['Fe','Iron',26,'55.845'],['Co','Cobalt',27,'58.933'],['Ni','Nickel',28,'58.693'],['Cu','Copper',29,'63.546'],['Zn','Zinc',30,'65.38'],['Ga','Gallium',31,'69.723'],['Ge','Germanium',32,'72.630'],['As','Arsenic',33,'74.922'],['Se','Selenium',34,'78.971'],['Br','Bromine',35,'79.904'],['Kr','Krypton',36,'83.798'],['Rb','Rubidium',37,'85.468'],['Sr','Strontium',38,'87.62'],['Y','Yttrium',39,'88.906'],['Zr','Zirconium',40,'91.224'],['Nb','Niobium',41,'92.906'],['Mo','Molybdenum',42,'95.95'],['Tc','Technetium',43,'98'],['Ru','Ruthenium',44,'101.07'],['Rh','Rhodium',45,'102.91'],['Pd','Palladium',46,'106.42'],['Ag','Silver',47,'107.87'],['Cd','Cadmium',48,'112.41'],['In','Indium',49,'114.82'],['Sn','Tin',50,'118.71'],['Sb','Antimony',51,'121.76'],['Te','Tellurium',52,'127.60'],['I','Iodine',53,'126.90'],['Xe','Xenon',54,'131.29'],['Cs','Caesium',55,'132.91'],['Ba','Barium',56,'137.33'],['La','Lanthanum',57,'138.91'],['Ce','Cerium',58,'140.12'],['Pr','Praseodymium',59,'140.91'],['Nd','Neodymium',60,'144.24'],['Pm','Promethium',61,'145'],['Sm','Samarium',62,'150.36'],['Eu','Europium',63,'151.96'],['Gd','Gadolinium',64,'157.25'],['Tb','Terbium',65,'158.93'],['Dy','Dysprosium',66,'162.50'],['Ho','Holmium',67,'164.93'],['Er','Erbium',68,'167.26'],['Tm','Thulium',69,'168.93'],['Yb','Ytterbium',70,'173.05'],['Lu','Lutetium',71,'174.97'],['Hf','Hafnium',72,'178.49'],['Ta','Tantalum',73,'180.95'],['W','Tungsten',74,'183.84'],['Re','Rhenium',75,'186.21'],['Os','Osmium',76,'190.23'],['Ir','Iridium',77,'192.22'],['Pt','Platinum',78,'195.08'],['Au','Gold',79,'196.97'],['Hg','Mercury',80,'200.59'],['Tl','Thallium',81,'204.38'],['Pb','Lead',82,'207.2'],['Bi','Bismuth',83,'208.98'],['Po','Polonium',84,'209'],['At','Astatine',85,'210'],['Rn','Radon',86,'222'],['Fr','Francium',87,'223'],['Ra','Radium',88,'226'],['Ac','Actinium',89,'227'],['Th','Thorium',90,'232.04'],['Pa','Protactinium',91,'231.04'],['U','Uranium',92,'238.03'],['Np','Neptunium',93,'237'],['Pu','Plutonium',94,'244'],['Am','Americium',95,'243'],['Cm','Curium',96,'247'],['Bk','Berkelium',97,'247'],['Cf','Californium',98,'251'],['Es','Einsteinium',99,'252'],['Fm','Fermium',100,'257'],['Md','Mendelevium',101,'258'],['No','Nobelium',102,'259'],['Lr','Lawrencium',103,'266'],['Rf','Rutherfordium',104,'267'],['Db','Dubnium',105,'268'],['Sg','Seaborgium',106,'269'],['Bh','Bohrium',107,'270'],['Hs','Hassium',108,'277'],['Mt','Meitnerium',109,'278'],['Ds','Darmstadtium',110,'281'],['Rg','Roentgenium',111,'282'],['Cn','Copernicium',112,'285'],['Nh','Nihonium',113,'286'],['Fl','Flerovium',114,'289'],['Mc','Moscovium',115,'290'],['Lv','Livermorium',116,'293'],['Ts','Tennessine',117,'294'],['Og','Oganesson',118,'294']];
function renderElements(){const q=$('#elementSearch').value.toLowerCase().trim();$('#periodicGrid').innerHTML=elements.map((e,i)=>`<button class="el ${q&&!(e[0]+' '+e[1]).toLowerCase().includes(q)?'hidden':''}" data-i="${i}"><b>${e[0]}</b><small>${e[2]}</small></button>`).join('');$$('.el').forEach(b=>b.onclick=()=>{const e=elements[+b.dataset.i];$$('.el').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');$('#elementInfo').innerHTML=`<span>ELEMENT ${e[2]}</span><b>${e[1]} (${e[0]})</b><small>Relative atomic mass: ${e[3]}</small>`})}$('#elementSearch').oninput=renderElements;renderElements();

const flashes=['What is oxidation?','What is a combination reaction?','What is the pH of a neutral solution?','Name the gas that turns limewater milky.','What is the colour of CuSO₄ solution?','What is the formula of washing soda?','What is the formula of baking soda?','What is corrosion?','What is a homologous series?','What is esterification?','What is the test for hydrogen?','What is the role of a catalyst?'];let fi=0;function showFlash(){$('#flashcard').textContent=flashes[fi];$('#flashIndex').textContent=`${fi+1} / ${flashes.length}`}$('#nextFlash').onclick=()=>{fi=(fi+1)%flashes.length;showFlash()};$('#prevFlash').onclick=()=>{fi=(fi+flashes.length-1)%flashes.length;showFlash()};showFlash();
const qs=[['Which gas turns limewater milky?',['H₂','O₂','CO₂','N₂'],2],['CuSO₄ solution is commonly…',['Blue','Black','Yellow','Grey'],0],['Zn + HCl is a…',['Combination','Displacement','Decomposition','Neutralisation'],1],['Oxidation can mean…',['Gain of oxygen','Gain of hydrogen','Only melting','No change'],0],['Baking soda is…',['NaCl','NaHCO₃','Na₂CO₃','CaCO₃'],1],['pH 3 is…',['Basic','Neutral','Acidic','Always salt'],2],['AgCl in sunlight undergoes…',['Combination','Photodecomposition','Neutralisation','Displacement'],1],['Fe + CuSO₄ gives…',['FeSO₄ + Cu','Fe₂O₃ + Cu','CuO + Fe','No reaction'],0],['Ethene mainly undergoes…',['Addition','Substitution only','Neutralisation','Precipitation'],0],['Plaster of Paris reacts with water to form…',['NaCl','Gypsum','Bleaching powder','Baking soda'],1]];let qi=0,score=0,answered=false;function showQuiz(){const q=qs[qi];answered=false;$('#quizIndex').textContent=`${qi+1} / ${qs.length}`;$('#quizQuestion').textContent=q[0];$('#quizAnswers').innerHTML=q[1].map((a,i)=>`<button data-i="${i}">${a}</button>`).join('');$('#quizResult').textContent='';$$('#quizAnswers button').forEach(b=>b.onclick=()=>{if(answered)return;answered=true;const ok=+b.dataset.i===q[2];if(ok){score++;b.classList.add('correct');$('#quizResult').textContent='Correct ✓ Nice work.'}else{b.classList.add('wrong');$('#quizResult').textContent=`Not quite. Correct answer: ${q[1][q[2]]}`;$$('#quizAnswers button')[q[2]].classList.add('correct')}$('#scoreBadge').textContent=`Score ${score}`})}$('#nextQuestion').onclick=()=>{qi=(qi+1)%qs.length;showQuiz()};showQuiz();
const defs=[['Chemical reaction','A process in which reactants change into new substances with different properties.'],['Oxidation','Gain of oxygen, loss of hydrogen or loss of electrons.'],['Reduction','Loss of oxygen, gain of hydrogen or gain of electrons.'],['Neutralisation','Reaction of an acid with a base to form salt and water.'],['Precipitation','Formation of an insoluble solid from solutions.'],['Corrosion','Slow deterioration of a metal due to environmental reactions.'],['Reactivity series','Arrangement of metals in decreasing order of reactivity.'],['Homologous series','Family of organic compounds with the same functional group and similar chemical properties, differing by –CH₂– units.'],['Esterification','Formation of an ester from an alcohol and a carboxylic acid, usually with an acid catalyst.'],['Catalyst','A substance that changes reaction rate without being consumed overall.'],['pH','A scale used to express how acidic or basic an aqueous solution is.'],['Functional group','An atom or group of atoms that determines characteristic reactions of an organic compound.']];$('#definitionGrid').innerHTML=defs.map(d=>`<article class="definition"><h3>${d[0]}</h3><p>${d[1]}</p></article>`).join('');

function goGlobal(){const q=$('#globalSearch').value.trim();$('#reactionSearch').value=q;activeChapter='All';activeType='All';$$('.filter-btn').forEach(x=>x.classList.toggle('active',x.dataset.filter==='All'));$('#typeFilter').value='All';renderReactions();$('#reactions').scrollIntoView({behavior:'smooth'})}$('#globalSearchBtn').onclick=goGlobal;$('#globalSearch').onkeydown=e=>{if(e.key==='Enter')goGlobal()};
window.addEventListener('scroll',()=>{const h=document.documentElement;$('#progress').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'});
$('#themeBtn').onclick=()=>{document.body.classList.toggle('light');$('#themeBtn').textContent=document.body.classList.contains('light')?'☀':'☾'};
$('#menuBtn').onclick=()=>$('#mobileNav').classList.toggle('open');$$('#mobileNav a').forEach(a=>a.onclick=()=>$('#mobileNav').classList.remove('open'));


const RX_DETAIL = [
{c:"Chemical Reactions",n:"Iron + Copper Sulphate",e:"Fe + CuSO₄ → FeSO₄ + Cu",t:"Displacement / Redox",o:"Blue CuSO₄ solution becomes pale green and copper is deposited.",cond:"Aqueous solution",g:"No gas",why:"Iron is more reactive than copper, so it displaces copper from its salt.",exam:"Classic displacement reaction; learn the colour change.",i:"Must Learn"},
{c:"Chemical Reactions",n:"Barium Chloride + Sodium Sulphate",e:"BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl",t:"Double Displacement / Precipitation",o:"A white BaSO₄ precipitate forms.",cond:"Aqueous solutions",g:"No gas",why:"The ions exchange partners and insoluble barium sulphate precipitates.",exam:"Remember: white precipitate = BaSO₄.",i:"Must Learn"},
{c:"Chemical Reactions",n:"Lead Nitrate on Heating",e:"2Pb(NO₃)₂ → 2PbO + 4NO₂ + O₂",t:"Decomposition / Redox",o:"Yellow PbO forms and brown NO₂ gas is released.",cond:"Strong heating",g:"NO₂ and O₂",why:"One compound breaks into simpler substances on heating.",exam:"Brown NO₂ fumes and yellow PbO are key observations.",i:"Must Learn"},
{c:"Chemical Reactions",n:"Silver Chloride in Sunlight",e:"2AgCl → 2Ag + Cl₂",t:"Photochemical Decomposition",o:"White AgCl turns grey.",cond:"Sunlight",g:"Chlorine",why:"Light supplies energy to decompose silver chloride.",exam:"Photochemical reaction; white → grey.",i:"Must Learn"},
{c:"Chemical Reactions",n:"Copper Oxide + Hydrogen",e:"CuO + H₂ → Cu + H₂O",t:"Redox",o:"Black CuO changes to reddish-brown copper.",cond:"Heat",g:"No gas evolved",why:"Hydrogen removes oxygen from CuO; CuO is reduced.",exam:"CuO = black, Cu = reddish-brown.",i:"Must Learn"},
{c:"Acids, Bases & Salts",n:"Zinc + Hydrochloric Acid",e:"Zn + 2HCl → ZnCl₂ + H₂↑",t:"Displacement / Redox",o:"Effervescence occurs and hydrogen is evolved.",cond:"Dilute HCl",g:"H₂",why:"Zinc is above hydrogen in the reactivity series and displaces it.",exam:"Hydrogen gives a pop sound with a burning splint.",i:"Must Learn"},
{c:"Acids, Bases & Salts",n:"Sodium Carbonate + HCl",e:"Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑",t:"Acid + Carbonate",o:"Brisk effervescence.",cond:"Dilute HCl",g:"CO₂",why:"Carbonate reacts with acid to form carbonic acid, which decomposes into CO₂ and water.",exam:"CO₂ turns limewater milky.",i:"Must Learn"},
{c:"Acids, Bases & Salts",n:"CO₂ + Limewater",e:"CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O",t:"Precipitation",o:"Limewater turns milky.",cond:"Pass CO₂ through limewater",g:"No gas",why:"Insoluble CaCO₃ forms.",exam:"Milky limewater is the standard CO₂ test.",i:"Must Learn"},
{c:"Acids, Bases & Salts",n:"Baking Soda on Heating",e:"2NaHCO₃ → Na₂CO₃ + H₂O + CO₂↑",t:"Decomposition",o:"CO₂ is evolved.",cond:"Heat",g:"CO₂",why:"Sodium hydrogen carbonate decomposes on heating.",exam:"Used in baking; CO₂ helps dough rise.",i:"Important"},
{c:"Acids, Bases & Salts",n:"Bleaching Powder Preparation",e:"Ca(OH)₂ + Cl₂ → CaOCl₂ + H₂O",t:"Combination",o:"Bleaching powder is formed.",cond:"Dry slaked lime + chlorine",g:"No gas evolved",why:"Chlorine reacts with dry slaked lime.",exam:"Know the formula CaOCl₂.",i:"Important"},
{c:"Acids, Bases & Salts",n:"Plaster of Paris Setting",e:"CaSO₄·½H₂O + 1½H₂O → CaSO₄·2H₂O",t:"Hydration",o:"A hard gypsum mass forms.",cond:"Add water",g:"No gas",why:"Plaster of Paris combines with water to form gypsum.",exam:"POP sets into gypsum.",i:"Must Learn"},
{c:"Metals & Non-metals",n:"Sodium + Water",e:"2Na + 2H₂O → 2NaOH + H₂↑",t:"Displacement / Redox",o:"Very vigorous reaction; heat is released and hydrogen evolves.",cond:"Water",g:"H₂",why:"Highly reactive sodium displaces hydrogen from water.",exam:"Sodium is stored under kerosene.",i:"Must Learn"},
{c:"Metals & Non-metals",n:"Thermite Reaction",e:"Fe₂O₃ + 2Al → Al₂O₃ + 2Fe",t:"Displacement / Redox",o:"Molten iron is produced with intense heat.",cond:"Ignition",g:"No gas",why:"Aluminium is more reactive and reduces iron(III) oxide.",exam:"Used in welding railway tracks.",i:"Must Learn"},
{c:"Metals & Non-metals",n:"Zinc Ore Roasting",e:"2ZnS + 3O₂ → 2ZnO + 2SO₂",t:"Roasting / Oxidation",o:"Zinc oxide forms.",cond:"Heat in excess air",g:"SO₂",why:"Sulphide ore is converted into oxide by heating in air.",exam:"Roasting is for sulphide ores.",i:"Important"},
{c:"Metals & Non-metals",n:"Zinc Carbonate Calcination",e:"ZnCO₃ → ZnO + CO₂",t:"Calcination / Decomposition",o:"Zinc oxide forms.",cond:"Strong heating",g:"CO₂",why:"Carbonate ore decomposes on heating.",exam:"Calcination is generally used for carbonate ores.",i:"Important"},
{c:"Carbon & Its Compounds",n:"Methane Combustion",e:"CH₄ + 2O₂ → CO₂ + 2H₂O",t:"Combustion / Oxidation",o:"Heat and light are released.",cond:"Ignition",g:"CO₂",why:"Hydrocarbon burns in oxygen to form CO₂ and water.",exam:"Complete combustion gives CO₂ + H₂O.",i:"Must Learn"},
{c:"Carbon & Its Compounds",n:"Ethene Hydrogenation",e:"C₂H₄ + H₂ → C₂H₆",t:"Addition",o:"Unsaturated ethene becomes saturated ethane.",cond:"Ni catalyst",g:"No gas",why:"Hydrogen adds across the C=C double bond.",exam:"Vegetable oil hydrogenation uses this principle.",i:"Must Learn"},
{c:"Carbon & Its Compounds",n:"Methane Chlorination",e:"CH₄ + Cl₂ → CH₃Cl + HCl",t:"Substitution",o:"A hydrogen atom is replaced by chlorine.",cond:"Sunlight",g:"No gas",why:"Alkanes undergo substitution in the presence of sunlight.",exam:"Sunlight is the key condition.",i:"Must Learn"},
{c:"Carbon & Its Compounds",n:"Ethanol Oxidation",e:"CH₃CH₂OH + 2[O] → CH₃COOH + H₂O",t:"Oxidation",o:"Ethanol is converted into ethanoic acid.",cond:"Oxidising agent",g:"No gas",why:"Ethanol gains oxygen / loses hydrogen to form ethanoic acid.",exam:"Alcohol → carboxylic acid.",i:"Must Learn"},
{c:"Carbon & Its Compounds",n:"Ethanol Dehydration",e:"C₂H₅OH → C₂H₄ + H₂O",t:"Dehydration / Elimination",o:"Ethene is produced.",cond:"Conc. H₂SO₄, 443 K",g:"No gas",why:"Water is removed from ethanol.",exam:"Remember 443 K and conc. H₂SO₄.",i:"Must Learn"},
{c:"Carbon & Its Compounds",n:"Esterification",e:"CH₃COOH + C₂H₅OH ⇌ CH₃COOC₂H₅ + H₂O",t:"Esterification",o:"A sweet/fruity-smelling ester forms.",cond:"Conc. H₂SO₄ + heat",g:"No gas",why:"Ethanoic acid reacts reversibly with ethanol to form an ester.",exam:"Ethyl ethanoate has a fruity smell.",i:"Must Learn"},
{c:"Carbon & Its Compounds",n:"Saponification",e:"CH₃COOC₂H₅ + NaOH → CH₃COONa + C₂H₅OH",t:"Alkaline Hydrolysis",o:"Ester breaks into salt and alcohol.",cond:"NaOH, heat",g:"No gas",why:"Alkali hydrolyses the ester.",exam:"Saponification is important in soap chemistry.",i:"Important"}
];
function rxRender(){
 const q=(document.getElementById("rxSearch")?.value||"").toLowerCase();
 const c=document.getElementById("rxChapter")?.value||"All", t=document.getElementById("rxType")?.value||"All", im=document.getElementById("rxImportance")?.value||"All";
 const d=RX_DETAIL.filter(x=>(c==="All"||x.c===c)&&(t==="All"||x.t.toLowerCase().includes(t.toLowerCase()))&&(im==="All"||x.i===im)&&(!q||Object.values(x).join(" ").toLowerCase().includes(q)));
 const grid=document.getElementById("rxExplorerGrid"); if(!grid)return;
 document.getElementById("rxCount").textContent=d.length;
 grid.innerHTML=d.map((x,i)=>`<article class="rx-card rx-card-pro"><div class="rx-top"><span class="rx-pill">${x.c}</span><span class="rx-stars">${x.i==="Must Learn"?"⭐ Must Learn":"🔥 Important"}</span></div><h3>${x.n}</h3><div class="rx-equation"><span>🧪 Balanced equation</span><strong>${x.e}</strong></div><div class="rx-info rx-info-pro"><div><b>🔬 Reaction type</b>${x.t}</div><div><b>⚙️ Condition / catalyst</b>${x.cond}</div><div><b>👀 Observation</b>${x.o}</div><div><b>🎨 Colour change</b>${x.colour||"No characteristic colour change specified"}</div><div><b>💨 Gas / product</b>${x.g}</div><div><b>⭐ Importance</b>${x.i}</div></div><div class="rx-actions"><button data-rx="${i}" class="rx-toggle">📖 Full explanation</button><button class="rx-copy" data-eq="${x.e}">📋 Copy equation</button></div><div class="rx-detail" id="rxd${i}"><p><strong>🧠 Why does it happen?</strong> ${x.why}</p><p><strong>📝 Exam tip</strong> ${x.exam}</p><p><strong>📖 Full explanation</strong> The reactants undergo ${x.t.toLowerCase()} under the stated condition. In the exam, write the balanced equation first, then mention the condition and the most important observation or product.</p><p><strong>✍️ Exam-ready answer</strong> ${x.e} — ${x.o} Condition: ${x.cond}.</p></div></article>`).join("")||"<p>No matching reactions found. Try another search or filter.</p>";
 grid.querySelectorAll(".rx-toggle").forEach(b=>b.onclick=()=>document.getElementById("rxd"+b.dataset.rx).classList.toggle("show"));
 grid.querySelectorAll(".rx-copy").forEach(b=>b.onclick=()=>navigator.clipboard?.writeText(b.dataset.eq));
}
["rxSearch","rxChapter","rxType","rxImportance"].forEach(id=>document.getElementById(id)?.addEventListener(id==="rxSearch"?"input":"change",rxRender));
rxRender();

<script>
const PT_ELEMENTS=[["H", "Hydrogen", "Nonmetal", 1, 1, 1.008], ["He", "Helium", "Noble Gas", 2, 18, 4.003], ["Li", "Lithium", "Alkali Metal", 3, 1, 6.94], ["Be", "Beryllium", "Alkaline Earth", 4, 2, 9.012], ["B", "Boron", "Metalloid", 5, 13, 10.81], ["C", "Carbon", "Nonmetal", 6, 14, 12.011], ["N", "Nitrogen", "Nonmetal", 7, 15, 14.007], ["O", "Oxygen", "Nonmetal", 8, 16, 15.999], ["F", "Fluorine", "Halogen", 9, 17, 18.998], ["Ne", "Neon", "Noble Gas", 10, 18, 20.18], ["Na", "Sodium", "Alkali Metal", 11, 1, 22.99], ["Mg", "Magnesium", "Alkaline Earth", 12, 2, 24.305], ["Al", "Aluminium", "Post-transition Metal", 13, 13, 26.982], ["Si", "Silicon", "Metalloid", 14, 14, 28.085], ["P", "Phosphorus", "Nonmetal", 15, 15, 30.974], ["S", "Sulfur", "Nonmetal", 16, 16, 32.06], ["Cl", "Chlorine", "Halogen", 17, 17, 35.45], ["Ar", "Argon", "Noble Gas", 18, 18, 39.948], ["K", "Potassium", "Alkali Metal", 19, 1, 39.098], ["Ca", "Calcium", "Alkaline Earth", 20, 2, 40.078], ["Sc", "Scandium", "Transition Metal", 21, 3, 44.956], ["Ti", "Titanium", "Transition Metal", 22, 4, 47.867], ["V", "Vanadium", "Transition Metal", 23, 5, 50.942], ["Cr", "Chromium", "Transition Metal", 24, 6, 51.996], ["Mn", "Manganese", "Transition Metal", 25, 7, 54.938], ["Fe", "Iron", "Transition Metal", 26, 8, 55.845], ["Co", "Cobalt", "Transition Metal", 27, 9, 58.933], ["Ni", "Nickel", "Transition Metal", 28, 10, 58.693], ["Cu", "Copper", "Transition Metal", 29, 11, 63.546], ["Zn", "Zinc", "Transition Metal", 30, 12, 65.38], ["Ga", "Gallium", "Post-transition Metal", 31, 13, 69.723], ["Ge", "Germanium", "Metalloid", 32, 14, 72.63], ["As", "Arsenic", "Metalloid", 33, 15, 74.922], ["Se", "Selenium", "Nonmetal", 34, 16, 78.971], ["Br", "Bromine", "Halogen", 35, 17, 79.904], ["Kr", "Krypton", "Noble Gas", 36, 18, 83.798], ["Rb", "Rubidium", "Alkali Metal", 37, 1, 85.468], ["Sr", "Strontium", "Alkaline Earth", 38, 2, 87.62], ["Y", "Yttrium", "Transition Metal", 39, 3, 88.906], ["Zr", "Zirconium", "Transition Metal", 40, 4, 91.224], ["Nb", "Niobium", "Transition Metal", 41, 5, 92.906], ["Mo", "Molybdenum", "Transition Metal", 42, 6, 95.95], ["Tc", "Technetium", "Transition Metal", 43, 7, 98], ["Ru", "Ruthenium", "Transition Metal", 44, 8, 101.07], ["Rh", "Rhodium", "Transition Metal", 45, 9, 102.91], ["Pd", "Palladium", "Transition Metal", 46, 10, 106.42], ["Ag", "Silver", "Transition Metal", 47, 11, 107.87], ["Cd", "Cadmium", "Transition Metal", 48, 12, 112.41], ["In", "Indium", "Post-transition Metal", 49, 13, 114.82], ["Sn", "Tin", "Post-transition Metal", 50, 14, 118.71], ["Sb", "Antimony", "Metalloid", 51, 15, 121.76], ["Te", "Tellurium", "Metalloid", 52, 16, 127.6], ["I", "Iodine", "Halogen", 53, 17, 126.9], ["Xe", "Xenon", "Noble Gas", 54, 18, 131.29], ["Cs", "Cesium", "Alkali Metal", 55, 1, 132.91], ["Ba", "Barium", "Alkaline Earth", 56, 2, 137.33], ["La", "Lanthanum", "Lanthanide", 57, 3, 138.91], ["Hf", "Hafnium", "Transition Metal", 72, 4, 178.49], ["Ta", "Tantalum", "Transition Metal", 73, 5, 180.95], ["W", "Tungsten", "Transition Metal", 74, 6, 183.84], ["Re", "Rhenium", "Transition Metal", 75, 7, 186.21], ["Os", "Osmium", "Transition Metal", 76, 8, 190.23], ["Ir", "Iridium", "Transition Metal", 77, 9, 192.22], ["Pt", "Platinum", "Transition Metal", 78, 10, 195.08], ["Au", "Gold", "Transition Metal", 79, 11, 196.97], ["Hg", "Mercury", "Transition Metal", 80, 12, 200.59], ["Tl", "Thallium", "Post-transition Metal", 81, 13, 204.38], ["Pb", "Lead", "Post-transition Metal", 82, 14, 207.2], ["Bi", "Bismuth", "Post-transition Metal", 83, 15, 208.98], ["Po", "Polonium", "Metalloid", 84, 16, 209], ["At", "Astatine", "Halogen", 85, 17, 210], ["Rn", "Radon", "Noble Gas", 86, 18, 222], ["Fr", "Francium", "Alkali Metal", 87, 1, 223], ["Ra", "Radium", "Alkaline Earth", 88, 2, 226], ["Ac", "Actinium", "Actinide", 89, 3, 227], ["Rf", "Rutherfordium", "Transition Metal", 104, 4, 267], ["Db", "Dubnium", "Transition Metal", 105, 5, 268], ["Sg", "Seaborgium", "Transition Metal", 106, 6, 269], ["Bh", "Bohrium", "Transition Metal", 107, 7, 270], ["Hs", "Hassium", "Transition Metal", 108, 8, 277], ["Mt", "Meitnerium", "Transition Metal", 109, 9, 278], ["Ds", "Darmstadtium", "Transition Metal", 110, 10, 281], ["Rg", "Roentgenium", "Transition Metal", 111, 11, 282], ["Cn", "Copernicium", "Transition Metal", 112, 12, 285], ["Nh", "Nihonium", "Post-transition Metal", 113, 13, 286], ["Fl", "Flerovium", "Post-transition Metal", 114, 14, 289], ["Mc", "Moscovium", "Post-transition Metal", 115, 15, 290], ["Lv", "Livermorium", "Post-transition Metal", 116, 16, 293], ["Ts", "Tennessine", "Halogen", 117, 17, 294], ["Og", "Oganesson", "Noble Gas", 118, 18, 294]];
const PT_LANT=[["Ce", "Cerium", 58, 140.12], ["Pr", "Praseodymium", 59, 140.91], ["Nd", "Neodymium", 60, 144.24], ["Pm", "Promethium", 61, 145], ["Sm", "Samarium", 62, 150.36], ["Eu", "Europium", 63, 151.96], ["Gd", "Gadolinium", 64, 157.25], ["Tb", "Terbium", 65, 158.93], ["Dy", "Dysprosium", 66, 162.5], ["Ho", "Holmium", 67, 164.93], ["Er", "Erbium", 68, 167.26], ["Tm", "Thulium", 69, 168.93], ["Yb", "Ytterbium", 70, 173.05], ["Lu", "Lutetium", 71, 174.97]]; const PT_ACT=[["Th", "Thorium", 90, 232.04], ["Pa", "Protactinium", 91, 231.04], ["U", "Uranium", 92, 238.03], ["Np", "Neptunium", 93, 237], ["Pu", "Plutonium", 94, 244], ["Am", "Americium", 95, 243], ["Cm", "Curium", 96, 247], ["Bk", "Berkelium", 97, 247], ["Cf", "Californium", 98, 251], ["Es", "Einsteinium", 99, 252], ["Fm", "Fermium", 100, 257], ["Md", "Mendelevium", 101, 258], ["No", "Nobelium", 102, 259], ["Lr", "Lawrencium", 103, 266]];

const PT_FACTS={
H:["Hydrogen","1.008","Period 1 • Group 1","Nonmetal","Lightest element; forms water with oxygen."],
He:["Helium","4.003","Period 1 • Group 18","Noble Gas","Very unreactive noble gas used in balloons and cryogenics."],
C:["Carbon","12.011","Period 2 • Group 14","Nonmetal","Key element of organic chemistry; forms many compounds."],
O:["Oxygen","15.999","Period 2 • Group 16","Nonmetal","Supports combustion and is essential for respiration."],
Na:["Sodium","22.990","Period 3 • Group 1","Alkali Metal","Highly reactive metal; reacts vigorously with water."],
Mg:["Magnesium","24.305","Period 3 • Group 2","Alkaline Earth","Burns with a bright white flame."],
Al:["Aluminium","26.982","Period 3 • Group 13","Post-transition Metal","Light metal protected by an oxide layer."],
Cl:["Chlorine","35.45","Period 3 • Group 17","Halogen","Reactive halogen used in water treatment."],
Fe:["Iron","55.845","Period 4 • Group 8","Transition Metal","Important structural metal and part of steel."],
Cu:["Copper","63.546","Period 4 • Group 11","Transition Metal","Excellent conductor; forms blue-green salts."],
Zn:["Zinc","65.38","Period 4 • Group 12","Transition Metal","Used for galvanising iron and in brass."],
Ag:["Silver","107.87","Period 5 • Group 11","Transition Metal","Highly conductive metal; AgCl is photosensitive."],
Au:["Gold","196.97","Period 6 • Group 11","Transition Metal","Unreactive, valuable metal used in jewellery and electronics."]
};
function ptFamilyClass(f){return f}
function ptRender(){
 const q=(document.getElementById("ptSearch")?.value||"").toLowerCase();
 const fam=document.getElementById("ptFamily")?.value||"All";
 const periodOf=z=> z<=2?1:z<=10?2:z<=18?3:z<=36?4:z<=54?5:z<=86?6:7;
 const all=PT_ELEMENTS.map(x=>({s:x[0],n:x[1],f:x[2],z:x[3],g:x[4],m:x[5],period:periodOf(x[3])}));
 const extra=[
   ...PT_LANT.map(x=>({s:x[0],n:x[1],f:"Lanthanide",z:x[2],g:0,m:x[3],period:8,extra:true})),
   ...PT_ACT.map(x=>({s:x[0],n:x[1],f:"Actinide",z:x[2],g:0,m:x[3],period:9,extra:true}))
 ];
 const source=[...all,...extra];
 const arr=source.filter(x=>(fam==="All"||x.f===fam)&&(!q||`${x.s} ${x.n} ${x.f} ${x.z}`.toLowerCase().includes(q)));
 const grid=document.getElementById("periodicProGrid"); if(!grid)return;
 grid.innerHTML=arr.map(x=>{
   let col=x.g, row=x.period+1;
   if(x.period===8) col=4+(x.z-58);
   if(x.period===9) col=4+(x.z-90);
   const pos=(col>=1&&col<=18)?`grid-column:${col};grid-row:${row};`:"";
   return `<button class="pt-cell" style="${pos}" data-family="${x.f}" data-symbol="${x.s}" data-z="${x.z}" title="${x.n}"><span class="pt-num">${x.z}</span><span class="pt-symbol">${x.s}</span><span class="pt-name">${x.n}</span></button>`;
 }).join("");
 grid.querySelectorAll(".pt-cell").forEach(b=>b.onclick=()=>ptOpen(b.dataset.symbol));
}
document.getElementById("ptSearch")?.addEventListener("input",ptRender);
document.getElementById("ptFamily")?.addEventListener("change",ptRender);
document.getElementById("closeElement")?.addEventListener("click",()=>document.getElementById("elementModal").classList.remove("show"));
document.getElementById("elementModal")?.addEventListener("click",e=>{if(e.target.id==="elementModal")e.currentTarget.classList.remove("show")});
ptRender();
</script>
