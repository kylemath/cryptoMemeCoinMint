async function main() {
    const [deployer] = await ethers.getSigners();
    console.log("Deploying contracts with the account:", deployer.address);

    const Memecoin = await ethers.getContractFactory("Memecoin");
    // Parameters: name, symbol, initial supply (in tokens)
    const memecoin = await Memecoin.deploy("MyMemeCoin", "MEME", 1000000);

    console.log("Token address:", memecoin.address);
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    }); 