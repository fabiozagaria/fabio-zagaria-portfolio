import type { PortfolioLanguage } from '../core/language.service';

/** Data dei contenuti e SHA-256 dei PDF, registrati da `npm run cv:meta`. */
export const CV = {
  updatedAt: '2026-12-15',
  sha256: '82e71f8637ed3a7e2de1af83d1d1d0b270b0c4ff300e1b0d94f72a7acf79aad4',
} as const;

export const CV_EN = {
  updatedAt: '2026-12-15',
  sha256: 'fc78e0eb762b6da6d1e97899524fdf9b5ed57d94d0549ba37e64a76c6bce6a9b',
} as const;

const italianDate = new Intl.DateTimeFormat('it-IT', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

/** Il fuso UTC mantiene la data del documento anche cambiando fuso orario. */
export function cvUpdatedLabel(updatedAt: string = CV.updatedAt): string {
  return italianDate.format(new Date(`${updatedAt}T00:00:00Z`));
}

function documentLinks(
  language: PortfolioLanguage,
  filename: string,
  downloadName: string,
  metadata: { readonly updatedAt: string; readonly sha256: string },
) {
  const version = metadata.sha256.slice(0, 8);
  return {
    language,
    version,
    view: `/assets/documents/${filename}?v=${version}`,
    download: `/downloads/${filename}?v=${version}`,
    downloadName,
    updatedAt: metadata.updatedAt,
    updatedLabel: cvUpdatedLabel(metadata.updatedAt),
  } as const;
}

export const CV_DOCUMENTS = {
  it: documentLinks('it', 'CV.pdf', 'CV_Fabio_Zagaria.pdf', CV),
  en: documentLinks('en', 'CV-en.pdf', 'CV_Fabio_Zagaria_EN.pdf', CV_EN),
};

export const CV_VERSION = CV_DOCUMENTS.it.version;
export const CV_VIEW_URL = CV_DOCUMENTS.it.view;
export const CV_DOWNLOAD_URL = CV_DOCUMENTS.it.download;
export const CV_DOWNLOAD_NAME = CV_DOCUMENTS.it.downloadName;
