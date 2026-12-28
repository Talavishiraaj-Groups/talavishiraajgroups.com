---
title: "1Password breach: what your business should do next"
description: "The 1Password breach began with a fake job interview and exposed names and emails, not vaults. What failed, what admins should do, and how to lock down CI/CD."
date: 2026-11-26
author: Dhiraj T H
keyword: 1password breach
tags: [Security, Vendor risk, DevOps]
cover: { motif: shield, palette: night }
answer: "The 1Password breach, disclosed on 25 November 2026, began when a developer ran a fake recruiter's coding test on a personal computer. The attacker took a GitHub token, released malicious code without review and copied customer names, emails and account metadata from the US service. Vaults were not touched. Businesses should brief staff on phishing and check who can release code."
faq:
  - q: "Has 1Password ever been breached?"
    a: "Yes. On 25 November 2026, 1Password disclosed that an attacker reached some backend systems through an employee's corporate GitHub account and copied account records for a subset of users. The company says vault contents, the keys that protect them and account recovery keys were not affected."
  - q: "Is 1Password safe in 2026?"
    a: "On what 1Password has published, the part of the design that matters most held: vault data is encrypted with keys only the user holds, so the attacker could not read it. The real risk from this incident is phishing that uses the stolen names and emails. Its root cause report of 17 December explains how the attacker got in and lists the controls it changed; it still gives no count of affected customers."
  - q: "Do I need to change my 1Password password after the breach?"
    a: "1Password says you do not need to update anything in your account. It says it never stores your account password or Secret Key and will never ask for them. Only enter them in the official app or a site address you typed yourself."
  - q: "How did the 1Password breach start?"
    a: "With a fake job interview. On 14 November 2026 someone posing as a recruiter got a 1Password developer to run a coding challenge on a personal computer. The attacker then reached the developer's corporate Linux machine over SSH, took a GitHub command line token and, five days after the interview, used it to release malicious code, according to 1Password's root cause report."
  - q: "Is there a better alternative to 1Password?"
    a: "Switching because of this incident alone is hard to justify, since vault data was not exposed. If you are comparing password managers anyway, ask each one whether vault data is encrypted with keys only you hold, what its last incident report said about the root cause, and how its own engineers' access to code and build systems is controlled."
sources:
  - title: "1Password: Update on a security incident involving 1Password's backend systems"
    url: "https://1password.com/blog/update-on-nov-2026-security-incident"
  - title: "1Password: November 2026 security incident, root cause (17 December 2026)"
    url: "https://1password.com/blog/security-incident-root-cause-remediation-nov-2026"
  - title: "The Register: 1Password to ditch corporate Linux devices after bogus job interview led to breach (18 December 2026)"
    url: "https://www.theregister.com/security/2026/12/18/1password-to-ditch-corporate-linux-devices-after-bogus-job-interview-led-to-breach/5317662"
  - title: "LastPass: Security incident update and recommended actions"
    url: "https://blog.lastpass.com/posts/security-incident-update-recommended-actions"
  - title: "GitHub Docs: Secure use reference for GitHub Actions"
    url: "https://docs.github.com/en/actions/reference/security/secure-use"
  - title: "GitHub Docs: Setting a personal access token policy for your organization"
    url: "https://docs.github.com/en/organizations/managing-programmatic-access-to-your-organization/setting-a-personal-access-token-policy-for-your-organization"
---

The 1Password breach, disclosed on 25 November 2026, started with a fake job interview and one developer's GitHub token. The attacker used the token to release malicious code to a backend service and copy customer names, emails and account metadata. Vaults were not touched. If your company uses 1Password, the risk now is phishing. If your company writes software, the bigger lesson is how one developer account reached production.

```stats
[
  { "value": "19 Nov", "label": "The day 1Password began investigating the intrusion" },
  { "value": "24 minutes", "label": "How long the malicious backend version ran before 1Password rolled it back" },
  { "value": "10", "label": "Characters in invite and recovery codes now, up from 6 digits" },
  { "value": "0", "label": "Vault items 1Password says the attacker could access" }
]
```

## What happened in the 1Password breach?

An attacker got into an employee's corporate GitHub account, then used it to reach source code and push malicious code to backend services. That code downloaded administrative data about customers. The attacker also copied source code from private repositories and gained access to 1Password's build and deployment system (CI/CD), according to [1Password's own incident post](https://1password.com/blog/update-on-nov-2026-security-incident).

The records taken cover a subset of users. They include names and email addresses, account and user identifiers, account creation and last sign-in times, public keys and some internal metadata. They also include tokens from certain emailed links for invitations, provisioning and account recovery.

Those tokens are the one item worth a second look. 1Password says a token cannot open an account on its own. It only works together with a single sign-on (SSO) login or a six digit code sent to the user's registered email. As a precaution, the company lengthened that code to ten letters and numbers. It says a small number of users were mid-invite or mid-recovery during the incident, and they were notified directly.

On 17 December 1Password published its [root cause report](https://1password.com/blog/security-incident-root-cause-remediation-nov-2026), which answers the question this post first left open: how the account was taken. The short version is a recruiter who was not a recruiter (the full chain is below). The stolen rows all came from the US service at 1Password.com; the Canadian and European regions run on separate infrastructure and were not touched. One gap remains. As [The Register](https://www.theregister.com/security/2026/12/18/1password-to-ditch-corporate-linux-devices-after-bogus-job-interview-led-to-breach/5317662) pointed out the next day, the company has still not said how many customers were affected.

## Is 1Password still safe to use?

On the evidence published so far, yes. Vault contents are encrypted with keys that only the customer holds, and 1Password says the attacker could not read them. That is the design doing its job: the company's servers were breached, and the passwords stayed locked.

We would not switch password managers over this. We said when this post first went up that the root cause report would tell you more about the vendor than the breach itself. Now that it is out, our reading is mixed. It names three real gaps in plain language, gives a dated timeline and lists the fixes, which is more than many vendors publish. It also shows a coding test on a home computer could end in a production release, a gap a security company should have closed.

## What should a business using 1Password do this week?

Brief your staff, and have your 1Password admin check for anything odd. 1Password says no one needs to change anything in their account. The stolen names and emails are exactly what a phishing campaign needs, and a fake "accept your invitation" or "confirm your account recovery" email is the obvious lure.

```steps
["Tell every employee that 1Password will never ask for their account password or Secret Key, and to type the address or open the app themselves rather than click an email link.", "Ask staff to report any invitation or account recovery email they did not request, to IT and to support@1password.com.", "If you use 1Password's SCIM Bridge or hosted provisioning, have your admin check whether the company received a direct notice about a pending invite or recovery.", "Make sure every 1Password user signs in through your SSO or has a strong second factor on the email account their codes go to."]
```

The last step matters more than it looks. The stolen tokens only work with a code sent to the user's email. So the email account is now the second lock, and if that inbox is weakly protected, it is the weak point.

## Has a password manager been breached like this before?

Yes, and the earlier case shows why the next few weeks matter. LastPass disclosed two linked incidents in December 2022. In the first, a software engineer's laptop was compromised and the attacker copied source code and internal scripts that contained secrets. In the second, the attacker used information from the first to pick a target, a senior DevOps engineer, and reached cloud backups that held customer vault data, according to [LastPass's own update](https://blog.lastpass.com/posts/security-incident-update-recommended-actions).

| | LastPass, 2022 | 1Password, 2026 |
| --- | --- | --- |
| Way in | A software engineer's laptop, then a senior DevOps engineer through vulnerable third-party software | A fake recruiter's coding test on a developer's home computer, then a stolen GitHub token |
| Source code taken | Yes, 14 of 200 repositories | Yes, from private repositories |
| Engineering secrets exposed | Yes, scripts with secrets and certificates | CI/CD access; 1Password says it rotated all credentials that may have been exposed |
| Customer vault data | Backups of all customer vaults taken (encrypted, apart from some fields such as URLs) | Not accessed |
| Customer data taken | Customer metadata and vault backups | Names, emails, identifiers, some invite and recovery tokens |

The pattern to notice is the second step. At LastPass, stolen engineering secrets became the map for a second, worse attack. 1Password says it has rotated or revoked every internal credential that may have been exposed, including CI/CD secrets. That rotation is what stops this from turning into a repeat. It is also the step most companies skip after their own smaller incidents.

## How did one GitHub account reach production?

Through a release step that skipped review. At many software companies a developer's GitHub access can change code that runs in production. That makes it a master key, like a badge that opens the office, the server room and the safe.

1Password's report puts dates on each step:

```timeline
{ "title": "From a coding test to a production release", "items": [ { "when": "14 Nov", "what": "A fake recruiter sends a developer a live coding challenge, run on a personal computer" }, { "when": "14 to 17 Nov", "what": "The attacker reaches the developer's corporate Linux device over SSH and takes a GitHub CLI token" }, { "when": "17 Nov", "what": "The token is used to download 1Password's private repositories" }, { "when": "19 Nov", "what": "Unreviewed code is tagged as a release, deployed by automation, and copies user records" }, { "when": "19 Nov", "what": "Rolled back 24 minutes after going live; deploys suspended, token revoked, secrets rotated" } ], "highlight": 3, "note": "Source: 1Password root cause report, 17 December 2026" }
```

The report names three gaps. The home computer could open a remote session to a corporate Linux machine that did not run the full security tooling. Code needed a reviewer to be merged, but a release tag could be put on code nobody had reviewed, and the tag alone started the deployment. And workflows running on the attacker's own branch could read secrets stored at repository level.

Check whether your own setup has the same shape. Ask three things: can anyone with write access create a tag or branch that deploys, do unreviewed branches see deploy secrets, and can a personal device reach a machine that holds source control credentials?

## How do you stop a fake job interview reaching your code?

Assume a developer will one day run a stranger's code, and make sure that machine cannot reach anything that matters. Fake recruiter tests work because they look like normal work.

1Password's own fixes are the useful list here. It now blocks inbound remote access to company devices with a technical control, not just a policy. Linux machines reach sensitive systems only with the full security stack, and Linux is being retired as a corporate device. Release tags can be created only by approved automation, every change needs a maintainer's approval through a pull request, and publishing credentials are issued per job, to reviewed code, for one repository.

For a company of 20 to 200 engineers, we would turn that into four rules:

1. Coding exercises from outside the company run only in a throwaway virtual machine or cloud sandbox with no route to company systems, and engineers are told so in writing.
2. Personal devices get no path to source control, CI/CD or cloud consoles. Email and chat on a managed work profile are a reasonable limit.
3. Only automation creates release tags, and a tag or branch rule covers every name that can trigger a deploy, not just the main branch.
4. Deploy secrets live in protected environments that unreviewed branches cannot read. Better still, use short-lived OpenID Connect (OIDC) credentials, so there is no stored secret to steal.

The first rule costs almost nothing. The fourth is the one that would have stopped this chain even after the token was gone. The Cloud Security Alliance's [research note](https://labs.cloudsecurityalliance.org/research/csa-research-note-1password-root-cause-fake-interview-releas/) maps each gap to a general control.

## How do you secure GitHub and a CI/CD pipeline?

Make sure no single account can put code into production alone, and make every credential short-lived. GitHub documents most of the controls below in its [secure use reference for Actions](https://docs.github.com/en/actions/reference/security/secure-use) and its [token policy settings](https://docs.github.com/en/organizations/managing-programmatic-access-to-your-organization/setting-a-personal-access-token-policy-for-your-organization). Each takes some engineering time to roll out without breaking builds.

| Control | What it stops | GitHub's default |
| --- | --- | --- |
| Block classic personal access tokens for the organization | Old, broad tokens that work everywhere | Allowed |
| Require owner approval for fine-grained tokens | A stolen account quietly minting new access | Approval required |
| Set a maximum token lifetime | Tokens that keep working for years | Fine-grained: 366 days. Classic: no expiry |
| Require pull request reviews on protected branches (rulesets) | One person pushing straight to the release branch | Off until you set it |
| Restrict who can create release tags (tag rulesets) | A release started on code nobody reviewed, as at 1Password | Off until you set it |
| Add `.github/workflows` to CODEOWNERS | Someone changing the pipeline itself without review | Off until you set it |
| Set the default GITHUB_TOKEN to read only | Every build job holding write access by default | Check your organization settings |
| Use OpenID Connect (OIDC) for cloud access | Long-lived cloud keys stored as CI secrets | Off until you set it |
| Require reviewers on production environments | Deploy jobs reading production secrets without a human approving | Off until you set it |
| Pin third-party actions to a full commit SHA | A tampered action version slipping into your build | Off until you set it |

If you can only do two things this quarter, require a second reviewer before anything reaches the production branch. Then move cloud access to OpenID Connect (OIDC) so the pipeline holds no permanent keys. Together they turn "one stolen account" from a breach into an alert.

This is the same lesson as the [Fireworks AI breach](/blog/fireworks-ai-breach-ai-vendor-security) earlier this month, where stolen internal credentials opened the door. It is also why we treat agent and automation accounts the same way in our post on [AI agent security risks](/blog/ai-agent-security-risks): every non-human account should have the narrowest access that still works.

## What to ask your software vendors after this

Your own pipeline is one half. The other half is the vendors whose code runs inside your business. When you renew a contract with a SaaS vendor that holds your data, ask these four questions:

1. Can a single engineer's account push code to production without a second reviewer?
2. How long do your internal access tokens and CI/CD credentials live, and how fast can you rotate all of them?
3. Is our data encrypted with keys you cannot read, or only encrypted at rest on your servers?
4. After your last security incident, did you publish a root cause, and what changed?

A vendor that answers the first two clearly and quickly is likely to have its house in order. If you build software yourself, put the same questions to your own team; this access model belongs in the plan for any [technology and engineering](/services/technology-and-engineering) project, and it matters most for [SaaS companies](/sectors/saas) that hold customer data.

Start today with the phishing briefing and a written rule that outside coding tests run only in a sandbox, then put the two GitHub changes and a tag ruleset on next sprint's list.
