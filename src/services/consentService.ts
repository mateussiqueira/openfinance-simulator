import { type ConsentData } from '../types/consent.ts';

class ConsentService {
    private consents: Map<string, ConsentData & { consentId: string }>;

    constructor() {
        this.consents = new Map();
    }

    create(consentId: string, data: ConsentData) {
        const consent = { ...data, consentId };
        this.consents.set(consentId, consent);
        return consent;
    }

    findById(consentId: string) {
        return this.consents.get(consentId);
    }

    findAll(status?: string) {
        const all = Array.from(this.consents.values());
        if (status) {
            return all.filter(consent => consent.status === status);
        }
        return all;
    }

    update(consentId: string, data: Partial<ConsentData>) {
        const consent = this.consents.get(consentId);
        if (!consent) return null;

        const updated = { ...consent, ...data };
        this.consents.set(consentId, updated);
        return updated;
    }

    delete(consentId: string) {
        return this.consents.delete(consentId);
    }
}

// Singleton instance
export const consentService = new ConsentService();