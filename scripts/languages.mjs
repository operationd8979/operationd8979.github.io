const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** `date` is `{ year, month, day }` as numbers. */
export const LANGUAGES = {
	vi: {
		name: 'Tiếng Việt',
		policy: 'Chính sách quyền riêng tư',
		choice: 'Chính sách quyền riêng tư (Tiếng Việt)',
		meta: (date, developer) => `Cập nhật lần cuối: ${date.day} tháng ${date.month} năm ${date.year} · Nhà phát triển: ${developer}`,
	},
	en: {
		name: 'English',
		policy: 'Privacy Policy',
		choice: 'Privacy Policy (English)',
		meta: (date, developer) => `Last updated: ${date.day} ${MONTHS[date.month - 1]} ${date.year} · Developer: ${developer}`,
	},
	ja: {
		name: '日本語',
		policy: 'プライバシーポリシー',
		choice: 'プライバシーポリシー(日本語)',
		meta: (date, developer) => `最終更新日: ${date.year}年${date.month}月${date.day}日 · 開発者: ${developer}`,
	},
};
