---
title: Graded-channel GaN transistors
tint: mint
status: current
order: 2
side: IIT Bombay, since 2024
short: Spreading a transistor’s electrons through a thicker channel, so that it amplifies more evenly.
description: AlGaN channels with a gradual change in composition, designed to spread the electron gas into three dimensions and make the transistor more linear.
lead: Shaping the channel of a transistor so that it amplifies more evenly.
where: IIT Bombay, India
supervisor: Prof. Dipankar Saha
when: Since June 2024, begun as an M.Tech project
methods: TCAD, Schrödinger–Poisson, Monte Carlo
image: /assets/figures/graded-channel.svg
image_phone: /assets/figures/graded-channel-phone.svg
image_alt: "Three graphs against depth below the gate, for an abrupt and a graded junction: aluminum content, conduction band edge and electron density. The abrupt junction holds its electrons in a narrow peak of 2.4 times 10 to the 19 per cubic centimeter. The graded one holds them in a wider hump of about 1 times 10 to the 19."
image_caption: "An abrupt and a graded junction, calculated by solving the Schrödinger and Poisson equations together. Both have a 15 nm Al<sub>0.25</sub>Ga<sub>0.75</sub>N barrier on GaN and no added dopants, at zero gate voltage and 300 K, with the polarization constants of <a href='https://doi.org/10.1088/0953-8984/14/13/302'>Ambacher et al., 2002</a>. This is a textbook example, not one of my own designs."
thumb: /assets/figures/graded-channel-thumb.svg
thumb_alt: "Graph of electron density against depth. An abrupt junction gives a thin, dense sheet of electrons, and a graded one a wider slab at lower density."
---

## The problem

In a conventional AlGaN/GaN high electron mobility transistor, the crystal’s polarization changes abruptly where the two materials meet. This leaves a fixed positive charge at the junction, and electrons gather there in a sheet a few nanometers thick.

As the gate opens such a device, its transconductance, which sets the gain, rises to a peak and then falls. One cause is that electrons in a denser sheet reach a lower top speed. In GaN, the measured saturation velocity drops by about half as the density rises from 8 × 10<sup>11</sup> to 10<sup>13</sup> cm<sup>−2</sup>, which is explained by a build-up of optical phonons ([Bajaj et al., 2015](https://doi.org/10.1063/1.4933181)). The uneven gain distorts the signal.

## The idea

If the aluminum content changes gradually, so does the polarization, and the fixed charge spreads through the graded layer. Its density is *ρ* = −∇ · **P**. For a linear grade, that is close to the sheet charge divided by the thickness of the grade ([Jena et al., 2002](https://doi.org/10.1063/1.1526161)).

The electrons spread out with it. They form a three-dimensional slab instead of a sheet, with no added dopants.

## In numbers

The two structures in the figure hold almost the same number of electrons, but the graded one has less than half the peak density.

| | Abrupt | 10 nm grade |
|---|---|---|
| Electrons per area | 7.4 × 10<sup>12</sup> cm<sup>−2</sup> | 7.8 × 10<sup>12</sup> cm<sup>−2</sup> |
| Peak density | 2.4 × 10<sup>19</sup> cm<sup>−3</sup> | 0.96 × 10<sup>19</sup> cm<sup>−3</sup> |
| Depth holding 80% of them | 5.4 nm | 8.7 nm |

## Gains and costs

In calibrated simulations of transistors with 50 nm gates, the transconductance of a graded channel fell by 18% within about 1 V of its peak, against 39% for a conventional one. The peak electric field at the gate edge was also lower, at 1.4 against 1.9 MV/cm ([Grandpierron et al., 2024](https://doi.org/10.3390/mi15111356)).

The costs are a lower peak transconductance in the same study, and lower mobility. An early comparison measured 715 cm<sup>2</sup>/V·s at room temperature in a graded layer, against 1206 cm<sup>2</sup>/V·s in a conventional sheet ([Jena et al., 2002](https://doi.org/10.1063/1.1526161)).

## My work

I analyze graded AlGaN channel designs with TCAD simulation, and am developing a self-consistent Schrödinger–Poisson framework for them. I am also building a Monte Carlo noise simulator to study carriers far from equilibrium.
