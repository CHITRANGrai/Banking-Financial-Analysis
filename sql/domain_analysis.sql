-- Banking & Financial Analytics | PostgreSQL
-- Source table: transactions; columns documented in README.

SELECT DATE_TRUNC('month',transaction_date)::date AS month,COUNT(*) AS transactions,SUM(amount) AS value FROM transactions GROUP BY 1 ORDER BY 1;

SELECT channel,COUNT(*) AS transactions,SUM(amount) AS value,AVG(amount) AS average_value FROM transactions GROUP BY channel ORDER BY value DESC;

SELECT branch,transaction_type,COUNT(*) AS transactions,SUM(amount) AS value FROM transactions GROUP BY 1,2 ORDER BY branch,value DESC;

SELECT customer_id,COUNT(*) AS transaction_count,SUM(amount) AS total_value,AVG(amount) AS average_value,MAX(transaction_date) AS last_activity FROM transactions GROUP BY customer_id ORDER BY total_value DESC;
