import type { Language } from '../i18n';

export const getResumeDownload = (language: Language) => {
  const filename = `Kevin-Aguilar-CV-${language}.pdf`;
  return { href: `${import.meta.env.BASE_URL}cv/${filename}`, download: filename };
};
