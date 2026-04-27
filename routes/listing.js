const express = require("express");
const router =express.Router();
const Listing = require("../models/listing.js");
const wrapAsync =require("../utils/wrapAsync.js");
const {isLoggedIn, isOwner, validateListing} = require("../middleware");
const listingController = require("../controllers/listings.js");
const multer  = require('multer');
const {storage} = require("../cloudConfig.js");
const upload = multer({storage});

router
.route("/")
.get(wrapAsync(listingController.index))
.post(
  isLoggedIn,
  upload.single('listing[image]'),
  validateListing,
  wrapAsync(listingController.createListing)
  );

//New Route
router.get("/new", isLoggedIn,listingController.renderNewForm);

// 🔍 Search Suggestions Route
router.get("/suggest", async (req, res) => {
  let { query } = req.query;

  if (!query) {
    return res.json([]);
  }

  let results = await Listing.find({
    $or: [
      { location: { $regex: query, $options: "i" } },
      { country: { $regex: query, $options: "i" } }
    ]
  }).limit(5);

  res.json(results);
});


// 🔍 Full Search Route (for submit button)
router.get("/search", async (req, res) => {
  let { query } = req.query;

  let results = await Listing.find({
    $or: [
      { location: { $regex: query, $options: "i" } },
      { country: { $regex: query, $options: "i" } }
    ]
  });

  res.render("listings/index.ejs", { allListings: results });
});



//Edit Route
router.get(
  "/:id/edit",
   isLoggedIn,
   isOwner,
   wrapAsync(listingController.renderEditForm));

router
.route("/:id")
.get(wrapAsync(listingController.showListing))
.put(
  isLoggedIn,
  isOwner,
  upload.single('listing[image]'),
  validateListing,
   wrapAsync(listingController.updateListing))
.delete(
   isLoggedIn,
   isOwner,
    wrapAsync(listingController.destroyListing));



module.exports= router;