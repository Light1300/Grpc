import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";
import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const PROTO_PATH = path.resolve(__dirname, "../proto/user.proto");

const packageDef = protoLoader.loadSync(PROTO_PATH);
const grpcObj = grpc.loadPackageDefinition(packageDef) as any;

const userPackage = grpcObj.user;

const client = new userPackage.UserService(
  "localhost:50051",
  grpc.credentials.createInsecure()
);

client.GetUser({ id: "1" }, (err: any, response: any) => {
  if (err) {
    console.error(err);
    return;
  }

  console.log(response);
});