# Research Register — PlayStation Security

**Scope:** PS5 firmware, jailbreaks, kernel/hypervisor vulnerabilities, Linux, homebrew, PS2/PS3 compatibility, disc reading/dumping/booting, Sony security response, and GTA VI-specific compromise claims.

## Current reconciled status — 2026-11-22

This section is the current-status authority for the topics below. Earlier dated addenda are retained as historical snapshots; where their status differs, this section and the later correction notes supersede them. No historical evidence has been deleted.

- **DARK SOULS II / DARK SOULS III:** FromSoftware confirmed on 11 November that its investigation and fix were complete and that servers/online features were restored on all platforms. Independent live login/matchmaking testing has not been performed. This supersedes the November 7 and November 10 statements that no restoration had been verified.
- **Street Fighter V (PS4/Steam):** Capcom's 27 October notice says online-feature content is unavailable during security maintenance; offline-playable content remains available. Capcom's current important-notices index still lists that notice, and no later restoration notice was located in the 22 November check. Online restoration remains **NOT VERIFIED**; this is not proof that no unannounced partial recovery exists.
- **So-net — keep two November 6 disclosures separate:** (1) the core member-database incident exposed specified member fields, but So-net explicitly says the basic So-net mailbox password, My Page/user-ID password and connection password were not leaked; no secondary misuse was known to the company at publication. (2) A separate optional-mail-service notice identifies email addresses and email-address passwords for four specialist services as exposed; So-net says those passwords were forcibly reset on 27 October. Do not summarize both incidents as “So-net passwords were not leaked,” and do not conflate either incident with PSN. Root-cause investigation remains ongoing in the published notices.
- **NIKKE PC launcher:** Level Infinite's 12 November notice says further malware distribution was blocked on 4 November and a third-phase launcher security update was applied on 12 November. These are publisher-reported remediation steps, not independent endpoint-forensics findings. Affected-device count, endpoint infection, credential/data exfiltration and complete forensic closure remain **NOT VERIFIED**. The exact earliest exposure remains disputed: publisher timeline versus the independent 24 October estimate recorded below.
- **Xenia Canary:** the 20 November review found repository commits dated 18–19 November but could not verify a newer formal release/tag or packaged build. The previously reported `7a7b089` identifier is not confirmed as the latest formal release; no current packaged artifact/hash or title-specific compatibility gain is verified. The November 11 release-page observation is retained as a dated snapshot but superseded for current formal-release status by the November 20 review.
- **CAPCOM ID:** this is a separate Capcom account-system incident, not a PlayStation Network/Sony incident. Street Fighter V service maintenance and the CAPCOM ID incident are also separate issues.


## Active baselines (as-of October 29–November 3, 2026)
- Public Relapse chain was reported for firmware 7.00–13.60. Keep kernel access, hypervisor bypass, Linux, disc reading, dumping, booting, and sustained gameplay as separate milestones.
- “Prolapse” firmware 14.00/14.10 remained a secondary-reported private kernel-exploit claim without public code, reproducible demo, or independently verified patch mapping. Firmware 14.20 patch claims were not independently established.
- A separate AI-assisted hypervisor vulnerability was reported as used in a route to run Linux; a $50,000 Sony bounty was reported. Firmware 14.20 was said by secondary reports to patch it, but Sony's public release notes did not identify the security fix. Do not merge this with Prolapse.
- Andy Nguyen (theflow0) reportedly discontinued PS5 Linux work after the disclosure. Treat this as attributed reporting.
- No verified GTA VI compromise, game extraction, decryption, piracy, playable emulator build, or Sony/Rockstar strategy link was established in the saved checkpoint.
- No causal link between Sony's announced physical-disc production policy and exploit development is established.

## Evidence required
Original repositories/disclosures; primary HackerOne/Sony statements where available; exact firmware patch mapping; independent reproducibility; distinction between proof-of-concept and practical use; title-specific evidence for any GTA VI claim.

## Open questions
- Exact affected firmware range and public technical disclosure for the AI-assisted hypervisor flaw.
- Independent confirmation of firmware 14.20 patch mapping.
- Public reproducibility and scope of Prolapse.
- PS2 physical-disc read vs dump vs playable status; PS3 proof-of-concept maturity.
- Matched sample of creator videos and community claims; Sony response/security disclosures.

## Provenance
Compiled from the saved automation's active baselines and October 29, 2026 checkpoint. Working index, not a complete incident chronology. Missing dates/details remain NOT VERIFIED.


---

## November 7, 2026 — catch-up audit addendum (7:08 AM CST)

- **Prolapse correction (November 4):** researcher Jose Coixao's follow-up said the `aio_multi_delete` route did not produce memory corruption on PS5 hardware and was therefore unlikely to yield a jailbreak on 14.00/14.10 through that route. This supersedes the earlier hopeful characterization; it does not rule out unrelated private exploits. Source: https://teapawt.net/notnotzecoxao
- **Firmware 26.07-14.22.00 (November 2):** Sony's release note says only “some security fixes.” No Sony mapping to Prolapse, the separate AI-assisted hypervisor disclosure, or GTA VI was found. Source: https://www.playstation.com/en-us/support/hardware/ps5/system-software/
- Keep Relapse (reported public chain through 13.60), Prolapse, the separate AI-assisted hypervisor/Linux report, and debug-menu demonstrations as distinct technical tracks. No verified GTA VI dump, decryption, piracy release, playable emulator build, or Sony/Rockstar strategy link.
- Exact firmware mapping and independent reproducibility remain NOT VERIFIED.


## November 7, 2026 — second coverage audit addendum
- **PS5 Prolapse:** no new independent success or Sony firmware-to-vulnerability mapping located beyond the November 4 researcher correction and generic 14.22 security-fix note. Keep Relapse, Prolapse, AI-assisted hypervisor report and debug-menu access separate. No verified GTA VI dump/decryption/emulator.
- **Switch 2:** available technical status remains a tethered userland/sysmodule proof of concept around firmware 23.0.1 and SmileBASIC 4, not general CFW, kernel access or modchip. Experimental community loaders do not establish practical general-purpose jailbreak or reproducible ROM/emulator support. Sources: https://switch2unlock.com/ ; https://github.com/mhzsajan/ns2jb
- **Steam / Atredis:** October 28 disclosure remains latest substantive technical source located; no Valve issue-specific fixed-build mapping or verified exploitation located. Source: https://www.atredis.com/blog/2026/10/28/turning-the-valve/
- **Dark Souls II/III:** FromSoftware's November 2 suspension notice remains latest official status; no restoration notice or live connectivity test. Source: https://www.darksouls.jp/news/detail_261102_1.html
- **Street Fighter V:** Capcom's October 27 PS4/Steam online maintenance notice remains latest official status; no restoration notice or live connectivity test. Source: https://www.capcom.co.jp/support/faq/information_info2026_0268473.html
- **Warhorse / NIKKE / So-net:** no further official scope/restoration notice located after prior baselines. NIKKE scan/removal and So-net Nov 6 detail remain latest. Do not infer player-data theft or PSN compromise.


## November 7, 2026 — third unfinished-work audit addendum

- **NIKKE PC launcher:** Level Infinite's detailed follow-up says malicious distribution began October 30 after a third party hijacked `insightjs.com` on September 27 and tampered with launcher scripts. The publisher says the currently distributed launcher is safe after fixes and inspections; its scan/removal feature began November 5. Individual PCs that ran the launcher after September 27 15:41 KST still require the publisher's check/manual guidance. Affected-user count and confirmed exfiltration remain unknown. BleepingComputer's November 6 update reports researcher-observed DLL findings and warns the updated launcher may erase forensic artifacts; this remains attributed secondary reporting. Sources: https://nikke.gg/official-announcement-pc-launcher-security-incident ; https://www.bleepingcomputer.com/news/security/nikke-pc-game-launcher-hacked-to-spread-remote-access-data-stealing-malware/
- **So-net — two distinct disclosures (correction):** the November 6 core member-database notice covers current members and former members who cancelled since March 2026. It lists names, phone numbers, user IDs, DOB/sex where registered, connection IDs, basic So-net email addresses and contact email addresses; it explicitly says the corresponding basic-mailbox, My Page/user-ID and connection passwords were not leaked. Separately, the November 6 optional-mail-service notice says email addresses and email-address passwords for four specialist services were exposed; So-net says those passwords were forcibly reset on October 27. No secondary misuse was confirmed in the core member-database notice as of publication; root-cause work continued. Both are Sony Network Communications ISP incidents, not PSN. Sources: https://www.so-net.ne.jp/info/2026/20261106_0001.html ; https://www.so-net.ne.jp/info/2026/20261106_0002.html
- **PSN family-account vulnerability:** SIE reportedly told 4Gamer that a flaw in “add family member” was detected October 7 and fixed October 8. Unauthorized child accounts could view linked family-manager name/email. SIE reportedly found no evidence information was taken outside PlayStation and was investigating affected accounts/removal. Technical cause and account count remain undisclosed. This is not evidence of a password breach. Source: https://www.4gamer.net/games/990/G999027/20261026038/
- **PS5:** no new independent Prolapse success or patch mapping; the researcher says `aio_multi_delete` did not cause memory corruption on PS5 hardware. Firmware 14.22's generic security note does not map a fix to Prolapse or the separate AI-assisted hypervisor disclosure.
- **Switch 2:** new ns2jb-derived modloader, file manager and platform projects appeared November 3–4. They remain tethered experimental tooling built on the SmileBASIC 4.4.9 / firmware 23.0.1 proof-of-concept; no kernel access, persistent CFW, modchip or broad ROM compatibility established.
- **Steam / Atredis:** Atredis says its proof-of-concept code was released and findings were patched or exceeded disclosure timeline. Valve has not publicly mapped individual issues to fixed builds; no real-world exploitation verified. Source: https://atredis.com/blog/2026/10/28/turning-the-valve/
- **Dark Souls II/III and Street Fighter V:** no restoration notice or live connectivity test. Preserve the security-maintenance status; do not infer restoration.
- **Warhorse:** no new official scope/remediation statement after October 31. Unauthorized access to internal systems/services is confirmed; ransomware, player-data exposure and attacker identity are not.

## November 9, 2026 — NIKKE timeline wording correction and endpoint-remediation status

Level Infinite's November 5 timeline says the launcher scripts were tampered with on September 27, but **malicious-program distribution began October 30 at 03:52 KST**; the affected CDN scripts/cache were replaced November 4 and the official PC-client scan/removal feature began November 5. Some secondary incident summaries describe a “five-week” backdoor run. That wording conflates the roughly five-week script-tampering window (September 27 to November 4) with the publisher's stated malware-distribution window (October 30 to November 4, roughly five days). Do not state that the payload was confirmed to be executing for five weeks. The exact first infection date and number of infected machines remain unknown.

BleepingComputer reports that several players found the Chrome-targeting DLL, but no count or confirmed cryptocurrency theft has been published. The DLL sample contains wallet-data theft capability; deployment of that component on every infected host is not established. BleepingComputer also warns that the updated launcher may erase forensic evidence. Level Infinite's official client can detect/remove the malicious program, but use of that tool does not prove every affected endpoint is clean. The publisher is accepting reports of external-account compromise and financial loss; no affected-user total or exfiltration total is available. Mobile-only users are stated to be unaffected.

Sources:
- Level Infinite notice/security guide (reproduced): https://nikke-en.com/newsdetail.html?content_id=ecdccd40a55a5a46aaa9abda64d436082db7
- BleepingComputer, updated November 6: https://www.bleepingcomputer.com/news/security/nikke-pc-game-launcher-hacked-to-spread-remote-access-data-stealing-malware/
- pwn.watch incident timeline (note its “five weeks” summary wording conflicts with its own October 30 distribution date): https://pwn.watch/i/nikke-pc-launcher-cdn-scripts-tampered-k2f-malware-nov-2026

### NIKKE — independent earliest-execution estimate conflicts with publisher start date

A November 4 Inven Global report summarizing MotherSphere's independent technical report says the malicious program could have executed on PCs from **October 24 at the latest**. This conflicts with Level Infinite's November 5 published timeline, which dates malware distribution to October 30 at 03:52. The publisher's Oct. 30–Nov. 4 interval is its stated delivery window; the independent Oct. 24 estimate suggests a potentially earlier exposure window. The exact first delivery/execution date remains DISPUTED / NOT VERIFIED. The September 27–November 4 period is the script-tampering window; it must not be described as five weeks of confirmed payload execution. The independent report also describes possible exposure through Proton/Steam Deck, while the publisher's manual guide is written for Windows PC and its Google Play Games PC install path. Treat the broader platform exposure as attributed technical analysis, not a publisher-confirmed affected-device count.

Source: https://www.invenglobal.com/articles/28143/ceo-kim-hyung-tae-apologizes-for-nikke-pc-launcher-issue-mobilizing-all-resources-to-find-solution

## 2026-11-10 13:02 CT — Switch 2 ns2jb firmware status update

**CONFIRMED official firmware release:** Nintendo Ver. 23.5.0 is listed as released 9 Nov 2026 in the U.S. support history and 10 Nov in Australia. Nintendo's public release notes describe accessibility and eShop-gifting support and general adjustments; they do **not** identify a security fix or mention ns2jb. Official U.S. notes: https://en-americas-support.nintendo.com/app/answers/detail/p/1095/a_id/68473 .

**ATTRIBUTED technical assessment:** OatmealDome reported on 10 Nov that the OS exploit used by the recent software-only Switch 2 jailbreak was patched in 23.5.0. The game-level entry points in SmileBASIC 4 and Civilization VII reportedly remain, but the OS escape needed to access the wider system is blocked on 23.5.0. Nintendo Life's update reproduces the researcher's statement; Nintendo has not publicly confirmed the exploit or its patch in the release notes. https://www.nintendolife.com/news/2026/11/switch-2-supposedly-jailbroken-via-software-only-exploit ; firmware update context: https://www.nintendolife.com/news/2026/11/nintendo-switch-2-system-update-23-5-0-is-now-live-here-are-the-full-patch-notes .

**Technical scope retained:** ns2jb was described by its creator as a tethered, software-only route using a game vulnerability on firmware 23.0.1 and requiring access to SmileBASIC 4; Nintendo removed SmileBASIC 4 from the eShop after public disclosure. The 23.5.0 assessment concerns the OS escape, not proof that the game-level entry points were fixed. It is not evidence of a kernel exploit, persistent custom firmware, a hardware exploit or a general jailbreak across all firmware. OatmealDome cautioned that some future cartridge titles or game updates may remain dumpable by other paths; do not report that all game dumping is impossible. Pre-23.5.0 systems and exact vulnerable builds remain a separate scope question.

**Status:** the specific ns2jb OS-escape route is assessed as patched on 23.5.0 (community technical report; not independently reproduced here). General Switch 2 security, kernel/userland separation, persistence, CFW, modchip, ROM dumping and emulator compatibility remain separate open leads. No broad piracy or commercial game-impact conclusion is justified.

Other security carry-forwards — PS5 Relapse/Prolapse/hypervisor/debug-menu distinctions, Valve/Atredis issue-by-issue fixed-build mapping, NIKKE/So-net/Warhorse/PSN family-account incident scope, Xenia reproducibility, and Dark Souls II/III or Street Fighter V service restoration — were not re-opened in full forensic/live-test detail in this run. Their prior statuses remain unresolved, not verified as unchanged.

## 2026-11-10 19:56 CT — Steam/Valve advisory, Xenia build and service-restoration recheck

### Valve / Atredis — newly published technical disclosure, with scope limits

- **Status: ATTRIBUTED TECHNICAL DISCLOSURE; NOT VERIFIED INDEPENDENTLY.** Atredis Partners published `ATREDIS-2026-0012` on 28 October 2026. The advisory describes multiple Steam client flaws: four local privilege-escalation paths and two remote code-execution paths. Its affected-product summary identifies Steam client versions `<= 1773426488` (client build date 12 March 2026), says the RCEs were patched in July 2026, and recommends updating to `1792618285` or later.
- The advisory's own timelines are not a complete per-issue Valve fixed-build map. One reported remote path was closed by Valve after it said the message-processing code was the same as another issue; another was reopened, awarded a bounty, and the advisory records a Valve fix in the 21 July client release. Do not report all six findings as individually fixed by one known build without a Valve issue-by-issue mapping.
- The two remote paths are not described as unauthenticated internet RCE: Atredis's summary says the remote attacker needs the Steam-account password and execution on a device where that account is logged in. The local privilege-escalation paths presuppose local access. No in-the-wild exploitation or broad Steam-account compromise was verified in this review.
- **Next:** obtain Valve's exact fixed-build changelog and issue mapping; check current client build and independently reproduce only in a controlled test environment. Preserve the difference between disclosure, vendor triage, patch, exploitability and exploitation.
- Source: https://github.com/atredispartners/advisories/blob/master/2026/ATREDIS-2026-0012.md

### Xenia Canary — build milestone, not a compatibility claim

- The official `xenia-canary/xenia-canary` releases page identifies `cf206a3_canary_experimental`, released 9 November 2026, as Latest. Its listed change is a fix for crashes on non-ASCII paths.
- This is a build/reliability change, not evidence that any particular game moved to playable or fully compatible. No new title-specific compatibility result was established in this check.
- Source: https://github.com/xenia-canary/xenia-canary/releases

### Dark Souls II/III and Street Fighter V — no restoration verified

- **Dark Souls II/III:** FromSoftware's 2 November notice continues to state that online servers are suspended from 30 October until further notice; offline play remains available. No official restoration notice was found by this check, and no independent live login test was performed.
- **Street Fighter V (PS4/Steam):** Capcom's 27 October support notice says online-feature content is unavailable during security hardening of the PHP-based service and that offline-playable content remains available. Capcom's current important-notices index still lists that 27 October notice; no restoration notice was found. No independent live test was performed.
- Sources: https://www.darksouls.jp/news/detail_261102_1.html ; https://www.capcom.co.jp/support/faq/information_info2026_0268473.html ; https://www.capcom.co.jp/support/info/important.html

### Incident recheck — unchanged, with scope boundaries retained

- **NIKKE PC launcher:** no new publisher notice found after the 5 November scan/removal update already recorded. The publisher's remediation does not establish that every affected endpoint is clean; exfiltration and affected-device counts remain NOT VERIFIED.
- **So-net:** the 6 November member notice remains the latest located official update. It says the core So-net member-data notice did not include basic So-net mailbox, My Page or connection passwords and reported no confirmed misuse at that time. Keep this separate from the earlier 54,401-record disclosure involving four specialist mail services and their credentials; do not merge the two scopes.
- **Warhorse:** the incident page yielded no additional scope, exfiltration, restoration or notification detail. Ransomware/exfiltration claims remain unverified.
- PSN family-account remediation and the distinct PS5 Relapse/Prolapse/hypervisor/debug-menu tracks were not fully re-opened in this run; retain prior statuses and mark fresh confirmation NOT VERIFIED.


## 2026-11-11 05:59 CT — NIKKE PC launcher incident: independent researcher status update

**INDEPENDENT TECHNICAL RESEARCHER REPORT; NOT A PUBLISHER BREACH NOTICE.** The maintainer of `whykusanagi/nikke_malware` updated `docs/WRAPUP.md` on 8 November and labels the incident **“contained, not resolved.”** The researcher says the tampered CDN files were replaced on 3–4 November, the attacker's domain was suspended by its registrar on 5 November, and Level Infinite's updated launcher now scans for and offers to remove the stealer. The researcher also says the attack channel remains a launcher security weakness and could recur through another route.

The researcher reports sending a full, privately held technical report to Level Infinite and the national CERT/CSIRT organizations in Singapore, South Korea, Japan and the United States on 8 November. This is the researcher's account; receipt, triage and remediation by those organizations were not independently confirmed. The report says Level Infinite still has not disclosed how many players were affected or what data, if any, was taken. It records no confirmed account takeover or cryptocurrency theft in the repository as of 8 November; absence of reports is not proof that no compromise occurred.

The repository's approximately 100,000 tool downloads are downloads, not unique users, affected devices or confirmed infections. The researcher advises that players who launched the Windows client during the incident window should check their systems and change sensitive credentials/tokens from a clean device; the repository's detailed remediation steps are independent advice, not official publisher instructions. The publisher's scan/removal feature and CDN correction do not establish that every endpoint is clean, that cached copies were all removed, or that the launcher's remaining weaknesses are fixed.

**Status:** distribution channel reported contained; endpoint remediation incomplete/unknown; victim count, exfiltration, credential theft, account misuse and publisher-wide forensic closure remain **NOT VERIFIED**. Next: seek a new Level Infinite notice, independent sample/telemetry evidence, CERT acknowledgement or technical remediation, and any substantiated victim report.

Source: researcher-maintained technical repository, last updated 8 Nov 2026: https://github.com/whykusanagi/nikke_malware/blob/master/docs/WRAPUP.md ; publisher notice and scan/removal instructions were previously recorded from the official NIKKE account, relayed at https://www.dexerto.com/gaming/nikke-players-told-to-scan-their-pcs-after-hackers-used-the-games-launcher-to-spread-malware-3425542/ .


## November 11, 2026 — security carry-forward audit

### Switch 2 ns2jb — exploit path reportedly blocked by firmware 23.5.0

Nintendo's official support page now identifies Switch 2 system version **23.5.0**, released November 10, as the latest firmware. Nintendo's published changelog lists accessibility setup, eShop gifting support and general adjustments; it does not describe security fixes. Separately, reporting quoting researcher OatmealDome says the OS escape used by the recent SmileBASIC-based ns2jb chain was patched in 23.5.0. The underlying researcher post and an independent retail-console reproduction were not retrieved in this audit. Record the patch claim as ATTRIBUTED / NOT INDEPENDENTLY REPRODUCED. The distinction matters: the game-level entry points may remain, while the OS escape required for broader homebrew/dumping/modding is reportedly blocked on 23.5.0+. Earlier 23.0.1 demonstrations and tools do not prove current-firmware capability.

Sources: https://www.nintendo.com/au/support/articles/system-update-information-for-nintendo-switch-2/ ; https://www.nintendolife.com/news/2026/11/switch-2-supposedly-jailbroken-via-software-only-exploit

### PS5 Prolapse / Relapse — firmware boundaries remain secondary-reported

A November 4 Notebookcheck report says the Prolapse kernel exploit was demonstrated on firmware 14.00/14.10 but does not work on 14.20, while 14.22 also remained unsupported or unconfirmed. This is secondary reporting, not an independently reproduced firmware matrix. No public reproducible demonstration, verified hypervisor bypass on current firmware, or confirmed ability to dump/boot current retail games was established in this audit. Preserve separate statuses for kernel execution, hypervisor bypass, Linux, disc reading, dumping, booting and sustained gameplay.

Source: https://www.notebookcheck.net/Promising-PS5-console-jailbreak-won-t-work-on-recent-firmware-as-Sony-combats-exploits.1442248.0.html

### Valve / Atredis — fixed-build mapping still incomplete

The Atredis advisory remains the source for four local privilege-escalation paths and two remote code-execution paths, with remote paths requiring account credentials and execution on a device where that account is logged in. The advisory's recommended client build is 1792618285 or later, but this audit did not obtain a Valve-authored issue-by-issue mapping for all six findings or independently reproduce any exploit. Do not collapse the advisory's timelines into a single universal fixed-build statement.

Source: https://github.com/atredispartners/advisories/blob/master/2026/ATREDIS-2026-0012.md

### Xenia Canary — newest located build is still not a compatibility result

The official Xenia Canary releases page lists `cf206a3_canary_experimental` (November 9) as latest, with a fix for crashes on non-ASCII paths. No title-specific compatibility change or reproducible game matrix was established. This is a reliability/build update only.

Source: https://github.com/xenia-canary/xenia-canary/releases

### Dark Souls II/III and Street Fighter V — no restoration verified

No official restoration notice was found in this pass. FromSoftware's November 2 notice remains the latest located statement that Dark Souls II/III online servers are suspended until further notice, with offline play available. Capcom's October 27 notice remains the latest located Street Fighter V online-service notice, describing security hardening of its PHP-based service. No independent live login test was performed for either game. These are NOT VERIFIED as restored; this is not proof that no unannounced partial service recovery exists.

Sources: https://www.darksouls.jp/news/detail_261102_1.html ; https://www.capcom.co.jp/support/faq/information_info2026_0268473.html ; https://www.capcom.co.jp/support/info/important.html

### Other incident forensics still open

NIKKE launcher endpoint-cleanup and exfiltration scope, So-net root-cause findings, Warhorse incident scope/restoration, and PSN family-account affected-user count/full remediation were not resolved by this audit. Prior register statuses remain open; no clean bill of health is inferred from the absence of a new public notice.


## 2026-11-11 — security and preservation follow-up

### PS5 Prolapse — original 14.00/14.10 exploit claim materially weakened
Follow-up reporting on November 5 says the researcher found that Prolapse did not produce the required memory corruption during further testing. The earlier claim that it worked on firmware 14.00/14.10 should not be treated as a functioning exploit. No public code or reproducible demo was located. Firmware 14.20 is reported to patch the targeted flaw; 14.22 also includes additional security fixes. Debug-menu access or an exploit claim is not a complete jailbreak, hypervisor bypass, game dump or boot chain.

Source: https://vgtimes.com/tech-and-hardware/173584-prolapse-exploit-fails-to-confirm-a-ps5-jailbreak-on-firmware-14.00-and-14.10.html

### Valve / Atredis — advisory gives a minimum mitigation build, not an issue-by-issue Valve map
Atredis advisory ATREDIS-2026-0012 describes four local privilege-escalation paths and two remote code-execution paths. It identifies affected Steam client versions at or below build 1773426488 and recommends updating to build 1792618285 or later. The remote paths require an attacker to know the account password and target a device where that Steam account is logged in; this is not an unauthenticated internet RCE. The advisory timeline says the two remote RCE paths were fixed in the July 21 Steam Client release. A complete Valve-authored issue-to-fixed-build mapping and independent reproduction of each finding remain unavailable.

Source: https://github.com/atredispartners/advisories/blob/master/2026/ATREDIS-2026-0012.md

### Xenia Canary — latest release corrected to November 10
The official release page now lists `7a7b089_canary_experimental` as latest, released November 10. Its notes concern XAM/UI dialog handling and presentation, not a named game's compatibility. The prior November 9 `cf206a3` release fixed crashes on non-ASCII paths. No title-specific compatibility gain or independent game-by-game test matrix was established.

Source: https://github.com/xenia-canary/xenia-canary/releases

### Dark Souls II / III — restored
FromSoftware's November 11 notice confirms that its security fix is applied and online features are restored on all platforms. This supersedes the earlier “no restoration notice located” status. Independent live login testing remains outstanding.

Source: https://www.darksouls.jp/news/detail_261111_1.html

### Street Fighter V — restoration still unverified
No new Capcom restoration notice was located after its October 27 PHP-security maintenance notice. Offline content remains playable per Capcom's notice; no independent live test was performed.

Source: https://www.capcom.co.jp/support/faq/information_info2026_0268473.html

## 2026-11-19 — PS5 launch firmware and NIKKE launcher remediation follow-up

### PS5 system software 26.07-14.23.00 — security-fix release; GTA VI prerequisite reported

Sony's official U.S. support page now lists **26.07-14.23.00** as the current PS5 system software and describes it only as containing “some security fixes.” PlayStation Support US stated in a November 17 post that this update is required before playing GTA VI. The X post itself returned a 403 in this check; contemporaneous reporting links the official account post. No public Sony advisory maps the update to Prolapse, Relapse, a named CVE, or a specific exploit chain. Do not infer that the generic security update confirms a particular jailbreak was patched, or that GTA VI was compromised.

**Status:** current firmware/security update confirmed by Sony; GTA VI prerequisite is an official-support statement relayed by secondary reporting; underlying security changes and vulnerability mapping **NOT DISCLOSED**.

Sources:
- Sony PS5 system software update features: https://www.playstation.com/en-us/support/hardware/ps5/system-software-info/
- Reporting with link to the PlayStation Support US post, Nov. 17: https://theleonida.com/news/gta-6-ps5-system-update-required-before-playing

### NIKKE PC launcher — third-phase security update applied; endpoint/exfiltration scope still open

The official NIKKE account's November 12 notice says further distribution of malware related to the incident was blocked on **November 4**, and that a third-phase PC-launcher security update was applied on November 12 at approximately 20:30 JST. The detailed publisher notice, reproduced by Nikke.gg, describes phased changes to launcher security and says the official repository was reviewed so incident-related harmful files were no longer present. This is a **publisher claim**, not an independent forensic report.

This is a meaningful remediation milestone beyond the earlier containment notice, but it does not establish the number of affected users/devices, whether malware executed on endpoints, whether credentials or data were exfiltrated, whether all cached copies were removed, whether every endpoint is clean, or whether account misuse occurred. Do not equate repository remediation with endpoint remediation or a complete incident closure.

**Status:** further distribution reportedly blocked; third-phase launcher controls applied; official repository clean is a publisher assertion; victim count, endpoint infection, exfiltration and complete forensic closure remain **NOT VERIFIED**.

Sources:
- Official NIKKE account post (Nov. 12, reproduced in X mirror): https://x.com/NIKKE_en
- Publisher notice link: https://nikke-en.com/newsdetail_m.html?col_name=&content_id=bdad6e95a9f84a470ba86caaacfc84c42107&father_content_id=bdad6e95a9f84a470ba86caaacfc84c42107&from=index&sid=
- Detailed notice reproduction: https://nikke.gg/notice-on-nov-12-pc-launcher-security-update

### Other security leads

So-net root cause/affected records, Warhorse incident scope, PSN family-account affected-user scope and misuse, Switch 2 reproducible current-firmware security, Valve/Atredis issue-by-issue fixed-build mapping, Xenia title compatibility, and Street Fighter V live restoration were not re-investigated in this pass. Preserve their existing statuses; no clean bill of health or closure is inferred.

---

## 2026-11-20 — restoration correction, Valve advisory, and separate Capcom account incident

### Correction: DARK SOULS II / DARK SOULS III

- **CONFIRMED COMPANY NOTICE:** FromSoftware's 11 Nov 2026 notice states that investigation and remediation were completed and game servers/online features for DARK SOULS II and DARK SOULS III were restored on all platforms.
- This supersedes any older statement that official restoration had not occurred. Independent live login/matchmaking tests remain outstanding; official restoration is not the same as independently reproduced service health.

Source: https://www.darksouls.jp/news/detail_261111_1.html

### Valve / Atredis — partial fixed-build mapping

- Atredis advisory `ATREDIS-2026-0012` identifies Steam client builds up to `1773426488` as affected and recommends updating to `1792618285` or later. It describes multiple local privilege-escalation and remote-code-execution issues; the remote RCE scenario requires the attacker to know the Steam account password and target a device logged into that account.
- The advisory's timeline says the RCEs were patched in July 2026, but it does not provide a complete Valve-authored, issue-by-issue fixed-build table for every finding. Independent reproduction and in-the-wild exploitation remain NOT VERIFIED.

Source: https://github.com/atredispartners/advisories/blob/master/2026/ATREDIS-2026-0012.md

### Separate publisher-account incident: CAPCOM ID — not PSN

- **COMPANY STATEMENT:** Capcom's 22 Oct notice reported unauthorized access to CAPCOM ID systems and identified 11,774,247 affected records worldwide (records, not a verified count of unique people). It reported 43 records with additional personal fields and 196 accounts with unauthorized password changes; Capcom said affected passwords were reset, credit-card information was not stored in the affected system, and game services were not affected.
- Capcom's 23 Oct follow-up said the scope of the investigation was complete and monitoring continued. The Japanese follow-up and secondary reporting identify 19 of the 196 accounts as e-Capcom store accounts whose pages were accessed, exposing name, address, telephone number and purchase-history fields. Treat those 19 as an attributed detail from the Japanese follow-up/reporting, not as a separately verified exfiltration count.
- No independent forensic report was located. Do not conflate this incident with PSN, Sony, or any PlayStation account vulnerability.

Sources: https://www.capcom.co.jp/ir/english/news/html/e261022.html ; https://www.capcom.co.jp/ir/english/news/html/e261023.html

### Street Fighter V and other incident carry-forwards

- No later official Street Fighter V restoration notice or independent live test was located in this pass; online restoration remains NOT VERIFIED.
- NIKKE, So-net, the PSN family-account vulnerability, Warhorse, and PS5 Relapse/Prolapse were not re-audited in this pass. Their prior scope and uncertainty labels remain open.

---

## 2026-11-20 — CAPCOM source-access caveat

Direct retrieval of Capcom's official English 22 Oct and 23 Oct incident pages returned HTTP 403 during this pass. The official search-index snippets support the headline counts and company statements; the 19 e-Capcom account detail was corroborated by secondary reporting based on the Japanese follow-up. Preserve this access limitation and do not treat the 19-account detail as independently forensically verified.

---

## 2026-11-20 — CAPCOM official search-index corroboration

The official English 23 Oct search-index result itself states that 19 of the 196 affected accounts were e-Capcom accounts whose pages were accessed and identifies the additional personal fields. This strengthens the attribution beyond secondary reporting, although the direct official page body remained HTTP 403 during retrieval. The number is not a verified count of successful exfiltration events.


---

## 2026-11-20 — Xenia Canary source activity versus packaged-build status

The official `xenia-canary/xenia-canary` repository shows new source commits dated 18–19 Nov 2026. The 19 Nov batch includes fixes to kernel TLS-slot placement, KTHREAD state/exit fields, XAM `WaitForSingleObjectEx` status/timeout handling, `NtRemoveIoCompletion` timeout handling, and guest-thread suspension behavior. The 18 Nov batch includes interrupt-time units, expired-timer handling, and file-basic-information behavior. These are concrete emulator implementation changes, not title-level compatibility results.

**Release/build distinction:** the retrieved GitHub Releases page and Tags page still show August 2026 as their newest visible formal release/tag entries, while repository commits continued through 19 Nov. The previously logged `7a7b089` November build identifier was not found in the visible formal tag list; retain it as a separate build identifier, not a verified latest formal release. A current packaged Canary artifact/version and its hash were not independently verified in this check.

**NOT VERIFIED:** a newer formal release, per-title compatibility improvement, reproducible game boot/play result, or a broad compatibility change. Do not infer compatibility from kernel/XAM fixes alone.

Sources: repository commits: https://github.com/xenia-canary/xenia-canary/commits/canary/ ; releases: https://github.com/xenia-canary/xenia-canary/releases ; tags: https://github.com/xenia-canary/xenia-canary/tags


---

## 2026-11-22 — conflict-resolution and primary-source reconciliation

### Supersession ledger

1. **Dark Souls II/III restoration:** the November 7 and November 10 dated snapshots correctly described what had been located at those times, but became stale after FromSoftware's 11 November restoration notice. Current status is **officially restored on all platforms; independent live test not performed**. Primary source: https://www.darksouls.jp/news/detail_261111_1.html
2. **So-net password scope:** the November 7 summary was too broad when read without its service boundary. The core member-database notice (2026/20261106_0001.html) excludes the basic mailbox, My Page/user-ID and connection passwords. The separate optional-mail notice (2026/20261106_0002.html) confirms that email-address passwords for four specialist mail services were exposed and forcibly reset on 27 October. These are distinct data scopes, not contradictory findings. Primary sources: https://www.so-net.ne.jp/info/2026/20261106_0001.html ; https://www.so-net.ne.jp/info/2026/20261106_0002.html
3. **Street Fighter V:** Capcom's official 27 October notice and current important-notices index still identify the online-service suspension/maintenance; offline content remains playable. No later official restoration notice was located in this reconciliation. Status remains **online restoration NOT VERIFIED**. Sources: https://www.capcom.co.jp/support/faq/information_info2026_0268473.html ; https://www.capcom.co.jp/support/info/important.html
4. **Xenia Canary release versus source activity:** the November 11 note that `7a7b089_canary_experimental` was the latest release is retained as a contemporaneous observation, not treated as a verified current formal release. The November 20 release/tag review found only August 2026 as the newest visible formal release/tag while source commits continued through 19 November. The `7a7b089` identifier, current packaged build and artifact hash therefore remain **NOT VERIFIED** as a formal latest release. No title-level compatibility conclusion follows from source commits.
5. **NIKKE remediation boundary:** the November 12 publisher notice is later than the November 5 scan/removal milestone. It records further distribution blocked on 4 November and a third-phase launcher update on 12 November; it does not establish clean endpoints, victim count or exfiltration scope. The October 24 independent earliest-execution estimate and October 30 publisher-stated distribution start remain disputed rather than silently reconciled.
6. **CAPCOM ID boundary:** retain as a Capcom account incident, not a PSN/Sony incident. No transfer of its affected-record counts or account findings into PlayStation Network scope is justified.

### Verification boundary

This correction reconciles the identified status conflicts using the official FromSoftware, So-net and Capcom pages and the latest located Xenia review. It does not constitute a complete fresh forensic audit of PS5 exploit claims, Valve/Atredis findings, Warhorse, NIKKE endpoints, So-net root cause, PSN family-account impact, or live service availability. Those remain open where stated above.


---

## 2026-11-23 — source-by-source security audit, pass 1

**Scope:** Re-opened the current PlayStation Security register and rechecked its principal current-status claims against available primary/vendor notices and the latest located technical disclosures. This is a focused source audit, not a complete forensic investigation or a live console test. The older dated entries remain as historical snapshots; this section controls where it conflicts with earlier notes.

### 1. PS5 system software and exploit status

- **Official current release located:** Sony's U.S. system-software history lists version `26.07-14.23.00` as the latest release located in this check. Its entire published change note is “some security fixes to the system software.” The previous `26.07-14.22.00` also lists generic security fixes. Sony does not identify CVEs, exploit names, affected components, or a firmware-to-vulnerability mapping in this public note.
- **Prolapse:** the November 4 researcher correction remains the key technical update: Jose Coixao said the `aio_multi_delete` route did not produce memory corruption on PS5 hardware. The initial hopeful claim for 14.00/14.10 must not be described as a working PS5 kernel exploit. This is an author-attributed correction relayed by secondary reporting; no independent reproduction was performed in this pass.
- **Relapse / AI-assisted hypervisor disclosure / debug-menu claims:** retain as separate tracks. No new primary technical disclosure or independent reproduction was located in this pass. Kernel execution, hypervisor bypass, Linux, disc reading, game dumping, booting and sustained gameplay remain separate milestones. No verified GTA VI dump, decryption, piracy release, playable emulator build, or Sony/Rockstar strategy link was established.
- **Status:** Sony's latest located public firmware note is confirmed; exact security fixes and exploit mapping remain **NOT DISCLOSED / NOT VERIFIED**. No public reproducible full jailbreak for firmware 14.23 was established by this review.

Sources: https://www.playstation.com/en-us/support/hardware/ps5/system-software-info/ ; https://teapawt.net/notnotzecoxao ; https://www.notebookcheck.net/Promising-PS5-console-jailbreak-won-t-work-on-recent-firmware-as-Sony-combats-exploits.1442248.0.html

### 2. Switch 2 / ns2jb

- Nintendo's public 23.5.0 release notes do not identify a security fix or mention ns2jb. The claim that 23.5.0 blocks the OS escape used by the SmileBASIC-based chain remains attributed to researcher OatmealDome and secondary reporting, not a Nintendo-confirmed vulnerability notice or an independently reproduced retail-console test.
- Preserve the distinction between game-level entry points, the OS escape, kernel access, persistent CFW, modchip, ROM dumping and emulator compatibility. Earlier firmware 23.0.1 proof-of-concept demonstrations do not establish current-firmware capability.
- **Status:** specific ns2jb OS-escape patch on 23.5.0 remains **ATTRIBUTED / NOT INDEPENDENTLY REPRODUCED**; broader current-firmware capability remains open.

Sources: https://en-americas-support.nintendo.com/app/answers/detail/p/1095/a_id/68473 ; https://www.nintendolife.com/news/2026/11/switch-2-supposedly-jailbroken-via-software-only-exploit

### 3. NIKKE PC launcher supply-chain incident

- The publisher's incident timeline says `insightjs.com` was hijacked September 27, launcher scripts were tampered with later that day, and distribution of malicious programs began October 30 at 03:52 KST. This is the publisher's stated delivery timeline; an independent October 24 earliest-execution estimate remains disputed and must not be silently merged with it.
- The November 12 publisher notice adds a material remediation step: Phase 3 strengthened launcher defenses through network-communication restrictions in the embedded browser, resource-origin and integrity verification, stronger certificate validation, and tighter dynamic-script execution permissions. Phase 1 blocked further distribution November 4; Phase 2 added a malware scan/removal feature November 5 and multilingual support November 11.
- The publisher's claim that its official repository was reviewed and no incident-related harmful files remained is not an independent endpoint-forensics report. The scan/removal feature does not prove every endpoint is clean. Affected-device count, successful malware execution, credentials/data exfiltration, account misuse and full forensic closure remain **NOT VERIFIED**.
- **Status:** distribution reportedly blocked; phased launcher hardening applied through November 12; endpoint remediation and exfiltration scope unresolved.

Sources: https://nikke.gg/official-announcement-pc-launcher-security-incident ; https://nikke.gg/notice-on-nov-12-pc-launcher-security-update ; https://www.bleepingcomputer.com/news/security/nikke-pc-game-launcher-hacked-to-spread-remote-access-data-stealing-malware/

### 4. So-net security disclosures — not PSN

- Rechecked So-net's November 6 notices and its incident FAQ. The core member-database incident and the optional-mail-service credential exposure are separate scopes. The four optional mail services had email addresses and email-address passwords exposed; So-net says those passwords were reset October 27. The core member-data notice separately excludes the basic mailbox, My Page/user-ID and connection passwords.
- So-net's FAQ says it had not confirmed secondary harm as of October 29 and that no further leakage had been identified after the affected server was stopped. The November 6 notices say root-cause investigation continued. No later detailed root-cause or independent forensic report was located in this pass.
- These are Sony Network Communications / So-net ISP incidents, not PlayStation Network incidents. Do not transfer their affected records or credentials into PSN scope.
- **Status:** initial containment and password-reset steps reported; detailed root cause and independent forensic closure **NOT VERIFIED**.

Sources: https://www.so-net.ne.jp/info/2026/20261106_0001.html ; https://www.so-net.ne.jp/info/2026/20261106_0002.html ; https://www.so-net.ne.jp/support/faq/qa202610_01/

### 5. PSN family-account vulnerability

- The saved report of SIE's response says the “add family member” flaw was detected October 7 and fixed October 8. Unauthorized child accounts could reportedly be added to a family group, with family-manager name/email potentially viewable. SIE reportedly said it found no evidence that information had been taken outside PlayStation and was reviewing affected accounts/removing unauthorized accounts.
- No public affected-account count, detailed technical root cause, or later comprehensive remediation report was located in this pass. This is not evidence of a password compromise.
- **Status:** fix date and SIE response are attributed to 4Gamer's report of SIE's statement; affected-user count and full remediation remain **NOT VERIFIED**.

Source: https://www.4gamer.net/games/990/G999027/20261026038/

### 6. Valve / Steam — Atredis advisory

- Re-opened Atredis advisory `ATREDIS-2026-0012`. It identifies Steam client builds `<= 1773426488` as affected and recommends updating to `1792618285` or later. It describes four local privilege-escalation paths and two remote code-execution paths. The remote scenarios require the attacker's access to the Steam account password and a device on which that account is logged in; this is not described as unauthenticated internet RCE.
- The advisory's timelines document July fixes for the remote RCEs, but do not provide a complete Valve-authored issue-by-issue fixed-build mapping for all six findings. No independent reproduction or in-the-wild exploitation was verified in this pass.
- **Status:** advisory and mitigation recommendation confirmed from the researcher source; exact vendor mapping for every issue and exploitation in the wild **NOT VERIFIED**.

Source: https://github.com/atredispartners/advisories/blob/master/2026/ATREDIS-2026-0012.md

### 7. Xenia Canary

- The November 20 register check found repository commits dated November 18–19, including kernel, UI and timing changes. The latest formal release page result rechecked on November 23 still identifies `cf206a3` (November 9), including a non-ASCII-path crash fix. Source commits are not equivalent to a packaged release, and neither is proof of a title-specific compatibility improvement.
- No current packaged artifact/hash or reproducible title-level compatibility gain was verified.
- **Status:** repository activity confirmed through November 15; current packaged release identity and title-level compatibility impact **NOT VERIFIED**.

Sources: https://github.com/xenia-canary/xenia-canary/commits ; https://github.com/xenia-canary/xenia-canary/releases

### 8. Service restoration: Dark Souls II/III and Street Fighter V

- **DARK SOULS II / DARK SOULS III:** FromSoftware's November 11 company notice says its investigation and fix were completed and servers/online features restored on all platforms. Independent live login/matchmaking testing remains outstanding.
- **Street Fighter V (PS4/Steam):** Capcom's October 27 notice still says online-feature content is unavailable during security maintenance; offline-playable content remains available. No later official restoration notice was located. Online restoration remains **NOT VERIFIED**.

Sources: https://www.darksouls.jp/news/detail_261111_1.html ; https://www.capcom.co.jp/support/faq/information_info2026_0268473.html ; https://www.capcom.co.jp/support/info/important.html

### 9. Warhorse and CAPCOM ID — scope separation

- **Warhorse Studios:** the October 31 studio statement, as reproduced in contemporaneous reporting, confirms unauthorized access affected some internal systems and services and says investigation with cybersecurity specialists and relevant authorities continued. No public evidence located in this pass establishes ransomware, player-data theft, exfiltration volume, or project leakage. No later detailed forensic closure statement was located.
- **CAPCOM ID:** the October 22–23 Capcom notices concern Capcom's own account system, not PSN or Sony. Preserve it as a separate publisher-account incident. No independent forensic report was located in this pass.

Sources: https://news.instant-gaming.com/en/articles/22697-upd-warhorse-studios-has-been-the-victim-of-a-cyberattack ; https://www.capcom.co.jp/ir/english/news/html/e261022.html ; https://www.capcom.co.jp/ir/english/news/html/e261023.html

### Audit disposition and remaining work

**Completed in this pass:** source rechecks and conflict reconciliation for current PS5 firmware, Prolapse, Switch 2/ns2jb, NIKKE, So-net, PSN family-account reporting, Atredis/Steam, Xenia, Dark Souls II/III, Street Fighter V, Warhorse and CAPCOM ID.

**Not completed:** direct endpoint forensics; independent console reproduction; live Dark Souls/SFV connectivity tests; full PSN affected-account count and remediation; So-net root-cause report; NIKKE affected-device/exfiltration count; Warhorse forensic findings; Valve issue-by-issue vendor patch table; PS2 disc-read/dump/playability testing; PS3 proof-of-concept maturity; creator-video/community-claim sampling; and full historical source-chain reconstruction.

No exploit was run, no console or endpoint was tested, no game was dumped, and no claim of a clean security state is made. This is a source-backed register audit, not an independent penetration test. Earlier entries remain historical snapshots; this dated section controls where it supersedes them.


## 2026-11-23 — source-by-source security audit, pass 2 (freshness recheck)

This pass re-opened the most time-sensitive vendor, researcher and repository sources after the first audit draft. It is a freshness check and evidence-boundary review, not endpoint forensics or console testing.

### PS5 firmware — 26.07-14.23.00 remains the latest located update

Sony's U.S. system-software support page remains the primary reference for current PS5 update instructions. The latest version identified in the saved register is `26.07-14.23.00`, released November 17. Contemporary reporting quotes the PlayStation Support US post describing the update as required before playing GTA VI. Sony's published security note remains generic (“some security fixes”); it does not identify a CVE, exploit chain, affected subsystem, or fix mapping. Do not connect this update to Prolapse, Relapse, the separate AI-assisted hypervisor disclosure, or GTA VI piracy absent primary technical evidence.

**Status:** release and generic security note confirmed; specific vulnerability mapping NOT DISCLOSED. GTA VI prerequisite is an official-support statement relayed through contemporaneous reporting, not evidence of a compromise.

Sources: https://www.playstation.com/en-us/support/hardware/ps5/system-software/ ; https://www.playstation.com/en-us/support/hardware/ps5/system-software-info/ ; https://www.videogameschronicle.com/news/ps5-gets-its-third-system-software-update-in-a-month-right-before-grand-theft-auto-6-is-released/

### NIKKE — no later security-incident closure located

The current official NIKKE news index surfaced a November 23 developer note and the November 12 PC-launcher security update, but no later security-incident closure notice in this targeted check. The November 12 notice remains the latest located security-specific publisher update: malware distribution reportedly blocked November 4, scan/removal support added, and Phase 3 launcher hardening applied November 12. It remains publisher-reported remediation. The count of affected devices, actual endpoint infections, credential or data exfiltration, and full forensic closure remain NOT VERIFIED. The publisher's timeline (payload distribution beginning October 30) and the independent October 24 earliest-execution estimate remain DISPUTED; preserve both with attribution.

Sources: https://nikke-en.com/ ; https://nikke.gg/notice-on-nov-12-pc-launcher-security-update ; https://nikke.gg/official-announcement-pc-launcher-security-incident

### PSN family-account flaw — fix reported, impact still not quantified

The November 5 update to 4Gamer's report attributes to SIE that the “add family member” vulnerability was detected October 7 and fixed October 8. Unauthorized child accounts could reportedly view the linked family manager's name and email address. SIE reportedly found no evidence that information was taken outside PlayStation and was continuing affected-account review and removal of unauthorized child accounts. No affected-account count, public technical root-cause analysis, or later comprehensive closure notice was located in this recheck. Do not characterize this as a password compromise or a confirmed exfiltration event.

Source: https://www.4gamer.net/games/990/G999027/20261026038/

### Valve / Steam — advisory unchanged; mitigation guidance remains researcher-authored

The Atredis advisory still identifies Steam client builds at or below `1773426488` as affected and recommends `1792618285` or later. It describes four local privilege-escalation paths and two remote code-execution paths; the remote scenarios require the attacker to know the Steam account password and target a device logged into that account. The advisory timeline records July remediation for the RCEs, including a July 21 client release for one issue. It does not provide a complete Valve-authored issue-by-issue fixed-build table for all six findings. No independent reproduction or in-the-wild exploitation was established by this recheck.

**Status:** researcher advisory and its stated mitigation confirmed; complete vendor mapping and real-world exploitation NOT VERIFIED.

Source: https://github.com/atredispartners/advisories/blob/master/2026/ATREDIS-2026-0012.md

### Switch 2 — 23.5.0 patch assessment remains attributed

The targeted recheck found no Nintendo security bulletin naming ns2jb. The claim that firmware 23.5.0 blocks the OS escape is still attributed to researcher OatmealDome and secondary reporting. Game-level entry points and the OS escape remain separate; the report does not establish kernel access, persistent CFW, modchip support, or general current-firmware dumping. No independent retail-console reproduction was performed.

Sources: https://en-americas-support.nintendo.com/app/answers/detail/p/1095/a_id/68473 ; https://www.nintendolife.com/news/2026/11/switch-2-supposedly-jailbroken-via-software-only-exploit

### Xenia Canary — formal release and source activity remain distinct

The retrieved GitHub Releases page continues to show `cf206a3` / `cf206a3_canary_experimental`, dated November 9, as the newest visible release. The November 20 register check separately found source commits dated November 18–19. A newer source commit is not a formal release or packaged build, and neither establishes a title-specific compatibility gain. No current packaged artifact/hash or reproducible title-level test was verified.

Sources: https://github.com/xenia-canary/xenia-canary/releases ; https://github.com/xenia-canary/xenia-canary/commits/canary/

### Service restoration and other incidents — status carry-forward

- **Dark Souls II/III:** FromSoftware's November 11 company notice confirms restoration on all platforms. Independent live login/matchmaking tests remain outstanding. https://www.darksouls.jp/news/detail_261111_1.html
- **Street Fighter V (PS4/Steam):** Capcom's October 27 notice still describes online-feature suspension during security maintenance, with offline content available. No later official restoration notice surfaced in this recheck; restoration remains NOT VERIFIED. https://www.capcom.co.jp/support/faq/information_info2026_0268473.html
- **So-net:** the November 6 notices remain the latest located detailed public scope. Core member-data exposure and optional-mail-service credential exposure must remain separate; root-cause/forensic closure is not established. This is not a PSN incident. https://www.so-net.ne.jp/info/2026/20261106_0001.html ; https://www.so-net.ne.jp/info/2026/20261106_0002.html
- **Warhorse Studios:** the latest located company statement remains the October 31 update describing unauthorized access affecting some internal systems and services and an ongoing investigation. No public ransomware, player-data theft, or project-leak conclusion is supported. https://news.instant-gaming.com/en/articles/22697-upd-warhorse-studios-has-been-the-victim-of-a-cyberattack
- **CAPCOM ID:** remains a separate Capcom account-system incident, not a Sony/PSN issue. No scope transfer is justified.

### Pass 2 disposition

**Freshness rechecked:** PS5 firmware, NIKKE publisher notices, PSN family-account reporting, Atredis/Steam advisory, Switch 2/ns2jb, Xenia formal releases, Dark Souls II/III restoration, Street Fighter V maintenance, So-net notices and Warhorse statement.

**No closure inferred:** PS5 exploit reproducibility and patch mapping; PSN affected-account count and complete remediation; NIKKE endpoint infection/exfiltration; So-net root cause; Warhorse forensic scope; Valve issue-by-issue fixed-build mapping; Switch 2 current-firmware reproducibility; Xenia packaged build and title compatibility; and Street Fighter V live restoration.

No exploit was run, no console or endpoint was tested, no game was dumped, and no live service test was performed. This remains a source-backed audit, not an independent penetration test. This November 23 section supersedes only the corresponding freshness statements above; earlier dated snapshots are retained as historical evidence.
