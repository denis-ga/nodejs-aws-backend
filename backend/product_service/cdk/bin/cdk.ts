#!/usr/bin/env node
import * as cdk from "aws-cdk-lib/core";
import { ProductServiceStack } from "../lib/cdk-stack";

const app = new cdk.App();

new ProductServiceStack(app, "ProductServiceStack", {
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION || "eu-west-1",
  },
});
