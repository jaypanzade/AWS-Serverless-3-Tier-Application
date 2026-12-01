import { DynamoDBClient, ScanCommand } from "@aws-sdk/client-dynamodb";

const client = new DynamoDBClient({ region: "us-east-1" });

export const handler = async () => {
  try {
    const command = new ScanCommand({
      TableName: "Users"
    });

    const data = await client.send(command);

    const users = data.Items.map(item => ({
      userId: item.user_id,
      name: item.user_name
    }));

    return {
      statusCode: 200,
      headers: {
        "Access-Control-Allow-Origin": "*"
      },
      body: JSON.stringify(users) 
    };
  } catch (error) {
    console.error(error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: "Error fetching users" })
    };
  }
};
