-- Expected table: transactions
SELECT COUNT(*) AS transaction_count, ROUND(SUM(amount),2) AS total_value,
       ROUND(AVG(amount),2) AS average_transaction
FROM transactions;

SELECT channel, COUNT(*) AS transactions, ROUND(SUM(amount),2) AS transaction_value
FROM transactions GROUP BY channel ORDER BY transaction_value DESC;

SELECT DATE_TRUNC('month',transaction_date) AS month, COUNT(*) AS transactions,
       ROUND(SUM(amount),2) AS transaction_value
FROM transactions GROUP BY 1 ORDER BY 1;

SELECT segment, COUNT(*) AS transactions, COUNT(DISTINCT customer_id) AS active_customers,
       ROUND(SUM(amount),2) AS transaction_value
FROM transactions GROUP BY segment ORDER BY transaction_value DESC;