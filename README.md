# Central Dogma

Interactive web app for the central dogma of molecular biology. Open `index.html` through a local static server, or use the copy on [physicsy.com/central-dogma/](https://www.physicsy.com/central-dogma/).

The app is one gene, four modules: a 3D B-form helix, then frame-by-frame replication, transcription, and translation. Frame lists, sources, and the event in each frame are in [FRAMES.md](FRAMES.md). `npm test` checks the helix geometry and that the frames match that note.

No build step. Three.js is loaded from the jsDelivr CDN. Everything else is in this repository. License: MIT.

Interactive web app for high school biology students. Four linked modules that move from DNA structure to the three core processes of the central dogma. All modules share a single color palette, label style, and definition system.

Deployed as a static site (GitHub Pages) and linked from [physicsy.com](https://www.physicsy.com).

## Audience and Goals

- High school biology students (and the teachers who project this in class).
- Students control the pace. They can stop on any step and inspect labels.
- Must work on school Chromebooks and iPads. No login, no external APIs, readable when projected.
- Accurate enough for honors-level work: directionality, antiparallel strands, major/minor grooves, leading/lagging strands, codon–anticodon pairing.

## Technical Constraints

- Static site. Vanilla JS + Three.js (CDN) preferred. No build step required for deployment.
- Works offline after first load.
- Touch-first interaction model (see below).
- Accessible: keyboard navigation, sufficient contrast, screen-reader labels for major controls.
- Target load under 2 MB initial.

## Color Palette (Wernberg)

Use this palette consistently across all four modules. Do not change base colors between sections.

| Component              | Color     | Hex       |
|------------------------|-----------|-----------|
| Adenine (A)            | Red       | `#EF4444` |
| Thymine (T)            | Blue      | `#3B82F6` |
| Guanine (G)            | Yellow    | `#EAB308` |
| Cytosine (C)           | Green     | `#22C55E` |
| Uracil (U)             | Orange    | `#F97316` |
| Deoxyribose / Ribose   | Light gray| `#E5E7EB` |
| Phosphate              | Dark gray | `#4B5563` |
| Hydrogen bonds         | Light blue| `#93C5FD` |
| RNA polymerase         | Purple    | `#A855F7` |
| DNA polymerase         | Teal      | `#14B8A6` |
| Helicase               | Indigo    | `#6366F1` |
| Ribosome               | Slate     | `#64748B` |
| tRNA                   | Amber     | `#F59E0B` |
| Amino acids            | Neutral   | `#D1D5DB` |
| Labels                 | Black     | `#000000` |
| Background             | Near-white| `#F9FAFB` |

All labels are black text. On hover (desktop) or tap (touch), display the definition in a tooltip or fixed panel that remains visible until the next interaction.

## Interaction Model

- **3D DNA model**: Free orbit (drag/touch). Optional slider controls rotation angle or a “ladder → helix” morph. Zoom and reset controls.
- **2D process modules**: Discrete frames controlled by a bottom slider. Also provide Previous / Next buttons and a Play / Pause button with speed control (0.5×, 1×, 2×).
- Definitions: Tap or click any labeled element. Do not rely on hover alone.
- Shared navigation: Tabs or clear links between the four modules so students can move freely.

## Module 1: 3D DNA Model

B-form DNA, right-handed double helix.

**Required geometry (use these parameters):**
- ~10.5 base pairs per turn
- Rise per base pair: 0.34 nm
- Diameter: ~2.0 nm
- Major groove visibly wider than minor groove when viewed end-on
- Antiparallel strands with clear 5′ and 3′ ends
- Show at least 12–16 base pairs (one full turn plus a bit)

**Must display:**
- Sugar-phosphate backbone
- Four base pairs with correct pairing (A–T two H-bonds, G–C three H-bonds)
- Hydrogen bonds
- Major and minor grooves (labeled)
- 5′ and 3′ ends

Labels (black) on backbone, each base type, H-bonds, major groove, minor groove, 5′ end, 3′ end. Definitions appear on interaction.

## Modules 2–4: Process Animations

These are 2D, frame-by-frame illustrations. Use SVG or Canvas. Maintain the exact color palette above.

**Instruction to Grok Build:**  
Research standard educational sequences for each process. Propose the optimal number of frames (typically 8–15 for classroom use) and list the key event that occurs in each frame. Include the major enzymes/complexes and directionality. Submit the proposed frame lists for review before implementation. Favor clarity over exhaustive detail.

### DNA Replication
Must include at minimum:
- Origin and helicase opening the helix
- Leading strand continuous synthesis
- Lagging strand with at least one Okazaki fragment
- DNA polymerase and ligase
- 5′ → 3′ direction on both strands
- Semi-conservative outcome

### Transcription
Must include at minimum:
- Promoter recognition
- RNA polymerase moving 3′ → 5′ on the template
- RNA transcript growing 5′ → 3′
- Template vs coding strand distinction
- Termination (simple)

### Translation
Must include at minimum:
- mRNA codon
- tRNA with anticodon and amino acid
- Ribosome (A/P/E sites or clear equivalent)
- Peptide bond formation
- Translocation
- Growing polypeptide

## Shared Requirements

- Consistent black labels and definition system across all modules.
- “What to notice” text under the slider that updates with the current frame or view.
- Reset button on every module.
- Works when projected (large text, high contrast).

## Deployment

- Repository name: `Central-Dogma`
- GitHub Pages enabled from `main` branch (or `docs/` folder).
- Link from physicsy.com Biology section.
- License: MIT (or specify otherwise).

## Acceptance Criteria

- [ ] Color palette matches Wernberg values exactly and is consistent across all modules.
- [ ] 3D model shows correct major/minor groove asymmetry and antiparallel strands.
- [ ] All definitions work on touch devices (tap, not hover-only).
- [ ] Process modules have discrete frames with prev/next + play controls.
- [ ] Frame sequences researched and documented before coding.
- [ ] Site loads and runs on a typical school Chromebook without errors.
- [ ] No external runtime dependencies beyond Three.js CDN.

## Research Task for Grok Build

Before writing process code, research and propose:

1. Optimal frame count for DNA replication, transcription, and translation.
2. Exact sequence of events per frame.
3. Which enzymes and structures must appear.
4. Sources consulted (textbook sequences, HHMI BioInteractive, etc.).

Present the proposals for approval, then implement.
