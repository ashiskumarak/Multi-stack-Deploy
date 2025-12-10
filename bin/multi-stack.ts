#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib';
import { VpcStack } from '../lib/vpc-stack';
import { S3Stack } from '../lib/s3-stack';

const app = new cdk.App();

// Deploy VPC Stack
const vpcStack = new VpcStack(app, 'stackVPC');

// Deploy S3 Stack and pass VPC to it
new S3Stack(app, 'MyS3Stack', {
  // vpc: vpcStack.vpc
  vpc:vpcStack.vpc
});
