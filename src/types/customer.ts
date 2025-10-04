// Tipos comuns
export interface Document {
    identification: string;
    rel: string;
}

export interface Phone {
    countryCallingCode: string;
    areaCode: string;
    number: string;
    type: 'FIXO' | 'MOVEL';
}

export interface Address {
    postalCode: string;
    country: string;
    countrySubDivision: string;
    countrySecondarySubDivision: string;
    streetName: string;
    buildingNumber?: string;
    additionalInfo?: string;
    district: string;
}

// Tipos para Person
export interface PersonalIdentification {
    updateDateTime: string;
    personalId: string;
    brandName: string;
    civilName: string;
    socialName?: string;
    birthDate: string;
    maritalStatusCode: string;
    maritalStatusAdditionalInfo?: string;
    sex: string;
    documents: Document[];
    hasBrazilianNationality: boolean;
    cpfNumber: string;
    passportNumber?: string;
    passportCountry?: string;
    passportExpirationDate?: string;
    passportIssueDate?: string;
    contacts: {
        postalAddresses: Address[];
        phones: Phone[];
        emails: Array<{
            email: string;
        }>;
    };
    nationality: Array<{
        country: string;
    }>;
    filiation: Array<{
        type: string;
        civilName: string;
        socialName?: string;
    }>;
}

export interface PersonalFinancialRelation {
    updateDateTime: string;
    startDate: string;
    productsServicesType: Array<{
        type: string;
        additionalInfo?: string;
    }>;
    procurators: Array<{
        type: string;
        cpfNumber: string;
        civilName: string;
        socialName?: string;
    }>;
}

// Tipos para Business
export interface BusinessIdentification {
    updateDateTime: string;
    businessId: string;
    brandName: string;
    companyName: string;
    tradeName: string;
    incorporationDate: string;
    cnpjNumber: string;
    companyCnpjNumber: string;
    documents: Document[];
    otherDocuments: Array<{
        type: string;
        number: string;
        country: string;
        expirationDate: string;
    }>;
    parties: Array<{
        personType: string;
        type: string;
        civilName: string;
        socialName?: string;
        cpfNumber?: string;
        shareholding?: string;
        startDate: string;
    }>;
    contacts: {
        postalAddresses: Address[];
        phones: Phone[];
        emails: Array<{
            email: string;
        }>;
    };
}

export interface BusinessFinancialRelation {
    updateDateTime: string;
    startDate: string;
    productsServicesType: Array<{
        type: string;
        additionalInfo?: string;
    }>;
    procurators: Array<{
        type: string;
        cpfNumber: string;
        civilName: string;
        socialName?: string;
    }>;
}