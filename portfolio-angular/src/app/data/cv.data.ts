import type { PortfolioLanguage } from '../core/language.service';

/** Data dei contenuti e SHA-256 dei PDF, registrati da `npm run cv:meta`. */
export const CV = {
  updatedAt: '2026-12-24',
  sha256: '19037128a06ea605b1a46e61939fd2767e9d1c85ea6cf70a99039346beb2c1a1',
} as const;

export const CV_EN = {
  updatedAt: '2026-12-24',
  sha256: '7a7827ff4428bec7746ef4cc6677a96322039900ac2875686029ffbcf67a0c7a',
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
