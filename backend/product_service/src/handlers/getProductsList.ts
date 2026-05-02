import { APIGatewayProxyHandler, APIGatewayProxyResult } from "aws-lambda";
import { products } from "../data/products";

export const handler: APIGatewayProxyHandler = async (
  event,
): Promise<APIGatewayProxyResult> => {
  console.log("getProductsList event:", JSON.stringify(event));

  try {
    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        // CORS headers — обязательно для интеграции с Frontend!
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
      },
      body: JSON.stringify(products),
    };
  } catch (error) {
    console.error("Error in getProductsList:", error);
    return {
      statusCode: 500,
      headers: { "Access-Control-Allow-Origin": "*" },
      body: JSON.stringify({ message: "Internal server error" }),
    };
  }
};
