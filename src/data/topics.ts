export interface ArchiveTopic {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  answer: string;
  criteriaLabel: string;
  searchHint: string;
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
