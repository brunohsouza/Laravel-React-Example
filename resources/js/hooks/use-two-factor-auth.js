import { qrCode, secretKey } from '@/routes/two-factor';
import { useCallback, useState } from 'react';

export const OTP_MAX_LENGTH = 6;

const fetchJson = async (url) => {
    const response = await fetch(url, {
        headers: { Accept: 'application/json' },
    });

    if (!response.ok) {
        throw new Error(`Failed to fetch: ${response.status}`);
    }

    return response.json();
};

export function useTwoFactorAuth() {
    const [setupData, setSetupData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchSetupData = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            const [qrData, secretData] = await Promise.all([
                fetchJson(qrCode.url()),
                fetchJson(secretKey.url()),
            ]);

            setSetupData({
                qrCodeSvg: qrData.svg,
                manualSetupKey: secretData.secretKey,
            });
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    const clearSetupData = useCallback(() => {
        setSetupData(null);
        setError(null);
    }, []);

    return {
        setupData,
        loading,
        error,
        fetchSetupData,
        clearSetupData,
    };
}
