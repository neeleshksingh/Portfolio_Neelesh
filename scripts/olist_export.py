"""Rebuilds src/data/olist.json from the public Olist CSVs.

    pip install duckdb
    python scripts/olist_export.py path/to/Ecommerce-Sales-Analytics/data/raw

The SQL shown on the site is the SQL that runs here, so the two cannot drift.
"""
import json
import sys
from pathlib import Path

import duckdb

QUERIES = {
    "delivery": """select
  case
    when days <= 5  then '0-5'
    when days <= 10 then '6-10'
    when days <= 15 then '11-15'
    when days <= 20 then '16-20'
    when days <= 30 then '21-30'
    else '31+'
  end as days_to_deliver,
  round(avg(review_score), 2) as avg_review
from (
  select order_id,
         order_delivered_customer_date::date
           - order_purchase_timestamp::date as days
  from orders
  where order_status = 'delivered'
    and order_delivered_customer_date is not null
) d
join order_reviews using (order_id)
group by 1
order by min(days)""",
    "revenue": """select
  date_trunc('month', order_purchase_timestamp) as month,
  round(sum(price) / 1000) as revenue_k
from orders
join order_items using (order_id)
where order_status = 'delivered'
  and order_purchase_timestamp >= '2017-01-01'
group by 1
order by 1""",
    "category": """select
  t.product_category_name_english as category,
  round(sum(i.price) / 1000) as revenue_k,
  rank() over (order by sum(i.price) desc) as position
from order_items i
join orders o using (order_id)
join products p using (product_id)
join product_category_translation t
  using (product_category_name)
where o.order_status = 'delivered'
group by 1
order by revenue_k desc
limit 7""",
}

raw = Path(sys.argv[1])
db = duckdb.connect()
for table in ["customers", "orders", "order_items", "order_payments", "order_reviews", "products", "product_category_translation"]:
    stem = "product_category_name_translation" if table == "product_category_translation" else f"{table}_dataset"
    path = (raw / f"olist_{stem}.csv").as_posix()
    db.execute(f"create table {table} as select * from read_csv_auto('{path}', header=true, quote='\"', escape='\"')")


def label(value):
    if hasattr(value, "strftime"):
        return value.strftime("%b %y")
    return str(value).replace("_", " ").replace("-", "\u2013") if value[0].isdigit() else str(value).replace("_", " ").capitalize()


out = {k: {"sql": q, "rows": [{"label": label(r[0]), "value": r[1]} for r in db.execute(q).fetchall()]} for k, q in QUERIES.items()}
Path("src/data/olist.json").write_text(json.dumps(out, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
print({k: v["rows"] for k, v in out.items()})
