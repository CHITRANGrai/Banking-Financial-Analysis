from pathlib import Path
import numpy as np, pandas as pd
import matplotlib.pyplot as plt

OUT=Path("outputs"); OUT.mkdir(exist_ok=True)
r=np.random.default_rng(29); n=4000
customers=pd.DataFrame({"customer_id":range(5001,5601),"segment":r.choice(["Retail","Premium","Business"],600,p=[.65,.25,.10]),"region":r.choice(["North","South","East","West"],600)})
tx=pd.DataFrame({"transaction_id":range(1,n+1),"customer_id":r.choice(customers.customer_id,n),"transaction_date":pd.to_datetime(r.choice(pd.date_range("2024-01-01","2025-12-31"),n)),"channel":r.choice(["Mobile","Branch","ATM","Online"],n,p=[.42,.18,.25,.15]),"transaction_type":r.choice(["Deposit","Withdrawal","Transfer","Payment"],n),"amount":r.lognormal(4.2,1,n).round(2)})
tx=tx.merge(customers,on="customer_id",how="left"); tx.to_csv(OUT/"transactions.csv",index=False); customers.to_csv(OUT/"customers.csv",index=False)
monthly=tx.assign(month=tx.transaction_date.dt.to_period("M").astype(str)).groupby("month",as_index=False).agg(transaction_count=("transaction_id","count"),total_amount=("amount","sum"))
channel=tx.groupby("channel",as_index=False).agg(transaction_count=("transaction_id","count"),total_amount=("amount","sum")).sort_values("total_amount",ascending=False)
segment=tx.groupby("segment",as_index=False).agg(transaction_count=("transaction_id","count"),total_amount=("amount","sum"))
monthly.to_csv(OUT/"monthly_summary.csv",index=False); channel.to_csv(OUT/"channel_summary.csv",index=False); segment.to_csv(OUT/"segment_summary.csv",index=False)
plt.figure(figsize=(10,5)); plt.plot(monthly.month,monthly.total_amount); plt.xticks(rotation=70); plt.title("Monthly Transaction Value"); plt.tight_layout(); plt.savefig(OUT/"monthly_transactions.png",dpi=150); plt.close()
plt.figure(figsize=(7,5)); plt.bar(channel.channel,channel.transaction_count); plt.title("Transactions by Channel"); plt.tight_layout(); plt.savefig(OUT/"channel_mix.png",dpi=150); plt.close()
print("Transactions:",len(tx),"Total value:",round(tx.amount.sum(),2)); print(channel.to_string(index=False)); print(segment.to_string(index=False))