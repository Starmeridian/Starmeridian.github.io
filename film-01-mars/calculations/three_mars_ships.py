#!/usr/bin/env python3
"""Three ships for Mars: does the arithmetic in the documents hold, and what do our own numbers rest on?

Every input is quoted from a public document with its page. [D] = printed in the document,
[M] = measured by us on a drawing, [A] = our assumption. Run: python3 three_mars_ships.py  (standard library only)

[1] W. von Braun, Manned Mars Landing, 1969, https://ntrs.nasa.gov/citations/20240011937
[2] ESA, Human Missions to Mars, CDF-20(A), 2004, https://planete-mars.com/wp-content/uploads/2024/12/ESA_mission.pdf
[3] Trent, Thomas, Rucker, Updated Human Mars Ascent Vehicle Concept, 2022, https://ntrs.nasa.gov/citations/20210026439
"""
import math as m
import sys
from datetime import date

BAD = "--selftest" in sys.argv          # spoils one input on purpose: the checks must then fail
results = []


def check(name, ours, lo, hi, unit="", note=""):
    ok = lo <= ours <= hi
    results.append(ok)
    print(f"  {'OK  ' if ok else 'FAIL'} {name}: {ours:,.5g} {unit}  (expected {lo:g} to {hi:g}{'; ' + note if note else ''})")


def ellipsoid_tank(d, h, k, wall):
    """Inner volume of a tank with two elliptical ends, end height = k * radius."""
    r, H = d / 2 - wall, h - 2 * wall
    return m.pi * r * r * (H - 2 * k * r) + 4 / 3 * m.pi * r ** 3 * k


print("1. Von Braun's ship, 1969 [1]")
LB, FT = 0.45359237, 0.3048
legs = [date(1981, 11, 12), date(1982, 8, 9), date(1982, 10, 28), date(1983, 2, 28), date(1983, 8, 14)]      # [D] p. 6
days = [(b - a).days for a, b in zip(legs, legs[1:])]
print("  legs, days:", days)
check("whole trip", sum(days), 640, 640, "days")
check("ship leaving Earth orbit", 1_600_000 * LB / 1000, 725, 727, "t", "1.6 million lb, p. 11")               # [D]
check("comes back to Earth orbit", 160 / 1600 * 100, 9.9, 10.1, "%", "160,000 of 1,600,000 lb, p. 11")          # [D]
prop = 1_200_000 * LB / 1000 / 3                                                                                  # [D] p. 11, three equal stages
need = prop * 1000 / 70.8                                                                                         # liquid hydrogen, 70.8 kg/m3
D = 33 * FT                                                                                                       # [D] p. 12
hull, cone, throat, dome = 33.5, 7.7, 2.4, 2.5                                                                    # [M] pp. 14, 52; dome height [A]
room = m.pi / 4 * D * D * (hull - dome) + 2 / 3 * m.pi / 4 * D * D * dome + m.pi * cone / 12 * (D * D + D * throat + throat ** 2)
check("hydrogen fills the stage", need / room * 100, 80, 97, "%", f"needs {need:,.0f} m3, the hull holds {room:,.0f} m3")

print("2. The European ship, 2004 [2]")
check("trip", (date(2035, 11, 27) - date(2033, 4, 8)).days, 963, 963, "days", "dates p. 75, 963 days p. 54")     # [D]
leo, mars, tei, asc, cap = 1355, 204, 80 + 0.7, 23, 11.2                                                          # [D] pp. 74, 129
if BAD:
    mars = 250
check("tonnes at Earth for one tonne at Mars", leo / mars, 6.6, 6.7)
ret = tei + asc + cap
check("needed only for the way home", ret / mars * 100, 55, 57.5, "%", "return stage 80.7 + ascent vehicle 23 + capsule 11.2 t")
check("left without the way home", mars - ret, 88, 90, "t")
check("same with the ascent vehicle from p. 251 (22.3 t)", mars - tei - 22.344 - cap, 88, 90, "t")
check("home, lander and capsule in the whole ship", (66.7 + 46.5 + 11.2) / leo * 100, 9, 10, "%", "p. 75")

print("3. NASA's rocket to lift off Mars, 2022 [3]")
nto, mmh = (11404, 8359), (5903, 4367)                                                                            # [D] p. 11, table 4, kg
land_nto = 5020 + 425                                                                                             # [D] same table
missing = sum(nto) - land_nto
check("oxidizer on board at landing", land_nto / sum(nto) * 100, 27, 28.5, "%")
check("oxidizer brought separately", missing / 1000, 14.3, 14.4, "t")
check("mass per trip of the robot", missing / 11 / 1000, 1.25, 1.35, "t", "about 11 round trips, p. 4")
check("full rocket, minus that oxidizer, minus 414 kg of crew and cargo = landing mass", 36827 - missing - 414, 22095, 22095, "kg", "same table")
for stage, i, d, h in (("first", 0, 2.32, 2.98), ("second", 1, 1.98, 2.62)):                                      # tank size [M] table 1; 5 cm wall [A]
    v = ellipsoid_tank(d, h, 0.69, 0.05)
    n = (nto[i] / 1440 + mmh[i] / 875) / 2                                                                        # two pairs of equal tanks, kg/m3 at 20 C
    check(f"{stage} stage: tanks drawn by NASA are full to", n / v * 100, 75, 98, "%", f"needs {n:.2f} m3 each, holds {v:.2f} m3")
cone = lambda a, b, h: m.pi * h / 3 * (a * a + a * b + b * b)
shell = cone(.53, 1.15, .48) + m.pi * 1.15 ** 2 * 1.86 + cone(1.15, .69, .45) + m.pi * .695 ** 2 * .35               # cabin and hatch tunnel, outside [M] table 1, fig. 3
check("cabin with the hatch tunnel encloses", shell, 10.2, 10.9, "m3", "10.5 m3 printed in table 1; the free space above the floor is only about 7.7 m3")
for gas, share, rho, h in (("methane", .2, 423, .97), ("oxygen", .8, 1141, 1.29)):                                # tanks 0.5 m wide [M] fig. 4, 14; 5 cm wall [A]
    check(f"fuel-cell {gas} tank is full to", 158 * share / rho / ellipsoid_tank(.5, h, 1, .05) * 100, 70, 95, "%", "158 kg of both, p. 7; four parts of oxygen to one of methane")
check("thrust to weight on Mars", 5 * 44.482 / (36.827 * 3.71), 1.5, 1.8, "", "five engines of 44.5 kN, p. 6")

print(f"\n{sum(results)} of {len(results)} checks passed")
sys.exit(0 if all(results) else 1)
