---
title: "HashiCorp breach: what Terraform and Vault users should do"
description: "The HashiCorp breach put release signing keys at risk. What happened on 5 December, what to pin and pause now, and what to ask every vendor that ships you code."
date: 2026-12-08
updated: 2026-12-20
author: Dhiraj T H
keyword: hashicorp breach
tags: [Security, Supply chain, DevOps]
cover: { motif: shield, palette: ember }
answer: "In the HashiCorp breach, two of HashiCorp's own bot accounts ran secret-stealing code in 12 of its GitHub repositories on 5 December 2026. Researchers say release and signing credentials were exposed. HashiCorp has found no tampered release so far, but it has paused new releases and asks users to pin Terraform providers with lock files and stop automated upgrades until it rotates the keys."
faq:
  - q: "Is Terraform safe to use after the HashiCorp breach?"
    a: "The versions you already run are not known to be affected. HashiCorp says it has found no evidence that published releases were compromised, and Aikido found no malicious code in any release. The risk is the next release, because signing credentials may be in an attacker's hands. Keep using pinned versions and do not upgrade until HashiCorp says the keys are rotated."
  - q: "Do I need to rotate the secrets stored in my own Vault?"
    a: "Nothing published so far says so. The Hacker News reports that every credential in the researchers' lists belongs to HashiCorp's own build environment, and none involves the secrets organizations keep in their own Vault servers. Check your logs for the five indicators in HashiCorp's bulletin, and rotate only if you find a match or HashiCorp's advice changes."
  - q: "Was HashiCorp hacked before?"
    a: "Yes, through a supplier. In 2021 the Codecov compromise exposed the GPG key HashiCorp used to sign the checksum files for its downloads. The key was rotated and HashiCorp's investigation found no evidence of misuse, according to The Hacker News."
  - q: "How do I pin Terraform provider versions?"
    a: "Commit the .terraform.lock.hcl file to version control and stop running terraform init with the -upgrade flag. Terraform then reinstalls the exact provider version recorded in the file and refuses any package whose checksum does not match. Modules are not tracked in the lock file, so give each remote module an exact version constraint."
sources:
  - title: "HashiCorp: HCSEC-2026-64, security update regarding HashiCorp CI systems"
    url: "https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems/78844"
  - title: "Aikido Security: Stolen HashiCorp release keys put Terraform and Vault users at risk"
    url: "https://www.aikido.dev/blog/stolen-hashicorp-release-keys-users-at-risk"
  - title: "The Hacker News: HashiCorp urges users to pause automated Terraform and Vault upgrades after CI attack"
    url: "https://thehackernews.com/2026/12/hashicorp-urges-users-to-pause.html"
  - title: "BleepingComputer: HashiCorp GitHub breach exposes keys used to publish software"
    url: "https://www.bleepingcomputer.com/news/security/hashicorp-github-breach-exposes-keys-used-to-publish-software/"
  - title: "HashiCorp Developer: Dependency lock file (.terraform.lock.hcl)"
    url: "https://developer.hashicorp.com/terraform/language/files/dependency-lock"
  - title: "GOV.UK: Software Security Code of Practice"
    url: "https://www.gov.uk/government/publications/software-security-code-of-practice/software-security-code-of-practice"
---

The HashiCorp breach started on Saturday 5 December 2026, when two of the company's own automation accounts ran code built to steal secrets from its GitHub repositories. Researchers say release and signing credentials left the build system. If your company runs Terraform, Vault, Packer or Consul, your current versions look clean. Your next upgrade is the risk, so freeze it.

```stats
[
  { "value": "12", "label": "HashiCorp repositories the two bot accounts pushed malicious branches to" },
  { "value": "6+", "label": "Repositories where Aikido says credentials left the build system" },
  { "value": "80+", "label": "Workflow runs StepSecurity tied to the attacker" },
  { "value": "0", "label": "Tampered releases found so far, per HashiCorp and Aikido" }
]
```

## What happened in the HashiCorp breach?

Two HashiCorp bot accounts pushed short-lived branches to 12 repositories, including Vault, Packer and the Terraform providers for AWS, Google Cloud and Azure. The branches carried GitHub Actions workflows and Go tests that read the repositories' secrets and sent them to outside servers. Where that did not work, the attacker opened pull requests so the projects' own test jobs would run the code. Most branches were deleted and the pull requests closed within minutes, according to [Aikido Security](https://www.aikido.dev/blog/stolen-hashicorp-release-keys-users-at-risk), which first reported it.

Aikido counts at least six repositories where credentials left the build system, and very likely a seventh. The list it published includes HashiCorp's production and staging release keys, client credentials for its signing service, an Artifactory token, the token that syncs providers to the Terraform Registry, several GitHub tokens and a Vercel token for the developer website. Put together, those are what someone needs to build, sign and publish a release that looks official.

HashiCorp published [its own security bulletin](https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems/78844) on 7 December. It says it is investigating "potential" unauthorized access to the credentials used to build, sign and distribute its software. It has found no evidence that published community or enterprise releases were compromised, and it is restricting new releases while it rotates credentials.

```timeline
{ "title": "How the HashiCorp CI attack unfolded", "items": [
  { "when": "5 Dec, 13:59 UTC", "what": "First probe branch pushed to the Vault repository; the attacker's server answers" },
  { "when": "5 Dec, next 3 hours", "what": "Probe branches spread to Consul and the AWS, Google, Azure and HCP Terraform providers" },
  { "when": "5 Dec, 14:21 UTC", "what": "A second bot account, created in 2020, joins in" },
  { "when": "5 Dec, from 18:47 UTC", "what": "Second account targets the developer website and Packer on its own" },
  { "when": "7 Dec", "what": "Aikido publishes its analysis; HashiCorp publishes bulletin HCSEC-2026-64 and pauses releases" }
], "highlight": 4, "note": "Sources: Aikido Security's analysis and HashiCorp's bulletin" }
```

HashiCorp matters to more companies than its name suggests. IBM bought it in February 2025 for $6.4 billion, and [BleepingComputer](https://www.bleepingcomputer.com/news/security/hashicorp-github-breach-exposes-keys-used-to-publish-software/) reports it has more than 4,800 customers, including 85% of the Fortune 500.

## Is Terraform safe to use right now?

Yes, at the version you already have. Nobody has found a tampered release, and the checksums in your Terraform lock file still protect the providers you installed before 5 December. The danger is the next release of an affected project, because a stolen signing key makes a fake release look genuine.

That is the uncomfortable part of this incident. Signing exists so you can trust a download without knowing who built it. With the signing credentials possibly exposed, a valid signature on a new release proves less than usual until HashiCorp says the keys are rotated. Aikido's advice is to check that any new release also appears in HashiCorp's normal channels, with a matching tag, changelog and announcement.

How the two bot accounts were taken over is still not known. The researchers worked from public GitHub records, and the [Hacker News report](https://thehackernews.com/2026/12/hashicorp-urges-users-to-pause.html) notes that the downloadable files holding some credentials have since expired, so nobody outside HashiCorp can say whether they were collected.

## What should Terraform and Vault users do this week?

Freeze upgrades, pin what you run, and check your logs. All of that fits in an afternoon for most teams. In order:

```steps
[
  "Commit .terraform.lock.hcl in every Terraform repository and stop running terraform init -upgrade",
  "Pause Dependabot, Renovate and any 'latest' image tags for Terraform, its providers, Vault, Consul and Packer",
  "Search firewall, DNS and proxy logs for the five indicators in HashiCorp's bulletin",
  "Install only from official channels such as the Terraform Registry, and do not copy install commands from a web page without checking a second source",
  "Upgrade again only after HashiCorp confirms the credentials are rotated"
]
```

The bulletin lists three IP addresses (`154.192.25[.]245`, `32.197.127[.]15` and `84.75.40[.]249`) and two domains (`euploading[.]com` and `app.lhr[.]life`) to search for. A hit on your own network would be worth escalating, because the published findings so far point at HashiCorp's build system, not at customer networks.

On Vault specifically: the [Hacker News report](https://thehackernews.com/2026/12/hashicorp-urges-users-to-pause.html) says every credential in the researchers' lists belongs to HashiCorp's own build environment. Nothing published involves the secrets companies keep in their own Vault servers. We would not start a mass secret rotation on today's evidence, and we would revisit that the moment HashiCorp's bulletin changes.

## How does a Terraform lock file protect you?

It records the exact provider version you chose and the checksums of its packages, and Terraform refuses to install anything that does not match. [HashiCorp's lock file documentation](https://developer.hashicorp.com/terraform/language/files/dependency-lock) calls this "trust on first use": you verify a provider once, and Terraform raises an error if a later install produces a different package for the same version.

Two gaps are worth knowing. First, running `terraform init -upgrade` tells Terraform to ignore the recorded choices and fetch the newest matching version, which is exactly what you want to avoid this week. Second, the lock file tracks providers only. Remote modules are not recorded, so Terraform takes the newest module version your constraint allows unless you set an exact version.

Think of it like a supplier's part number on a purchase order. Once the number is written down, the warehouse cannot quietly swap in a newer part. A lock file does nothing for a part you have not ordered yet, which is why new versions wait until the keys are rotated.

## What should you ask vendors about their build pipelines?

Ask how a single compromised account could ship code to you, and what stops it. This is the second build system story in two weeks: in the [1Password breach](/blog/1password-breach) an employee's GitHub account reached the company's build and deployment system. Here, the accounts were bots.

| Question to ask | What a good answer sounds like |
| --- | --- |
| Which accounts, human or bot, can trigger a release? | A short named list, each with its own credentials and an owner |
| Can a pull request or branch build read release or signing secrets? | No: those secrets sit only in protected release jobs |
| How would you tell customers a signing key was exposed? | A dated bulletin, indicators to check, and a date for rotation |
| How do we confirm a release is genuine beyond its signature? | Matching tag, changelog and announcement in published channels |
| When did you last rehearse rotating your signing keys? | A date and the time it took |

US buyers can also ask for the [secure software development attestation form](https://www.cisa.gov/secure-software-attestation-form) from the Cybersecurity and Infrastructure Security Agency (CISA), which federal software suppliers already sign. In the UK, the voluntary [Software Security Code of Practice](https://www.gov.uk/government/publications/software-security-code-of-practice/software-security-code-of-practice), built with the National Cyber Security Centre, sets 14 principles for vendors that sell software to businesses. In the EU, the [Cyber Resilience Act](https://digital-strategy.ec.europa.eu/en/policies/cra-summary) has required manufacturers to report certain incidents since 11 September 2026, and applies in full from 11 December 2027.

![Opening of the UK voluntary Software Security Code of Practice with its 14 principles in 4 themes](/blog-images/uk-software-security-code-of-practice.png "From the code: UK government | The opening of the UK code. Its four themes make a ready list of questions for a vendor. Highlight ours. Contains public sector information licensed under the Open Government Licence v3.0.")

## What does this mean for the software you build yourself?

The same attack works on any company whose build system holds release secrets that a branch or pull request can reach. If your team ships software to customers, check three things this month: which jobs can read your signing and deploy secrets, whether bot accounts have more access than their one job needs, and how long it would take you to rotate every release credential. Those checks belong in any [software and systems engineering](/services/technology-and-engineering) review, and they cost far less than a bulletin of your own.

Your next step today is short: commit the lock files, pause the automated upgrades, and set a reminder to read HashiCorp's bulletin again before you lift the freeze.
