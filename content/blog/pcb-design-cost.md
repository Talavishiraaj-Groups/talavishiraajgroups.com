---
title: "PCB design cost in 2026: $500 to $25,000+ per board"
description: "PCB design cost by board type, from about $500 for a simple board to $25,000+ for a dense one, with hourly rates, a worked budget and vendor questions."
date: 2026-12-09
author: Dhiraj T H
keyword: pcb design cost
tags: [Cost, Hardware, Product development]
cover: { motif: chip, palette: mint }
answer: "PCB design usually costs about $500 to $1,500 for a simple board and $3,000 to $10,000 for a standard four-layer board, according to South Bay Circuits' 2026 guide, with dense or RF boards above $10,000. Cad Crowd's sample 252 hour project comes to $25,200 at $100 an hour. Most professionals charge $95 to $145 an hour, and fabrication is billed separately."
faq:
  - q: "How much does it cost to have a PCB designed?"
    a: "South Bay Circuits' 2026 guide puts design at $500 to $1,500 for a simple single or two-layer board, $3,000 to $10,000 for a standard four-layer board, and more than $10,000 for multilayer, HDI or RF work. Those figures cover schematic, layout, design rule checks and Gerber files only. Fabrication, assembly and certification come on top."
  - q: "How much do PCB designers charge per hour?"
    a: "Cad Crowd says most professional PCB designers charge $95 to $145 an hour and some charge up to $300. In a 2025 article it puts freelancers at $30 to $100 an hour and design firms at $90 to $145. Compare hours as well as rates, because a cheaper hour can still produce a bigger bill."
  - q: "How much do PCBs cost to make?"
    a: "Bare prototype boards are cheap. OSH Park, which makes boards in the United States, charges $5 per square inch for a set of three two-layer boards and $10 per square inch for four-layer boards. A full prototype round with parts and assembly costs more: Cad Crowd and South Bay Circuits both say up to about $2,000 per iteration."
  - q: "How much does a 2 layer PCB cost?"
    a: "To make, a 2 by 3 inch two-layer board costs $30 for three copies at OSH Park's prototype price. To design, a simple two-layer board falls in South Bay Circuits' $500 to $1,500 tier. Cad Crowd says a board with a single connector can take as little as 5 to 6 hours of layout work."
  - q: "Why are PCBs so expensive?"
    a: "The boards are rarely the expensive part; the engineering hours are. A dense board that has to fit a tight enclosure can take 360 hours or more of layout, according to Cad Crowd. Extra layers, fine-pitch parts, high-speed or RF signals and special materials add hours and raise the fabrication price too."
sources:
  - title: "South Bay Circuits: Understanding PCB Design Services and Costs (14 August 2026)"
    url: "https://sbcinc.com/feeds/blog/pcb-layout-services-cost"
  - title: "Cad Crowd: PCB Design Engineering Rates, Costs and Freelance Service Prices"
    url: "https://www.cadcrowd.com/blog/pcb-design-engineering-rates-costs-and-freelance-service-prices-for-new-company-products/"
  - title: "Cad Crowd: How Much Does It Cost to Outsource PCB Design Services (2025)"
    url: "https://www.cadcrowd.com/blog/how-much-does-it-cost-to-outsource-pcb-design-services-electronics-engineering-complete-prices-for-companies/"
  - title: "Cad Crowd: Complete Cost Estimates for an Electronic Product"
    url: "https://www.cadcrowd.com/blog/cost-estimation-for-an-electronic-product-design-services-rates-and-pricing-for-your-company/"
  - title: "OSH Park: Fabrication Services pricing"
    url: "https://docs.oshpark.com/services/"
  - title: "JLCPCB: Breaking Down PCB Pricing, How is the Cost Determined"
    url: "https://jlcpcb.com/blog/pcb-pricing-breakdown"
---

PCB design cost (the engineering work to lay out a printed circuit board) runs from about $500 for a simple two-layer board to $10,000 or more for a dense multilayer one, on the 2026 tiers in [South Bay Circuits' guide](https://sbcinc.com/feeds/blog/pcb-layout-services-cost), and past $25,000 when a board needs a few hundred hours. If you are budgeting a first circuit board, or holding a design quote you cannot judge, here is what the number pays for and how to check it.

```stats
[ { "value": "$500 to $10K+", "label": "Design fee, simple board to multilayer or RF (South Bay Circuits, 2026)" }, { "value": "$95 to $145", "label": "What most professional PCB designers charge per hour (Cad Crowd)" }, { "value": "5 to 360+ hrs", "label": "Layout time, single connector board to dense multilayer board (Cad Crowd)" }, { "value": "$2,000", "label": "Upper cost of one prototype iteration, on top of design (Cad Crowd, South Bay Circuits)" } ]
```

## How much does PCB design cost?

The design fee depends mostly on layer count and density. South Bay Circuits, an Arizona board maker, publishes three tiers, drawing on pricing from WonderfulPCB, from simple to dense.

| Board | Typical design fee | Hourly range quoted with it |
| --- | --- | --- |
| Simple single or two-layer | $500 to $1,500 | $25 to $75 |
| Standard four-layer | $3,000 to $10,000 | $75 to $150 |
| Multilayer, HDI (high density interconnect) or RF | $10,000 and up | $150 to $300+ |

Those fees cover design only: schematic capture, layout and routing, design rule checks and the Gerber files a factory builds from. Making the boards, putting parts on them and certifying the product are separate bills. South Bay Circuits' advice is to ask for design and fabrication as two line items, because a turnkey quote with one number hides what you are paying for.

If the number in your head came from a factory's online price calculator, that is the cost to make a board, not to design one. In December 2026 most of Google's first page for this phrase was factory pages and price calculators.

## Where do the hours go?

Routing usually takes the most time. Cad Crowd, a US design marketplace, breaks a sample project into five phases at $100 an hour, and routing is almost half of it.

| Phase | Hours | Cost at $100 an hour |
| --- | --- | --- |
| Schematic | 40 | $4,000 |
| Library creation (part footprints) | 20 | $2,000 |
| PCB layout (placing parts) | 60 | $6,000 |
| Routing (drawing the connections) | 120 | $12,000 |
| Design for manufacture check | 12 | $1,200 |
| Total | 252 | $25,200 |

Think of it like a floor plan for a building. Placing the rooms is quick; running every pipe and wire through the walls without clashes is where the days go. Cad Crowd lists what adds hours: parts packed at more than 400 pins per square inch, a high count of connections, fast memory chips with strict timing rules, high density construction, and military or aerospace rules.

A component library you already own takes hours out.

The range is wide. Cad Crowd says a board with a single connector can take 5 to 6 hours, while a dense multilayer board that has to fit inside a product can take 360 hours or more.

### What does the hourly rate do to the total?

Rates matter, but hours matter more. Cad Crowd puts freelancers at $30 to $100 an hour and design firms at $90 to $145, and says some specialists charge up to $300. We priced its 252 hour sample project at four points in those ranges.

```chart
{ "title": "Design fee for Cad Crowd's 252 hour sample board, by hourly rate", "unit": "$", "data": [ { "label": "$30 an hour (low freelancer)", "value": 7560 }, { "label": "$100 an hour", "value": 25200 }, { "label": "$145 an hour (top of firm range)", "value": 36540 }, { "label": "$300 an hour (specialist)", "value": 75600 } ], "highlight": 1, "note": "Our calculation: Cad Crowd's 252 hours times the rates Cad Crowd publishes" }
```

The same arithmetic works at the small end. A single connector board at 5 to 6 hours and $95 to $145 an hour comes to about $475 to $870, which matches South Bay Circuits' $500 floor.

A low rate with more hours is not a saving. Cad Crowd warns that a quote that looks low usually gets made up with extra time later, and South Bay Circuits makes the same point about freelancers who need more hours than an experienced team.

## A worked budget for a first four-layer board

Take a four-layer, 2 by 3 inch board for [a connected sensor](/sectors/iot-connected-devices), designed from a finished spec and built twice before it works. This is our estimate from the sources above, not a quote.

| Line | Low | High | Basis |
| --- | --- | --- | --- |
| Design fee | $3,000 | $10,000 | South Bay Circuits' standard four-layer tier |
| Prototype round 1 | $60 | $2,000 | Low: three bare boards at OSH Park ($10 per square inch, 6 square inches). High: Cad Crowd's upper figure per iteration with assembly |
| Prototype round 2 | $60 | $2,000 | Cad Crowd says many projects need at least two |
| Total | $3,120 | $14,000 | |

The low end assumes your own engineer solders parts onto bare boards. The high end assumes a shop assembles them. Bare boards are a rounding error either way: even a third round of three four-layer boards adds only $60 at [OSH Park's published prices](https://docs.oshpark.com/services/).

Two things sit outside this table. The firmware that makes the board do its job is often the biggest line in a device program: Cad Crowd puts hardware and firmware integration at $7,500 to $50,000 for a modest product. Certification comes later too. Our [hardware prototype cost guide](/blog/hardware-prototype-cost) covers both, and the US tax treatment of prototype spending.

## Freelancer, PCB design shop or product engineering firm?

Pick by what you have. A finished schematic needs a layout specialist; an idea needs a team that also writes the firmware.

```compare
{ "title": "Who should design your board", "options": [ { "name": "Freelance designer", "tag": "$30 to $100 an hour", "points": ["Fine for a simple board from a finished schematic", "Check past boards before you hire", "You manage firmware and fabrication yourself"] }, { "name": "PCB design shop", "tag": "$90 to $145 an hour", "points": ["Layout, checks and manufacturing files done to a standard", "Ask whether the files suit any factory", "Firmware usually sits with someone else"] }, { "name": "Product engineering firm", "best": true, "tag": "Board, firmware and software", "points": ["One team owns the board and the code that runs on it", "Board revisions and firmware bugs get fixed together", "Higher total, fewer handoffs"] } ], "verdict": "For a board inside a product with firmware, one team that covers both. For a simple board from a finished schematic, a good freelancer." }
```

South Bay Circuits says regulated work (medical, aerospace, automotive) needs an experienced, quality-certified provider. We agree. Our [scorecard for choosing a product development firm](/blog/how-to-choose-a-product-development-firm) lists what to check.

## How to keep the design bill down

Most savings come before anyone opens the layout tool.

- Finish the spec first. South Bay Circuits says incomplete documentation causes questions or problems on nearly half of the prototype orders it quotes. A full schematic, a checked bill of materials and the enclosure limits cut change orders.
- Stay with standard choices where performance allows. JLCPCB, a Chinese board maker, says specialist materials for high-frequency boards cost two to five times its standard board material, and a gold surface finish costs 20 to 40 percent more than its standard finish.
- Use a ready-made module for anything radio. We would do this on any first board: the hardest layout work then sits on a part someone else designed and tested.
- Ask who owns the files. Open source tools such as KiCad (licensed under GNU GPL v3) let you open and change your own design files without a paid license.

## Questions to ask a PCB design vendor

Ask for hours by phase before you compare totals. These questions show whether the quote will hold.

```steps
["How many hours do you estimate for schematic, library, placement, routing and checks, and at what rate?", "How many layers do you plan, and why that number?", "Is a design for manufacture review included, and against which factory's rules?", "What happens to the price if we change the spec after layout starts?", "Do we get the native design files, the Gerbers and the bill of materials, and do we own them?", "Who writes and tests the firmware, and who fixes a fault that sits between the board and the code?"]
```

Cad Crowd suggests paying by the hour while the design is still being defined, then moving to a fixed price once the scope is clear. That is how we would buy it too.

## How we would approach this

We would start by writing down what the board has to do and the limits it must fit (size, power, connectors, radio, environment) before anyone prices layout hours. Then we would price the board and its firmware together, because one team covers the electronics, firmware and the software behind them, so a fault between board and code has one owner. You would get the native design files, Gerbers, bill of materials and firmware source, documented so another team could take them over.

Our [product engineering and R&D service](/services/product-engineering-and-rd) covers board design, embedded work and prototyping. For devices that report to the cloud, see our [connected devices page](/sectors/iot-connected-devices), and for software budgets in general, [what it costs](/what-it-costs).
