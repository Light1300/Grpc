import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";
import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";
import { userService } from "../modules/user/user.service.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const PROTO_PATH = path.resolve( process.cwd(),
  "src/grpc/proto/user.proto");

const packageDef = protoLoader.loadSync(PROTO_PATH);
const grpcObj = grpc.loadPackageDefinition(packageDef) as any;

const userPackage = grpcObj.user;

export const startGrpcServer = async () =>{
const server = new grpc.Server();

server.addService(userPackage.UserService.service, {
  GetUser: async (call: any, callback: any) => {
    const { id } = call.request;
    console.log("The request id was ", id);
    
    try{
    const user = await userService.getUserById(id);

    if(!user){
      return callback({
        code: grpc.status.NOT_FOUND,
        message: "user Not Found",
      } as any);
    }

    return callback(null, user);
  }
  catch(err){
    console.error(err);
    return callback({
      code: grpc.status.INTERNAL,
      message: " Internal server error",
    }as any);
  }
  },
});

server.bindAsync(
  "0.0.0.0:50051",
  grpc.ServerCredentials.createInsecure(),
  () => {
    server.start();
    console.log("gRPC server running on port 50051");
  }
);
}