import {
  ChangeResourceRecordSetsCommand,
  CreateHostedZoneCommand,
  ListHostedZonesCommand,
  ListResourceRecordSetsCommand,
  Route53Client,
} from '@aws-sdk/client-route-53';
import { Inject, Injectable } from '@nestjs/common';
import { Domain } from 'src/app/master/domain/entities/domain.entity';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class AwsRoute53Service {
  constructor(
    @Inject('AWS_ACCESS_KEY_ID') private readonly awsAccessKeyId: string,
    @Inject('AWS_SECRET_ACCESS_KEY')
    private readonly awsSecretAccessKey: string,
    @Inject('AWS_REGION') private readonly awsRegion: string,
    @Inject('SERVER_IP_ADDRESS') private readonly serverIpAddress: string,
  ) {}

  public route53Client() {
    return new Route53Client({
      credentials: {
        accessKeyId: this.awsAccessKeyId,
        secretAccessKey: this.awsSecretAccessKey,
      },
      region: this.awsRegion,
    });
  }

  public async subDomainHostedZone(domain: Domain) {
    const client = this.route53Client();
    const hostedZoneId = domain.parentDomain.hostedZoneId;
    if (!hostedZoneId) {
      throw new Error('Parent domain hosted zone ID is not set');
    }

    const command = new ChangeResourceRecordSetsCommand({
      HostedZoneId: hostedZoneId,
      ChangeBatch: {
        Changes: [
          {
            Action: 'UPSERT',
            ResourceRecordSet: {
              Name: domain.domain,
              Type: 'A',
              TTL: 300,
              ResourceRecords: [
                {
                  Value: this.serverIpAddress,
                },
              ],
            },
          },
        ],
      },
    });

    const response = await client.send(command);
    return response;
  }

  public async domainHostedZone(domain: Domain) {
    const client = this.route53Client();
    let hostedZoneId = domain.hostedZoneId;
    let responseHostedZone;
    let dns: string[] = [];

    if (!hostedZoneId) {
      const listHostedZone = new ListHostedZonesCommand({});
      const listHostedZoneResponse = await client.send(listHostedZone);
      for (const hostedZone of listHostedZoneResponse.HostedZones) {
        if (hostedZone.Name === domain.domain + '.') {
          hostedZoneId = hostedZone.Id;
          const hostZoneDetail = new ListResourceRecordSetsCommand({
            HostedZoneId: hostedZone.Id,
          });
          const hostedZoneDetailResponse = await client.send(hostZoneDetail);
          for (const record of hostedZoneDetailResponse.ResourceRecordSets) {
            if (record.Type === 'NS') {
              for (const ns of record.ResourceRecords) {
                dns.push(ns.Value);
              }
            }
          }
          break;
        }
      }
    }
    console.log('dns', dns);

    if (!hostedZoneId) {
      const hostedZoneResult = new CreateHostedZoneCommand({
        Name: domain.domain,
        CallerReference: uuidv4(),
      });

      responseHostedZone = await client.send(hostedZoneResult);

      // Extract the new hosted zone ID from the response
      if (
        responseHostedZone &&
        responseHostedZone.HostedZone &&
        responseHostedZone.HostedZone.Id
      ) {
        hostedZoneId = responseHostedZone.HostedZone.Id;
        if (
          responseHostedZone.DelegationSet &&
          responseHostedZone.DelegationSet.NameServers
        ) {
          dns = responseHostedZone.DelegationSet.NameServers;
        }
      } else {
        throw new Error(
          'Failed to create hosted zone or extract hosted zone ID',
        );
      }
    }

    const changeResourceRecordSetsCommand = new ChangeResourceRecordSetsCommand(
      {
        HostedZoneId: hostedZoneId,
        ChangeBatch: {
          Changes: [
            {
              Action: 'UPSERT',
              ResourceRecordSet: {
                Name: domain.domain,
                Type: 'A',
                TTL: 300,
                ResourceRecords: [
                  {
                    Value: this.serverIpAddress,
                  },
                ],
              },
            },
            {
              Action: 'UPSERT',
              ResourceRecordSet: {
                Name: `mail.${domain.domain}`,
                Type: 'A',
                TTL: 300,
                ResourceRecords: [
                  {
                    Value: this.serverIpAddress,
                  },
                ],
              },
            },
            {
              Action: 'UPSERT',
              ResourceRecordSet: {
                Name: domain.domain,
                Type: 'MX',
                TTL: 300,
                ResourceRecords: [
                  {
                    Value: `10 mail.${domain.domain}.`,
                  },
                ],
              },
            },
            {
              Action: 'UPSERT',
              ResourceRecordSet: {
                Name: domain.domain,
                Type: 'TXT',
                TTL: 300,
                ResourceRecords: [
                  {
                    Value: `"v=spf1 ip ${this.serverIpAddress} ~all"`,
                  },
                ],
              },
            },
          ],
        },
      },
    );
    const response = await client.send(changeResourceRecordSetsCommand);
    return {
      hostedZoneId,
      dns,
      hostedZoneResult: responseHostedZone,
      changeResourceRecordSetsResult: response,
    };
  }
}
