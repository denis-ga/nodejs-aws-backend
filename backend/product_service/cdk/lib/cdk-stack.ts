import * as cdk from "aws-cdk-lib";
import * as lambda from "aws-cdk-lib/aws-lambda";
import * as apigateway from "aws-cdk-lib/aws-apigateway";
import * as nodejs from "aws-cdk-lib/aws-lambda-nodejs";
import { Construct } from "constructs";
import * as path from "path";

export class ProductServiceStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // ─── Lambda: getProductsList ─────────────────────────────────────────
    const getProductsListFn = new nodejs.NodejsFunction(
      this,
      "GetProductsList",
      {
        runtime: lambda.Runtime.NODEJS_20_X,
        handler: "handler",
        entry: path.join(__dirname, "../../src/handlers/getProductsList.ts"),
        projectRoot: path.join(__dirname, "../../"),
        depsLockFilePath: path.join(__dirname, "../../package-lock.json"),
        environment: {
          NODE_ENV: "production",
        },
        bundling: {
          minify: false,
          sourceMap: true,
        },
      },
    );

    // ─── Lambda: getProductsById ─────────────────────────────────────────
    const getProductsByIdFn = new nodejs.NodejsFunction(
      this,
      "GetProductsById",
      {
        runtime: lambda.Runtime.NODEJS_20_X,
        handler: "handler",
        entry: path.join(__dirname, "../../src/handlers/getProductsById.ts"),
        projectRoot: path.join(__dirname, "../../"),
        depsLockFilePath: path.join(__dirname, "../../package-lock.json"),
        environment: {
          NODE_ENV: "production",
        },
        bundling: {
          minify: false,
          sourceMap: true,
        },
      },
    );

    // ─── REST API Gateway ────────────────────────────────────────────────
    const api = new apigateway.RestApi(this, "ProductServiceApi", {
      restApiName: "Product Service",
      description: "Product Service API for RS School AWS Course",
      deployOptions: {
        stageName: "dev",
      },

      defaultCorsPreflightOptions: {
        allowOrigins: apigateway.Cors.ALL_ORIGINS,
        allowMethods: apigateway.Cors.ALL_METHODS,
        allowHeaders: ["Content-Type", "Authorization"],
      },
    });

    // ─── Маршруты ────────────────────────────────────────────────────────
    // GET /products
    const productsResource = api.root.addResource("products");
    productsResource.addMethod(
      "GET",
      new apigateway.LambdaIntegration(getProductsListFn),
    );

    // GET /products/{productId}
    const productByIdResource = productsResource.addResource("{productId}");
    productByIdResource.addMethod(
      "GET",
      new apigateway.LambdaIntegration(getProductsByIdFn),
    );

    // ─── Outputs ─────────────────────────────────────────────────────────
    new cdk.CfnOutput(this, "ApiUrl", {
      value: api.url,
      description: "API Gateway URL",
    });

    new cdk.CfnOutput(this, "ProductsListUrl", {
      value: `${api.url}products`,
      description: "GET /products endpoint",
    });

    new cdk.CfnOutput(this, "ProductsByIdUrl", {
      value: `${api.url}products/{productId}`,
      description: "GET /products/{productId} endpoint",
    });
  }
}
