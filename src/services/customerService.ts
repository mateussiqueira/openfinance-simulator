import type {
    BusinessFinancialRelation,
    BusinessIdentification,
    PersonalFinancialRelation,
    PersonalIdentification
} from '../types/customer.ts';

class CustomerService {
    private personalIdentifications: Map<string, PersonalIdentification>;
    private personalFinancialRelations: Map<string, PersonalFinancialRelation>;
    private businessIdentifications: Map<string, BusinessIdentification>;
    private businessFinancialRelations: Map<string, BusinessFinancialRelation>;

    constructor() {
        this.personalIdentifications = new Map();
        this.personalFinancialRelations = new Map();
        this.businessIdentifications = new Map();
        this.businessFinancialRelations = new Map();

        // Adiciona alguns dados de exemplo
        this.initializeMockData();
    }

    private initializeMockData() {
        // Mock Personal Identification
        const personalId = 'personal123';
        const personalIdentification: PersonalIdentification = {
            updateDateTime: new Date().toISOString(),
            personalId,
            brandName: 'Openfinance Bank',
            civilName: 'João da Silva',
            birthDate: '1990-01-01',
            maritalStatusCode: 'SOLTEIRO',
            sex: 'MASCULINO',
            documents: [{
                identification: '123456789',
                rel: 'RG'
            }],
            hasBrazilianNationality: true,
            cpfNumber: '12345678900',
            contacts: {
                postalAddresses: [{
                    postalCode: '01311000',
                    country: 'Brasil',
                    countrySubDivision: 'SP',
                    countrySecondarySubDivision: 'São Paulo',
                    streetName: 'Avenida Paulista',
                    buildingNumber: '1000',
                    district: 'Bela Vista'
                }],
                phones: [{
                    countryCallingCode: '55',
                    areaCode: '11',
                    number: '999999999',
                    type: 'MOVEL'
                }],
                emails: [{
                    email: 'joao@example.com'
                }]
            },
            nationality: [{
                country: 'Brasil'
            }],
            filiation: [{
                type: 'MAE',
                civilName: 'Maria da Silva'
            }]
        };
        this.personalIdentifications.set(personalId, personalIdentification);

        // Mock Business Identification
        const businessId = 'business123';
        const businessIdentification: BusinessIdentification = {
            updateDateTime: new Date().toISOString(),
            businessId,
            brandName: 'Openfinance Bank',
            companyName: 'Empresa LTDA',
            tradeName: 'Empresa',
            incorporationDate: '2020-01-01',
            cnpjNumber: '12345678000100',
            companyCnpjNumber: '12345678000100',
            documents: [{
                identification: '123456789',
                rel: 'CERTIDAO_SIMPLIFICADA'
            }],
            otherDocuments: [{
                type: 'INSCRICAO_ESTADUAL',
                number: '123456789',
                country: 'Brasil',
                expirationDate: '2025-12-31'
            }],
            parties: [{
                personType: 'PESSOA_NATURAL',
                type: 'SOCIO',
                civilName: 'João da Silva',
                cpfNumber: '12345678900',
                shareholding: '100.00',
                startDate: '2020-01-01'
            }],
            contacts: {
                postalAddresses: [{
                    postalCode: '01311000',
                    country: 'Brasil',
                    countrySubDivision: 'SP',
                    countrySecondarySubDivision: 'São Paulo',
                    streetName: 'Avenida Paulista',
                    buildingNumber: '1000',
                    district: 'Bela Vista'
                }],
                phones: [{
                    countryCallingCode: '55',
                    areaCode: '11',
                    number: '999999999',
                    type: 'FIXO'
                }],
                emails: [{
                    email: 'contato@empresa.com'
                }]
            }
        };
        this.businessIdentifications.set(businessId, businessIdentification);
    }

    // Personal Identification Methods
    getPersonalIdentification(cpfNumber: string) {
        return Array.from(this.personalIdentifications.values())
            .find(p => p.cpfNumber === cpfNumber);
    }

    // Personal Financial Relation Methods
    getPersonalFinancialRelation(cpfNumber: string) {
        return Array.from(this.personalFinancialRelations.values())
            .find(p => p.procurators.some(proc => proc.cpfNumber === cpfNumber));
    }

    // Business Identification Methods
    getBusinessIdentification(cnpjNumber: string) {
        return Array.from(this.businessIdentifications.values())
            .find(b => b.cnpjNumber === cnpjNumber);
    }

    // Business Financial Relation Methods
    getBusinessFinancialRelation(cnpjNumber: string) {
        return Array.from(this.businessFinancialRelations.values())
            .find(b => b.procurators.some(proc => proc.cpfNumber === cnpjNumber));
    }
}

// Singleton instance
export const customerService = new CustomerService();