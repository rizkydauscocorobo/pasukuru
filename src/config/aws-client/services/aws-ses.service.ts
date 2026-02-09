import {
  Inject,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import {
  GetEmailIdentityCommand,
  CreateEmailIdentityCommand,
  SESv2Client,
} from '@aws-sdk/client-sesv2';
import { Domain } from 'src/app/master/domain/entities/domain.entity';
import { AwsRoute53Service } from './aws-route-53.service';
import { ChangeResourceRecordSetsCommand } from '@aws-sdk/client-route-53';

@Injectable()
export class AwsSesService {
  constructor(
    @Inject('AWS_ACCESS_KEY_ID') private readonly awsAccessKeyId: string,
    @Inject('AWS_SECRET_ACCESS_KEY')
    private readonly awsSecretAccessKey: string,
    @Inject('AWS_REGION') private readonly awsRegion: string,
    private awsRoute53Service: AwsRoute53Service,
  ) {}

  private sesClient() {
    return new SESv2Client({
      credentials: {
        accessKeyId: this.awsAccessKeyId,
        secretAccessKey: this.awsSecretAccessKey,
      },
      region: this.awsRegion,
    });
  }

  public async sesApply(domain: Domain) {
    const sesClient = this.sesClient();
    const route53Client = this.awsRoute53Service.route53Client();

    const hostedZoneId = domain.hostedZoneId;
    let commandResponse;

    try {
      let isRegistered = false;
      try {
        commandResponse = await sesClient.send(
          new GetEmailIdentityCommand({
            EmailIdentity: domain.domain,
          }),
        );
        isRegistered = true;
      } catch (error) {
        isRegistered = false;
      }

      if (isRegistered) {
        throw new InternalServerErrorException(
          'Email identity is already registered',
        );
      }

      const resultCreateEmailIdentity = await sesClient.send(
        new CreateEmailIdentityCommand({
          EmailIdentity: domain.domain,
          DkimSigningAttributes: {
            NextSigningKeyLength: 'RSA_2048_BIT',
          },
        }),
      );

      const dkimAttributes = resultCreateEmailIdentity.DkimAttributes || {};
      const records = dkimAttributes.Tokens || [];

      const changes = [];

      records.forEach((record) => {
        changes.push({
          Action: 'UPSERT',
          ResourceRecordSet: {
            Name: `${record}._domainkey.${domain.domain}`,
            Type: 'CNAME',
            TTL: 300,
            ResourceRecords: [
              {
                Value: `${record}.dkim.amazonses.com`,
              },
            ],
          },
        });
      });

      const changeResourceRecordSetsCommand = await route53Client.send(
        new ChangeResourceRecordSetsCommand({
          HostedZoneId: hostedZoneId,
          ChangeBatch: {
            Changes: changes,
          },
        }),
      );
      console.log(changeResourceRecordSetsCommand.ChangeInfo);
      return {
        dns: changes,
        isRegistered,
        dkimAttributes,
        records,
      };
    } catch (error) {
      throw new InternalServerErrorException(error);
    }
  }
}
