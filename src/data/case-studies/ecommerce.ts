import type { Section } from "./types";

export const ecommerce: Section[] = [
  {
    id: "overview", title: "Overview",
    blocks: [{ kind: "text", body: [
      "A PostgreSQL database for the public Olist dataset: orders placed on Brazilian marketplaces between 2016 and 2018. The aim is to answer business questions about revenue, delivery, sellers and customer satisfaction in SQL.",
      "The schema, constraints, loader and table-by-table documentation are done. The analysis layer in the repository is still being written.",
    ] }],
  },
  {
    id: "dataset", title: "The dataset",
    blocks: [{ kind: "stats", items: [{ value: "99,441", label: "orders" }, { value: "112,650", label: "order items" }, { value: "9", label: "related tables", note: "loaded from CSV with Python and pandas" }] }],
  },
  { id: "schema", title: "Database structure", wide: true, intro: "Orders sit at the center. Select a table to see its columns and what it connects to.", blocks: [{ kind: "visual", id: "schema" }] },
  {
    id: "questions", title: "Business questions first",
    blocks: [
      { kind: "text", body: ["I wrote the questions before any queries, then checked which tables could answer them. One of them cannot be answered: the data has selling prices but no costs, so “most profitable category” has to become “highest revenue category”."] },
      { kind: "points", items: [
        { title: "Sales", body: "Which months, categories and states bring in the most revenue?" },
        { title: "Delivery", body: "How long does delivery take, and where is it slowest?" },
        { title: "Satisfaction", body: "Do faster deliveries lead to better reviews?" },
        { title: "Customers and sellers", body: "Who buys again, and which sellers are rated highest?" },
      ] },
    ],
  },
  {
    id: "analysis", title: "SQL analysis", wide: true,
    intro: "Three of those questions, answered. These queries were run for this portfolio and are not in the repository yet.",
    blocks: [{ kind: "visual", id: "analysis" }],
  },
  {
    id: "validation", title: "Testing the rules against real data", intro: "For this page, the schema's rules were checked against every row. Most hold. Three assumptions do not.",
    blocks: [
      { kind: "table", caption: "Declared rule against the actual data", head: ["Rule", "Rows that break it"], numeric: [1], rows: [
        ["Primary keys are unique, in the six tables checked", "0"], ["Every order item has an order, product and seller", "0"], ["Review scores are between 1 and 5", "0"], ["Prices and freight are not negative", "0"],
        ["Every product category has a translation", "13"], ["Payments have at least one installment", "2"], ["An order has at most one review", "547"],
      ] },
      { kind: "text", body: ["The first two exceptions would make the category foreign key and the installments check fail when they are added, so the data needs cleaning first. The third shows why I left the unique review rule out of the schema until it could be checked."] },
    ],
  },
  {
    id: "decisions", title: "Design decisions",
    blocks: [{ kind: "decisions", items: [
      { title: "Load first, add relationships after", why: "Foreign keys live in separate scripts, so tables can load in any order and problems show up in one place.", cost: "Bad rows can get in before the rules exist." },
      { title: "Use a two-column key for reviews", why: "The same review ID appears on more than one order 814 times. Review and order together are unique.", cost: "Joins must use the order, not the review ID alone." },
      { title: "Keep both customer IDs", why: "Olist gives a customer a new ID for every order. A second ID identifies the person, which is what repeat-purchase questions need.", cost: "It is easy to count orders as people by mistake." },
    ] }],
  },
  {
    id: "status", title: "What is done, and what is next",
    blocks: [{ kind: "table", caption: "Repository status", head: ["Part", "Status"], rows: [
      ["Schema for nine tables", "Done"], ["Foreign key and check constraints", "Written, waiting on data cleaning"], ["Python CSV loader and reset scripts", "Done"], ["Data dictionary, ERDs and table profiles", "Done"],
      ["Validation and cleaning SQL", "Planned"], ["Analysis queries, views and indexes", "Planned"], ["Functions and procedures", "Planned"],
    ] }],
  },
];

export type SchemaTable = { id: string; name: string; rows: string; columns: { name: string; key?: "PK" | "FK" | "PK, FK" }[]; col: number; row: number; note: string };
export const schemaTables: SchemaTable[] = [
  { id: "customers", name: "customers", rows: "99,441", col: 0, row: 0, note: "One row per order's customer record. customer_unique_id identifies the person.", columns: [{ name: "customer_id", key: "PK" }, { name: "customer_unique_id" }, { name: "customer_zip_code_prefix" }, { name: "customer_city" }, { name: "customer_state" }] },
  { id: "orders", name: "orders", rows: "99,441", col: 1, row: 0, note: "One row per order, with a timestamp for each step from purchase to delivery.", columns: [{ name: "order_id", key: "PK" }, { name: "customer_id", key: "FK" }, { name: "order_status" }, { name: "order_purchase_timestamp" }, { name: "order_approved_at" }, { name: "order_delivered_carrier_date" }, { name: "order_delivered_customer_date" }, { name: "order_estimated_delivery_date" }] },
  { id: "order_reviews", name: "order_reviews", rows: "99,224", col: 2, row: 0, note: "Scores and comments. A review ID can repeat, so the key uses both columns.", columns: [{ name: "review_id", key: "PK" }, { name: "order_id", key: "PK, FK" }, { name: "review_score" }, { name: "review_comment_title" }, { name: "review_comment_message" }, { name: "review_creation_date" }, { name: "review_answer_timestamp" }] },
  { id: "order_payments", name: "order_payments", rows: "103,886", col: 0, row: 1, note: "An order can be paid in several parts, so payments outnumber orders.", columns: [{ name: "order_id", key: "PK, FK" }, { name: "payment_sequential", key: "PK" }, { name: "payment_type" }, { name: "payment_installments" }, { name: "payment_value" }] },
  { id: "order_items", name: "order_items", rows: "112,650", col: 1, row: 1, note: "One row per product in an order. Revenue questions start here.", columns: [{ name: "order_id", key: "PK, FK" }, { name: "order_item_id", key: "PK" }, { name: "product_id", key: "FK" }, { name: "seller_id", key: "FK" }, { name: "shipping_limit_date" }, { name: "price" }, { name: "freight_value" }] },
  { id: "sellers", name: "sellers", rows: "3,095", col: 2, row: 1, note: "Who fulfilled each item, and where they are.", columns: [{ name: "seller_id", key: "PK" }, { name: "seller_zip_code_prefix" }, { name: "seller_city" }, { name: "seller_state" }] },
  { id: "geolocation", name: "geolocation", rows: "1,000,163", col: 0, row: 2, note: "Many points per ZIP prefix. It joins by value to customers and sellers, with no foreign key.", columns: [{ name: "geolocation_zip_code_prefix" }, { name: "geolocation_lat" }, { name: "geolocation_lng" }, { name: "geolocation_city" }, { name: "geolocation_state" }] },
  { id: "products", name: "products", rows: "32,951", col: 1, row: 2, note: "Size, weight and category. The spelling “lenght” comes from the source data.", columns: [{ name: "product_id", key: "PK" }, { name: "product_category_name", key: "FK" }, { name: "product_name_lenght" }, { name: "product_description_lenght" }, { name: "product_photos_qty" }, { name: "product_weight_g" }, { name: "product_length_cm" }, { name: "product_height_cm" }, { name: "product_width_cm" }] },
  { id: "translation", name: "category_translation", rows: "71", col: 2, row: 2, note: "Portuguese to English category names. Two categories used by products are missing.", columns: [{ name: "product_category_name", key: "PK" }, { name: "product_category_name_english" }] },
];
/** Parent, child. */
export const schemaLinks: [string, string][] = [["customers", "orders"], ["orders", "order_reviews"], ["orders", "order_payments"], ["orders", "order_items"], ["sellers", "order_items"], ["products", "order_items"], ["translation", "products"]];
