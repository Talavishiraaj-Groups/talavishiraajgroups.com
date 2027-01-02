---
title: "Hardware product development timeline: 27 weeks of waits"
description: "A hardware product development timeline built from published lead times: 14 to 27 weeks of fixed waits for one device, and the FCC lab rule changing 2028 plans."
date: 2026-12-30
author: Dhiraj T H
keyword: hardware product development timeline
tags: [Product development, Hardware, Timelines]
cover: { motif: chip, palette: sky, layout: number }
answer: "For a simple connected device, the waits alone take about 14 to 27 weeks on published lead times: three assembled board builds at 10 business days each, 2 to 4.5 weeks for a first plastic mold and one change, and 6 to 16 weeks for FCC certification. Engineering time comes on top, and the order of these waits decides the launch date."
faq:
  - q: "How long does hardware product development take?"
    a: "Engineering time depends on the product, but the fixed waits can be counted. For a Bluetooth sensor with a plastic case, published supplier and lab lead times add up to about 14 to 27 weeks of waiting on the critical path. Ordering the production mold late, or failing a certification test, pushes that toward 39 weeks or more."
  - q: "How long does FCC certification take?"
    a: "Lab guides put a full certification at about 6 to 16 weeks. Elite Electronic Engineering's guide gives 1 to 3 weeks to get a test slot, a few days of testing, up to 2 weeks for the report and 1 to 2 weeks of review, or 6 to 8 weeks at best. Krono Labs gives 8 to 16 weeks from test submission to grant for a full campaign."
  - q: "How long does it take to make an injection mold?"
    a: "Protolabs quotes 10 to 15 days for aluminum tools, 3 to 5 weeks for steel and 4 to 8 weeks for multi-cavity steel, and says conventional steel molds often take 10 to 12 weeks. Fictiv quotes first sample parts from single-cavity steel tools in 10 to 25 days, with 3 to 5 days for each change to the tool."
  - q: "Will the FCC's new test lab rule force me to retest a product?"
    a: "Not by itself. The rule published on 28 December 2026 says certifications granted before 1 December 2028 stay valid and do not need retesting only because the lab later loses recognition. New certifications from that date need a lab in the United States or in an economy with a reciprocal agreement."
sources:
  - title: "Federal Register: FCC Third Report and Order, test lab recognition limited to reciprocal economies (91 FR 86069, 28 December 2026)"
    url: "https://www.govinfo.gov/content/pkg/FR-2026-12-28/html/2026-26331.htm"
  - title: "FCC: Equipment Authorization approval guide"
    url: "https://www.fcc.gov/engineering-technology/laboratory-division/general/equipment-authorization"
  - title: "Elite Electronic Engineering: Guide to FCC Certification for Part 15C Wireless Transmitters"
    url: "https://www.elitetest.com/wp-content/uploads/2022/10/guide_to_fcc_certification_for_part_15c_wireless_transmitters.pdf"
  - title: "Protolabs: Common applications of injection moulding (tooling lead times by volume)"
    url: "https://www.protolabs.com/en-gb/resources/blog/common-applications-of-injection-moulding/"
  - title: "Fictiv: Choosing the right injection molding tooling material"
    url: "https://www.fictiv.com/articles/choosing-the-right-injection-molding-tooling-materials"
  - title: "Sierra Circuits: Sierra Standard Product (assembled board turn times)"
    url: "https://www.protoexpress.com/products/sierra-standard-product/"
---

A hardware product development timeline is set less by how fast engineers work than by how long they wait: for boards, for molds, for a test lab. We added up the published lead times for one simple device and got 14 to 27 weeks of waiting before engineering hours are counted. On 28 December 2026 the US Federal Communications Commission (FCC) also published a rule that changes which labs can certify a product from December 2028.

```stats
[ { "value": "14 to 27 weeks", "label": "of fixed waits for one Bluetooth sensor, our sum of published lead times" }, { "value": "6 to 16 weeks", "label": "for FCC certification, the longest single wait, from two test labs' guides" }, { "value": "1 Dec 2028", "label": "when labs outside the US and reciprocal economies lose FCC recognition" } ]
```

## How long does hardware product development take?

Nobody can give one honest number for the engineering, because a thermostat and an infusion pump are different jobs. The waits are different. They come from suppliers and labs that publish their lead times, so they can be added up before the project starts.

Our [hardware prototype cost](/blog/hardware-prototype-cost) post priced the first working device. This post asks the next question a founder or product lead faces: when can it ship? For buyers of [connected devices](/sectors/iot-connected-devices) the answer turns on three queues, and the order in which a team joins them.

## Which waits cannot be engineered away?

Three kinds of wait sit on most battery-powered products with a plastic case: boards, molds and the lab. Each figure below is the supplier's or lab's own published range.

| Wait | Published range | Whose figure |
| --- | --- | --- |
| Fully assembled prototype boards | 5, 7 or 10 business days | Sierra Circuits, Turnkey PRO |
| First parts from a single-cavity steel mold | 10 to 25 days | Fictiv |
| One change to that mold | 3 to 5 days | Fictiv |
| Aluminum mold | 10 to 15 days | Protolabs |
| Steel mold, 10,000 to 100,000 parts | 3 to 5 weeks | Protolabs |
| Multi-cavity steel mold, 100,000 parts or more | 4 to 8 weeks | Protolabs |
| FCC certification, slot to grant | 6 to 8 weeks at best | Elite Electronic Engineering |
| FCC certification, full campaign | 8 to 16 weeks | Krono Labs |

The board figure is from [Sierra Circuits](https://www.protoexpress.com/), a US board maker; the mold figures are from [Fictiv](https://www.fictiv.com/articles/choosing-the-right-injection-molding-tooling-materials) and [Protolabs](https://www.protolabs.com/en-gb/resources/blog/common-applications-of-injection-moulding/); the certification figures are from two labs, [Elite](https://www.elitetest.com/wp-content/uploads/2022/10/guide_to_fcc_certification_for_part_15c_wireless_transmitters.pdf) and [Krono Labs](https://krono-labs.com/guides/fcc-tcb-process).

Two details in those sources matter more than the headline ranges. Fictiv says more than a third of its customers' tools need a design change during validation, so one tool change belongs in the plan by default. And Protolabs notes that conventional steel molds often take 10 to 12 weeks, longer if shipped across the world, which is the figure to use when a factory abroad builds the tool.

Certification breaks down further. Elite's guide, written in 2015, allows 7 to 14 days just to get a test date and prepare the device. Testing a typical radio then takes two to four days in the chamber, and the report up to 10 business days. A certification body then reviews the file. [Compliance Testing](https://compliancetesting.com/fcc_testing_services/), a lab with its own certification body, puts that review at about three weeks once the documents are complete.

## A worked timeline for a Bluetooth sensor

Take the device from our prototype cost post: a battery-powered sensor on one circuit board that reports to a phone. We give it a two-part plastic case and assume three board builds (engineering, design and production validation), one bridge mold with one change, FCC certification of the finished product, and a production mold. Those assumptions are ours; every duration comes from the table above. What the board itself costs to draw is a separate question, covered in our post on [PCB design cost](/blog/pcb-design-cost).

The FCC runs two approval routes: full certification and a lighter supplier's declaration. A product built on an already certified radio module may need less than full certification. A lab will say which route applies, and here we plan for the longer one.

```chart
{ "title": "Fixed waits on the critical path, upper end (weeks)", "unit": "", "data": [ { "label": "3 board builds", "value": 6 }, { "label": "Bridge mold and 1 change", "value": 4.5 }, { "label": "FCC certification", "value": 16 }, { "label": "Production steel mold, if ordered last", "value": 12 } ], "highlight": 2, "note": "Our arithmetic from Sierra Circuits, Fictiv, Elite, Krono Labs and Protolabs published lead times" }
```

The sum works out like this:

- Board builds: three at Sierra's 10 business day turn is 6 weeks.
- Bridge mold: 10 to 25 days to first parts plus 3 to 5 days for one change, so 13 to 30 days, or about 2 to 4.5 weeks.
- Certification: 6 weeks at Elite's best case, 16 at the top of Krono's range.

That gives 14 weeks at the low end and about 27 at the high end. If the production steel mold is ordered only after the FCC grant arrives, add 4 to 12 more weeks and the total reaches 18 to 39 weeks. At that point the waiting alone takes most of a year.

Two things this sum leaves out. It counts no engineering, firmware or app work, and it assumes every test passes the first time. A failed emissions test means a board change, a new 10-day build and a fresh lab slot, which on these figures adds a month or more.

## Which waits can run at the same time?

Only the board builds are strictly in a line, because each build fixes what the last one found. The mold and the lab can overlap with them and with each other.

```flow
{ "title": "Where the weeks go when waits overlap", "nodes": [ { "label": "Board build 1", "note": "find the big faults" }, { "label": "Board build 2 and bridge mold", "note": "case and board together" }, { "label": "Freeze the design" }, { "label": "FCC lab and steel mold together", "note": "6 to 16 weeks" }, { "label": "Pilot run" } ], "highlight": 3 }
```

Our rule of thumb: order the production mold at design freeze, the day the units go to the lab, not after the grant. That moves the 4 to 12 week tool wait off the critical path. The risk is a forced change after a failed test, and Fictiv's 3 to 5 days per change is, in our reading, a smaller risk than three months of waiting.

The second overlap is a lab booking. Elite quotes one to three weeks just to get a test date, so book the slot when board build 2 starts. Run a quick pre-compliance scan on that build, so the formal test is not the first time anyone measures emissions.

## What changes with the FCC's new test lab rule?

The FCC adopted its third order on the integrity of device testing on 29 October 2026, and the [Federal Register published it](https://www.govinfo.gov/content/pkg/FR-2026-12-28/html/2026-26331.htm) on 28 December. It takes effect on 26 February 2027. From 1 December 2028, the agency will recognize only test labs and certification bodies located in the United States or in an economy with a mutual recognition or comparable reciprocal agreement.

![Federal Register text setting the 1 December 2028 transition date for FCC test laboratories in non-reciprocal economies](/blog-images/fcc-test-lab-transition-2028.png "From the rule: Federal Register | The transition paragraph of FCC 26-73, published 28 December 2026 (91 FR 86070). US federal government work.")

The order also limits the damage. Grants issued before the deadline stay valid without retesting, and applications filed before it continue under the old rules. The FCC estimates the change at about $23.6 million in one-time costs to learn the rules and $79.3 million a year in extra testing costs across the industry. Those totals are industry wide; they do not tell one company what its own bill will be.

It follows two earlier steps. A draft order the FCC circulated in April 2026 counted 23 labs that had already lost recognition because the agency found them owned or directed by a foreign adversary. A rule published in May 2026 then set up a fast-track review for some applications tested in what the FCC calls Trusted Test Labs.

For a timeline, the practical reading is simple. A product due to certify in late 2028 should be tested in a lab that keeps recognition, or should file well before 1 December 2028. Lab capacity in the US and reciprocal economies may tighten as work moves there, so the 1 to 3 week wait for a slot is the number to watch.

## How does a design change reset the clock?

Late changes cost time twice: a new build, then possibly new paperwork. The FCC's approval guide says a change to an approved product may need another approval and points to its "permissive change" rules in section 2.1043, which decide when a filing is needed. A lab can say which class a change falls in before the change is made.

On the mold side, Fictiv's 3 to 5 days covers one change to a single-cavity steel tool during validation. Fictiv also notes that P20, a general purpose tool steel often used for these early tools, can be welded, which gives more freedom for changes that are not "steel-safe". A change after the production tool is cut is the expensive kind, which is one more reason to freeze the case design before ordering it.

## Questions to ask a product development firm about the schedule

These questions show whether a vendor has planned the waits or only the engineering. They work just as well on us.

1. Which lab will certify the product, where is it located, and when is the slot booked?
2. How many board builds are planned, and what does each one have to prove?
3. When is the production mold ordered: at design freeze, or after the grant?
4. What is the plan if the first emissions test fails, in weeks?
5. Which parts of the schedule run in parallel, and which wait for the one before?

A firm that answers with dates and named suppliers has a plan. A single number for the whole project, with no queues in it, is a guess. Our [scorecard for choosing a product development firm](/blog/how-to-choose-a-product-development-firm) covers the rest of that choice, and the [software development cost calculator](/resources/software-development-cost-calculator) prices the firmware and app work that runs alongside.

## Write your three longest waits on one page

Before anyone quotes engineering hours, list the three longest waits for your product, each with a named supplier and a published range. For most devices that is the lab, the production mold and the board builds. Mark which of them can overlap. If the sum of the waits that cannot overlap is longer than your launch window, change the plan now, while it is still a spreadsheet.

If the page shows a launch date you cannot meet, our [product engineering and R&D](/services/product-engineering-and-rd) team plans [hardware product development](/services/hardware-product-development) around these waits from the first week.
