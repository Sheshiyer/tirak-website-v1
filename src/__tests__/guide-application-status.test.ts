import { describe, expect, it } from 'vitest';
import {
  getAccountProvisioningContent,
  getPublicationStatusContent,
} from '../pages/GuideApplication';

describe('GuideApplication status helpers', () => {
  it('accepted invitation never claims delivery confirmation', () => {
    const content = getAccountProvisioningContent('pending', 'accepted');

    expect(content.label).toBe('Pending');
    expect(content.detail).toContain('accepted the send request');
    expect(content.detail.toLowerCase()).toContain('unconfirmed');
    expect(content.detail.toLowerCase()).not.toContain('delivered');
  });

  it('failed invitation explains recovery steps', () => {
    const content = getAccountProvisioningContent('pending', 'failed');

    expect(content.detail).toContain('could not be sent');
    expect(content.detail).toContain('Confirm the email address');
    expect(content.detail).toContain('contact Tirak');
    expect(content.detail).toContain('requires working email delivery');
  });

  it('active account no longer asks for an invitation after activation', () => {
    const content = getAccountProvisioningContent('active', 'failed');

    expect(content.label).toBe('Active');
    expect(content.detail).toContain('account is active');
    expect(content.detail).not.toContain('contact Tirak for help with account access');
  });

  it('unknown publication does not claim an experience is live', () => {
    const content = getPublicationStatusContent(undefined);

    expect(content.label).toBe('Unknown');
    expect(content.detail).toContain('couldn’t confirm whether your experience is published');
    expect(content.detail.toLowerCase()).not.toContain('services are active');
  });

  it('active publication uses the published experience label', () => {
    const content = getPublicationStatusContent('active');

    expect(content.label).toBe('Published');
    expect(content.detail).toContain('experience is visible to travelers');
  });

  it('draft publication directs the guide to finish the experience', () => {
    const content = getPublicationStatusContent('draft');

    expect(content.label).toBe('Draft');
    expect(content.detail).toContain('Finish the experience in the Tirak app');
  });
});
