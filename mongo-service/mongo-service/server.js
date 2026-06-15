const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const activityRoutes =
require("./routes/activityRoutes");

const versionRoutes =
require("./routes/versionRoutes");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(
"mongodb+srv://admin:admin@cluster0.29vmvzw.mongodb.net/content_publishing_mongo?appName=Cluster0"
)

.then(() =>
console.log("MongoDB Connected"))
.catch(err =>
console.log(err));

app.use("/logs", activityRoutes);
app.use("/versions", versionRoutes);

app.listen(5000, () => {

  console.log(
    "Mongo Service Running On Port 5000"
  );

});