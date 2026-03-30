import FingerprintJS from '@fingerprintjs/fingerprintjs';

export async function getDeviceFingerprint() {
    const fp = await FingerprintJS.load();
    const result = await fp.get();

    return {
        deviceId: result.visitorId,
        userAgent: navigator.userAgent,
        platform: navigator.platform,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
    };
}
