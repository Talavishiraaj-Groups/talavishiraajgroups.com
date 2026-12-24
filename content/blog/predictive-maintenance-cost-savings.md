---
title: "Predictive maintenance cost and savings: how to start"
description: "What predictive maintenance costs to implement and saves, from US Department of Energy, NIST and Siemens data, and a five step plan for a limited budget."
date: 2026-12-07
catchup: true
author: Dhiraj T H
keyword: predictive maintenance
tags: [Manufacturing, Maintenance, IoT]
cover: { motif: wave, palette: sand }
answer: "Predictive maintenance fixes machines when their condition says they need it, not on a fixed schedule. The US Department of Energy puts the saving at 8% to 12% over preventive maintenance, and NIST found plants leaning on reactive repair had 3.3 times more downtime. Start with your few most critical machines, measure a baseline, then add sensors."
faq:
  - q: "What is the difference between preventive and predictive maintenance?"
    a: "Preventive maintenance runs on a schedule, such as changing oil every set number of hours. Predictive maintenance measures the machine's actual condition (vibration, temperature, oil quality) and services it when those readings say a failure is coming. The US Department of Energy's maintenance guide uses the oil change as its example of the difference."
  - q: "How much does predictive maintenance save?"
    a: "The US Department of Energy estimates 8% to 12% savings over a preventive program, and more than 30% to 40% for sites that rely mostly on reactive repair. The bigger figures often quoted (10 times return, 70% to 75% fewer breakdowns) come from older surveys the same guide cites, so treat them as a ceiling."
  - q: "How much does it cost to start predictive maintenance?"
    a: "The US Department of Energy guide warns that much of the diagnostic equipment costs more than $50,000 and that staff training needs real funding. A pilot on a few critical machines with wireless sensors costs far less than a plant wide program, which is why most teams start small."
  - q: "Is predictive maintenance worth it for small manufacturers?"
    a: "It is worth it on the machines whose failure stops production or is expensive to repair. NIST's survey of US manufacturers found the plants most reliant on reactive repair had 13% of planned production time lost to downtime, against 4% for the least reliant. Run to failure is still fine for cheap, redundant equipment."
  - q: "Do you need AI for predictive maintenance?"
    a: "No. Many programs begin with simple thresholds on vibration or temperature readings and add machine learning later, once there is enough history of readings and failures to train a model. Rules first gives you a working system and the data a model needs."
sources:
  - title: "US Department of Energy, Federal Energy Management Program: Operations and Maintenance Best Practices Guide, Release 3.0"
    url: "https://www1.eere.energy.gov/femp/pdfs/OM_5.pdf"
  - title: "NIST: Economics of Manufacturing Machinery Maintenance (Thomas and Weiss, AMS 100-34)"
    url: "https://nvlpubs.nist.gov/nistpubs/ams/NIST.AMS.100-34.pdf"
  - title: "Siemens: The True Cost of Downtime 2024"
    url: "https://assets.new.siemens.com/siemens/assets/api/uuid:1b43afb5-2d07-47f7-9eb7-893fe7d0bc59/TCOD-2024%5Foriginal.pdf"
  - title: "Roland Berger: Is the timing right for predictive maintenance in the manufacturing sector? (2014)"
    url: "https://www.rolandberger.com/publications/publication_pdf/roland_berger_predictive_maintenance_20141215.pdf"
  - title: "Deloitte: Predictive Maintenance for Fixed Assets"
    url: "https://www.deloitte.com/content/dam/assets-zone3/us/en/docs/services/consulting/2024/us-predictive-maintenance-fixed-assets.pdf"
---

Predictive maintenance means servicing a machine when its condition says it needs it, not when the calendar does. Sensors and checks watch for early signs of wear, such as rising vibration, heat or dirty oil, so you can plan the repair before the machine stops your line.

The idea is old and the evidence is decent. What most guides skip is the money: what it costs to start, where the savings really come from, and which machines are not worth the effort. This post covers all three, using public data from the US Department of Energy, the National Institute of Standards and Technology (NIST) and Siemens.

## How predictive maintenance differs from what you do now

Most plants run a mix of three approaches. The US Department of Energy's [Operations and Maintenance Best Practices Guide](https://www1.eere.energy.gov/femp/pdfs/OM_5.pdf) explains the difference with an oil change. Changing oil every 3,000 to 5,000 miles is preventive: it happens because it is time. Testing the oil and changing it only when it has worn out is predictive, and the guide notes that can stretch the interval to 10,000 miles.

| Approach | When you act | Typical cost per horsepower a year (pumps) | Main risk |
| --- | --- | --- | --- |
| Reactive (run to failure) | After it breaks | $18 | Unplanned downtime, overtime, rush parts |
| Preventive | On a fixed schedule | $13 | Servicing parts that were still fine |
| Predictive | When readings show wear | $9 | Sensor, software and training cost up front |

The cost column comes from the Department of Energy guide, as summarized by [Roland Berger's 2014 study](https://www.rolandberger.com/publications/publication_pdf/roland_berger_predictive_maintenance_20141215.pdf). It is for pumps in power generation, so read it as a direction, not a quote for your plant. Roland Berger also reports a fourth option at $6: reliability centered maintenance, which mixes all three and saves predictive work for the most critical machines. That mix is what we recommend to almost everyone.

## How much does predictive maintenance save?

Three sources are worth knowing, and they do not say quite the same thing.

The Department of Energy guide estimates savings of 8% to 12% over a preventive program. For a site that mostly fixes things after they break, it says savings could exceed 30% to 40%. It also quotes older independent surveys: a 10 times return on investment, 25% to 30% lower maintenance costs, 70% to 75% fewer breakdowns and 35% to 45% less downtime. Those survey figures are widely repeated, including in Deloitte reports. They are averages from programs that worked, so treat them as a ceiling.

NIST's survey of US manufacturers is more sober and more recent. In [its report](https://nvlpubs.nist.gov/nistpubs/ams/NIST.AMS.100-34.pdf), Douglas Thomas and Brian Weiss estimate that [discrete manufacturers](/sectors/manufacturing) spent $57.3 billion on machinery maintenance in 2016 and lost another $119.1 billion to preventable maintenance problems, mostly through lost sales. On average, 45.7% of maintenance was reactive.

```stats
[
  { "value": "3.3x", "label": "More downtime at plants that rely most on reactive repair (NIST)" },
  { "value": "8-12%", "label": "Savings of predictive over preventive maintenance (US Department of Energy)" },
  { "value": "27 hrs", "label": "Unplanned downtime a month at an average large plant (Siemens 2024)" },
  { "value": "11%", "label": "Revenue the 500 biggest companies lose to unplanned downtime (Siemens)" }
]
```

The NIST comparison is the useful part. The plants that leaned hardest on reactive repair lost 13% of planned production time to downtime. The plants that relied on it least lost 4%. Among plants that mainly used planned maintenance, those doing the most predictive work had 15% less downtime and an 87% lower defect rate. The sample was small (85 responses), and NIST says many differences are not statistically significant. The direction is still clear.

![Page of the NIST manufacturing maintenance study linking predictive maintenance with 15 percent less downtime](/blog-images/nist-maintenance-study-findings.png "From the study: NIST | The finding in NIST's own report (AMS 100-34). Highlight ours.")

Siemens adds the cost of a stopped line. Its [True Cost of Downtime 2024](https://assets.new.siemens.com/siemens/assets/api/uuid:1b43afb5-2d07-47f7-9eb7-893fe7d0bc59/TCOD-2024%5Foriginal.pdf) report puts an hour of downtime in a large automotive plant at $2.3 million. It estimates the world's 500 biggest companies lose about $1.4 trillion a year, 11% of revenue. Siemens sells predictive maintenance software, so read its totals with that in mind. Its survey also found that almost half of firms now have predictive maintenance teams, twice the share in 2019.

## How much does predictive maintenance cost to implement?

The Department of Energy guide is blunt here: starting is not cheap. It says much of the diagnostic equipment costs more than $50,000, and that training plant staff to use it well needs real funding. It lists the downsides plainly: investment in equipment, investment in training, and savings that management may not easily see.

That last point is where many programs die. A breakdown that did not happen leaves no invoice. So before you buy anything, write down what downtime costs you now. You need four numbers for each critical machine:

1. Hours of unplanned stops in the last 12 months.
2. Lost output per hour, in dollars.
3. Repair cost per failure, including overtime and rush parts.
4. Defects or scrap traced to the machine.

With those, a pilot becomes a simple payback question. Our free [ROI and payback calculator](/resources/roi-payback-calculator) does the arithmetic if you want to test a few scenarios.

## How to implement predictive maintenance on a limited budget

Start narrow. One line or a handful of machines will teach you more than a plant wide rollout, and it is far cheaper to get wrong.

```steps
["Rank machines by what a failure costs you and pick the top few", "Measure a 90 day baseline of stops, repair costs and defects", "Add condition monitoring: vibration, temperature or oil analysis", "Set alert thresholds and send them into your work order system", "Add forecasting models only once you have months of readings and failures"]
```

Rank first. A machine that stops the whole line, takes weeks to get parts for, or is unsafe when it fails is a candidate. A cheap pump with a spare beside it is not. This is the reliability centered idea from the table above.

Pick sensors to match the failure. Bearings and motors usually show trouble in vibration first. Electrical panels show it in heat. Gearboxes and hydraulics often show it in the oil. The Department of Energy guide lists these same measurements as the core of predictive work.

Make alerts lead to action. An alert that goes to a dashboard nobody watches is wasted money. Send it to the system your technicians already use to plan work, with a clear owner.

Leave artificial intelligence for later. Simple rules ("vibration above this level for an hour") catch a lot. Machine learning helps once you have enough history to learn from, and a model trained on a few weeks of data will raise false alarms that teach people to ignore it.

## When predictive maintenance is not worth it

It is not worth it for low cost equipment you can swap in minutes, or for machines that run so rarely that failures barely matter. It is also a poor fit when your maintenance team has no time to act on alerts. NIST's data suggests the biggest gain comes from moving off reactive repair at all. A plant that fixes most things after they break may get more from a good preventive schedule first, then predictive work on its few critical machines.

Be wary of a vendor whose pitch leads with the 10 times return figure. Ask instead which failure modes their sensors detect, how many false alarms a typical site sees, and who owns your data.

## Where to go next

If your machines are part of a connected product or plant, our page on [manufacturing](/sectors/manufacturing) covers the systems we see most often, and [IoT and connected devices](/sectors/iot-connected-devices) covers the sensor and data side. For the build itself, see [IoT and embedded development](/services/iot-and-embedded-development) and [machine learning and forecasting](/services/machine-learning-and-forecasting). If you are judging whether a pilot paid off, [how to measure AI ROI](/blog/how-to-measure-ai-roi) sets out a method that works for maintenance models too.
