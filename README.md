# Banking & Financial Data Analysis

Portfolio project using Python, SQL and Power BI.

**Live dashboard:** https://banking-financial-analysis.vercel.app

Click a branch, channel, transaction type, or month. The KPIs, heatmap, and table follow that slice. The file is 650 synthetic transactions.

## Files
- `data/bank_transactions.csv` — 650-row synthetic dataset
- `notebooks/02_domain_analysis.ipynb` — domain-specific data quality checks, KPI analysis and visualizations
- `sql/domain_analysis.sql` — domain-specific SQL examples
- `powerbi/domain_dashboard_spec.md` — report pages and DAX measure suggestions
- `docs/domain_recommendations.md` — business hypotheses and responsible-use notes

## Key metrics
Transaction volume, total transaction value, average value, channel mix and branch activity.

## Run the notebook
From the repository root:
```bash
pip install -r requirements.txt
cd notebooks
jupyter lab
```
Open `02_domain_analysis.ipynb` and run all cells. The notebook reads the dataset from `../data/` and exports cleaned tables to `../data/processed/`.

## Data notice
Synthetic demonstration data only. It does not represent real people, customers, employees, transactions or patients. Results are illustrative and must not be presented as real-world findings.

## Business interpretation
Compare channel counts and values to understand service-channel patterns. Review branch activity alongside customer volumes and service availability. This synthetic sample is not a fraud detector or credit-risk model.

## Power BI
Follow `powerbi/domain_dashboard_spec.md`, reconcile measures against Python and SQL, and save a native PBIX file using Power BI Desktop. PBIX files are not generated automatically here.

## Author
Chitrang

## Measured findings (synthetic dataset)

The notebook was executed successfully against the included synthetic dataset (650 transaction records). Figures below are calculated from the committed CSV and are for portfolio demonstration only.

- **Transaction count:** 650.
- **Total transaction value:** $265,644.00.
- **Average transaction value:** $408.68.
- **Transaction volume by channel:** ATM 168; Branch 163; Web 162; Mobile 157.
- **Transaction value by channel:** ATM $71,308.12; Web $69,210.06; Branch $66,736.40; Mobile $58,389.42.

**Interpretation:** ATM has the highest transaction count and total value in this sample, while Mobile has the lowest total value. Compare channel mix and average transaction value before drawing operational conclusions.

> Data is synthetic and does not represent real customer accounts or bank activity.

## Power BI report status

The report layout and DAX measures are specified in [powerbi/domain_dashboard_spec.md](powerbi/domain_dashboard_spec.md). A genuine Power BI Desktop report (.pbix) and screenshots have not yet been added.
