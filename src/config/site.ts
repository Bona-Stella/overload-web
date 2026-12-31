// Build-time settings. Registering a destination does not publish links.
export const site: {
  name: string;
  appUrl: `https://${string}` | null;
  appLinksEnabled: boolean;
  contactEmail: `${string}@${string}` | null;
} = {
  name: 'OVERLOAD',
  appUrl: 'https://app.overload.comma.my',
  appLinksEnabled: true,
  contactEmail: null,
};

function appRoot(value: string | null) {
  if (value === null) return null;

  // Check the original spelling too. URL alone normalizes paths such as /../.
  const host = /^https:\/\/([a-z0-9.-]+)\/?$/i.exec(value)?.[1];
  if (!host || host.length > 253 || !URL.canParse(value) ||
      !/\.[a-z]{2,}$/i.test(host) || /\.(localhost|local|internal|lan|test|invalid|home|arpa)$/i.test(host) ||
      !host.split('.').every(label => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(label))) {
    throw new Error('site.appUrl에는 포트, 경로, 인증 정보, 쿼리, 해시가 없는 공식 HTTPS 도메인 루트만 입력하세요.');
  }
  return new URL(value).href;
}

const root = appRoot(site.appUrl);
export const appHref = site.appLinksEnabled ? root : null;
