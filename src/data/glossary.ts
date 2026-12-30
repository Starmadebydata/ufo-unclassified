export type GlossaryCategory =
  | 'Military & Sensors'
  | 'Programs & Offices'
  | 'FOIA & Intelligence'
  | 'Cold War Archives';

export interface GlossaryEntry {
  id: string;
  term: string;
  expansion: string;
  category: GlossaryCategory;
  shortDefinition: string;
  archiveContext: string;
  searchQuery: string;
  exampleDocs: Array<{ label: string; href: string }>;
  relatedPage?: { label: string; href: string };
}

export interface FoiaExemptionRow {
  code: string;
  statuteLabel: string;
  scope: string;
  archiveEffect: string;
}

export const GLOSSARY_CATEGORIES: GlossaryCategory[] = [
  'Military & Sensors',
  'Programs & Offices',
  'FOIA & Intelligence',
  'Cold War Archives',
];

export const FOIA_EXEMPTION_ROWS: FoiaExemptionRow[] = [
  {
    code: '(b)(1)',
    statuteLabel: 'Classified National Security Information',
    scope: 'Information properly classified under an Executive Order to protect national defense or foreign policy.',
    archiveEffect: 'Masks sensor performance ceilings, radar frequencies, tactical operating rules, and exact unit capabilities in DOW and CIA files.',
  },
  {
    code: '(b)(3)',
    statuteLabel: 'Information Exempted by Other Federal Statutes',
    scope: 'Records protected by non-FOIA statutes such as the National Security Act (50 U.S.C. § 3024(i)) or Atomic Energy Act.',
    archiveEffect: 'Redacts intelligence sources and methods in CIA Office of Scientific Intelligence memos and nuclear-site security details in DOE records.',
  },
  {
    code: '(b)(6)',
    statuteLabel: 'Personal Privacy in Personnel and Medical Files',
    scope: 'Names, contact details, and identifying data whose release would constitute an unwarranted invasion of personal privacy.',
    archiveEffect: 'Removes aircrew names, witness home addresses, and civilian reporter identities across FAA SkyWatch, Navy hazard, and FBI files.',
  },
  {
    code: '(b)(7)(C)',
    statuteLabel: 'Law Enforcement Records — Personal Privacy',
    scope: 'Identities of investigators, third-party witnesses, and subjects compiled for law-enforcement purposes.',
    archiveEffect: 'Appears across FBI FD-302 witness interviews, FD-1057 communications, and Colorado local law-enforcement transcripts.',
  },
  {
    code: '(b)(7)(E)',
    statuteLabel: 'Law Enforcement Techniques and Procedures',
    scope: 'Investigative methods, tracking systems, or security protocols whose disclosure could risk circumvention of the law.',
    archiveEffect: 'Shields federal collection workflows, internal case-routing codes, and sensitive national-security perimeter monitoring tools.',
  },
];

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    id: 'range-fouler',
    term: 'Range Fouler',
    expansion: 'Military Training-Range Airspace Intrusion Report',
    category: 'Military & Sensors',
    shortDefinition: 'A U.S. military aviation safety report filed whenever an uncoordinated aircraft, drone, balloon, or unidentified aerial object enters a restricted training range and disrupts live exercises.',
    archiveContext: 'In PURSUE Releases 01, 04, and 09, Range Fouler debriefs and Navy Aviation Hazard Reports log aircrew safety disruptions over Warning Areas 72 and 386 and Middle East theaters. Calling an object a range fouler records flight-safety risk, not an assessment of exotic origin.',
    searchQuery: 'Range Fouler',
    exampleDocs: [
      { label: 'DOW-UAP-D38 (Middle East 2020)', href: '/documents/dow-uap-d38-range-fouler-debrief-middle-east-may-2020/' },
      { label: 'DOW-UAP-D089 (Eastern U.S. 2020)', href: '/documents/release-04-file-005-dow-uap-d089-range-fouler-debrief-eastern-united-states-2020/' },
      { label: 'DOW-UAP-D091 (Atlantic 2020)', href: '/documents/release-04-file-007-dow-uap-d091-range-fouler-debrief-atlantic-ocean-2020/' },
    ],
    relatedPage: { label: 'PURSUE Release 09 Breakdown', href: '/blog/war-gov-ufo-release-09-first-look/' },
  },
  {
    id: 'atflir',
    term: 'ATFLIR / FLIR',
    expansion: 'Advanced Targeting Forward-Looking Infrared',
    category: 'Military & Sensors',
    shortDefinition: 'An electro-optical and thermal targeting pod mounted on U.S. Navy F/A-18 aircraft that tracks objects via mid-wave infrared heat contrast and narrow-field television optics.',
    archiveContext: 'Thermal video clips in PURSUE display black-hot or white-hot polarity where optical glare, gimbal rotation, and background temperature shifts can distort apparent object shape. Public clips are compressed renditions without raw fire-control telemetry.',
    searchQuery: 'FLIR',
    exampleDocs: [
      { label: 'DOW-UAP-PR069 (F/A-18 FLIR Clip)', href: '/documents/release-02-file-028-dow-uap-pr069-f-a-18-flir-uap/' },
      { label: 'ODNI-UAP-D001 (USPER Narrative)', href: '/documents/release-02-file-005-odni-uap-d001-usper-narrative-senior-usic-official/' },
    ],
    relatedPage: { label: 'Pentagon UAP Video Browser', href: '/tools/videos/' },
  },
  {
    id: 'eo-ir',
    term: 'EO/IR',
    expansion: 'Electro-Optical / Infrared Imagery Sensor',
    category: 'Military & Sensors',
    shortDefinition: 'Dual-band airborne or ground imaging systems combining visible-light television cameras (EO) with thermal infrared detectors (IR), standard across MQ-9 drones and tactical pods.',
    archiveContext: 'Over 90 records in the archive reference EO/IR platforms, particularly CENTCOM and INDOPACOM full-motion video releases. Without range-finder metadata or sensor focal-length logs, apparent speed in EO/IR footage can be inflated by camera parallax.',
    searchQuery: 'infrared',
    exampleDocs: [
      { label: 'DOW-UAP-PR050 (4-UAP Formation)', href: '/documents/release-02-file-001-dow-uap-pr050-4-uap-formation-iran-26-aug-2022-over-water-callsign/' },
      { label: 'DOW-UAP-PR46 (INDOPACOM 2024)', href: '/documents/1006106-dow-uap-pr46-unresolved-uap-report-indopacom-2024/' },
    ],
    relatedPage: { label: 'Military UAP Videos Guide', href: '/blog/military-uap-videos-pentagon-released/' },
  },
  {
    id: 'warning-area',
    term: 'Warning Area (W-72 / W-386)',
    expansion: 'Offshore Military Special Use Airspace',
    category: 'Military & Sensors',
    shortDefinition: 'Airspace extending beyond three nautical miles from the U.S. coast where military flight testing, live-fire exercises, and air-combat training occur alongside notice to non-participating aircraft.',
    archiveContext: 'Warning Areas 72 and 386 off Virginia and the Mid-Atlantic coast anchor both the 2013–2019 U.S. Navy Aviation Hazard Reports and the 2015–2016 FAA SkyWatch sightings in Release 09, documenting recurring near-misses and one confirmed weather balloon (D274).',
    searchQuery: 'Warning Area 72',
    exampleDocs: [
      { label: 'DOW-UAP-D275 (W-72 Critical Risk)', href: '/documents/release-09-file-066-dow-uap-d275-u-s-navy-aviation-hazard-report-atlantic-ocean-2014/' },
      { label: 'DOW-UAP-D274 (W-386 Weather Balloon)', href: '/documents/release-09-file-065-dow-uap-d274-u-s-navy-aviation-hazard-report-atlantic-ocean-2019/' },
      { label: 'FAA-UAP-D001 (W-72 SkyWatch)', href: '/documents/release-09-file-068-faa-uap-d001-skywatch-incident-report-atlantic-ocean-2015/' },
    ],
    relatedPage: { label: 'UAP Sightings World Map', href: '/tools/map/' },
  },
  {
    id: 'skywatch',
    term: 'FAA SkyWatch',
    expansion: 'Federal Aviation Administration Operational Event Portal',
    category: 'Military & Sensors',
    shortDefinition: 'The internal FAA incident-logging system used by air traffic control facilities and operations centers to record aviation safety hazards, airspace intrusions, and pilot UAP reports.',
    archiveContext: 'PURSUE Release 09 introduced the first 12 FAA SkyWatch Incident Reports (FAA-UAP-D001 through D012, spanning 2015–2024). Eleven carry redactions, and several document visual near-misses with no corresponding air-traffic radar return.',
    searchQuery: 'SkyWatch',
    exampleDocs: [
      { label: 'FAA-UAP-D001 (Atlantic 2015)', href: '/documents/release-09-file-068-faa-uap-d001-skywatch-incident-report-atlantic-ocean-2015/' },
      { label: 'FAA-UAP-D012 (California 2024)', href: '/documents/release-09-file-079-faa-uap-d012-skywatch-incident-report-california-2024/' },
    ],
    relatedPage: { label: 'FAA Agency Archive', href: '/agencies/faa/' },
  },
  {
    id: 'uas',
    term: 'UAS',
    expansion: 'Unmanned Aircraft System',
    category: 'Military & Sensors',
    shortDefinition: 'Any pilotless aircraft together with its ground control station and command link—ranging from commercial quadcopters to long-endurance military reconnaissance drones.',
    archiveContext: 'Multiple Navy hazard filings in Release 09 and AARO case analyses evaluate whether small hovering or slow-moving airborne targets near restricted ranges represent uncoordinated civilian or foreign UAS platforms.',
    searchQuery: 'UAS',
    exampleDocs: [
      { label: 'DOW-UAP-D077 (Western U.S. Update)', href: '/documents/release-03-file-028-dow-uap-d077-unresolved-case-analysis-update-western-united-states-event/' },
      { label: 'DOW-UAP-D275 (Atlantic Hazard 2014)', href: '/documents/release-09-file-066-dow-uap-d275-u-s-navy-aviation-hazard-report-atlantic-ocean-2014/' },
    ],
    relatedPage: { label: 'Starlink & ADS-B Sky-Check', href: '/tools/sky-check/' },
  },
  {
    id: 'centcom-indopacom',
    term: 'CENTCOM / INDOPACOM',
    expansion: 'U.S. Central Command / U.S. Indo-Pacific Command',
    category: 'Military & Sensors',
    shortDefinition: 'Geographic combatant commands overseeing U.S. military operations across the Middle East/Central Asia (CENTCOM) and the Indo-Pacific theater (INDOPACOM).',
    archiveContext: 'Combatant-command area tags organize dozens of PURSUE sensor videos and mission debriefs—particularly Persian Gulf, Syria, Iraq, and Western Pacific clips—where theater operational security drives heavy redaction of exact coordinates and platform callsigns.',
    searchQuery: 'CENTCOM',
    exampleDocs: [
      { label: 'DOW-UAP-PR46 (INDOPACOM 2024)', href: '/documents/1006106-dow-uap-pr46-unresolved-uap-report-indopacom-2024/' },
      { label: 'DOW-UAP-PR050 (CENTCOM 2022)', href: '/documents/release-02-file-001-dow-uap-pr050-4-uap-formation-iran-26-aug-2022-over-water-callsign/' },
    ],
    relatedPage: { label: '2020 Persian Gulf UAP Cluster', href: '/blog/persian-gulf-2020-uap-cluster/' },
  },
  {
    id: 'temperature-inversion',
    term: 'Temperature Inversion',
    expansion: 'Atmospheric Thermal Layer Causing Radar Ducting & Mirage Refraction',
    category: 'Military & Sensors',
    shortDefinition: 'A meteorological condition where warm air sits above cooler surface air, bending both radio waves (anomalous radar propagation) and visible light near the horizon.',
    archiveContext: 'During the July 29, 1952 Pentagon press conference (D267 and PR171–PR173), Air Force intelligence officials cited temperature inversions as the primary explanation for spurious radar targets over Washington National Airport and Andrews AFB, while acknowledging not every visual report was resolved.',
    searchQuery: 'temperature inversion',
    exampleDocs: [
      { label: 'DOW-UAP-D267 (Gen. Samford Transcript)', href: '/documents/release-09-file-058-dow-uap-d267-general-samford-press-conference-transcript-washington-d-c-1952/' },
      { label: 'DOW-UAP-D215 (Andrews AFB July 20)', href: '/documents/release-09-file-001-dow-uap-d215-air-intelligence-information-report-washington-d-c-1952/' },
    ],
    relatedPage: { label: '1952 Washington Wave Case File', href: '/topics/washington-dc-1952-ufo-wave/' },
  },
  {
    id: 'pursue',
    term: 'PURSUE',
    expansion: 'Presidential Unsealing and Reporting System for UAP Encounters',
    category: 'Programs & Offices',
    shortDefinition: 'The U.S. government interagency UAP record-release program launched on May 8, 2026 on War.gov/UFO, publishing rolling public tranches across federal agencies.',
    archiveContext: 'Releases 01 through 09 (May–December 2026) have published 475 records spanning 1947–2026 across 14 source groups. Each release mixes contemporary operational files with historical archival holdings, requiring researchers to verify record dates separately from release dates.',
    searchQuery: 'PURSUE',
    exampleDocs: [
      { label: 'DOW-UAP-D165 (AARO 2023 Radar)', href: '/documents/release-08-file-003-dow-uap-d165-unresolved-radar-detection-north-america-2023/' },
      { label: 'DOW-UAP-D276 (2026 AARO MFR)', href: '/documents/release-09-file-010-dow-uap-d276-smoke-object-aaro-memorandum-for-record-2026/' },
    ],
    relatedPage: { label: '2026 PURSUE Release Topic Hub', href: '/topics/pursue-release-2026/' },
  },
  {
    id: 'aaro',
    term: 'AARO',
    expansion: 'All-domain Anomaly Resolution Office',
    category: 'Programs & Offices',
    shortDefinition: 'The Department of War office established by Congress in 2022 to standardize UAP reporting, evaluate multi-domain sensor cases, and review historical federal UAP records.',
    archiveContext: 'AARO authors contemporary Memoranda for Record (such as D176 and D276), preliminary radar evaluations (D165), and case updates (D077). Its records routinely distinguish between open technical anomalies awaiting data and conclusively identified objects.',
    searchQuery: 'AARO',
    exampleDocs: [
      { label: 'DOW-UAP-D165 (2023 Radar Slide)', href: '/documents/release-08-file-003-dow-uap-d165-unresolved-radar-detection-north-america-2023/' },
      { label: 'DOW-UAP-D176 (2026 Triangular MFR)', href: '/documents/release-07-file-003-dow-uap-d176-triangular-uap-aaro-memorandum-for-record-2026/' },
      { label: 'DOW-UAP-D276 (2026 Smoke-Object MFR)', href: '/documents/release-09-file-010-dow-uap-d276-smoke-object-aaro-memorandum-for-record-2026/' },
    ],
    relatedPage: { label: 'Evidence Status Explorer', href: '/tools/evidence/' },
  },
  {
    id: 'aawsap',
    term: 'AAWSAP',
    expansion: 'Advanced Aerospace Weapon System Applications Program',
    category: 'Programs & Offices',
    shortDefinition: 'A Defense Intelligence Agency (DIA) contract program (2008–2010) funded at $22 million to investigate far-term aerospace propulsion concepts out to 2050 and document anomalous aerial events.',
    archiveContext: 'Sixty declassified records across PURSUE Releases 06–08 document AAWSAP’s 2008 Statement of Objectives (D110), 30+ physics reference papers, BAASS field reports, and DIA’s November 2009 rejection of Special Access Program status (D185).',
    searchQuery: 'AAWSAP',
    exampleDocs: [
      { label: 'DOW-UAP-D110 (Statement of Objectives)', href: '/documents/release-06-file-002-dow-uap-d110-aawsap-statement-of-objectives-july-2008/' },
      { label: 'DOW-UAP-D185 (DIA SAP Rejection)', href: '/documents/release-08-file-014-dow-uap-d185-review-of-aawsap-special-access-program-request-november-2009/' },
    ],
    relatedPage: { label: 'AAWSAP & Harry Reid Case File', href: '/topics/aawsap-baass-skinwalker-files/' },
  },
  {
    id: 'aatip',
    term: 'AATIP',
    expansion: 'Advanced Aerospace Threat Identification Program',
    category: 'Programs & Offices',
    shortDefinition: 'The unclassified Pentagon nickname first used in Senator Harry Reid’s 2009 Special Access Program request and later associated with informal DoD UAP tracking after DIA ended AAWSAP.',
    archiveContext: 'PURSUE Release 08 primary letters (D183 and D186) clarify how the AATIP label overlapped with the formal DIA AAWSAP contract in 2009–2010 correspondence, resolving years of public confusion over the two acronyms.',
    searchQuery: 'AATIP',
    exampleDocs: [
      { label: 'DOW-UAP-D183 (Harry Reid June 2009)', href: '/documents/release-08-file-012-dow-uap-d183-correspondence-from-senator-harry-reid-june-2009/' },
      { label: 'DOW-UAP-D186 (DIA Memo Dec 2010)', href: '/documents/release-08-file-015-dow-uap-d186-dia-information-memorandum-on-aatip-aawsap-december-2010/' },
    ],
    relatedPage: { label: 'AAWSAP & Harry Reid Case File', href: '/topics/aawsap-baass-skinwalker-files/' },
  },
  {
    id: 'baass',
    term: 'BAASS',
    expansion: 'Bigelow Aerospace Advanced Space Studies',
    category: 'Programs & Offices',
    shortDefinition: 'The Las Vegas aerospace contractor selected by DIA in September 2008 to execute the AAWSAP contract, commission technical papers, and conduct field investigations.',
    archiveContext: 'Declassified BAASS monthly summaries (D172) and the April 2010 Utah Ranch Investigation Report (D174) show how contractor deliverables combined speculative aerospace literature reviews with on-site witness documentation.',
    searchQuery: 'BAASS',
    exampleDocs: [
      { label: 'DOW-UAP-D174 (Utah Ranch Report 2010)', href: '/documents/release-07-file-002-dow-uap-d174-utah-ranch-investigation-report-april-2010/' },
      { label: 'DOW-UAP-D172 (BAASS 10-Month Report)', href: '/documents/release-08-file-004-dow-uap-d172-baass-ten-month-report-july-2009/' },
    ],
    relatedPage: { label: 'AAWSAP & Harry Reid Case File', href: '/topics/aawsap-baass-skinwalker-files/' },
  },
  {
    id: 'dird',
    term: 'DIRD',
    expansion: 'Defense Intelligence Reference Document',
    category: 'Programs & Offices',
    shortDefinition: 'A technical literature survey commissioned under DIA’s AAWSAP contract exploring theoretical aerospace physics, advanced materials, propulsion, and sensor concepts out to the year 2050.',
    archiveContext: 'PURSUE Release 06 published over 30 AAWSAP DIRDs covering topics such as metallic glasses (D117) and metallic spintronics (D129). DIRDs are theoretical contractor literature reviews, not proof of operational U.S. or recovered hardware.',
    searchQuery: 'DIRD',
    exampleDocs: [
      { label: 'DOW-UAP-D117 (Metallic Glasses DIRD)', href: '/documents/release-06-file-004-dow-uap-d117-aawsap-dird-metallic-glasses-for-aerospace-applications-december-2009/' },
      { label: 'DOW-UAP-D129 (Spintronics DIRD)', href: '/documents/release-06-file-005-dow-uap-d129-aawsap-dird-metallic-spintronics-march-2010/' },
    ],
    relatedPage: { label: 'AAWSAP & Harry Reid Case File', href: '/topics/aawsap-baass-skinwalker-files/' },
  },
  {
    id: 'fd-302',
    term: 'FD-302',
    expansion: 'FBI Witness Interview Summary Form',
    category: 'FOIA & Intelligence',
    shortDefinition: 'The standard Federal Bureau of Investigation form used by special agents to summarize an interview from field notes rather than producing a verbatim courtroom transcript.',
    archiveContext: 'Twenty records in PURSUE Releases 03, 05, and 07 are FBI FD-302 interviews documenting witness accounts of triangular UAPs and aerial orbs—often paired with labeled FBI digital renderings that illustrate testimony rather than photographic evidence.',
    searchQuery: 'FD-302',
    exampleDocs: [
      { label: 'FBI-UAP-D001 (Colorado Springs 2022)', href: '/documents/release-03-file-040-fbi-uap-d001-fd-302-unresolved-uap-report-coloradosprings-2022/' },
      { label: 'FBI-UAP-D030 (Large Triangle 2023)', href: '/documents/release-05-file-036-fbi-uap-d030-fd-302-large-triangle-with-red-lights-2023/' },
    ],
    relatedPage: { label: 'Triangular UAP Case File', href: '/topics/triangular-uap-case-file/' },
  },
  {
    id: 'fd-1057',
    term: 'FD-1057',
    expansion: 'FBI Electronic Communication (EC)',
    category: 'FOIA & Intelligence',
    shortDefinition: 'The modern FBI internal administrative and operational memorandum format (replacing legacy FD-302 cover memos and teletypes) used to route leads, attachments, and case updates between field offices.',
    archiveContext: 'PURSUE Release 03 contains five FBI FD-1057 communications tying together Colorado Springs and Northeastern U.S. sighting referrals. They preserve internal routing metadata even where investigative details remain redacted.',
    searchQuery: 'FD-1057',
    exampleDocs: [
      { label: 'FBI-UAP-D002 (Colorado Springs EC)', href: '/documents/release-03-file-041-fbi-uap-d002-fd-1057-unresolved-uap-report-coloradosprings-2022/' },
      { label: 'FBI-UAP-D005 (Northeastern U.S. 2024)', href: '/documents/release-03-file-044-fbi-uap-d005-fd-1057-04-northeastern-us-2024/' },
    ],
    relatedPage: { label: 'FBI UFO Files Topic Hub', href: '/topics/fbi-ufo-files/' },
  },
  {
    id: 'mfr',
    term: 'MFR',
    expansion: 'Memorandum for Record',
    category: 'FOIA & Intelligence',
    shortDefinition: 'An official internal memo created to document a briefing, witness debrief, phone call, or analytical milestone so an agency preserves a dated administrative record.',
    archiveContext: 'AARO Memoranda for Record in PURSUE—including the 2026 Triangular UAP MFR (D176) and the 2026 Smoke-Like Object MFR (D276)—capture witness chronology and explain why follow-up inquiry was opened without declaring a final origin.',
    searchQuery: 'Memorandum for Record',
    exampleDocs: [
      { label: 'DOW-UAP-D176 (Triangular UAP MFR)', href: '/documents/release-07-file-003-dow-uap-d176-triangular-uap-aaro-memorandum-for-record-2026/' },
      { label: 'DOW-UAP-D276 (Smoke-Like Object MFR)', href: '/documents/release-09-file-010-dow-uap-d276-smoke-object-aaro-memorandum-for-record-2026/' },
    ],
    relatedPage: { label: 'PURSUE Release 07 Analysis', href: '/blog/war-gov-ufo-release-07-first-look/' },
  },
  {
    id: 'sap',
    term: 'SAP',
    expansion: 'Special Access Program',
    category: 'FOIA & Intelligence',
    shortDefinition: 'A compartmented U.S. government security program imposing strict need-to-know access controls beyond standard Secret or Top Secret clearance levels to safeguard highly sensitive capabilities.',
    archiveContext: 'Release 08 declassified Senator Harry Reid’s June 2009 request to place AATIP/AAWSAP under SAP controls (D183) alongside DIA’s November 2009 review recommending against SAP designation (D185), illustrating how formal SAP approval works in practice.',
    searchQuery: 'Special Access Program',
    exampleDocs: [
      { label: 'DOW-UAP-D183 (Reid SAP Request)', href: '/documents/release-08-file-012-dow-uap-d183-correspondence-from-senator-harry-reid-june-2009/' },
      { label: 'DOW-UAP-D185 (DIA SAP Rejection)', href: '/documents/release-08-file-014-dow-uap-d185-review-of-aawsap-special-access-program-request-november-2009/' },
    ],
    relatedPage: { label: 'AAWSAP & Harry Reid Case File', href: '/topics/aawsap-baass-skinwalker-files/' },
  },
  {
    id: 'sapia',
    term: 'SAPIA',
    expansion: 'Special Access Program Indoctrination Agreement',
    category: 'FOIA & Intelligence',
    shortDefinition: 'The binding nondisclosure contract signed by military personnel, civilians, and contractors before gaining access to a compartmented Special Access Program.',
    archiveContext: 'On September 14, 2026, the Department of War issued a narrow legal waiver suspending civil and administrative NDA/SAPIA breach enforcement for current and former DOW personnel reporting UAP-related National Defense Information to PURSUE—without waiving federal criminal statutes like the Espionage Act.',
    searchQuery: 'Special Access Program',
    exampleDocs: [
      { label: 'DOW-UAP-D183 (SAP Controls Context)', href: '/documents/release-08-file-012-dow-uap-d183-correspondence-from-senator-harry-reid-june-2009/' },
    ],
    relatedPage: { label: 'DOW NDA/SAPIA Waiver Legal Analysis', href: '/blog/dow-nda-waiver-pursue-whistleblower-pipeline/' },
  },
  {
    id: 'foia-exemptions',
    term: 'FOIA Exemptions (b)(1)–(b)(7)',
    expansion: 'Statutory Redaction Codes Under 5 U.S.C. § 552(b)',
    category: 'FOIA & Intelligence',
    shortDefinition: 'Alphanumeric tags printed inside black or white redaction boxes specifying which statutory exception under the Freedom of Information Act authorizes an agency to withhold text.',
    archiveContext: 'Across PURSUE Releases 01–09, the most frequent redactions are (b)(6) personal privacy and (b)(7)(C) law-enforcement privacy, alongside (b)(1) classified defense data and (b)(3) statutory intelligence protections. A redaction box marks withheld metadata, not hidden proof of a specific claim.',
    searchQuery: '(b)(6)',
    exampleDocs: [
      { label: 'DOE-UAP-D001 (Pantex Imagery)', href: '/documents/release-02-file-007-doe-uap-d001-enhanced-pantex-imagery/' },
      { label: 'FAA-UAP-D001 (Redacted SkyWatch)', href: '/documents/release-09-file-068-faa-uap-d001-skywatch-incident-report-atlantic-ocean-2015/' },
    ],
    relatedPage: { label: 'How to Verify Viral UAP Claims', href: '/blog/how-to-verify-viral-uap-claims-pursue-files/' },
  },
  {
    id: 'usper',
    term: 'USPER',
    expansion: 'United States Person',
    category: 'FOIA & Intelligence',
    shortDefinition: 'An intelligence-community privacy designation referring to a U.S. citizen, permanent resident, or U.S. corporation whose identity must be minimized in intelligence reporting under Executive Order 12333.',
    archiveContext: 'ODNI-UAP-D001 uses the USPER label to protect the identity of a senior U.S. intelligence community official whose firsthand orange-orb observation narrative was declassified in PURSUE Release 02.',
    searchQuery: 'USPER',
    exampleDocs: [
      { label: 'ODNI-UAP-D001 (Senior USIC Official)', href: '/documents/release-02-file-005-odni-uap-d001-usper-narrative-senior-usic-official/' },
    ],
    relatedPage: { label: 'ODNI Orange-Orb Narrative Analysis', href: '/blog/odni-orange-orb-narrative-release-02-analysis/' },
  },
  {
    id: 'unresolved-vs-unidentified',
    term: 'Unresolved vs. Unidentified',
    expansion: 'Evidentiary Triage Status Labels in Government Case Files',
    category: 'FOIA & Intelligence',
    shortDefinition: 'Official status classifications indicating that available sensor or witness data cannot confirm a conventional match—not that investigators verified a non-human or exotic object.',
    archiveContext: 'In PURSUE files (such as AARO’s 2023 radar slide D165 and 14 editorially verified unresolved records), “unresolved” usually reflects missing multi-sensor corroboration or open analysis rather than confirmed extraordinary propulsion.',
    searchQuery: 'unresolved',
    exampleDocs: [
      { label: 'DOW-UAP-D165 (Unresolved Radar 2023)', href: '/documents/release-08-file-003-dow-uap-d165-unresolved-radar-detection-north-america-2023/' },
      { label: 'DOW-UAP-D077 (Western U.S. Update)', href: '/documents/release-03-file-028-dow-uap-d077-unresolved-case-analysis-update-western-united-states-event/' },
    ],
    relatedPage: { label: 'Evidence Status Explorer', href: '/tools/evidence/' },
  },
  {
    id: 'aiir',
    term: 'AIIR',
    expansion: 'Air Intelligence Information Report (AF Form 112)',
    category: 'Cold War Archives',
    shortDefinition: 'The standardized U.S. Air Force field intelligence form used from 1948 through the early 1960s to collect raw observation reports, witness statements, and radar logs for headquarters evaluation.',
    archiveContext: 'Forty-eight declassified records in the archive are AIIRs, including 14 core filings from the July 1952 Washington, D.C. wave (D215–D228). Official PURSUE caveats stress that AIIRs preserve raw field impressions prior to analytical verification.',
    searchQuery: 'Air Intelligence Information Report',
    exampleDocs: [
      { label: 'DOW-UAP-D215 (Andrews AFB 1952)', href: '/documents/release-09-file-001-dow-uap-d215-air-intelligence-information-report-washington-d-c-1952/' },
    ],
    relatedPage: { label: '1952 Washington Wave Case File', href: '/topics/washington-dc-1952-ufo-wave/' },
  },
  {
    id: 'cirvis',
    term: 'CIRVIS',
    expansion: 'Communications Instructions for Reporting Vital Intelligence Sightings',
    category: 'Cold War Archives',
    shortDefinition: 'Joint U.S.–Canadian Cold War reporting procedures (JANAP 146) directing military and commercial aircrews to transmit priority radio alerts on unidentified aircraft, missiles, or aerial phenomena.',
    archiveContext: 'PURSUE Release 09’s DOW-UAP-D238 preserves a July 23, 1952 Strategic Air Command CIRVIS flash evaluation routed between USAF Headquarters and Air Defense Command at Ent AFB during the height of the Washington wave.',
    searchQuery: 'CIRVIS',
    exampleDocs: [
      { label: 'DOW-UAP-D238 (SAC CIRVIS Flash 1952)', href: '/documents/release-09-file-034-dow-uap-d238-flash-cirvis-evaluation-1952/' },
    ],
    relatedPage: { label: '1952 Washington Wave Case File', href: '/topics/washington-dc-1952-ufo-wave/' },
  },
  {
    id: 'project-blue-book',
    term: 'Project Blue Book',
    expansion: 'USAF Unidentified Flying Object Study (1952–1969)',
    category: 'Cold War Archives',
    shortDefinition: 'The U.S. Air Force’s longest-running official UFO investigation, headquartered at Wright-Patterson AFB, Ohio, which cataloged 12,618 reports and left 701 officially classified as “Unidentified.”',
    archiveContext: 'Thirty-nine records in our archive originate from Project Blue Book—including Special Report No. 14 (CIA-UAP-015), the 1952 Tremonton film file (D102), and 20 case files and July 1952 folders from the Washington wave (D265–D266).',
    searchQuery: 'Project Blue Book',
    exampleDocs: [
      { label: 'CIA-UAP-015 (Special Report No. 14)', href: '/documents/release-03-file-014-cia-uap-015-project-blue-book-special-report-no-14/' },
      { label: 'DOW-UAP-D265 (July 1952 Folder 1)', href: '/documents/release-09-file-056-dow-uap-d265-project-blue-book-july-1952-file-folder-1-washington-d-c-1952/' },
      { label: 'DOW-UAP-D102 (Tremonton File 1952)', href: '/documents/release-06-file-001-dow-uap-d102-project-blue-book-file-on-tremonton-film-utah-1952/' },
    ],
    relatedPage: { label: 'Special Report 14 & Battelle Stats', href: '/blog/project-blue-book-special-report-14-battelle-statistics/' },
  },
  {
    id: 'project-sign-grudge',
    term: 'Project Sign & Project Grudge',
    expansion: 'Early USAF Flying-Disc Investigations (1947–1951)',
    category: 'Cold War Archives',
    shortDefinition: 'The two Air Force Air Materiel Command UFO studies that preceded Project Blue Book: Project Sign (1947–1949) and its skeptical successor Project Grudge (1949–1951).',
    archiveContext: 'PURSUE Release 04 declassified early 1948 Project Sign progress reports (DOW-UAP-D097) and Air Materiel Command incident analyses showing how early Cold War analysts weighed Soviet prototypes against conventional misidentifications.',
    searchQuery: 'Project Sign',
    exampleDocs: [
      { label: 'DOW-UAP-D097 (Project Sign 1948)', href: '/documents/release-04-file-013-dow-uap-d097-project-sign-progress-report-1948/' },
    ],
    relatedPage: { label: 'Historical Flying Disc Records', href: '/topics/historical-flying-disc-records/' },
  },
  {
    id: 'atic',
    term: 'ATIC',
    expansion: 'Air Technical Intelligence Center',
    category: 'Cold War Archives',
    shortDefinition: 'The U.S. Air Force intelligence command at Wright-Patterson Air Force Base, Ohio, responsible for foreign aerospace technology assessment and hosting Projects Sign, Grudge, and Blue Book.',
    archiveContext: 'Seventy historical records in our OCR corpus carry ATIC letterhead or routing stamps, including witness follow-up letters, Tremonton photographic analysis, and 1952 Washington wave case evaluations.',
    searchQuery: 'Air Technical Intelligence Center',
    exampleDocs: [
      { label: 'DOW-UAP-D102 (Tremonton Case File)', href: '/documents/release-06-file-001-dow-uap-d102-project-blue-book-file-on-tremonton-film-utah-1952/' },
      { label: 'CIA-UAP-002 (Robertson Panel)', href: '/documents/release-03-file-001-cia-uap-002-scientific-advisory-panel-on-unidentified-flying-objects-report-1952-1953/' },
    ],
    relatedPage: { label: '1952 Tremonton Film Case File', href: '/topics/tremonton-utah-ufo-film-1952/' },
  },
  {
    id: 'osi',
    term: 'CIA OSI',
    expansion: 'Office of Scientific Intelligence (Central Intelligence Agency)',
    category: 'Cold War Archives',
    shortDefinition: 'The CIA directorate established in 1948 to evaluate foreign scientific and technological threats—and the office that reviewed U.S. Air Force UFO files after the July 1952 Washington wave.',
    archiveContext: 'PURSUE Release 08 published six August–October 1952 CIA OSI memoranda (CIA-UAP-D024 through D029) evaluating ~1,500 Air Force sightings and warning that uncontrolled sighting surges could clog air-defense reporting networks.',
    searchQuery: 'Office of Scientific Intelligence',
    exampleDocs: [
      { label: 'CIA-UAP-D027 (OSI Briefing Aug 1952)', href: '/documents/release-08-file-001-cia-uap-d027-office-of-scientific-intelligence-briefing-on-flying-saucers-1952/' },
    ],
    relatedPage: { label: 'PURSUE Release 08 Breakdown', href: '/blog/war-gov-ufo-release-08-first-look/' },
  },
  {
    id: 'robertson-panel',
    term: 'Robertson Panel',
    expansion: 'CIA Scientific Advisory Panel on Unidentified Flying Objects (Jan 1953)',
    category: 'Cold War Archives',
    shortDefinition: 'A five-member CIA-convened panel of prominent physicists chaired by H. P. Robertson that met January 14–18, 1953, reviewed Air Force cases including the Tremonton film, and recommended public education to strip UFOs of “special status.”',
    archiveContext: 'Declassified in PURSUE Release 03 (CIA-UAP-002), the Robertson Panel report directly followed the 1952 Washington wave and CIA OSI memos, concluding that reporting congestion posed a greater national-security risk than any direct physical threat documented in the files.',
    searchQuery: 'Robertson Panel',
    exampleDocs: [
      { label: 'CIA-UAP-002 (1953 Panel Report)', href: '/documents/release-03-file-001-cia-uap-002-scientific-advisory-panel-on-unidentified-flying-objects-report-1952-1953/' },
    ],
    relatedPage: { label: 'CIA Robertson Panel Deep Dive', href: '/blog/cia-robertson-panel-1953-ufo-report/' },
  },
];

export const GLOSSARY_FAQS = [
  {
    q: 'What does “Range Fouler” mean in declassified Pentagon UAP files?',
    a: 'A Range Fouler in declassified Pentagon UAP files is an aviation safety report filed when any uncoordinated aircraft, drone, balloon, or unidentified aerial object enters a military training range and disrupts exercises. The label documents an airspace safety hazard rather than confirming an anomalous or non-human technology.',
  },
  {
    q: 'What is the difference between an FBI FD-302 and an FD-1057 in PURSUE releases?',
    a: 'An FBI FD-302 is a special agent’s written summary of a witness interview prepared from field notes, whereas an FBI FD-1057 is an internal electronic communication used to route leads, referrals, and attachments between offices. Neither document constitutes a verbatim transcript or independent technical verification of witness claims.',
  },
  {
    q: 'What do FOIA redaction codes like (b)(1), (b)(6), and (b)(7)(C) mean on UAP PDFs?',
    a: 'FOIA redaction codes cite statutory sections of 5 U.S.C. § 552(b) explaining why text is masked on declassified UAP PDFs. Code (b)(1) shields classified defense data, (b)(3) invokes separate intelligence statutes, (b)(6) protects personal privacy, and (b)(7)(C) hides identities inside law-enforcement investigative files.',
  },
  {
    q: 'Does the 2026 DOW NDA and SAPIA waiver grant criminal whistleblower immunity?',
    a: 'The September 14, 2026 Department of War NDA and SAPIA waiver does not grant criminal whistleblower immunity. It waives civil and administrative contract enforcement only when current or former DOW personnel disclose UAP-related National Defense Information directly to PURSUE, leaving federal criminal statutes such as the Espionage Act unchanged.',
  },
];
