import React, { useState, useEffect } from "react";
import { cryptoApi } from "../../services/cryptoApi";

const CryptoData = () => {
  const [allTickers, setAllTickers] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchAllTickers = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await cryptoApi.getAllTickers();
      setAllTickers(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllTickers();
  }, []);

  if (loading && !allTickers) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-2"></div>
          <p className="text-gray-600">Loading crypto data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-semibold">All Tickers</h2>
          <p className="text-sm text-gray-600">
            Real-time cryptocurrency data powered by CCXT
          </p>
        </div>
      </div>

      {error && (
        <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded text-sm">
          <strong>Error:</strong> {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="mx-auto p-6">
          <h1 className="text-2xl font-bold mb-4 text-center">
            Market Tickers
          </h1>

          <table className="w-full border border-gray-300 rounded-lg">
            <thead>
              <tr className="bg-gray-100 text-left text-black">
                <th className="p-2">Symbol</th>
                <th className="p-2">Price (USDT)</th>
                <th className="p-2">High</th>
                <th className="p-2">Low</th>
                <th className="p-2">Volume</th>
                <th className="p-2">Change</th>
                <th className="p-2">%</th>
              </tr>
            </thead>
            <tbody>
              {allTickers?.map((t, idx) => (
                <tr
                  key={idx}
                  className="border-t hover:bg-gray-50 hover:text-black"
                >
                  <td className="p-2 font-medium">{t.symbol}</td>
                  <td className="p-2">${t.price}</td>
                  <td className="p-2">${t.high}</td>
                  <td className="p-2">${t.low}</td>
                  <td className="p-2">{t.volume}</td>
                  <td
                    className={`p-2 ${
                      t.change > 0 ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {t.change?.toFixed(4)}
                  </td>
                  <td
                    className={`p-2 ${
                      t.percentage > 0 ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {t.percentage?.toFixed(4)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CryptoData;
