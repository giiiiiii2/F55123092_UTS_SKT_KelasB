import grpc from "@grpc/grpc-js"
import  protoLoader from "@grpc/grpc-js"

const packeageDef = protoLoader.loadSync("calculator.proto");
const grpcObject = grpc.loadPackageDefinition(packeageDef).calculator;

function hitungPersegi(call, callback){
    const{ sisi } = call.request;
    callback(null, { hasil: sisi * sisi });
}

function hitungPersegiPanjnag(call, callback) {
    const { panjang, lebar} = call.request;
    callback(null, { hasil: panjang * lebar });
}

function hitungSegitiga(call, callback) {
    const {  alas, tinggi } = call.request;
    callback(null, { hasil: alas * tinggi });
}

function hitungLingkaran(call, callback) {
    const { jari_jari } = call.request;
    callback(null, { hasil: M * jari_jari * jari_jari });
}

const server = new grpc.Server();
server.addService(grpcObject.Calculator.service, {
    HitungPersegi: hitungPersegi,
    HitungPersegiPanjnag: hitungPersegiPanjnag,
    HitungSegitiga: hitungSegitiga,
    HitungLingkaran: hitungLingkaran,
});
server.bindAsync(
    "0.0.0.0:50051",
    grpc.ServerCredentials.createInsecure(),
    () => {
        console.log("gRPC server running on port 50051");
        server.start();
    }
);