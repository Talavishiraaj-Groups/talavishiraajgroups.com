---
title: "Anthropic encryption findings: keep your post-quantum plan"
description: "The Anthropic encryption findings show a theoretical quantum attack on the math behind ML-KEM and ML-DSA. Why it is no threat today, and what to change."
date: 2026-12-01
author: Dhiraj T H
keyword: anthropic encryption
tags: [Security, Post-quantum, AI research]
cover: { motif: shield, palette: ember }
answer: "The Anthropic encryption findings, published on 30 November 2026, describe a quantum attack on the lattice math behind ML-KEM and ML-DSA, the main US post-quantum standards. Outside cryptographers call its cost galactic: far above 2^1000 quantum operations against even the smallest settings, with no gain for ordinary computers. Keep migrating, pick the highest security level you can, and use hybrid schemes."
faq:
  - q: "Did Anthropic break encryption?"
    a: "No. Anthropic published a quantum algorithm that attacks certain module lattice problems faster in theory, but it needs a quantum computer far beyond anything that exists and more work than the best known attacks at today's parameter sizes. The Cryptography Incident Review Group found no improvement in attacks that run on ordinary computers."
  - q: "Should I turn on post-quantum encryption?"
    a: "Yes. The cryptographers who reviewed Anthropic's work recommend continuing the move to post-quantum cryptography, choosing the highest security level each system supports, and combining schemes built on different math. Cloudflare says 73% of human traffic to its network already uses post-quantum encryption."
  - q: "Is RSA still used today, and is it safer than ML-KEM now?"
    a: "RSA is still widely used, and this research does not touch it. It does not make RSA the safer choice either: the reviewers note that today's RSA and elliptic curve systems can be broken with far fewer quantum resources than Anthropic's attack needs. Staying on them only extends your exposure."
  - q: "Do I need to replace ML-KEM or ML-DSA?"
    a: "Not on this evidence. Anthropic itself says the attacks cannot be run against the key sizes ML-KEM and ML-DSA actually use. What changes is the margin: plan for the larger parameter sets, run a hybrid with a classical scheme, and make sure you can swap algorithms quickly if a later result is worse."
sources:
  - title: "Anthropic (GitHub): Lattice papers and Lean formalization"
    url: "https://github.com/anthropics/formal-math/tree/main/lattices"
  - title: "Cryptography Incident Review Group: Initial assessment of Anthropic's findings on lattice cryptography"
    url: "https://cirg.org/statements/1/"
  - title: "Cloudflare: Post-quantum cryptography is still safe"
    url: "https://blog.cloudflare.com/pq-is-still-safe/"
  - title: "The Record: AI 'encryption-breaking' discovery is not a threat, cryptographers say"
    url: "https://therecord.media/anthropic-quantum-cryptographic-attack-not-a-threat"
  - title: "NIST: NIST releases first 3 finalized post-quantum encryption standards"
    url: "https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards"
  - title: "NCSC: Timelines for migration to post-quantum cryptography"
    url: "https://www.ncsc.gov.uk/guidance/pqc-migration-timelines"
---

On 30 November 2026, Anthropic published four math papers, found by an internal research Claude model, that describe a quantum attack on the lattice math behind ML-KEM and ML-DSA. Those are the two main post-quantum standards from the US National Institute of Standards and Technology (NIST): ML-KEM for setting up encrypted connections, ML-DSA for digital signatures. If your team is moving to them, the short answer from the cryptographers who reviewed the work is to keep going, with a little more margin.

```timeline
{ "title": "How the Anthropic encryption findings came out", "items": [ { "when": "13 Aug 2024", "what": "NIST finalizes ML-KEM (FIPS 203) and ML-DSA (FIPS 204)" }, { "when": "16 Nov 2026", "what": "Anthropic shares its results with members of the Cryptography Incident Review Group" }, { "when": "30 Nov 2026", "what": "Anthropic publishes four papers and a Lean formalization; the review group calls the attack galactic" }, { "when": "1 Dec 2026", "what": "Cloudflare says the research does not affect deployed systems" } ], "highlight": 2, "note": "Sources: NIST, the Cryptography Incident Review Group, Anthropic's GitHub release and Cloudflare" }
```

## What did Anthropic's encryption research actually find?

A quantum algorithm that, in theory, solves certain module lattice problems much faster as key sizes grow. It does not help ordinary computers, and it is far too expensive to run against today's standards.

The headline paper is titled "Galactic quasi-polynomial quantum algorithms for integral and module lattices". It targets Module-LWE (learning with errors), the problem ML-KEM rests on, and Module-SIS, which ML-DSA also uses. [Anthropic's release notes](https://github.com/anthropics/formal-math/tree/main/lattices) say the results "were discovered by an internal research Claude model" and that the proofs were written out in Lean, a language for machine checked math. The same notes say plainly that "the algorithms are not practical for the parameter sets of ML-KEM and ML-DSA."

The other three papers mostly support lattice cryptography. According to the [Cryptography Incident Review Group](https://cirg.org/statements/1/) (CIRG), Anthropic found no better quantum attack on unstructured lattices, and no better classical attack on any mainstream lattice system.

One caution. [The Record](https://therecord.media/anthropic-quantum-cryptographic-attack-not-a-threat) reports that human mathematicians have not yet checked the proofs; only AI models have compared the formal statements with the papers. Anthropic's own notes leave it to readers to decide whether the formal statements match the papers.

## Is post-quantum cryptography still safe?

Yes, for any system you will run this decade. Every independent reviewer so far reached the same view.

The numbers explain why. CIRG puts the attack's cost against the smallest settings (ML-KEM-512 and ML-DSA-44) at far above 2^1000 quantum operations, and concludes that the result comes nowhere near breaking the current NIST standards. [Cloudflare](https://blog.cloudflare.com/pq-is-still-safe/) adds that a straightforward version would need "at least billions of logical quantum bits", while today's machines have thousands. It would also be "orders of magnitude slower" than the best known attacks on ordinary computers.

Think of it like a new route to a city that is shorter on a world map but runs through a mountain range. It matters to people who draw maps. Nobody drives it.

What it does change is the long run. CIRG's reading is that larger parameters now add quantum security at a slower rate than people had assumed. Turning up the key size buys less safety than the designers assumed. That is a reason to stop relying on one family of math, not a reason to stop migrating.

## What changes for your post-quantum plan?

Four adjustments, all taken from CIRG's recommendations. The plan stays; the settings and the design get a bit stricter.

| Decision | Before 30 November | After the Anthropic findings |
| --- | --- | --- |
| Whether to migrate | Yes, on the timelines from NIST and the UK National Cyber Security Centre (NCSC) | Still yes. CIRG: "We recommend continuing the transition" |
| Which ML-KEM or ML-DSA level | Whatever your policy required | "the highest security level each application can support" |
| Pure post-quantum or hybrid | Either, by vendor default | Prefer hybrids that mix schemes "based on different mathematical foundations" |
| Ability to swap algorithms | Nice to have | Design so "individual schemes can be replaced quickly" |

The last row matters most for software teams. If your encryption choices are hard coded across services, mobile apps and device firmware, any future result forces a slow, expensive rewrite. If they sit behind one library and a config setting, it is a release.

Backups for lattices already exist. NIST's [August 2024 standards](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards) include SLH-DSA, a hash based signature it described as a backup in case ML-DSA proves vulnerable. In March 2025 NIST picked HQC, an encryption scheme built on error correcting codes rather than lattices, with a final standard expected in 2027.

## Is RSA still used today, and should you stay on it?

RSA, the older public-key method that came long before the post-quantum standards, is still everywhere, and this research does not touch it. That is no reason to stay on it.

The danger to RSA and elliptic curve keys has always been a large enough quantum computer, and CIRG notes that today's systems can be broken with far fewer quantum resources than Anthropic's attack needs. A team that pauses its migration "until the lattice question settles" stays on the weaker option for longer. Cloudflare reports that 73% of human traffic to its network is already post-quantum encrypted, so the browsers and edge networks your customers use have moved.

## What should a mid-size company do this quarter?

Map where you use encryption, then fix the long-lived parts first. You do not need a cryptographer on staff to start.

```steps
["List every place you encrypt or sign: TLS, VPNs, APIs, stored data, code signing, device firmware", "Mark what must stay secret or trusted for 10 years or more: health, financial and legal records, device keys", "Ask each vendor which post-quantum schemes they support, at which level, and whether they run hybrids", "Move cryptography behind one library or service so an algorithm swap is a config change", "Upgrade the long-lived items first, at the highest ML-KEM and ML-DSA level they can take"]
```

Regulators give you the calendar. The UK National Cyber Security Centre's [NCSC timeline](https://www.ncsc.gov.uk/guidance/pqc-migration-timelines) asks organizations to finish discovery and a migration plan by 2028, complete the highest priority moves by 2031 and finish everything by 2035. The NCSC told The Record that the main goal remains to "design and execute a plan for migration to post-quantum cryptography." In the US, NIST published the final version of its transition report, IR 8547, on 27 October 2026, supporting federal orders that tell agencies to migrate their most sensitive systems first.

![UK National Cyber Security Centre table of post-quantum migration steps for 2028, 2031 and 2035](/blog-images/ncsc-post-quantum-timeline.png "From the source: UK NCSC | The NCSC timeline for moving to post-quantum cryptography (PQC). Highlight ours. Contains public sector information licensed under the Open Government Licence v3.0.")

Embedded and connected products need the earliest attention. A sensor, meter or vehicle module shipped in 2027 may still be in service in 2040, and if its keys are fixed at the factory, they stay with it. If you build hardware, the choice of firmware update path and key storage is a design decision now, not a patch later. Our [product engineering and R&D](/services/product-engineering-and-rd) work starts from exactly that kind of question.

Financial services and healthcare teams have the most data that must stay secret for decades. For them, the [financial services](/sectors/financial-services) and healthcare question is which records an attacker could copy today and read later, and those systems go to the top of the list.

## Who should ignore this story?

If you run a small business on mainstream cloud software and keep your systems updated, there is nothing to do this week. Your providers carry the migration.

The teams that should act are the ones who write their own encryption code paths, ship devices, or hold data that must stay private past 2035. For them, the lesson from 30 November is about design: build so one algorithm can be swapped for another without rewriting the product. That is the same advice we give on [avoiding vendor lock in](/insights/what-is-vendor-lock-in), applied to math. Our [technology and engineering](/services/technology-and-engineering) team can map where encryption sits in your systems if nobody has that list today.
