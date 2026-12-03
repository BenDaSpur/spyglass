export const epochToIso8601 = (epoch: number | string) => {
	const epochNumber = typeof epoch === 'string' ? parseInt(epoch) : epoch;
	return new Date(epochNumber * 1000).toISOString();
};

/** Last day data was ingested into this project — never search past this date. */
export const DATA_END_DATE = '2025-11-30';

const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;

export const dataEndDate = () => new Date(`${DATA_END_DATE}T23:59:59.999Z`);

export const isCompleteDateInput = (value: string) => DATE_ONLY.test(value);

/** Expand a date-only YYYY-MM-DD value to that day's UTC end so range queries include the full day. */
export const toInclusiveDateTo = (value: string | number | Date) => {
	if (typeof value === 'string' && DATE_ONLY.test(value)) {
		return `${value}T23:59:59.999Z`;
	}
	return value;
};

/** Clamp a date/ISO string so it never exceeds the project data cutoff. */
export const clampToDataEnd = (value: string | number | Date) => {
	const date = new Date(toInclusiveDateTo(value));
	if (Number.isNaN(date.getTime())) {
		return dataEndDate().toISOString();
	}
	const end = dataEndDate();
	return (date > end ? end : date).toISOString();
};

export const toDateInputValue = (value: string | number | Date) =>
	clampToDataEnd(value).split('T')[0];
export const defaultSubreddits = [
	'adviceanimals',
	'announcements',
	'Art',
	'AskReddit',
	'askscience',
	'aww',
	'beamazed',
	'blog',
	'books',
	'creepy',
	'damnthatsinteresting',
	'dataisbeautiful',
	'DIY',
	'Documentaries',
	'EarthPorn',
	'explainlikeimfive',
	'facepalm',
	'food',
	'funny',
	'Futurology',
	'gadgets',
	'games',
	'gaming',
	'GetMotivated',
	'gifs',
	'history',
	'IAmA',
	'interestingasfuck',
	'InternetIsBeautiful',
	'Jokes',
	'LifeProTips',
	'listentothis',
	'MadeMeSmile',
	'mildlyinfuriating',
	'mildlyinteresting',
	'movies',
	'Music',
	'news',
	'nosleep',
	'nottheonion',
	'OldSchoolCool',
	'personalfinance',
	'philosophy',
	'photoshopbattles',
	'pics',
	'politics',
	'science',
	'Showerthoughts',
	'space',
	'sports',
	'technology',
	'television',
	'tifu',
	'todayilearned',
	'TwoXChromosomes',
	'unexpected',
	'UpliftingNews',
	'videos',
	'worldnews',
	'wtf',
	'WritingPrompts'
];
