# Banking & Financial Analysis

A synthetic banking analytics project covering transaction activity, customer segments, channel usage, and monthly transaction trends.

## Stack
Python, pandas, NumPy, Matplotlib, SQL; Power BI-ready CSV outputs.

## Run
```bash
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
python src/analysis.py
```

## Outputs
Transactions, customer dimension, monthly summary, channel summary, segment summary, and charts in `outputs/`.

## Questions explored
- How many transactions and what total transaction value are recorded?
- Which channels and customer segments are most active?
- How does transaction activity change monthly?

## Data note
Fictional data only; no real account, card, or personal information is included. This is an analytics exercise, not financial advice or fraud detection.