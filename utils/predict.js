/**
 * Predict the stock-out date based on sales history and current stock
 * @param {Array<number>} salesHistory - Array of daily sales quantities
 * @param {number} currentStock - Current stock quantity
 * @returns {Date} - Predicted date when stock will run out
 */
const predictStockOut = (salesHistory, currentStock) => {
  const avgDailySale = salesHistory.length
    ? salesHistory.reduce((a, b) => a + b, 0) / salesHistory.length
    : 1; // Avoid division by zero

  const daysLeft = Math.floor(currentStock / avgDailySale);
  const predictedDate = new Date();
  predictedDate.setDate(predictedDate.getDate() + daysLeft);

  return predictedDate;
};

module.exports = { predictStockOut };
