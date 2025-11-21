import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("Please add your Mongo URI to .env");
}

let client;
let clientPromise;

client = new MongoClient(uri);
clientPromise = client.connect();

export default clientPromise;

// TODO: use better way to connect db and write apis

// go-through this once ->
// https://github.com/mr-dev-prince/Journio/tree/master/src/app/api/v1
// -> i've added you as a collaborator
