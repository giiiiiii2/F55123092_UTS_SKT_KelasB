import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";
import readline from "node:readline/promises";

async function main() {
    const packageDef = protoLoader.loadSync("luas.proto");
    const grpcObject = grpc.loadPackageDefinition(packageDef).luas;

    const client = new grpcObject.LuasService(
        "localhost:50051",
        grpc.credentials.createInsecure()
    );

    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
    });

    console.log(" MENU HITUNG LUAS BANGUN DATAR ");
    console.log("1. Persegi");
    console.log("2. Persegi Panjang");
    console.log("3. Segitiga");
    console.log("4. Lingkaran");
    
    const option = await rl.question(
        "Pilih method yang ingin dijalankan (1-4): "
    );
    rl.close();
    switch (option) {
        case "1":
            const sisi = parseFloat(await rl.question("Masukkan sisi: "));
            client.HitungPersegi({ sisi }, (err, res) => {
                console.log(`Luas Persegi = ${res.hasil}`);
            });
            break;

        case "2":
            const panjang = parseFloat(await rl.question("Masukkan panjang: "));
            const lebar = parseFloat(await rl.question("Masukkan lebar: "));
            client.HitungPersegiPanjang({ panjang, lebar }, (err, res) => {
                console.log(`Luas Persegi Panjang = ${res.hasil}`);
            });
            break;

        case "3":
            const alas = parseFloat(await rl.question("Masukkan alas: "));
            const tinggi = parseFloat(await rl.question("Masukkan tinggi: "));
            client.HitungSegitiga({ alas, tinggi }, (err, res) => {
                console.log(`Luas Segitiga = ${res.hasil}`);
            });
            break;

        case "4":
            const jari_jari = parseFloat(await rl.question("Masukkan jari-jari: "));
            client.HitungLingkaran({ jari_jari }, (err, res) => {
                console.log(`Luas Lingkaran = ${res.hasil}`);
            });
            break;

        default:
            console.log("Pilihan tidak valid!");
            break;
    }

    rl.close();
}

main();
