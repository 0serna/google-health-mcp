import { describe, expect, it } from 'vitest';
import { getPublishingStatus, getTokenHealthInfo } from '../src/auth/google-oauth';
import type { Env, StoredGoogleTokens } from '../src/types';

const HOUR_MS = 60 * 60 * 1000;

function makeEnv(status?: string): Env {
  return { PUBLIC_BASE_URL: 'https://example.workers.dev', GOOGLE_OAUTH_PUBLISHING_STATUS: status } as Env;
}

function makeTokens(ageHours: number): StoredGoogleTokens {
  const now = Date.now();
  return {
    accessToken: 'a',
    refreshToken: 'r',
    expiresAt: now + HOUR_MS,
    grantedAt: now - ageHours * HOUR_MS,
    scope: 'openid email',
    tokenType: 'Bearer',
  };
}

describe('getPublishingStatus', () => {
  it('defaults to testing', () => {
    expect(getPublishingStatus(makeEnv())).toBe('testing');
    expect(getPublishingStatus(makeEnv('unknown'))).toBe('testing');
  });

  it('accepts production in any case', () => {
    expect(getPublishingStatus(makeEnv(' Production '))).toBe('production');
  });
});

describe('getTokenHealthInfo', () => {
  it('warns before the 7-day limit in testing mode', () => {
    const info = getTokenHealthInfo(makeEnv('testing'), makeTokens(150));
    expect(info).toMatchObject({ connected: true, publishingStatus: 'testing', needsReauthSoon: true });
    expect(info).toHaveProperty('estimatedTestingRefreshRemainingHours', 18);
  });

  it('never warns by age in production mode', () => {
    const info = getTokenHealthInfo(makeEnv('production'), makeTokens(24 * 30));
    expect(info).toMatchObject({ connected: true, publishingStatus: 'production', needsReauthSoon: false });
    expect(info).not.toHaveProperty('estimatedTestingRefreshRemainingHours');
  });
});
