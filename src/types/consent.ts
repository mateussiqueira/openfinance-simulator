export type ConsentStatus = 'AWAITING_AUTHORISATION' | 'AUTHORISED' | 'REJECTED' | 'REVOKED';

export interface ConsentPermission {
    path: string;
    permissions: string[];
}

export interface ConsentData {
    loggedUser: {
        document: {
            identification: string;
            rel: string;
        };
    };
    businessEntity: {
        document: {
            identification: string;
            rel: string;
        };
    };
    permissions: ConsentPermission[];
    status: ConsentStatus;
    statusUpdateDateTime: string;
    creationDateTime: string;
    expirationDateTime: string;
    transactionFromDateTime: string;
    transactionToDateTime: string;
}