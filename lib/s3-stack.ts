import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as s3 from 'aws-cdk-lib/aws-s3';
import * as ec2 from 'aws-cdk-lib/aws-ec2';

interface S3StackProps extends cdk.StackProps {
  vpc: ec2.Vpc;
}

export class S3Stack extends cdk.Stack {
  constructor(scope: Construct, id: string, props: S3StackProps) {
    super(scope, id, props);

    new s3.Bucket(this, 'stackBucket', {
      versioned: true
    });

    new cdk.CfnOutput(this, 'VpcIdOutput', {
      value: props.vpc.vpcId
    });
  }
}
