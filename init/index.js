const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}






const initDB = async () => {
  await Listing.deleteMany({});

  const newData = initData.data.map((obj) => ({
    title: obj.title,
    description: obj.description,
    image: obj.image,
    price: obj.price,
    location: obj.location,
    country: obj.country,
    category: obj.category,   // ⭐ IMPORTANT
    owner: new mongoose.Types.ObjectId("693d7fd5c906c46e31333bbc"),
  }));

  console.log("CHECK CATEGORY:", newData[0]); // debugging

  await Listing.insertMany(newData);

  console.log("data was initialized");
};

initDB();