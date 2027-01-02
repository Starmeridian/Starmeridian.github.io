# Von Braun's crewed Mars ship, 1969

**An 82-metre nuclear ship for six people. Two such ships would fly together.** Wernher von Braun presented it on 4 August 1969, two weeks after the first Moon landing [1]. It was a proposal with slides, not a finished design. Nobody has built the ship.

**The model** is a 3D reconstruction by Star Meridian, called "we" below. It was built in Blender from the document, with AI-assisted scripts. It follows one presentation of 57 pages [1]. Page numbers below are pages of the PDF file. We do not reproduce the slides.

**What the presentation does not give:** a plan of the rooms. It says that the crew lives on four decks and lists what is there. It does not say what stands on which deck. The order of the rooms and almost everything you see inside is ours.

## 1. Sizes: NASA and our model

| Size | NASA, m | How we know | Our model, m | Difference |
|---|---|---|---|---|
| Whole ship when leaving Earth, length | 82.30 (270 ft) | printed, p. 12 | 82.30 | 0 |
| Three stages side by side, width | 30.48 (100 ft) | printed, p. 12 | 30.48 | 0 |
| Nuclear stage with engine, length × diameter | 48.77 × 10.06 (160 × 33 ft) | printed, p. 12 | 48.77 × 10.06 | 0 |
| Crew spacecraft, length | 33.53 (110 ft) | printed, p. 12 | 33.53 | 0 |
| Crew spacecraft, narrow part, diameter | 6.71 (22 ft) | printed, p. 12 | 6.71 | 0 |
| Crew spacecraft, wide front, diameter | 10.06 (33 ft) | printed, p. 12 | 10.06 | 0 |
| Narrow part, length | 16.5 ± 1 | measured, p. 12, 14, 38, 50 | 16.53 | +0.2 % |
| Living module, diameter × length | 6.3 ± 0.2 × 13.5 ± 1 | measured, p. 14 | 6.30 × 13.50 | 0 |
| Middle decks, floor to floor | 2.9 ± 0.3 | measured, p. 14 | 2.90 | 0 |
| Biological laboratory, diameter | 2.7 ± 0.2 | measured, p. 14 | 2.70 | 0 |
| Mars lander, base | 9.14 (30 ft) | printed, p. 23 | 9.14 | 0 |
| Mars lander, height | 7.6 ± 0.5 | measured, p. 50 | 7.60 | 0 |
| Engine nozzle, exit | 2.4 ± 0.4 | measured, p. 14, 52 | 2.46 | +2.6 % |

**Where our model differs by more than 3 %:**

| Size | NASA, m | Our model, m | Difference | Why |
|---|---|---|---|---|
| Biological laboratory, length | 3.2 ± 1, p. 14 | 2.97 | **−7.2 %** | inside the error of the drawing |
| Fourth deck, floor to top of the module | 3.2 ± 0.5, p. 14 | 3.10 | **−3.2 %** | inside the error of the drawing |

- **The printed sizes are round numbers in feet.** We converted them exactly, but they are only good to about 1.5 m in length.
- **"Measured"** means taken from a slide. The slides are paintings, not technical drawings. A zero in the table means that we built what we measured. It does not mean that the measurement is exact.
- **We measured the decks on p. 14 a second time, more roughly.** The heights of the decks agreed. All decks came out up to 1 m closer to the engines.
- **The slides are fatter than the numbers.** On p. 14 the lander is smaller than its printed size. On p. 38 the whole ship is too short. We took lengths and diameters from the numbers and used the slides only to divide them into parts.
- **Our sizes** were taken from the finished model. We measured the ten main ones a second time in the published file itself.

Full list, 28 sizes: `sizes.csv`. Two of them, the shelter, are our own choice.

## 2. What is NASA's and what is ours

The file has 24 named parts. Each one carries its class:

| Class | Parts | Meaning |
|---|---|---|
| `document` | 16 | printed or drawn in the presentation: the stages, the hull, the letters, the lander, the eight probes, the biological laboratory |
| `named` | 6 | the presentation names it, or shows it without detail; shape, place and furnishing are ours: the four decks, the shelter, the structure inside the hull |
| `ours` | 2 | not in the presentation: the links between the stages, the racks that hold the lander and the probes |

**Inside the rooms the class counts only for the room, not for the things in it.** Every chair, shelf, lamp and note is ours.

**The presentation in one sentence:** "living quarters, space vehicle control capability, experiment laboratories, radiation shelter, etc." (p. 13). This is how it compares with our rooms, counted from the engines:

| | In the presentation | In our model |
|---|---|---|
| First deck | not said | laboratory |
| Second deck | not said | six bunks |
| Third deck | not said | kitchen and a table for six |
| Fourth deck | not said | command post |
| Shelter from solar storms | named, place not given (p. 13) | a ring of food and water packs around the tube on the second deck, with six fold-down seats; place and shape are ours |
| Biological laboratory | next to the nuclear stage, sealed until the first analyses are done from a distance (p. 13) | closed tank with a hatch and glove ports, in the same place |
| People | one drawn on each deck (p. 14) | none |

**From the slide on p. 14:** the floors lie across the ship, like floors in a tower. A light blue tube runs through all decks. The furniture stands on the side of the engines. Our model follows this.

**Is there weight on board?** Normally not. The crew would float for most of the trip. The presentation keeps artificial gravity only as an option: two ships dock nose to nose and turn (p. 15, 16). Another slide shows the crew spacecraft on a cable with a stage (p. 54). Our rooms are furnished as if things had weight: cups stand on the table. That fits two docked and turning ships, or the time when the engine is on. It does not fit the ship as we show it from outside.

**Also ours:** the links between the three stages, the racks for the lander and the probes, the frames inside the hull, the water tanks and gas bottles, the walkway and the ladder next to the biological laboratory, and all notes and names in the rooms.

**Named, but drawn by us:** the airlock, the joint between the stage and the crew spacecraft, the struts around the living module, and the doors in the tube.

**The colours outside** follow the slides: silver-white hull, reddish front covers, red letters USA. **The colours inside are ours.** The slide on p. 14 shows cream walls and a light blue tube. The red edges of the cut are a way of drawing, as on the slide.

**Where the model is still weak:**
- **The top of the lander.** The slide on p. 14 shows it wide and round, the drawing on p. 50 shows it narrow. We followed p. 50.
- **The eight probes stand in a ring.** The slide on p. 14 shows only two of them. The ring and their size, 2.6 m, are ours.
- **The shelter hides some of the bunks.**
- **Cloth and panels look smooth from very near.** One point of our pictures covers 5 to 6 mm.
- **Surfaces that nobody can see were taken out** to keep the file small. Behind the cupboards and between the floors there is nothing.

**Everything on board shows one day: 12 November 1981,** when the ship leaves Earth orbit.

Every part with its source: `parts.csv`.

## 3. Mass and flight

One ship, rounded to whole tonnes from the pounds on p. 11 and 12:

| Moment | Mass, t | What happens |
|---|---|---|
| Leaving Earth orbit | 726 | the two outer stages fire |
| Outer stages separated | 306 | they fly back to Earth orbit to be used again (p. 9) |
| Arriving at Mars | 295 | the middle stage brakes |
| Leaving Mars | 172 | the lander and the probes for Mars are gone |
| Arriving at Earth | 86 | the middle stage brakes again |
| In Earth orbit | 73 | one tenth comes back |

| Date | Event |
|---|---|
| 12 November 1981 | leaving Earth orbit |
| 9 August 1982 | arriving at Mars, after 270 days |
| 28 October 1982 | leaving Mars, after 80 days |
| 28 February 1983 | passing Venus |
| 14 August 1983 | back in Earth orbit, 640 days after the start |

Source: p. 5 and 6. The 640 days are our sum of their dates.

- **Nearly 75 % of the mass is propellant** (p. 11), about 544 t. The presentation does not say which propellant.
- **Two identical ships fly together.** Each can take in the crew of the other (p. 7).
- **The ship never lands.** Three people from each ship go down in the lander and stay 30 to 60 days (p. 21).
- **The lander** is 9.14 m (30 ft) across at the base and weighs about 43 t (95,000 pounds). It carries a small rover for one person (p. 23).
- **The crew does not land on Earth in this ship.** It goes into quarantine in orbit and comes down with a Space Shuttle (p. 35).
- **The model shows one ship as it leaves Earth.**

## 4. Where the presentation disagrees with itself

| Question | One place | Another place | Our choice |
|---|---|---|---|
| Departure from Earth | 12 November 1981, p. 6 | December 1981, p. 45 | November: the 270, 80 and 290 days on p. 5 fit its dates |
| Letters USA | on the crew spacecraft, p. 12 | on the middle stage, p. 8, 14 | on the stage |
| Probes | six and two, p. 13 | two are visible, p. 14 | text: eight |
| Top of the lander | wide and round, p. 14 | narrow, p. 50 | p. 50 |
| Lander, base | 9.14 m, p. 23 | clearly smaller next to the hull, p. 14 | text |
| Length of the crew spacecraft | 33.5 m, p. 12 | about 22 m if the width is right, p. 38 | 33.5 m |
| Front part after Mars | 10.7 m shorter, p. 12, numbers | the wide front is still there, p. 12, picture | not shown |

## 5. Not in the model

- The inside of the lander and its small rover.
- The people.
- The second ship, and the ship in its later, shorter forms.
- The inside of the nuclear stages: tanks, pumps, reactor, radiation shield. The presentation does not show them.
- Solar arrays, radiators, antennas, windows and small thrusters. The presentation does not mention or show them on this ship, so we did not add them.

## 6. Source

1. Wernher von Braun, *Manned Mars Landing*, presentation to the Space Task Group, 4 August 1969, 57 PDF pages. NASA Technical Reports Server, document 20240011937: https://ntrs.nasa.gov/citations/20240011937

The rights to the presentation and its slides stay with their owners.

## 7. Licence

Model: CC BY-NC-SA 4.0. This passport and the tables: CC BY 4.0. The licences cover only files made by Star Meridian. Star Meridian is not affiliated with NASA, and NASA has not endorsed this model.
