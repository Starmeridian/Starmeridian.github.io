# ESA Human Missions to Mars (CDF-20(A), 2004) — Transit Ship & Surface House

**Europe's 102-metre Mars transit ship and four-level surface house.** ESA's Concurrent Design Facility published this 422-page engineering study in February 2004 [1]. It was never built.

**The models** are 3D reconstructions by Star Meridian, built in Blender from the report with AI-assisted scripts. Because the surface habitat travels horizontally docked to the nose of the 102 m ship and stands vertically on Mars, we provide **two separate 3D files**:
- `esa_2004_ship.glb` (9.2 MB) — full 102.2 m orbital stack with cutaway living module, centrifuge, solar-storm shelter, tanks, and docked lander.
- `esa_2004_house.glb` (8.9 MB) — the four-level Mars surface house standing upright on its landing legs alongside a 1.80 m astronaut scale figure, with foldable suitport covers and ladders.

## 1. Key sizes checked against ESA CDF-20(A)

101 dimensional checks were verified automatically against the exported models (full tables in `sizes_ship.csv` and `sizes_house.csv`):

| Size | ESA report, m | Our model, m | Where |
|---|---:|---:|---|
| Overall ship length | 102.236 | 102.236 | p. 132 |
| Solar wing span | 39.8 | 39.844 | p. 133 |
| Radiator span | 41.2 | 41.190 | p. 133 |
| Living module inner diameter | 5.8 | 5.72 | p. 133 |
| Centrifuge diameter (2 crew) | 4.5 | 4.50 | p. 220, 223 |
| Counterweight wheel diameter | 3.6 | 3.60 | p. 224, 225 |
| Radiation shelter wall thickness | 0.5 | 0.50 | p. 150 |
| Surface house floor levels | 1.9 / 4.2 / 5.5 | 1.9 / 4.2 / 5.5 | p. 264 |
| External fuel-cell spheres (6×) | 1.1 | 1.10 | p. 310 |

## 2. What is from ESA's report and what is ours

| Model | Unique parts (`always`) | From docs (`document`) | Reconstructed (`ours`) |
|---|---:|---:|---:|
| 102 m Transit Ship (`parts_ship.csv`) | 48 | 38 (79%) | 10 (21%) |
| Standing Mars House (`parts_house.csv`) | 43 (+ 1.80 m scale figure) | 33 (77%) | 10 (23%) |

Additional `_cover` and `_cut` rows in `parts_ship.csv` and `parts_house.csv` are removable cutaway panels and cross-section edges used by the interactive "Open interior" toggle.

**Reconstructed by us:** lander fairing, Mars ascent rocket details, inter-stage flame shields, external handrails, interior wall finishes, landing leg actuators, crew personal items, and dust traces on the lower steps.

## 3. Documented differences and report conflicts

| Item | Report | Our model | Why |
|---|---|---|---|
| Tank walls in cutaway | 2.9–4.3 mm | 12 mm | Thin walls disappear in real-time web rendering |
| Lower surface house layout | 4.4 m with external suit gallery | 3.5 m cylinder, suit gallery inside | Follows the primary hull dimensions on pp. 255 & 264; reduces lower room volumes slightly (chamber 3.9 vs 5 m³, toilet 2.1 vs 2.3 m³, work/storage 2.6 vs 3 m³) |
| Suitport ladders vs landing engines | Drawn in the same sector (pp. 255 vs 265) | Ladders positioned between two tanks | Report figures conflict with each other |
| Middle suitport cover | 1.9–2.0 m to ground | 1.83 m, stopping 0.4 m above ground | A landing leg sits directly below the middle port |
| Surface house storage volume | 6.8 m³ | 4.6 m³ | Maximum available volume after fitting stairs, cocoons, and atrium |

## 4. Source

1. European Space Agency (ESA), *Human Missions to Mars — Overall Architecture Assessment*, CDF Study Report CDF-20(A), February 2004: https://planete-mars.com/wp-content/uploads/2024/12/ESA_mission.pdf

## 5. Licence

Models (`*.glb`): CC BY-NC-SA 4.0. This passport and the CSV tables: CC BY 4.0. Licences cover only files created by Star Meridian. Star Meridian is not affiliated with ESA, and ESA has not endorsed these models.
