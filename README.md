# Scotland's Hidden Divides

Two data-driven stories on transport access and housing affordability in Scotland, by 202304322.

**View the site:** https://yztnbwyb94-wq.github.io/P3272_202304322_A2/

## Stories

- **Story One — How Far Can You Get Without a Car?** Public transport accessibility to GPs, post offices and retail centres, and the cost of travelling without a car in minutes and pounds.
- **Story Two — A Home for Tourists, but Nowhere for Locals?** Short-term lets, student housing and housing affordability. Licence density is highest in rural and island council areas; neither licence density nor student bed provision tracks rents at council level.

## Visualisations

Seven interactive charts, embedded in the stories:

1. Share of residents within 15 minutes of a GP by public transport (choropleth, Flourish)
2. Public transport versus car journey times by community type (Flourish)
3. Ticket cost against journey time for representative routes (Flourish)
4. Short-term let licence density by council area (tile cartogram, Flourish)
5. Typical monthly accommodation cost by housing type, with a short-let companion chart (Datawrapper)
6. Licence density against average two-bedroom rent (scatter, Flourish)
7. Student beds per 100 students against rent (scatter, Flourish)

## Data sources

Scottish Government short-term lets licensing statistics (to 31 December 2025), housing stock by tenure, private sector rent statistics (2010–2025 and 2010–2026), Trends in Rural Scotland and SIMD 2020 travel times; Audit Scotland sustainable transport report; Scottish Funding Council student data; university and PBSA fee schedules; ScotRail, Citylink, Ember and CalMac fares and timetables. Full Harvard references are on the site's references page, and each chart caption states its sources and method.

## Structure

Static HTML/CSS with no build step: `index.html` and `story-one.html` (transport story), `story-two.html` (housing story), `references.html`, `style.css`. Served with GitHub Pages from the `main` branch root.
