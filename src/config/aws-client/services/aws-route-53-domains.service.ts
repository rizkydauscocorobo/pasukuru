import { Inject, Injectable } from '@nestjs/common';
import {
  CheckDomainAvailabilityCommand,
  ContactType,
  CountryCode,
  GetOperationDetailCommand,
  RegisterDomainCommand,
  Route53DomainsClient,
} from '@aws-sdk/client-route-53-domains';

@Injectable()
export class AwsRoute53DomainsService {
  constructor(
    @Inject('AWS_ACCESS_KEY_ID') private readonly awsAccessKeyId: string,
    @Inject('AWS_SECRET_ACCESS_KEY')
    private readonly awsSecretAccessKey: string,
    @Inject('AWS_REGION') private readonly awsRegion: string,
    @Inject('AWS_DOMAIN_CONTACT_ZIP')
    private readonly awsDomainContactZip: string,
    @Inject('AWS_DOMAIN_CONTACT_PHONE')
    private readonly awsDomainContactPhone: string,
    @Inject('AWS_DOMAIN_CONTACT_EMAIL')
    private readonly awsDomainContactEmail: string,
    @Inject('AWS_DOMAIN_CONTACT_FIRST_NAME')
    private readonly awsDomainContactFirstName: string,
    @Inject('AWS_DOMAIN_CONTACT_LAST_NAME')
    private readonly awsDomainContactLastName: string,
    @Inject('AWS_DOMAIN_CONTACT_ADDRESS')
    private readonly awsDomainContactAddress: string,
    @Inject('AWS_DOMAIN_CONTACT_CITY')
    private readonly awsDomainContactCity: string,
    @Inject('AWS_DOMAIN_CONTACT_STATE')
    private readonly awsDomainContactState: string,
    @Inject('AWS_DOMAIN_CONTACT_COUNTRY')
    private readonly awsDomainContactCountry: string,
    @Inject('AWS_DOMAIN_CONTACT_ORG_NAME')
    private readonly awsDomainContactOrganization: string,
    @Inject('AWS_DOMAIN_CONTACT_TYPE')
    private readonly awsDomainContactType: string,
  ) {}

  private route53ClientDomains() {
    return new Route53DomainsClient({
      region: this.awsRegion,
      apiVersion: '2014-05-15',
      credentials: {
        accessKeyId: this.awsAccessKeyId,
        secretAccessKey: this.awsSecretAccessKey,
      },
    });
  }

  private domainContact() {
    return {
      FirstName: this.awsDomainContactFirstName,
      LastName: this.awsDomainContactLastName,
      ContactType: this.awsDomainContactType as ContactType,
      OrganizationName: this.awsDomainContactOrganization,
      Email: this.awsDomainContactEmail,
      PhoneNumber: this.awsDomainContactPhone,
      AddressLine1: this.awsDomainContactAddress,
      City: this.awsDomainContactCity,
      State: this.awsDomainContactState,
      CountryCode: this.awsDomainContactCountry as CountryCode,
      ZipCode: this.awsDomainContactZip,
    };
  }

  async checkAvailablityDomain(domain: string) {
    const client = this.route53ClientDomains();
    const command = new CheckDomainAvailabilityCommand({
      DomainName: domain,
      IdnLangCode: 'en',
    });
    const response = await client.send(command);
    return response.Availability;
  }

  async domainRegister(domain: string) {
    const client = this.route53ClientDomains();
    const command = new RegisterDomainCommand({
      DomainName: domain,
      DurationInYears: 1,
      AutoRenew: true,
      PrivacyProtectAdminContact: true,
      PrivacyProtectRegistrantContact: true,
      PrivacyProtectTechContact: true,
      AdminContact: this.domainContact(),
      RegistrantContact: this.domainContact(),
      TechContact: this.domainContact(),
    });
    const response = await client.send(command);
    return response;
  }

  async checkDomainRegisterStatus(operationId: string) {
    const client = this.route53ClientDomains();
    const command = new GetOperationDetailCommand({
      OperationId: operationId,
    });

    const response = await client.send(command);
    return response;
  }
}
