# NASA's Mars Ascent Vehicle, 2022 concept

**The rocket that would lift two astronauts off Mars.** NASA engineers published this concept in 2022 [1]. Nobody has built it. The paper itself says that NASA has no formal human Mars program and that no decisions have been made (p. 11).

**The model** is a 3D reconstruction by Star Meridian. It was built in Blender from the documents, with AI-assisted scripts. The rocket follows one paper [1]. The landing stage under it is put together from five NASA papers [1 to 5], because we found no complete drawing of it.

## 1. Sizes: NASA and our model

| Size | NASA, m | How we know | Our model, m | Difference |
|---|---|---|---|---|
| Height, nozzle exit to docking ring | 4.5 | printed, p. 3 | 4.49 | −0.2 % |
| Circle around the tanks | 7.2 | printed, p. 3 | 7.23 | +0.4 % |
| Cabin, diameter | 2.3 | printed, p. 3 | 2.31 | +0.7 % |
| Side hatch, square | 1.0 | printed, p. 3 | 0.99 | −1.2 % |
| First-stage tank, diameter × height | 2.32 × 2.98 | measured, table 1 | 2.34 × 3.02 | +1.2 % |
| Second-stage tank, diameter × height | 1.98 × 2.62 | measured, table 1 | 2.01 × 2.66 | +1.7 % |
| Main engine nozzle, exit × length | 0.72 × 0.96 | measured, table 1 | 0.72 × 0.96 | 0 |
| Docking ring, diameter | 1.38 | measured, table 1 | 1.38 | 0 |
| Landing stage, diameter | 7.2 | measured, fig. 4 | 7.19 | −0.1 % |

- **Our tanks are slightly larger** because the model has wrinkled insulation around them.
- **"Measured"** means taken from NASA's drawing. The two sizes printed on that drawing give the same scale to within 0.1 %. It was measured twice, separately.
- **We laid the first version, with the same sizes, over four NASA pictures.** The outline typically differs by 12 to 28 mm. This checks how the parts sit together, not the scale.
- **Least certain:** the deck of the landing stage, 4.2 m above the ground, plus or minus 0.4 m. It was measured on an artist's picture [3].

Full list: `sizes.csv`.

## 2. What is NASA's and what is ours

| Class | Parts | Meaning |
|---|---|---|
| `document` | 101 | printed in a paper or measured on its drawing |
| `named` | 24 | NASA names it or shows only a schematic; the shape is ours |
| `finish` | 42 | our seams, bolts and tape on parts that NASA drew |
| `ours` | 21 | not in the documents |

**Ours, among other things:** struts and hoses of the radiators, hatch latches, locks between the rocket and the lander, the tanks and beams inside the landing stage, equipment in its engine bays, and the left half of the cabin, which NASA's drawing cuts away.

**Named, but drawn by us:** pipes and valves, the docking sensors and the antenna, seat pads and straps.

**The tank colours are not real.** Copper and grey only tell the two stages apart, as in NASA's figure 1.

Every part with its source: `parts.csv`. Five of its 193 rows are not extra parts: four, with names ending in `_front`, are pieces of the cabin wall that we cut out so that the cabin can be opened, and `rk_cab_section` is the cut face.

## 3. Mass and fuel

| | Landing on Mars | Lift-off from Mars |
|---|---|---|
| Whole rocket | 22,095 kg | 36,827 kg |
| Oxidizer on board | 5,445 kg | 19,763 kg |
| Fuel on board | 10,270 kg | 10,270 kg |

The rocket lands with all its fuel but little more than a quarter of its oxidizer. A robot would bring the missing 14,318 kg from another lander in about 11 trips, 1.3 tonnes each ([1], p. 4 and table 4; the mass per trip is our division).

## 4. Where the paper disagrees with itself

| Question | One place | Another place | Our choice |
|---|---|---|---|
| Mass at landing | 21,067 kg, table 1 | 22,095 kg, table 4 | table 4: its parts add up |
| Small thruster tanks | two, fig. 1 | four, fig. 4, 14, 15 | four |
| Adapter to the lander | struts, fig. 4 | solid cone, fig. 15 | struts |
| Thruster pods, distance from the axis | 3.55 m, fig. 4 | 4.0 m, fig. 15 | 3.55 m: 4.0 m would not fit the fairing |
| Seat angle | 45°, p. 4 | about 39°, fig. 3 | 45° |
| Cabin volume, 10.5 m³ | "habitable", p. 3 | "pressurized", table 1 | pressurized: the shell we measured encloses 10.6 m³ with the hatch tunnel, but only about 7.7 m³ is free above the floor |

## 5. Not in the model

- The inflatable tunnel for boarding (fig. 6) and the refuelling package (fig. 5).
- Fuel cells and flight computers: named, but the paper does not show where they sit.
- A grey box without a label in figures 1 and 2b; a frame and a dark round object in figure 3.

## 6. Checks you can repeat

Run `calculations/three_mars_ships.py`. Among other things it shows that:
- the propellant fits into the tanks as NASA drew them: they are 80 % full on the first stage and 93 % on the second;
- both fuel-cell tanks come out about equally full, 81 % and 83 %, which supports our reading of which one holds methane;
- at lift-off the thrust is 1.6 times the weight of the rocket on Mars.

## 7. Sources

1. D. Trent, H. Thomas, M. Rucker (NASA), *Updated Human Mars Ascent Vehicle Concept in Support of NASA's Strategic Analysis Cycle 2021*, 2022: https://ntrs.nasa.gov/citations/20210026439
2. T. Polsgrove et al. (NASA), *Update to Mars Ascent Vehicle Design for Human Exploration*, 2019: https://ntrs.nasa.gov/citations/20190001229
3. M. Rucker et al. (NASA), *NASA's Strategic Analysis Cycle 2021 Human Mars Architecture*, 2022: https://ntrs.nasa.gov/citations/20210026448
4. A. Dwyer Cianciolo et al. (NASA), *Human Mars Entry, Descent, and Landing Architecture Study: Phase 3 Summary*, 2020: https://ntrs.nasa.gov/citations/20200002905
5. T. Polsgrove et al. (NASA), *Human Mars Entry, Descent and Landing Architecture Study: Rigid Decelerators*, 2018: https://ntrs.nasa.gov/citations/20180006608

NASA's records mark all five as free for public use.

## 8. Licence

Model: CC BY-NC-SA 4.0. This passport and the tables: CC BY 4.0. Script: MIT. The licences cover only files made by Star Meridian. Star Meridian is not affiliated with NASA, and NASA has not endorsed this model.
