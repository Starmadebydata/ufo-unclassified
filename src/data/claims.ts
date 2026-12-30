// Claim Tracker data — editorially maintained.
// Each entry tracks a public claim related to the PURSUE releases: who made it,
// what its current verification status is, and what evidence would settle it.
// Update `lastUpdated` whenever an entry's status or notes change.

export type ClaimStatus =
  | 'confirmed'      // independently confirmed by a named institution or official record
  | 'official'       // official government statement; accurate as a statement, contents not independently audited
  | 'in-progress'    // an announced process that has not yet produced its outcome
  | 'unverified'     // asserted publicly; no independent confirmation
  | 'clarified';     // a circulating confusion that has been resolved by checking sources

export interface TrackedClaim {
  id: string;
  title: string;
  claim: string;
  claimants: string;
  firstReported: string;
  status: ClaimStatus;
  statusNote: string;
  whatWouldConfirm: string;
  sources: { label: string; url: string }[];
  related?: { label: string; href: string }[];
  lastUpdated: string;
}

export const STATUS_INFO: Record<ClaimStatus, { label: string; color: string; order: number; description: string }> = {
  'confirmed':   { label: 'Confirmed', color: '#00ff88', order: 1, description: 'Independently confirmed by a named institution or record. Confirmation of existence is not confirmation of interpretation.' },
  'official':    { label: 'Official statement', color: '#22d3ee', order: 2, description: 'Stated by a government office. Accurately quoted, but the underlying data has not been independently audited.' },
  'in-progress': { label: 'In progress', color: '#fbbf24', order: 3, description: 'An announced process — legislation, release, publication — whose outcome has not yet arrived.' },
  'unverified':  { label: 'Unverified', color: '#ff6b35', order: 4, description: 'Publicly asserted by named individuals. No documentary or institutional confirmation is on the public record.' },
  'clarified':   { label: 'Clarified', color: '#8fb0e0', order: 5, description: 'A circulating misreading that source-checking has resolved.' },
};

export const trackedClaims: TrackedClaim[] = [
  {
    id: '1952-washington-tape',
    title: 'A 1952 audio tape of an Air Force UFO briefing exists at MIT Lincoln Laboratory',
    claim: 'A reel-to-reel recording of a 1952 briefing between Air Force officials and scientists about the July 1952 Washington, D.C. sightings exists, and MIT Lincoln Laboratory has agreed to make it available.',
    claimants: 'Rep. Eric Burlison (R-MO), announced at the Disclosure Forum, June 25, 2026; existence confirmed by MIT Lincoln Laboratory legal staff per press reporting.',
    firstReported: '2026-06-25',
    status: 'confirmed',
    statusNote: 'The tape\'s existence is confirmed. Its contents are not public and no release date has been announced. Confirmation that a tape exists is not confirmation of what is on it.',
    whatWouldConfirm: 'Public release of the audio with provenance documentation from Lincoln Laboratory, ideally alongside a transcript and chain-of-custody note.',
    sources: [
      { label: 'The Hill', url: 'https://thehill.com/homenews/5944717-ufo-washington-invasion-evidence/' },
      { label: 'NewsNation', url: 'https://www.newsnationnow.com/prime/invasion-of-washington-tape-ufo-uap/' },
    ],
    related: [{ label: 'Disclosure Forum 2026 analysis', href: '/blog/disclosure-forum-2026-what-actually-moved/' }],
    lastUpdated: '2026-07-20',
  },
  {
    id: 'aaro-40-percent-unresolved',
    title: 'AARO: ~40% of the Western U.S. orb reports remain unresolved',
    claim: 'After first-stage analysis of the October 2023 Western U.S. event, roughly 60 percent of reported phenomena are plausibly attributable to military aircraft activity, while about 40 percent lack a reasonable explanation.',
    claimants: 'AARO director Dr. Jon Kosloski, report dated June 5, 2026, published in PURSUE Release 03.',
    firstReported: '2026-06-12',
    status: 'official',
    statusNote: 'This is an official analytic finding published in the release itself. The underlying sensor and flight-log data behind the percentages has not been publicly released for independent re-analysis.',
    whatWouldConfirm: 'Release of the correlation dataset (ADS-B, radar, flight logs, witness timing) so independent analysts can reproduce the 60/40 split.',
    sources: [
      { label: 'War.gov Release 03', url: 'https://www.war.gov/News/Releases/Release/Article/4515408/department-of-war-publishes-third-release-of-unidentified-anomalous-phenomena-f/' },
    ],
    related: [{ label: 'Western U.S. orbs analysis', href: '/blog/western-us-orbs-release-03-analysis/' }],
    lastUpdated: '2026-07-20',
  },
  {
    id: 'billion-views',
    title: 'The PURSUE archive has received over a billion views',
    claim: 'War.gov/UFO received more than 1 billion hits after launch; figures of 1.5 billion views were cited by late June 2026.',
    claimants: 'Department of War (May 22, 2026 release announcement); Avi Loeb citing 1.5 billion at the Disclosure Forum.',
    firstReported: '2026-05-22',
    status: 'official',
    statusNote: 'Official traffic figures. "Hits" and "views" are not defined, and no independent analytics audit exists.',
    whatWouldConfirm: 'A methodology note defining the metric, or third-party traffic estimates consistent with the claimed order of magnitude.',
    sources: [
      { label: 'War.gov Release 02 announcement', url: 'https://www.war.gov/News/Releases/Release/Article/4499305/department-of-war-publishes-second-release-of-unidentified-anomalous-phenomena/' },
      { label: 'Loeb, Disclosure Forum remarks', url: 'https://avi-loeb.medium.com/uap-disclosure-forum-in-the-u-s-senate-10a8d3af1028' },
    ],
    lastUpdated: '2026-07-20',
  },
  {
    id: 'whistleblower-immunity-list',
    title: 'A White House whistleblower immunity list is being assembled',
    claim: 'Rep. Luna\'s team is compiling a list of names to submit to the White House (via Deputy Chief of Staff Stephen Miller) for immunity grants covering people who claim knowledge of recovered nonhuman technology or biological material.',
    claimants: 'Rep. Anna Paulina Luna (R-FL), stated at and around the Disclosure Forum, June 2026.',
    firstReported: '2026-06-25',
    status: 'in-progress',
    statusNote: 'On September 14, 2026, the Department of War issued a narrower civil/administrative NDA and SAPIA waiver allowing DOW personnel to report UAP-related National Defense Information directly to PURSUE. That contract waiver does not waive federal criminal statutes (such as the Espionage Act), and no White House criminal immunity grant or named recipient list is on the public record.',
    whatWouldConfirm: 'A formal White House or statutory immunity grant becoming public, followed by on-record testimony backed by verifiable program identifiers.',
    sources: [
      { label: 'DOW NDA Waiver Announcement (Sept 14, 2026)', url: 'https://www.war.gov/News/Releases/Release/Article/4600020/department-of-war-issues-legal-waiver-to-authorize-unidentified-anomalous-pheno/' },
      { label: 'IBTimes UK', url: 'https://www.ibtimes.co.uk/whistleblower-protections-ufo-uap-disclosure-1805905' },
    ],
    related: [
      { label: 'DOW NDA Waiver legal analysis', href: '/blog/dow-nda-waiver-pursue-whistleblower-pipeline/' },
      { label: 'Disclosure Forum 2026 analysis', href: '/blog/disclosure-forum-2026-what-actually-moved/' },
    ],
    lastUpdated: '2026-12-10',
  },
  {
    id: 'uap-disclosure-act-revival',
    title: 'The UAP Disclosure Act will be revived',
    claim: 'Sen. Mike Rounds pledged to reintroduce the UAP Disclosure Act after it was excluded from the FY2026 NDAA for the third consecutive year.',
    claimants: 'Sen. Mike Rounds (R-SD), Disclosure Forum, June 25, 2026; earlier colloquy with Sen. Schumer.',
    firstReported: '2026-06-25',
    status: 'in-progress',
    statusNote: 'A pledge, not a bill. The FY2026 NDAA did retain a narrower provision requiring Pentagon briefings on NORAD/NORTHCOM UAP intercepts since 2004.',
    whatWouldConfirm: 'Introduced legislation with the records-review-board provisions intact, surviving conference.',
    sources: [
      { label: 'S.Amdt.3111 text', url: 'https://www.congress.gov/amendment/119th-congress/senate-amendment/3111/text' },
      { label: 'The Disclosure Era', url: 'https://www.thedisclosureera.com/articles/uap-disclosure-act-stalls-again-uapda-excluded-from-fy2026-defense-bill' },
    ],
    lastUpdated: '2026-07-20',
  },
  {
    id: 'galileo-summer-papers',
    title: 'The Galileo Project will publish observatory results in summer 2026',
    claim: 'Multiple scientific papers based on the project\'s three multi-sensor observatories (including Las Vegas) are planned for release this summer.',
    claimants: 'Avi Loeb, Galileo Project director, June 2026.',
    firstReported: '2026-06-15',
    status: 'in-progress',
    statusNote: 'Announced but not yet published as of this update. Peer-review status of any resulting papers should be checked when they appear.',
    whatWouldConfirm: 'Papers appearing in peer-reviewed venues with released datasets.',
    sources: [
      { label: 'Loeb, Medium', url: 'https://avi-loeb.medium.com/about-uap-and-interstellar-objects-28de976438f9' },
    ],
    related: [{ label: 'UAP Science Advisory Council analysis', href: '/blog/uap-science-advisory-council-what-15-scientists-can-change/' }],
    lastUpdated: '2026-07-20',
  },
  {
    id: 'nonhuman-biologics',
    title: 'The U.S. government possesses nonhuman biological specimens',
    claim: 'Authorities hold biological material connected to recovered unidentified craft.',
    claimants: 'David Grusch (2023 testimony); revisited at the June 2026 Disclosure Forum without new evidence.',
    firstReported: '2023-07-26',
    status: 'unverified',
    statusNote: 'The inspector general found Grusch\'s complaint procedurally "credible and urgent" — a finding about process, not about the truth of the specific claims. No physical evidence has been produced publicly in three years.',
    whatWouldConfirm: 'Physical material made available for independent laboratory analysis with documented provenance, or primary records identifying the program and custody chain.',
    sources: [
      { label: 'IBTimes UK forum coverage', url: 'https://www.ibtimes.co.uk/ufo-disclosure-forum-washington-1804997' },
    ],
    related: [{ label: 'Disclosure Forum 2026 analysis', href: '/blog/disclosure-forum-2026-what-actually-moved/' }],
    lastUpdated: '2026-07-20',
  },
  {
    id: 'contractor-loophole',
    title: 'UAP material is held by private contractors to evade FOIA',
    claim: 'Sensitive UAP-related material sits with private defense contractors specifically because contractor holdings fall outside Freedom of Information Act requests.',
    claimants: 'Rep. Eric Burlison; consistent with earlier Grusch claims about compartmentalization.',
    firstReported: '2026-06-25',
    status: 'unverified',
    statusNote: 'A structurally coherent theory argued from inference. No documentary evidence identifying such a program or contractor has been presented publicly.',
    whatWouldConfirm: 'A named program, contract vehicle, or audit trail placing UAP material with a specific contractor — from records, testimony under oath, or an inspector-general finding.',
    sources: [
      { label: 'IBTimes UK', url: 'https://www.ibtimes.co.uk/ufo-disclosure-forum-washington-1804997' },
    ],
    lastUpdated: '2026-07-20',
  },
  {
    id: 'withheld-better-footage',
    title: 'Better UAP footage is being withheld from the PURSUE releases',
    claim: 'The most compelling videos in government hands have not been included in the public releases.',
    claimants: 'Rep. Tim Burchett; UFO media figures including Jeremy Corbell and Ross Coulthart, from Release 02 onward.',
    firstReported: '2026-05-22',
    status: 'unverified',
    statusNote: 'A political and media claim. FOIA reporting (The Black Vault) does show that analysis records behind some released footage remain withheld — which is related but not the same claim.',
    whatWouldConfirm: 'Specific withheld footage being identified in official records, or released material matching the prior descriptions.',
    sources: [
      { label: 'The Black Vault on withheld analysis records', url: 'https://www.theblackvault.com/documentarchive/all-analysis-and-records-withheld-on-dods-own-released-uap-footage/' },
    ],
    lastUpdated: '2026-07-20',
  },
  {
    id: 'pantex-missing-pages',
    title: 'The Pantex/DOE record is missing pages 1–4',
    claim: 'The DOE-UAP-D001 Pantex imagery record released in Release 02 appears as pages 5–6 of a six-page document, with the first four pages absent from the public file.',
    claimants: 'Community source-control researchers (r/UFOs), May 2026.',
    firstReported: '2026-05-23',
    status: 'unverified',
    statusNote: 'Reported by researchers from file inspection; not acknowledged or explained by the Department of War or DOE.',
    whatWouldConfirm: 'Official confirmation of the page count, release of the missing pages, or an archival note explaining the gap.',
    sources: [
      { label: 'r/UFOs source-control thread', url: 'https://www.reddit.com/r/UFOs/comments/1tl42x8/sourcecontrol_note_on_wargovs_may_22_uap_release/' },
    ],
    lastUpdated: '2026-07-20',
  },
  {
    id: '222-files-confusion',
    title: '"Release 02 contained 222 new files"',
    claim: 'Circulating coverage described the May 22 release as adding 222 files.',
    claimants: 'Various press and social media summaries, May 2026.',
    firstReported: '2026-05-22',
    status: 'clarified',
    statusNote: '222 was the cumulative count of active War.gov records at the time. Release 02 itself added 64 records (51 video, 7 audio, 6 PDF). This archive indexes the tranches separately.',
    whatWouldConfirm: 'Resolved — verified against the official portal and this site\'s per-release index.',
    sources: [
      { label: 'War.gov Release 02 announcement', url: 'https://www.war.gov/News/Releases/Release/Article/4499305/department-of-war-publishes-second-release-of-unidentified-anomalous-phenomena/' },
    ],
    related: [{ label: 'Release Comparator', href: '/tools/compare/' }],
    lastUpdated: '2026-07-20',
  },
  {
    id: 'jellyfish-uap-pursue-status',
    title: 'Viral "Jellyfish" Iraq thermal UAP video is not part of the official PURSUE releases',
    claim: 'Social-media posts repeatedly label the 2018 Iraq "Jellyfish" aerostat thermal clip (first broadcast in early 2024) as newly declassified War.gov PURSUE footage.',
    claimants: 'Viral X, TikTok, and YouTube repost accounts mixing pre-2026 media leaks with 2026 PURSUE video drops.',
    firstReported: '2026-05-10',
    status: 'clarified',
    statusNote: 'None of the 119 official PURSUE video records across Releases 01 through 09 contains the 2018 Iraq "Jellyfish" aerostat clip. Official Iraq and CENTCOM thermal records in PURSUE carry DOW-UAP-PR identifiers such as DOW-UAP-PR130 (Iraq, 2022), DOW-UAP-PR131 (Iraq, 2022), and DOW-UAP-PR166/168/169 (Release 08).',
    whatWouldConfirm: 'Resolved for Releases 01-09 by checking the full 119-video catalog. If AARO or DOW ever releases the 2018 aerostat file officially, it will carry a DOW-UAP-PR or DOW-UAP-D identifier on War.gov/UFO.',
    sources: [
      { label: 'War.gov/UFO Official Portal', url: 'https://www.war.gov/UFO/' },
    ],
    related: [
      { label: 'Pentagon UAP Video Browser (119 clips)', href: '/tools/videos/' },
      { label: 'How to verify viral UAP claims', href: '/blog/how-to-verify-viral-uap-claims-pursue-files/' },
    ],
    lastUpdated: '2026-12-10',
  },
  {
    id: 'aaro-d165-single-track-speed',
    title: 'Release 08 slide DOW-UAP-D165 does not confirm a single 1,650 mph craft over North America',
    claim: 'Headlines and social threads claim an AARO slide in Release 08 confirmed a single UAP flying at 1,650 mph at 70,000 feet with a sharp 39-degree turn.',
    claimants: 'Social-media commentary following PURSUE Release 08 on November 20, 2026.',
    firstReported: '2026-11-21',
    status: 'clarified',
    statusNote: 'DOW-UAP-D165 records eight civil air-surveillance radar detections over 84 seconds at 55,000-70,000 feet. AARO notes that a 38.5-mile path (minimum mean speed 1,650 mph) holds ONLY IF all eight detections came from a single continuous track — and explicitly warns the available data cannot establish that they came from one object.',
    whatWouldConfirm: 'Resolved by reading the caveat printed on DOW-UAP-D165 itself; raw multi-radar correlation logs would be needed to test single-track continuity.',
    sources: [
      { label: 'War.gov Release 08 Announcement', url: 'https://www.war.gov/News/Releases/Release/Article/4655441/department-of-war-publishes-eighth-release-of-unidentified-anomalous-phenomena/' },
    ],
    related: [
      { label: 'DOW-UAP-D165 record page', href: '/documents/release-08-file-003-dow-uap-d165-unresolved-radar-detection-north-america-2023/' },
      { label: 'Release 08 First Look', href: '/blog/war-gov-ufo-release-08-first-look/' },
    ],
    lastUpdated: '2026-12-10',
  },
  {
    id: 'reid-aawsap-sap-rejected',
    title: 'DIA formally rejected Senator Harry Reid\'s 2009 AAWSAP/AATIP Special Access Program bid',
    claim: 'Long-standing public claims held that AAWSAP/AATIP operated as or was approved for restricted Special Access Program (SAP) compartmentation inside the Pentagon.',
    claimants: 'Various commentary and retrospective interviews prior to PURSUE Release 08.',
    firstReported: '2026-11-20',
    status: 'clarified',
    statusNote: 'Release 08 published both sides of the 2009 paper trail: Senator Harry Reid\'s June 2009 letter requesting restricted SAP status (DOW-UAP-D183) and DIA\'s November 2009 formal rejection (DOW-UAP-D185), which found all first-year BAASS deliverables unclassified and lacking justification for heightened compartmentation.',
    whatWouldConfirm: 'Resolved on the DIA record for 2009 via DOW-UAP-D183 and DOW-UAP-D185.',
    sources: [
      { label: 'War.gov Release 08 Announcement', url: 'https://www.war.gov/News/Releases/Release/Article/4655441/department-of-war-publishes-eighth-release-of-unidentified-anomalous-phenomena/' },
    ],
    related: [
      { label: 'AAWSAP, BAASS & Reid SAP Case File (60 records)', href: '/topics/aawsap-baass-skinwalker-files/' },
      { label: 'How to verify viral UAP claims', href: '/blog/how-to-verify-viral-uap-claims-pursue-files/' },
    ],
    lastUpdated: '2026-12-10',
  },
  {
    id: 'crash-retrieval-whistleblower-gap',
    title: 'First-hand crash-retrieval whistleblower claims remain absent from PURSUE Releases 01–09',
    claim: 'Publicly named UAP whistleblowers and media interviewees (including David Grusch, Jake Barber, and recovery-team claimants) describe U.S. crash-retrieval and psionic or helicopter recovery programs that have not surfaced in declassified PURSUE batches.',
    claimants: 'Named congressional witnesses and media interviewees (2023–2026).',
    firstReported: '2025-01-18',
    status: 'unverified',
    statusNote: 'Across all 475 records in PURSUE Releases 01–09 — and over three months after the September 14, 2026 DOW civil/administrative NDA waiver — zero official operational records document recovered non-human craft, crash-retrieval operations, or biological specimens. Release 09’s NARA-UAP-D001 is an informal 2006 email relaying a third-party claim about Minot AFB and carries an explicit National Archives caveat that archival provenance does not validate its contents.',
    whatWouldConfirm: 'Primary program documents, contract numbers, custody logs, or physical material verified by independent institutions, or insider-sourced records entering a future PURSUE release.',
    sources: [
      { label: 'DOW NDA Waiver Announcement', url: 'https://www.war.gov/News/Releases/Release/Article/4600020/department-of-war-issues-legal-waiver-to-authorize-unidentified-anomalous-pheno/' },
      { label: 'War.gov Release 09 Announcement', url: 'https://www.war.gov/News/Releases/Release/Article/4673706/department-of-war-publishes-ninth-release-of-unidentified-anomalous-phenomena-f/' },
    ],
    related: [
      { label: 'DOW NDA Waiver legal analysis', href: '/blog/dow-nda-waiver-pursue-whistleblower-pipeline/' },
      { label: 'Release 09 First Look (including NARA-UAP-D001)', href: '/blog/war-gov-ufo-release-09-first-look/' },
    ],
    lastUpdated: '2026-12-30',
  },
];
