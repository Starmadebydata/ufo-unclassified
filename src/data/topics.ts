export interface TopicPhaseRow {
  phase: string;
  dates: string;
  records: number;
  anchorIds: string;
  summary: string;
}

export interface TopicAftermathRow {
  recordId: string;
  date: string;
  release: string;
  agency: string;
  href: string;
  role: string;
}

export interface TopicFaq {
  q: string;
  a: string;
}

export interface TopicDossier {
  publishedDate: string;
  publishedDisplay: string;
  totalPagesLabel?: string;
  totalAudioLabel?: string;
  extractedWordsLabel?: string;
  phasesCaption: string;
  phasesIntro: string;
  phases: TopicPhaseRow[];
  aftermathHeading: string;
  aftermathIntro: string;
  aftermath: TopicAftermathRow[];
  evidenceBoundaryHeading: string;
  evidenceBoundaryConfirmed: string;
  evidenceBoundaryLimits: string;
  glossaryLinks: Array<{ href: string; label: string }>;
  externalSources: Array<{ href: string; label: string; note: string }>;
  faqs: TopicFaq[];
}

export interface ArchiveTopic {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  answer: string;
  criteriaLabel: string;
  searchHint: string;
  dossier?: TopicDossier;
}

export const archiveTopics: ArchiveTopic[] = [
  {
    slug: 'pursue-release-2026',
    title: '2026 PURSUE Release',
    shortTitle: 'PURSUE Release',
    description: 'All 475 records from the 2026 PURSUE release batches (Releases 01–09), organized for source review and citation.',
    answer: 'The 2026 PURSUE release is the public U.S. government UAP record program indexed by UFO Declassified. The archive groups all nine 2026 release batches — May 8, May 22, June 12, July 10, August 7, September 18, October 23, November 20, and December 11, 2026 — by source agency, document type, file format, year, and location so researchers can move from a summary claim to the underlying record.',
    criteriaLabel: 'Released under PURSUE in 2026',
    searchHint: 'PURSUE, May–December 2026, Releases 01–09',
  },
  {
    slug: 'pursue-release-09',
    title: 'PURSUE Release 09',
    shortTitle: 'Release 09',
    description: 'The December 11, 2026 ninth PURSUE tranche: 81 records (78 PDFs, 3 audio files) introducing the first 12 FAA SkyWatch incident reports, 8 U.S. Navy Atlantic hazard reports, 58 records from the 1952 Washington, D.C. wave including Gen. Samford’s press conference audio, a 2026 AARO MFR (D276), and 2 NARA George W. Bush Library emails.',
    answer: 'PURSUE Release 09 is the ninth public tranche of UAP files posted on December 11, 2026. It adds 81 records (78 PDFs and 3 archival audio recordings) across the Department of War (67), the Federal Aviation Administration (12 — the first FAA records in PURSUE), and the National Archives and Records Administration (2 George W. Bush Presidential Library emails). Highlights include 58 files from the 1952 Washington, D.C., Maryland, and Virginia sighting wave (with Maj. Gen. John A. Samford’s July 29, 1952 Pentagon press conference transcript and three-part audio), 12 FAA SkyWatch reports (2015–2024), 8 U.S. Navy Atlantic Aviation Hazard Reports (2013–2019), and a 2026 AARO Memorandum for Record on a "smoke-like object" at a national security site (DOW-UAP-D276).',
    criteriaLabel: 'Release 09 records from December 11, 2026',
    searchHint: 'Release 09, December 11 2026, FAA SkyWatch, 1952 Washington DC, General Samford, DOW-UAP-D276, NARA Bush Library',
  },
  {
    slug: 'pursue-release-08',
    title: 'PURSUE Release 08',
    shortTitle: 'Release 08',
    description: 'The November 20, 2026 eighth PURSUE tranche: 43 records (40 PDFs, 3 CENTCOM videos) including a 2023 AARO radar detection slide, Senator Harry Reid AATIP/AAWSAP SAP correspondence, six 1952 CIA memos, and Kelly Johnson’s 1953 California report.',
    answer: 'PURSUE Release 08 is the eighth public tranche of UAP files posted on November 20, 2026. It adds 43 records (40 PDFs and 3 CENTCOM infrared/electro-optical videos) across the Department of War (37) and CIA (6) — highlighted by AARO’s 2023 unresolved radar detection slide (DOW-UAP-D165), eight AAWSAP/BAASS files including Senator Harry Reid’s 2009 SAP request (D183) and DIA’s rejection memo (D185), six 1952 CIA Office of Scientific Intelligence memos (CIA-UAP-D024–D029), and 25 historical Air Force reports from 1949 to 1966.',
    criteriaLabel: 'Release 08 records from November 20, 2026',
    searchHint: 'Release 08, November 20 2026, D165, Harry Reid SAP, AAWSAP, CIA 1952, Kelly Johnson',
  },
  {
    slug: 'pursue-release-07',
    title: 'PURSUE Release 07',
    shortTitle: 'Release 07',
    description: 'The October 23, 2026 seventh PURSUE tranche: 28 document records including the AARO Triangular UAP Memorandum for Record (D176), BAASS/Utah Ranch files, FBI FD-302 observation report, and 1960s space-debris policy papers.',
    answer: 'PURSUE Release 07 is the seventh public tranche of UAP files posted on October 23, 2026. It adds 28 document records (all PDFs, no videos) across the Department of War (25), FBI (1), Executive Office of the President (1), and USG (1) — highlighted by the 2026 AARO Triangular UAP Memorandum for Record (DOW-UAP-D176), Utah Ranch / BAASS investigation files (D174), an FBI FD-302 observation report (FBI-UAP-D043), and historical 1957–1960s defense and space-debris papers.',
    criteriaLabel: 'Release 07 records from October 23, 2026',
    searchHint: 'Release 07, October 23 2026, D176, Triangular UAP, Utah Ranch, BAASS',
  },
  {
    slug: 'pursue-release-06',
    title: 'PURSUE Release 06',
    shortTitle: 'Release 06',
    description: 'The September 18, 2026 sixth PURSUE tranche: 75 records including the 1952 Tremonton Utah film, 15 military UAP videos, Capt. Edward Ruppelt audio, and 8 Colorado local law enforcement UAP transcripts and videos.',
    answer: 'PURSUE Release 06 is the sixth public tranche of UAP files posted on September 18, 2026. It adds 75 records across the Department of War (67) and Local Law Enforcement (8) — introducing the first local-agency files in PURSUE (Colorado 2023–2024 transcripts paired with case videos), alongside 15 military videos, the historic 1952 Tremonton, Utah film material, and an audio recording featuring Project Blue Book chief Capt. Edward Ruppelt.',
    criteriaLabel: 'Release 06 records from September 18, 2026',
    searchHint: 'Release 06, September 18 2026, Tremonton film, Colorado LLE, Ruppelt audio',
  },
  {
    slug: 'pursue-release-05',
    title: 'PURSUE Release 05',
    shortTitle: 'Release 05',
    description: 'The August 7, 2026 fifth PURSUE tranche, including 16 DOW UAP videos, FBI FD-302 witness interviews with digital renderings, the 1953 Naval film analysis, 1947-1948 Air Materiel Command records, CIA Puerto Rico material, and 1963 Bahia, Brazil cables.',
    answer: 'PURSUE Release 05 is the fifth public tranche of UAP files posted on August 7, 2026. It adds 41 records: 16 Department of War videos (a six-part Gulf of Oman 2021 group, a five-part Pacific Ocean 2019 group, four Middle East clips, and an FBI video), a new class of FBI FD-302 firsthand witness interviews paired with digital renderings, the 1953 Naval Photographic Interpretation Center film analysis, 1947-1948 Air Materiel Command and ghost-rocket records, CIA Puerto Rico briefing material, and 1963 State Department cables on the Bahia, Brazil incident.',
    criteriaLabel: 'Release 05 records from August 7, 2026',
    searchHint: 'Release 05, August 7 2026, FD-302, Gulf of Oman, Bahia Brazil',
  },
  {
    slug: 'pursue-release-04',
    title: 'PURSUE Release 04',
    shortTitle: 'Release 04',
    description: 'The July 10, 2026 fourth PURSUE tranche, including 23 DOD UAP videos, Project Sign and Blue Book files, CIA 1950s analyses, DOE nuclear-site records, FBI correspondence, and NASA STS-80 imagery.',
    answer: 'PURSUE Release 04 is the fourth public tranche of UAP files posted on July 10, 2026. It adds 23 Department of War video files and a 17-item document package spanning Project Sign and Project Blue Book records, 1955 CIA sighting analyses, the 1949 Los Alamos aerial phenomena conference, a 2015 Pantex Plant incident report, FBI correspondence from 1967-1974, and three NASA STS-80 unidentified object images.',
    criteriaLabel: 'Release 04 records from July 10, 2026',
    searchHint: 'Release 04, July 10 2026, Project Sign, STS-80, Los Alamos',
  },
  {
    slug: 'pursue-release-03',
    title: 'PURSUE Release 03',
    shortTitle: 'Release 03',
    description: 'The June 12, 2026 third PURSUE tranche, including AARO videos, CIA historical files, FBI incident material, NASA Gemini records, and Western U.S. event documents.',
    answer: 'PURSUE Release 03 is the third public tranche of UAP files posted on June 12, 2026. It adds nine AARO video files and a larger document package spanning CIA historical material, FBI incident records, NASA Gemini-era debriefings, and Department of War Western U.S. event documents.',
    criteriaLabel: 'Release 03 records from June 12, 2026',
    searchHint: 'Release 03, June 12 2026, AARO, Gemini, Colorado Springs',
  },
  {
    slug: 'pursue-release-02',
    title: 'PURSUE Release 02',
    shortTitle: 'Release 02',
    description: 'The May 22, 2026 second PURSUE tranche, including new Department of War, NASA, DOE, CIA, and ODNI records.',
    answer: 'PURSUE Release 02 is the second public tranche of UAP files posted on May 22, 2026. It adds military sensor videos, NASA audio excerpts, historical intelligence records, Department of Energy material, and ODNI narrative material to the searchable UFO Declassified archive.',
    criteriaLabel: 'Release 02 records from May 22, 2026',
    searchHint: 'Release 02, May 22 2026, Sandia, NASA audio',
  },
  {
    slug: 'washington-dc-1952-ufo-wave',
    title: '1952 Washington, D.C. UFO Wave Case File (58 Declassified Files)',
    shortTitle: '1952 Washington Wave',
    description: 'Living case file unifying all 58 declassified 1952 Washington, D.C., Maryland, and Virginia UFO wave files in PURSUE Release 09 (1,446 PDF pages + 79.5 minutes of General Samford Pentagon press conference audio) plus downstream CIA OSI and Robertson Panel records.',
    answer: 'The 1952 Washington, D.C. UFO Wave Case File unifies all 58 declassified U.S. Air Force records from PURSUE Release 09 (December 11, 2026) covering the July–September 1952 radar and visual surge over Washington, D.C., Maryland, and Virginia. Together they span 1,446 scanned PDF pages, 79.5 minutes of Major General John A. Samford’s July 29, 1952 Pentagon press conference audio (PR171–PR173) plus its 29-page official transcript (D267), and 330,084 indexed words of searchable OCR and speech text.',
    criteriaLabel: 'Living Case File · Updated Dec 2026 (Release 09 · 58 Files)',
    searchHint: '1952 Washington DC UFO, General Samford press conference, Andrews AFB 1952, Washington National Airport radar, DOW-UAP-D215, DOW-UAP-D267',
    dossier: {
      publishedDate: '2026-12-30',
      publishedDisplay: 'December 30, 2026',
      totalPagesLabel: '1,446 PDF pages',
      totalAudioLabel: '79.5 min audio (3 parts)',
      extractedWordsLabel: '330,084 indexed words',
      phasesCaption: 'Chronological Breakdown of All 58 Release 09 Washington Wave Files (1952)',
      phasesIntro: 'PURSUE Release 09 organizes the 1952 capital-area records into 20 Project Blue Book case files and July folders, 16 Flying Object Reports, 14 Air Intelligence Information Reports (AIIRs), 4 General Samford press conference records (1 transcript + 3 audio reels), and 4 special intelligence evaluations or multi-month compendiums. Grouping all 58 records by document date isolates the two peak July weekends from surrounding regional sightings.',
      phases: [
        {
          phase: 'Pre-Wave & Multi-Year Compendiums',
          dates: 'Jan 1 – Jul 18, 1952',
          records: 9,
          anchorIds: 'D277 (407p), D265 (228p), D266 (182p), D260',
          summary: 'Multi-year USAF “Flying Saucers” administrative compendiums (March 1948–July 1952), Project Blue Book July 1952 folders, and early Maryland/Virginia/D.C. AIIRs.',
        },
        {
          phase: 'First Weekend Radar–Visual Surge',
          dates: 'Jul 19 – Jul 21, 1952',
          records: 5,
          anchorIds: 'D215 (11p), D216 (7p), D218, D235, D236',
          summary: 'Washington National Airport, Washington ARTC, and Andrews AFB radar returns paired with conflicting visual accounts (00:05–05:30 local) and a Baltimore daylight report.',
        },
        {
          phase: 'Mid-Wave Reports & SAC CIRVIS Flash',
          dates: 'Jul 22 – Jul 25, 1952',
          records: 6,
          anchorIds: 'D238 (CIRVIS), D224, D226, D227, D237, D239',
          summary: 'Strategic Air Command CIRVIS flash evaluation (D238) alongside Virginia and D.C. AIIRs and field flying-object reports ahead of the second weekend.',
        },
        {
          phase: 'Second Weekend Peak',
          dates: 'Jul 26 – Jul 28, 1952',
          records: 12,
          anchorIds: 'D225 (11p), D250 (19p), D251 (9p)',
          summary: 'Renewed Washington ARTC and Andrews Approach Control radar tracks (20:00–23:00 local on July 26) plus Newport News/Langley AFB visual-radar case files.',
        },
        {
          phase: 'Pentagon Press Conference & Aftermath',
          dates: 'Jul 29 – Jul 31, 1952',
          records: 8,
          anchorIds: 'D267 (29p), PR171–PR173 (79.5m), D249',
          summary: 'Maj. Gen. John A. Samford and Maj. Gen. Roger M. Ramey’s July 29 Pentagon briefing (official transcript + 3 full audio reels) addressing temperature inversions and interceptors.',
        },
        {
          phase: 'August–September Follow-On Files',
          dates: 'Aug 1 – Sep 12, 1952',
          records: 18,
          anchorIds: 'D214 (325p), D228, D261, D264, D232',
          summary: '325-page July–August USAF Flying Discs compendium (D214) and 17 follow-on Blue Book and AIIR investigations across D.C., Virginia, and Maryland.',
        },
      ],
      aftermathHeading: 'Institutional Aftermath Across Other PURSUE Releases (CIA OSI & Robertson Panel)',
      aftermathIntro: 'The July 1952 Washington radar-visual wave did not end with General Samford’s press conference. Within weeks, senior intelligence officials opened a parallel CIA review—now declassified in PURSUE Releases 03 and 08—examining whether waves of reports could overload U.S. air-defense communications.',
      aftermath: [
        {
          recordId: 'CIA-UAP-D026',
          date: '1952-08-01',
          release: 'Release 08',
          agency: 'CIA',
          href: '/documents/release-08-file-009-cia-uap-d026-summary-assessment-of-flying-saucers-1952/',
          role: 'August 1952 CIA summary assessment drafted immediately after the Washington surge.',
        },
        {
          recordId: 'CIA-UAP-D027',
          date: '1952-08-14',
          release: 'Release 08',
          agency: 'CIA',
          href: '/documents/release-08-file-001-cia-uap-d027-office-of-scientific-intelligence-briefing-on-flying-saucers-1952/',
          role: 'CIA Office of Scientific Intelligence (OSI) briefing evaluating roughly 1,500 Air Force sightings.',
        },
        {
          recordId: 'CIA-UAP-D024 & D025',
          date: '1952-10-01',
          release: 'Release 08',
          agency: 'CIA',
          href: '/documents/release-08-file-008-cia-uap-d025-proposal-to-consider-psychological-warfare-implications-of-ufo-related-issues-1952/',
          role: 'Proposals approving UFO research in principle and weighing psychological-warfare risks of reporting waves.',
        },
        {
          recordId: 'CIA-UAP-D028',
          date: '1952-10-13',
          release: 'Release 08',
          agency: 'CIA',
          href: '/documents/release-08-file-010-cia-uap-d028-assessment-of-national-security-issues-relating-to-flying-saucers-1952/',
          role: 'National-security assessment warning that unscreened sighting volume could mask hostile aerial activity.',
        },
        {
          recordId: 'CIA-UAP-002',
          date: '1953-01-17',
          release: 'Release 03',
          agency: 'CIA',
          href: '/documents/release-03-file-001-cia-uap-002-scientific-advisory-panel-on-unidentified-flying-objects-report-1952-1953/',
          role: 'January 1953 CIA Robertson Panel report recommending public education and stripping UFO reports of “special status.”',
        },
      ],
      evidenceBoundaryHeading: 'What the Primary 1952 Records Establish — and What They Do Not',
      evidenceBoundaryConfirmed: 'The declassified files establish beyond dispute that civil air traffic controllers at Washington National Airport and military personnel at Andrews AFB logged unexplained radar targets on July 19–20 and July 26, 1952, prompting jet scrambles, Strategic Air Command CIRVIS alerts, and the largest Pentagon press briefing since World War II. Both the official transcript (DOW-UAP-D267) and all three archival audio reels (PR171–PR173) preserve Air Force officials acknowledging unresolved pilot and radar reports while advocating better scientific instrumentation such as diffraction-grating cameras and Schmidt telescopes.',
      evidenceBoundaryLimits: 'The files do not validate extraterrestrial craft, nor do they contain raw 1952 radar scope photography or synchronized air-traffic controller audio. Individual AIIR forms (including DOW-UAP-D215) explicitly note conflicting witness accounts—some ground observers thought the lights were stars—and caution that reporter estimates reflect subjective impressions rather than confirmed flight performance. Researchers should also note a raw War.gov Release 09 metadata discrepancy on DOW-UAP-D261, whose file describes Hampton, Virginia while the official CSV enters Washington, D.C.',
      glossaryLinks: [
        { href: '/glossary/#aiir', label: 'AIIR (Air Intelligence Information Report)' },
        { href: '/glossary/#cirvis', label: 'CIRVIS Flash Evaluation' },
        { href: '/glossary/#project-blue-book', label: 'Project Blue Book' },
        { href: '/glossary/#temperature-inversion', label: 'Temperature Inversion (Radar Ducting)' },
        { href: '/glossary/#osi', label: 'CIA Office of Scientific Intelligence (OSI)' },
        { href: '/glossary/#robertson-panel', label: 'CIA Robertson Panel (1953)' },
      ],
      externalSources: [
        {
          href: 'https://www.war.gov/UFO/',
          label: 'Official War.gov/UFO PURSUE Portal',
          note: 'Primary U.S. government source for all 58 Release 09 files.',
        },
        {
          href: 'https://www.war.gov/News/Releases/Release/Article/4673706/department-of-war-publishes-ninth-release-of-unidentified-anomalous-phenomena-f/',
          label: 'Department of War Release 09 Announcement (Dec 11, 2026)',
          note: 'Official government release notice detailing the ninth PURSUE tranche.',
        },
        {
          href: 'https://www.archives.gov/research/topics/uaps',
          label: 'National Archives (NARA) UAP Records Portal',
          note: 'Federal archival context for Project Blue Book and Air Force Record Group 341.',
        },
      ],
      faqs: [
        {
          q: 'What happened during the 1952 Washington, D.C. UFO wave according to declassified Air Force files?',
          a: 'During July and August 1952, the Washington, D.C., Maryland, and Virginia airspace logged two weekend surges of unidentified radar returns and ground or aircrew visual reports around Washington National Airport and Andrews Air Force Base. Declassified Air Force files document scrambled interceptors, conflicting witness descriptions, and radar targets evaluated as atmospheric temperature inversions.',
        },
        {
          q: 'How many 1952 Washington, D.C. UFO records were released in PURSUE Release 09?',
          a: 'PURSUE Release 09 published 58 declassified 1952 Department of War records tied to the Washington, D.C., Maryland, and Virginia sighting wave on December 11, 2026. The package spans 55 scanned PDF files totaling 1,446 pages alongside 3 archival audio recordings totaling 79.5 minutes from Major General John A. Samford’s July 29, 1952 press conference.',
        },
        {
          q: 'What did Major General John A. Samford say at the July 29, 1952 Pentagon press conference?',
          a: 'At the July 29, 1952 Pentagon press conference recorded in DOW-UAP-D267 and audio files PR171 through PR173, Air Force Director of Intelligence Major General John A. Samford attributed the Washington radar returns primarily to temperature inversions. He stated that the Air Force found no pattern indicating a physical threat while calling for instrumented scientific data.',
        },
        {
          q: 'How did the 1952 Washington, D.C. wave lead to the CIA Robertson Panel?',
          a: 'The 1952 Washington, D.C. sighting surge overwhelmed Air Force reporting channels and triggered six CIA Office of Scientific Intelligence memoranda between August and October 1952 (CIA-UAP-D024 through D029). Those internal national-security and psychological-warfare reviews culminated in the January 1953 CIA Robertson Panel (CIA-UAP-002), which recommended public education to reduce communication-channel congestion.',
        },
      ],
    },
  },
  {
    slug: 'aawsap-baass-skinwalker-files',
    title: 'AAWSAP, BAASS & Harry Reid SAP Case File (2008–2026)',
    shortTitle: 'AAWSAP & Harry Reid',
    description: 'Living case file unifying all 60 declassified AAWSAP, BAASS, Utah Ranch (D174), DIRD physics papers, and Senator Harry Reid 2009 SAP letters (D183, D185) across PURSUE Releases 06–08.',
    answer: 'This living case file connects all 60 declassified Advanced Aerospace Weapon System Applications Program (AAWSAP) and Bigelow Aerospace Advanced Space Studies (BAASS) records released across PURSUE Releases 06, 07, and 08. It links the 2008 Statement of Objectives and 30+ Defense Intelligence Reference Documents (DIRDs) from Release 06, the 2010 Utah Ranch Investigation Report (DOW-UAP-D174) and BAASS monthly reports from Release 07, and Senator Harry Reid’s June 2009 Special Access Program request (DOW-UAP-D183) alongside DIA’s November 2009 rejection review (DOW-UAP-D185) from Release 08. Updated December 2026.',
    criteriaLabel: 'Living Case File · Updated Dec 2026 (Releases 06–08)',
    searchHint: 'AAWSAP, BAASS, Harry Reid SAP, DOW-UAP-D183, DOW-UAP-D185, Utah Ranch D174, DIRD',
  },
  {
    slug: 'triangular-uap-case-file',
    title: 'Triangular UAP Case File (2002–2026)',
    shortTitle: 'Triangular UAP',
    description: 'Living case file of declassified triangular UAP records across PURSUE Releases 05 and 07: AARO Memorandum for Record (DOW-UAP-D176) and FBI FD-302 witness interviews with digital renderings.',
    answer: 'This living case file tracks every declassified triangular UAP record released under PURSUE, updated as new tranches arrive. It connects Release 07’s 2026 AARO Memorandum for Record on a triangular UAP (DOW-UAP-D176) with Release 05’s FBI FD-302 witness interviews and official digital renderings spanning 2002, 2011, and 2023 (FBI-UAP-D024 through D031). Updated after Release 07 added DOW-UAP-D176 on October 23, 2026.',
    criteriaLabel: 'Living Case File · Updated Oct 2026 (Release 07)',
    searchHint: 'triangular uap, black triangle ufo, DOW-UAP-D176, FBI FD-302 triangle',
  },
  {
    slug: 'tremonton-utah-ufo-film-1952',
    title: '1952 Tremonton, Utah UFO Film Case File',
    shortTitle: 'Tremonton Film',
    description: 'Living case file on the 1952 Tremonton, Utah UFO film declassified in PURSUE Release 06: original 16mm footage (PR159), Project Blue Book files (D102, D103), and Capt. Edward Ruppelt audio and transcript.',
    answer: 'The July 2, 1952 Tremonton, Utah film shot by Navy photographer Delbert Newhouse is one of the most analyzed historical UFO motion pictures in U.S. government files. This living case file groups PURSUE Release 06’s declassified Tremonton film (DOW-UAP-PR159), Project Blue Book case and photo files (DOW-UAP-D102, D103), and Capt. Edward J. Ruppelt’s 1952 presentation audio and transcript (PR160, D154) alongside related 1952 Air Force records. Updated after Release 06 on September 18, 2026.',
    criteriaLabel: 'Living Case File · Updated Sep 2026 (Release 06)',
    searchHint: 'tremonton ufo film, 1952 utah ufo, DOW-UAP-PR159, Edward Ruppelt, Blue Book',
  },
  {
    slug: 'green-fireballs-sandia-1948-1951',
    title: 'Green Fireballs & Sandia Base Case File (1948–1951)',
    shortTitle: 'Green Fireballs',
    description: 'Living case file connecting declassified New Mexico green fireball and nuclear-site UAP records: Sandia Base reports (DOW-UAP-D017), the 1949 Los Alamos conference (DOE-UAP-D004), and DOE archive files.',
    answer: 'Between 1948 and 1951, military security officers and scientists around Sandia Base and Los Alamos reported luminous green aerial phenomena near sensitive U.S. nuclear installations. This living case file links Release 02’s Sandia Base report (DOW-UAP-D017) with Release 04’s 1949 Los Alamos Conference on Aerial Phenomena (DOE-UAP-D004) and related Department of Energy nuclear-site records so researchers can inspect the primary evidence without speculation.',
    criteriaLabel: 'Living Case File · DOE & DOW Nuclear-Site Records',
    searchHint: 'green fireballs, sandia base ufo, los alamos 1949, DOW-UAP-D017, DOE-UAP-D004',
  },
  {
    slug: 'fbi-ufo-files',
    title: 'FBI UFO Files',
    shortTitle: 'FBI Files',
    description: 'FBI case files, sensor imagery, physical evidence records, and 65-HS1 / 62-HQ-83894 source pages related to UAP investigations.',
    answer: 'The FBI UFO Files topic collects declassified records attributed to the Federal Bureau of Investigation, including the 65-HS1-834228961 / 62-HQ-83894 file series. These records are useful for tracing case-file language, evidence handling, and investigative metadata inside the broader PURSUE archive.',
    criteriaLabel: 'Agency is FBI',
    searchHint: 'FBI, 65-HS1, 62-HQ-83894, photo evidence',
  },
  {
    slug: 'nasa-apollo-ufo-material',
    title: 'NASA Apollo UFO Material',
    shortTitle: 'NASA Apollo',
    description: 'NASA Apollo 12 and Apollo 17 UFO files, transcripts, crew debriefings, and lunar visual media connected to anomalous-observation searches.',
    answer: 'The NASA Apollo UFO Material topic groups the Apollo 12 transcript and lunar image files, Apollo 17 transcript and VM6 visual media, and Apollo 11 and Apollo 17 crew debriefings in one place. It is designed for readers searching Apollo 12 UFO files, Apollo 12 transcript records, or Apollo 17 UAP material who need a quick path from a claim to the relevant primary records.',
    criteriaLabel: 'NASA records and Apollo-related material',
    searchHint: 'Apollo 12 UFO, Apollo 12 transcript, Apollo 17 UAP',
  },
  {
    slug: 'pentagon-uap-videos',
    title: 'Pentagon UAP Videos',
    shortTitle: 'UAP Videos',
    description: 'Military UAP video records, including PR46, PR28, and related Department of War mission reports.',
    answer: 'The Pentagon UAP Videos topic focuses on video-bearing records and Department of War UAP reports in the PURSUE archive, including records such as DOW-UAP-PR46 and DOW-UAP-PR28. The topic helps researchers separate visual evidence, mission reports, and supporting file metadata before citing a specific record.',
    criteriaLabel: 'Video files or Department of War UAP records',
    searchHint: 'PR46, PR28, UAP video, Department of War',
  },
  {
    slug: 'historical-flying-disc-records',
    title: 'Historical Flying Disc Records',
    shortTitle: 'Historical Records',
    description: 'Older National Archives and historical records, including flying-disc era material from the 1940s through early space age.',
    answer: 'The Historical Flying Disc Records topic highlights older UAP-related material in the archive, including National Archives records and references to flying-disc investigations. It is intended for historical research where the year, source agency, and original document title matter more than modern terminology.',
    criteriaLabel: 'Historical records from 1963 or earlier, plus flying-disc references',
    searchHint: 'flying discs, National Archives, 1949',
  },
];

export function getTopicBySlug(slug: string): ArchiveTopic | undefined {
  return archiveTopics.find(topic => topic.slug === slug);
}
