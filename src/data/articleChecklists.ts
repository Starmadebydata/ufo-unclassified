export interface ArticleChecklist {
  title: string;
  description: string;
  items: [string, string, string];
}

// Each guide gets its own review protocol. These prompts organize reading; they do not
// infer an object's origin, a witness's credibility, or the authenticity of a record.
export const articleChecklists: Record<string, ArticleChecklist> = {
  'apollo-12-lunar-anomaly-field-guide': {
    title: 'Apollo frame comparison log',
    description: 'Compare visual media with the mission phase before naming an anomaly.',
    items: [
      'Record the VM frame number and read the whole frame before zooming.',
      'Compare the sky, lunar surface, shadows, and frame edges as separate regions.',
      'Match the observation to the Apollo transcript or crew debriefing for the same mission phase.',
    ],
  },
  'cia-robertson-panel-1953-ufo-report': {
    title: 'Robertson Panel source check',
    description: 'Keep the panel’s remit, evidence selection, and later interpretation separate.',
    items: [
      'Identify which passage comes from the 1953 panel record and which comes from later commentary.',
      'List the cases and classes of material the panel actually reviewed.',
      'Distinguish a communication or policy recommendation from a scientific finding about origin.',
    ],
  },
  'cia-sary-shagan-green-object-release-02-analysis': {
    title: 'Sary Shagan report cross-check',
    description: 'Test the translated intelligence narrative against time, place, and sourcing.',
    items: [
      'Locate the Sary Shagan site and the report’s observation date before interpreting motion.',
      'Mark whether each detail is direct observation, relayed reporting, or CIA assessment.',
      'Check that the green-object description has not been merged with a different Soviet-case file.',
    ],
  },
  'colorado-springs-uap-low-confidence-analysis': {
    title: 'Confidence-language check',
    description: 'Preserve the assessment’s uncertainty when summarizing Colorado Springs.',
    items: [
      'Quote the confidence qualifier together with the proposed natural-phenomenon explanation.',
      'Separate the observed report details from the analysts’ hypothesis.',
      'Note what additional evidence would be needed to raise or lower confidence.',
    ],
  },
  'disclosure-forum-2026-what-actually-moved': {
    title: 'Hearing claim ledger',
    description: 'Separate a statement made at the forum from evidence entered into the public record.',
    items: [
      'Record the speaker, date, and exact wording of the claim being cited.',
      'Mark whether the claim is testimony, a policy commitment, or a released document.',
      'Check for a new primary record rather than treating repeated testimony as corroboration.',
    ],
  },
  'dow-nda-waiver-pursue-whistleblower-pipeline': {
    title: 'Waiver boundary check',
    description: 'Read the legal release narrowly before describing what a whistleblower may disclose.',
    items: [
      'Confirm that the cited provision concerns civil or administrative contract penalties.',
      'Check the covered employer, recipient, and authorized disclosure channel.',
      'Keep criminal law and public-media disclosure outside the waiver’s stated scope unless another source says otherwise.',
    ],
  },
  'eight-months-of-pursue-394-uap-records-data-report': {
    title: 'Before you cite a PURSUE count',
    description: 'Make a release, record, and file count reproducible from the dataset.',
    items: [
      'State whether the denominator is 394 records, 432 files, or one release batch.',
      'Check whether a media count means records containing a format or the number of files.',
      'Reproduce the figure in Archive Statistics or the open CSV and include the dataset version.',
    ],
  },
  'fbi-flying-disc-files-investigation': {
    title: 'FBI serial-context check',
    description: 'Read a flying-disc serial inside its case-file sequence.',
    items: [
      'Record the FBI file number, section or serial, and page position.',
      'Identify whether the page is a witness account, routed correspondence, or an FBI conclusion.',
      'Read neighboring serials before treating an isolated allegation as the Bureau’s finding.',
    ],
  },
  'fbi-physical-evidence-photo-lab': {
    title: 'Physical-evidence photo log',
    description: 'Describe what repeats across the Series B set before interpreting the material.',
    items: [
      'Write a neutral description of texture, edges, color, lighting, and visible scale references.',
      'Check whether the feature persists under another angle or exposure in the sequence.',
      'Pair the photograph with its FBI case-file context; do not infer composition from appearance alone.',
    ],
  },
  'foo-fighters-wwii-415th-night-fighter-squadron': {
    title: 'Foo-fighters chronology check',
    description: 'Keep wartime observations, later recollections, and modern labels in order.',
    items: [
      'Record the mission date, unit, and theater for the account you are using.',
      'Distinguish a contemporary report from a memoir or postwar retelling.',
      'Avoid applying a later UFO interpretation as though it appeared in the original crew report.',
    ],
  },
  'gemini-4-james-mcdivitt-1965-ufo-sighting-nasa-debriefings': {
    title: 'Gemini 4 account comparison',
    description: 'Compare the sighting narrative with what the mission imagery actually shows.',
    items: [
      'Locate McDivitt’s description in the transcript or debriefing rather than a secondary summary.',
      'Record which frames were exposed, available, and associated with the reported observation.',
      'Keep the astronaut’s description separate from later identifications proposed by other writers.',
    ],
  },
  'harare-airport-uap-cia-high-alert-analysis': {
    title: 'Harare report provenance check',
    description: 'Trace the airport account through the intelligence reporting chain.',
    items: [
      'Confirm the observation location and distinguish it from the CIA office that circulated the report.',
      'Mark direct airport observations separately from relayed or press-derived details.',
      'Do not turn an alert or routing priority into an official assessment of an exotic object.',
    ],
  },
  'how-to-verify-viral-uap-claims-pursue-files': {
    title: 'Fifteen-minute source-control pass',
    description: 'Run the five fields that viral posts most often detach from a file.',
    items: [
      'Match the agency record ID and release tranche in the document database.',
      'Label the artifact as a scan, photograph, public-rendition video, or witness rendering.',
      'Copy the official caveat and list the missing telemetry, pages, or companion records beside your citation.',
    ],
  },
  'lake-huron-uap-video-release-02-analysis': {
    title: 'Clip or complete case file?',
    description: 'Inventory what the Lake Huron clip cannot establish by itself.',
    items: [
      'Link the public video to DOW-UAP-PR071 and the known February 12, 2023 engagement.',
      'Check whether native telemetry, radar history, pilot accounts, and the full engagement sequence are public.',
      'Keep object identity, threat assessment, and recovery outcome open where the released packet is silent.',
    ],
  },
  'military-uap-videos-pentagon-released': {
    title: 'Military video provenance pass',
    description: 'Use the record ID and public-rendition boundary before sharing a clip.',
    items: [
      'Confirm the PR or DOD asset identifier and its PURSUE release.',
      'Check date, region, and sensor description against the indexed record rather than the social caption.',
      'Label the MP4 as a public rendition and note the absence of synchronized native telemetry.',
    ],
  },
  'nasa-apollo-ufo-photos-declassified': {
    title: 'NASA image provenance pass',
    description: 'Keep mission photography, transcript evidence, and selection context connected.',
    items: [
      'Identify the NASA mission, VM or document number, and original frame.',
      'Check the adjacent transcript or debriefing for the same event and mission phase.',
      'Rule out frame-edge, exposure, film-grain, and scanning explanations before describing an object.',
    ],
  },
  'northeastern-red-orb-release-03-analysis': {
    title: 'Red-orb observation check',
    description: 'Separate what the released clip shows from assumptions about movement or color.',
    items: [
      'Verify the PR record, reported region, and release before comparing the clip.',
      'Describe apparent color and motion without inferring distance, size, or propulsion.',
      'Look for sensor-state or contextual records needed to test the visual interpretation.',
    ],
  },
  'odni-orange-orb-narrative-release-02-analysis': {
    title: 'Narrative evidence check',
    description: 'Treat the ODNI account as testimony with provenance, not as sensor telemetry.',
    items: [
      'Identify who is reporting the orange-orb observation and their relationship to the event.',
      'Separate firsthand observations from information supplied by others.',
      'Look for independent sensor or documentary corroboration before strengthening the claim.',
    ],
  },
  'orbs-launching-orbs-western-us-event': {
    title: 'Multi-object sequence check',
    description: 'Reconstruct the claimed sequence before interpreting one object as launching another.',
    items: [
      'Order the relevant frames or timestamps and note gaps between them.',
      'Test whether continuity between bright points is established or assumed.',
      'Compare the account with the Western U.S. analysis and available sensor context.',
    ],
  },
  'papua-new-guinea-ufo-father-gill-1985-dos-cable': {
    title: 'Cable completeness check',
    description: 'Keep the 1959 event, later cable, and missing pages distinct.',
    items: [
      'Distinguish the original Father Gill account from the 1985 State Department follow-up.',
      'Record the cable identifier and any page numbering that indicates an incomplete scan.',
      'Do not treat a request for information as confirmation that the earlier report was resolved.',
    ],
  },
  'persian-gulf-2020-uap-cluster': {
    title: 'Formation-record comparison',
    description: 'Compare the Persian Gulf records without assuming every light is one correlated group.',
    items: [
      'Match each clip to its PR identifier, date, and reported water or coastal region.',
      'Check whether apparent formation and motion persist across the available sequence.',
      'List the range, sensor, and tracking information needed to test a multi-object interpretation.',
    ],
  },
  'project-blue-book-special-report-14-battelle-statistics': {
    title: 'Blue Book statistics audit',
    description: 'Carry the Battelle categories and denominator into every percentage you cite.',
    items: [
      'Identify whether a percentage concerns all reports, evaluated cases, or a quality subset.',
      'Keep “unknown” separate from evidence of non-human origin.',
      'Check the table, category definition, and historical study limitations before comparing modern statistics.',
    ],
  },
  'sandia-green-fireballs-release-02-analysis': {
    title: 'Green-fireball source trail',
    description: 'Trace observations and official concern without turning them into an origin finding.',
    items: [
      'Record the Sandia-related document ID, observation date, and reporting channel.',
      'Separate witness descriptions from instrumental observations and later analysis.',
      'Check companion Los Alamos or Air Force records before describing an official explanation.',
    ],
  },
  'syrian-uap-instant-acceleration-release-02-analysis': {
    title: 'Apparent-acceleration check',
    description: 'Test the visual moment against the full clip and missing sensor geometry.',
    items: [
      'Verify DOW-UAP-PR051 and view the moments before and after the apparent acceleration.',
      'Check whether range, camera motion, tracking changes, or frame timing could affect the impression.',
      'Avoid calculating speed or g-force without synchronized range and telemetry.',
    ],
  },
  'uap-science-advisory-council-what-15-scientists-can-change': {
    title: 'Scientific-remit check',
    description: 'Separate a research proposal or advisory role from a completed scientific result.',
    items: [
      'Identify the council member’s expertise and the source for their stated role.',
      'Mark whether the claim concerns data access, study design, future review, or published findings.',
      'Check what measurements and reproducible outputs the proposed work would actually produce.',
    ],
  },
  'war-gov-release-02-evidence-discipline': {
    title: 'Release 02 evidence-boundary pass',
    description: 'Apply the same provenance rules to visually compelling and documentary files.',
    items: [
      'Identify the release and official source before relying on a thumbnail or headline.',
      'Label video, witness narrative, historical document, and analysis as different evidence classes.',
      'Write down what the public packet does not contain before drawing a conclusion.',
    ],
  },
  'war-gov-ufo-complete-guide': {
    title: 'PURSUE research setup',
    description: 'Start with a narrow, reproducible route through the complete archive.',
    items: [
      'Choose a record ID, agency, release, or event year rather than a broad viral phrase.',
      'Open the indexed record and its government source, then note the artifact format.',
      'Save a direct record link and the relevant caveat so another reader can repeat your route.',
    ],
  },
  'war-gov-ufo-release-02-analysis': {
    title: 'Release 02 batch audit',
    description: 'Separate the second tranche’s new records from the cumulative portal.',
    items: [
      'Confirm the May 22, 2026 batch and count only its newly indexed records.',
      'Classify the item you are citing as video, document, audio, or narrative evidence.',
      'Carry the case-specific caveat and source link into your summary.',
    ],
  },
  'war-gov-ufo-release-03-analysis': {
    title: 'Release 03 mixed-evidence audit',
    description: 'Keep historical studies, modern analysis, and witness renderings distinct.',
    items: [
      'Confirm that the record belongs to the June 12, 2026 tranche.',
      'Identify whether it is a CIA study, AARO analysis, military video, or FBI rendering.',
      'Do not use an unresolved percentage or rendering as direct evidence of origin.',
    ],
  },
  'war-gov-ufo-release-04-first-look': {
    title: 'Release 04 first-look check',
    description: 'Verify DVIDS assets and early historical records against their own metadata.',
    items: [
      'Match DOD or DVIDS media identifiers to the July 10, 2026 release.',
      'Keep event year separate from upload, publication, and declassification dates.',
      'Check the original NASA or Air Force context before interpreting a visual or historical file.',
    ],
  },
  'war-gov-ufo-release-06-first-look': {
    title: 'Release 06 source-mix check',
    description: 'Navigate a batch that combines film, audio, contractor papers, and local reports.',
    items: [
      'Confirm the September 18, 2026 release and the record’s source agency.',
      'Distinguish the Tremonton film, Ruppelt audio, AAWSAP paper, and Colorado case formats.',
      'Check whether a contractor paper documents research, an observation, or a verified physical result.',
    ],
  },
  'war-gov-ufo-release-07-first-look': {
    title: 'Release 07 document check',
    description: 'Read the PDF-only batch without borrowing certainty from earlier video releases.',
    items: [
      'Confirm the October 23, 2026 release and exact D-series record ID.',
      'Distinguish an AARO memorandum, BAASS investigation, and FBI interview form.',
      'Quote the conclusion with its stated scope, uncertainty, and missing context.',
    ],
  },
  'war-gov-ufo-release-08-first-look': {
    title: 'Release 08 claim-to-file check',
    description: 'Connect the headline records to what their pages actually establish.',
    items: [
      'Verify the November 20, 2026 tranche and whether the record is one of its 43 entries.',
      'For D165, preserve the conditional single-track assumption behind any speed calculation.',
      'For Reid’s SAP correspondence, read the request and DIA’s rejection as separate records.',
    ],
  },
  'war-gov-ufo-release-09-first-look': {
    title: 'Release 09 provenance & era check',
    description: 'Keep 1952 Air Force reports, modern FAA/Navy aviation logs, and informal NARA emails distinct.',
    items: [
      'Verify the December 11, 2026 tranche and confirm which of the 81 records (67 DOW, 12 FAA, 2 NARA) supports the claim.',
      'For FAA SkyWatch and Navy Warning Area 72 reports, note whether ATC or military radar corroborated the aircrew visual report.',
      'For NARA-UAP-D001 and D002, preserve the National Archives caveat that informal emails preserved in a presidential library are not official government findings.',
    ],
  },
  'western-us-orbs-release-03-analysis': {
    title: 'Western orb-analysis check',
    description: 'Preserve the difference between an unresolved residual and an origin assessment.',
    items: [
      'Match the event and its rendering or analysis to the correct Release 03 record.',
      'Record the explained and unresolved proportions with their stated denominator.',
      'Check whether the unresolved cases lack data rather than assuming they demonstrate extraordinary craft.',
    ],
  },
};

export function getArticleChecklist(slug: string): ArticleChecklist {
  const checklist = articleChecklists[slug];
  if (!checklist) throw new Error(`Missing article checklist for ${slug}`);
  return checklist;
}
