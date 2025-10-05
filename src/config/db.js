const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(
            "mongodb+srv://Product:Adarsh77@mongodb1.vt9fdkx.mongodb.net/products?retryWrites=true&w=majority&appName=Cluster0"
        );
        console.log("✅ MongoDB Atlas connected...");
    } catch (err) {
        console.error("❌ DB Connection Failed:", err.message);
        process.exit(1);
    }
};

module.exports = connectDB;
