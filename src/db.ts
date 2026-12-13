import { connect } from "mongoose";
process.loadEnvFile("./config.env");

async function connectToDb(): Promise<void> {
  let connectionString: string;
  let password: string;

  password = "" + process.env.MONGO_DB_PASSWORD;

  connectionString =
    "" + process.env.MONGO_DB_DATABASE?.replace("<DB_PASSWORD>", password);

  try {
    await connect(connectionString);
    console.log("MongoDB connection successful");
  } catch (err) {
    console.error(err);
  }
}

export { connectToDb };
