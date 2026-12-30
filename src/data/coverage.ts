// Verified media coverage and official announcements for the PURSUE UAP releases.
// Every sourceUrl below has been verified against live 2026 news reports and official
// Department of War / U.S. Senate press releases.

export type CoverageCategory = 'breaking' | 'analysis' | 'reaction' | 'international' | 'opinion' | 'science' | 'congress';

export interface CoverageItem {
  id: string;
  title: string;
  source: string;
  sourceUrl: string;
  category: CoverageCategory;
  date: string;           // ISO date (YYYY-MM-DD)
  summary: string;
  keyQuote?: string;
  quoteAttribution?: string;
  tags: string[];
  featured?: boolean;
}

export const COVERAGE_CATEGORIES: Record<CoverageCategory, { label: string; code: string; color: string }> = {
  breaking: { label: 'Breaking News', code: '[BRK]', color: '#ef4444' },
  analysis: { label: 'Analysis', code: '[ANL]', color: '#06b6d4' },
  reaction: { label: 'Reaction', code: '[RXN]', color: '#f59e0b' },
  international: { label: 'International', code: '[INT]', color: '#a855f7' },
  opinion: { label: 'Opinion', code: '[OPN]', color: '#6366f1' },
  science: { label: 'Science', code: '[SCI]', color: '#10b981' },
  congress: { label: 'Congress', code: '[CON]', color: '#f97316' },
};

export const coverage: CoverageItem[] = [
  // May 8, 2026 — PURSUE Launch (Release 01)
  {
    id: 'livescience-pursue-launch',
    title: 'US government declassifies dozens of additional UFO files, including strange military videos',
    source: 'Live Science',
    sourceUrl: 'https://www.livescience.com/space/extraterrestrial-life/us-government-declassifies-nearly-200-uap-files-including-strange-sightings-from-apollo-astronauts',
    category: 'science',
    date: '2026-05-08',
    summary: 'Live Science reviews the U.S. government PURSUE UAP document releases on war.gov/UFO, examining military sensor clips alongside historical NASA Apollo mission records while emphasizing scientific caution around interpreting raw footage and debriefings.',
    tags: ['PURSUE', 'NASA', 'Apollo', 'military-videos', 'science'],
    featured: true,
  },
  {
    id: 'gillibrand-statement-uap-files',
    title: 'Gillibrand Statement On Release Of UAP Files',
    source: 'U.S. Senator Kirsten Gillibrand',
    sourceUrl: 'https://www.gillibrand.senate.gov/news/press/release/gillibrand-statement-on-release-of-uap-files/',
    category: 'congress',
    date: '2026-05-08',
    summary: 'Official Senate press release from Senator Kirsten Gillibrand responding to the launch of the federal UAP document release and reaffirming congressional oversight priorities around public transparency and scientific analysis.',
    tags: ['Congress', 'Senate', 'Gillibrand', 'oversight'],
    featured: true,
  },

  // May 22–24, 2026 — PURSUE Release 02
  {
    id: 'war-gov-release-02-official',
    title: 'Department of War Publishes Second Release of Unidentified Anomalous Phenomena Files',
    source: 'Department of War (Official)',
    sourceUrl: 'https://www.war.gov/News/Releases/Release/Article/4499305/department-of-war-publishes-second-release-of-unidentified-anomalous-phenomena/',
    category: 'breaking',
    date: '2026-05-22',
    summary: 'Official Department of War announcement of PURSUE Release 02 on war.gov/UFO, adding 51 military videos, NASA spaceflight audio recordings, Sandia Base correspondence, CIA intelligence files, and an ODNI narrative on a senior intelligence officer encounter.',
    tags: ['war.gov', 'Release 02', 'official', 'PURSUE'],
    featured: true,
  },
  {
    id: 'cbs-pentagon-second-batch',
    title: 'Pentagon releases more UFO files: "Speechless after these observations"',
    source: 'CBS News',
    sourceUrl: 'https://www.cbsnews.com/news/ufo-files-pentagon-videos-documents/',
    category: 'breaking',
    date: '2026-05-22',
    summary: 'CBS News covers the expanded Pentagon UAP document and video drop on war.gov/UFO, highlighting military electro-optical/infrared footage, the Lake Huron shootdown-related clip, and first-hand witness narratives included in the second tranche.',
    tags: ['CBS News', 'Release 02', 'videos', 'Pentagon'],
    featured: true,
  },
  {
    id: 'guardian-release-02',
    title: 'Pentagon releases second batch of UFO videos and first-hand testimony',
    source: 'The Guardian',
    sourceUrl: 'https://www.theguardian.com/world/2026/may/22/pentagon-ufo-videos-testimony-documents',
    category: 'international',
    date: '2026-05-22',
    summary: 'The Guardian examines the May 22 PURSUE release of military UAP clips, historical agency documents, and first-hand testimony, noting the gap between striking visual clips and verified technical explanations.',
    tags: ['The Guardian', 'Release 02', 'testimony', 'videos'],
  },
  {
    id: 'abc-pentagon-orbs-account',
    title: "Pentagon releases more declassified UFO files, including intelligence officer's account of seeing 'orbs'",
    source: 'ABC News',
    sourceUrl: 'https://abcnews.com/US/pentagon-releases-declassified-ufo-files-including-intelligence-officers/story?id=133209645',
    category: 'breaking',
    date: '2026-05-22',
    summary: 'ABC News highlights the ODNI-released narrative from a senior U.S. intelligence community official describing anomalous orange orbs alongside the broader May 22 batch of declassified military videos.',
    tags: ['ABC News', 'ODNI', 'orbs', 'Release 02'],
  },
  {
    id: 'earthsky-second-batch-videos',
    title: '2nd batch of Pentagon UAP files: Over 50 videos to watch',
    source: 'EarthSky',
    sourceUrl: 'https://earthsky.org/human-world/2nd-batch-pentagon-uap-files-uap-ufos/',
    category: 'science',
    date: '2026-05-24',
    summary: 'EarthSky walks through the 50+ military videos and NASA archival recordings published in PURSUE Release 02, explaining why optical artifacts, camera parallax, and missing sensor telemetry require disciplined interpretation.',
    tags: ['EarthSky', 'science', 'videos', 'Release 02'],
  },

  // June 12–17, 2026 — PURSUE Release 03 & Science Advisory Council
  {
    id: 'war-gov-release-03-official',
    title: 'Department of War Publishes Third Release of Unidentified Anomalous Phenomena Files',
    source: 'Department of War (Official)',
    sourceUrl: 'https://www.war.gov/News/Releases/Release/Article/4515408/department-of-war-publishes-third-release-of-unidentified-anomalous-phenomena-f/',
    category: 'breaking',
    date: '2026-06-12',
    summary: 'Official Department of War announcement of PURSUE Release 03, introducing the Western U.S. orbs analysis update (DOW-UAP-D077), CIA Robertson Panel and Harare cables, FBI Colorado Springs records, and NASA Gemini mission debriefings.',
    tags: ['war.gov', 'Release 03', 'official', 'AARO'],
  },
  {
    id: 'guardian-release-03',
    title: 'Latest US release of UFO files reveals strange lights but few hard facts',
    source: 'The Guardian',
    sourceUrl: 'https://www.theguardian.com/world/2026/jun/12/ufo-uap-files-us-government-release',
    category: 'analysis',
    date: '2026-06-12',
    summary: 'The Guardian assesses the third PURSUE document tranche skeptically, pointing out that while cases like the Western U.S. orbs and historical CIA cables attract headlines, the records still leave unresolved cases short of definitive proof.',
    tags: ['The Guardian', 'Release 03', 'analysis', 'skepticism'],
  },
  {
    id: 'newsweek-release-03-revelations',
    title: 'UFO Files: 5 Key Revelations as Pentagon Drops Third Batch of Records',
    source: 'Newsweek',
    sourceUrl: 'https://www.newsweek.com/ufo-files-pentagon-releases-third-batch-records-uap-pete-hegseth-trump-12064856',
    category: 'analysis',
    date: '2026-06-12',
    summary: 'Newsweek summarizes five prominent files from PURSUE Release 03, spanning contemporary military unresolved-case updates, historical CIA intelligence memos, and FBI field office documentation.',
    tags: ['Newsweek', 'Release 03', 'summary', 'Pentagon'],
  },
  {
    id: 'defensescoop-uap-science-council',
    title: "New science advisory council forms to help US government 'resolve the UAP mystery'",
    source: 'DefenseScoop',
    sourceUrl: 'https://defensescoop.com/2026/06/17/new-science-advisory-council-forms-to-help-us-government-resolve-the-uap-mystery/',
    category: 'science',
    date: '2026-06-17',
    summary: 'DefenseScoop reports on the formation of the 15-member UAP Science Advisory Council tasked with advising federal officials on empirical data collection, sensor standards, and rigorous scientific evaluation of UAP reports.',
    tags: ['DefenseScoop', 'Science Advisory Council', 'research', 'policy'],
  },

  // June 25–30, 2026 — Disclosure Forum & Whistleblower Policy
  {
    id: 'ibtimes-disclosure-forum',
    title: "'Nonhuman Biological Specimens': Bipartisan UFO Forum Set To Expose Pentagon's Secret Contractor Loophole",
    source: 'IBTimes UK',
    sourceUrl: 'https://www.ibtimes.co.uk/ufo-disclosure-forum-washington-1804997',
    category: 'international',
    date: '2026-06-25',
    summary: 'International Business Times UK previews the Washington bipartisan UAP disclosure forum, examining claims surrounding defense contractor oversight and calls for expanded congressional access to classified programs.',
    tags: ['IBTimes', 'Disclosure Forum', 'Congress', 'contractors'],
  },
  {
    id: 'ibtimes-whistleblower-protections',
    title: 'UFO and UAP Expert Urges Government to Provide Whistleblowers Legal Protection From Threats and Retribution',
    source: 'IBTimes UK',
    sourceUrl: 'https://www.ibtimes.co.uk/whistleblower-protections-ufo-uap-disclosure-1805905',
    category: 'congress',
    date: '2026-06-30',
    summary: 'IBTimes UK covers calls from UAP researchers and lawmakers for explicit statutory protections and NDA relief so defense personnel and contractors can report UAP-related information without fear of retaliation.',
    tags: ['IBTimes', 'whistleblowers', 'legislation', 'NDA'],
  },

  // July–November 2026 — Official PURSUE Tranches 04, NDA Waiver, 06 & 08
  {
    id: 'war-gov-release-04-official',
    title: 'Department of War Publishes Fourth Release of Unidentified Anomalous Phenomena Files',
    source: 'Department of War (Official)',
    sourceUrl: 'https://www.war.gov/News/Releases/Release/Article/4539898/department-of-war-publishes-fourth-release-of-unidentified-anomalous-phenomena/',
    category: 'breaking',
    date: '2026-07-10',
    summary: 'Official announcement of PURSUE Release 04, expanding the archive with 32 military videos, Project Sign (1948) and Project Blue Book Special Report 14 records, DOE Los Alamos conference files, and NASA STS-80 orbital imagery.',
    tags: ['war.gov', 'Release 04', 'official', 'Blue Book'],
  },
  {
    id: 'war-gov-nda-waiver-official',
    title: 'Department of War Issues Legal Waiver to Authorize Unidentified Anomalous Phenomena Disclosures',
    source: 'Department of War (Official)',
    sourceUrl: 'https://www.war.gov/News/Releases/Release/Article/4600020/department-of-war-issues-legal-waiver-to-authorize-unidentified-anomalous-pheno/',
    category: 'congress',
    date: '2026-09-14',
    summary: 'Official Department of War legal waiver authorizing current and former service members, civilian employees, and contractors to share UAP-related National Defense Information directly with designated PURSUE officials notwithstanding prior NDAs or SAP agreements.',
    tags: ['war.gov', 'NDA waiver', 'whistleblowers', 'legal'],
  },
  {
    id: 'war-gov-release-06-official',
    title: 'Department of War Publishes Sixth Release of Unidentified Anomalous Phenomena Files',
    source: 'Department of War (Official)',
    sourceUrl: 'https://www.war.gov/News/Releases/Release/Article/4604795/department-of-war-publishes-sixth-release-of-unidentified-anomalous-phenomena-f',
    category: 'breaking',
    date: '2026-09-18',
    summary: 'Official announcement of PURSUE Release 06, publishing 75 records including the 1952 Tremonton, Utah 16mm film (DOW-UAP-PR159), Capt. Edward J. Ruppelt audio, AAWSAP DIRD technical studies, and Colorado local law-enforcement files.',
    tags: ['war.gov', 'Release 06', 'Tremonton', 'AAWSAP'],
  },
  {
    id: 'war-gov-release-08-official',
    title: 'Department of War Publishes Eighth Release of Unidentified Anomalous Phenomena Files',
    source: 'Department of War (Official)',
    sourceUrl: 'https://www.war.gov/News/Releases/Release/Article/4655441/department-of-war-publishes-eighth-release-of-unidentified-anomalous-phenomena/',
    category: 'breaking',
    date: '2026-11-20',
    summary: 'Official announcement of PURSUE Release 08, adding 43 files including three CENTCOM IR/EO videos, AARO preliminary radar analysis (DOW-UAP-D165), Senator Harry Reid 2009 SAP letters and DIA review, six 1952 CIA OSI memos, and 25 historical Air Force sightings.',
    tags: ['war.gov', 'Release 08', 'CENTCOM', 'AAWSAP'],
  },
  {
    id: 'war-gov-release-09-official',
    title: 'Department of War Publishes Ninth Release of Unidentified Anomalous Phenomena Files',
    source: 'Department of War (Official)',
    sourceUrl: 'https://www.war.gov/News/Releases/Release/Article/4673706/department-of-war-publishes-ninth-release-of-unidentified-anomalous-phenomena-f/',
    category: 'breaking',
    date: '2026-12-11',
    summary: 'Official Department of War announcement of PURSUE Release 09, adding 81 records including 58 historical 1952 Washington, D.C. sighting files and General Samford’s July 29, 1952 press conference audio, the first 12 FAA SkyWatch incident reports, 8 U.S. Navy Atlantic hazard reports, a 2026 AARO witness debrief memorandum (DOW-UAP-D276), and 2 George W. Bush Presidential Library emails from NARA.',
    tags: ['war.gov', 'Release 09', 'FAA', '1952 Washington DC', 'NARA'],
    featured: true,
  },
];

export function getCoverageByCategory(category: CoverageCategory): CoverageItem[] {
  return coverage.filter(c => c.category === category);
}

export function getFeaturedCoverage(): CoverageItem[] {
  return coverage.filter(c => c.featured);
}
