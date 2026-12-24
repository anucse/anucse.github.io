---
title: Injection locking in relaxation oscillators
status: current
order: 1
side: TU Wien, since 2025
short: What makes an oscillator give up its own rhythm and follow another, and how its waveform sets the range over which it will.
description: A semi-analytical framework that predicts when a resonant tunneling diode oscillator will follow an outside signal, tested against simulation, alongside fabrication of the devices themselves.
lead: How firmly does an oscillator hold its own rhythm, and what does it take to make it follow another?
where: TU Wien, Austria
supervisor: Univ. Prof. Michael Feiginov
when: Since October 2025
methods: Phase response curves, perturbation theory, Python, nanofabrication
image: /assets/figures/injection-locking.svg
image_phone: /assets/figures/injection-locking-phone.svg
image_alt: "Two graphs. In the first, the locked region is a wedge that opens from the free-running frequency at zero signal to 0.85 to 1.17 times that frequency at 25 percent signal strength. In the second, the phase at point A settles after about 10 signal periods, while the phase at point B slips by more than three cycles in 120 periods."
image_caption: "The stronger the signal, the wider the range of frequencies that the oscillator follows. At point A it locks and its phase settles. At point B, just outside the range, it keeps slipping behind. Signal strength is relative to the diode’s peak-to-valley current. Simulated with a <a href='https://doi.org/10.1109/55.491835'>published tunneling diode model</a> in a simple circuit, not measured on my devices."
thumb: /assets/figures/injection-locking-thumb.svg
thumb_alt: "Graph of signal strength against signal frequency. The locked region is a wedge that widens as the signal gets stronger."
---

## The question

A resonant tunneling diode has a stretch of its current–voltage curve where raising the voltage lowers the current. In the right circuit, that keeps an oscillation going.

Send in a signal at a nearby frequency and the oscillator can lock to it. The span of frequencies over which this works is the locking range. For a weak signal, it grows in proportion to the signal’s amplitude ([Adler, 1946](https://doi.org/10.1109/JRPROC.1946.229930)).

## What I am testing

An oscillator can run smoothly, close to a sine wave, or in a relaxation regime of slow drifts and fast switches. I study how that behavior, and the phase response that comes with it, shapes the locking range, and what a wider range costs in input power.

## Approach

I am developing a semi-analytical framework based on phase response curves and perturbation theory, and checking it with numerical simulation and phase-dynamics analysis in Python.

## Devices

I have fabricated and measured working oscillators. This includes optimizing air-bridge structures over the slot regions and exploring electron-beam lithography routes.
