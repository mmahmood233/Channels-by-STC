# Channels by STC

An inventory and sales dashboard for a chain of phone shops. It tracks stock in every store, records sales and transfers, forecasts demand and suggests what to reorder.

![Dashboard with sales, alerts and stock totals](docs/screenshots/dashboard.png)

![Inventory across all branches](docs/screenshots/inventory.png)

![Revenue and best-selling devices](docs/screenshots/analytics.png)

## Features

- **Inventory**: stock per store, adjustments, low-stock alerts and transfers between stores
- **Sales and analytics**: sales entry with charts of revenue and stock movement
- **Demand forecast**: a Python linear-regression model that writes its results to the database
- **AI help**: a chatbot that answers questions about the data, and restock suggestions
- **Monthly report**: emailed on the first of each month by a scheduled job
- **Roles**: admin, store manager and warehouse manager, enforced by row-level security in the database
- **Audit log** of changes

## Stack

Next.js 16, React 19, TypeScript, Tailwind CSS 4, Recharts, Supabase (PostgreSQL and auth), OpenAI, Resend, and Python for the forecasts.

## Run it

You need Node.js and a Supabase project.

```bash
git clone https://github.com/mmahmood233/Channels-by-STC.git
cd Channels-by-STC
npm install
cp .env.example .env.local    # then fill in your own keys
```

Run the files in `supabase/migrations/` in order in the Supabase SQL editor, then create the demo users and start the app:

```bash
node scripts/seed-users.mjs
npm run dev
```

Open http://localhost:3000.

The OpenAI key is only needed for the chatbot and restock suggestions, and the Resend key only for the monthly email.

### Forecasts

```bash
cd python
pip install -r requirements.txt
python scripts/run_forecast.py
```



## How it is organised

```
src/app/(auth)/        login and password reset
src/app/(dashboard)/   the dashboard pages
src/app/api/           chatbot, restock, monthly report
supabase/migrations/   tables, views, security policies and functions
python/                demand forecasting
```
