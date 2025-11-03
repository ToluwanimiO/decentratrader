require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const marketRoutes = require('./routes/market.routes');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
    credentials: true,
    origin: "http://localhost:3000"
}))
app.use('/api/market', marketRoutes);

app.use(cookieParser());

require("./config/mongoose.config");
require("./routes/user.routes")(app);
require("./routes/stonk.routes")(app);

app.listen(8000, () => console.log("Connected to port 8000"));