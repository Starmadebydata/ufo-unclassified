import type { CultureRecord } from './culture';
import type { ArticleChecklist } from './articleChecklists';

export function getCultureChecklist(item: CultureRecord, relatedRecordTitle?: string): ArticleChecklist {
  const related = relatedRecordTitle || 'the independent reference listed on this page';

  if (item.category === 'film' || item.category === 'series') {
    return {
      title: `Separate the story of ${item.title} from the record`,
      description: `A viewing aid for this ${item.year} ${item.format.toLowerCase()}, not a fact-check score.`,
      items: [
        `Note the scene, episode, or recurring image in ${item.title} that shapes its portrayal of UFOs.`,
        `Keep fictional events and characters separate from the historical ${item.region} context presented on this page.`,
        `Compare its treatment of ${item.tags[0] || 'contact'} with ${related}.`,
      ],
    };
  }

  if (item.category === 'documentary') {
    return {
      title: `Check the claims inside ${item.title}`,
      description: 'Separate documentary storytelling from the evidence available outside the edit.',
      items: [
        `List the people and primary claims that ${item.title} asks viewers to trust.`,
        'Mark which claims depend on witness memory and which are supported by a contemporaneous document or image.',
        `Check the strongest claim against ${related}, then read this profile’s evidence boundary.`,
      ],
    };
  }

  if (item.category === 'public-hearing') {
    return {
      title: `Build a testimony ledger for ${item.title}`,
      description: 'Track what was said, who said it, and what was entered into evidence.',
      items: [
        `Record the speaker, hearing date, and exact claim being cited from ${item.title}.`,
        'Distinguish sworn testimony, questions from officials, and exhibits or documents.',
        `Check for independent support in ${related}; repetition alone is not corroboration.`,
      ],
    };
  }

  if (item.category === 'official-report') {
    return {
      title: `Read the boundaries of ${item.title}`,
      description: 'Keep the report’s remit, language, and public attachments together.',
      items: [
        `Confirm the publishing body, reporting period, and stated remit of ${item.title}.`,
        'Copy any confidence or uncertainty qualifier together with the conclusion it limits.',
        `Check whether ${related} supplies primary evidence or only another level of summary.`,
      ],
    };
  }

  if (item.category === 'case-file') {
    return {
      title: `Trace the source chain for ${item.title}`,
      description: 'Move from the case narrative back to a dated, identifiable record.',
      items: [
        `Separate the reported event date from the ${item.year} publication, release, or retelling date.`,
        'Identify whether the account is direct testimony, an official record, or later reporting.',
        `Open ${related} and note the pages, telemetry, or companion records still missing.`,
      ],
    };
  }

  return {
    title: `Check the reporting around ${item.title}`,
    description: 'Separate event chronology, attribution, and independent corroboration.',
    items: [
      `Record when the reported event happened and when ${item.title} was published or broadcast.`,
      'Attribute each important claim to a named witness, official, document, or unnamed source.',
      `Compare the report with ${related} before treating early coverage as a settled explanation.`,
    ],
  };
}
