const router = require("express").Router();

const ccxtService = require("../services/ccxtService");

router.get("/ticker", async (req, res) => {
  try {
    const { symbol = "BTC/USDT" } = req.query;
    const data = await ccxtService.getMarketData(symbol);
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});
router.get("/tickers", async (req, res) => {
  try {
    const data = await ccxtService.getAllTickers();
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});
module.exports = router;
