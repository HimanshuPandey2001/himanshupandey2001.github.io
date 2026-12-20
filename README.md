# Himanshu Pandey · Data engineering

[**Open the portfolio**](https://himanshupandey2001.github.io/) · [Project highlights PDF](https://himanshupandey2001.github.io/highlights.pdf) · [LinkedIn](https://www.linkedin.com/in/himanshu-pandey-371889272/)

Try a small order pipeline, check a merchant payout or compare funnel conversion rates. Each example runs in your browser. The project write-ups show separately recorded results from synthetic Python and SQL workloads.

[![Portfolio preview showing Himanshu Pandey and the data flow diagram](docs/preview.png)](https://himanshupandey2001.github.io/)

## Try an example

| Project | What you can change |
| --- | --- |
| [PayFlow](https://himanshupandey2001.github.io/#project/payflow) | Adjust refunds and merchant fees, then inspect the recorded replay. |
| [FleetPulse](https://himanshupandey2001.github.io/#project/fleetpulse) | Move a sensor reading through a delay threshold or remove its shipment key. |
| [Retail Lakehouse](https://himanshupandey2001.github.io/#project/retail) | Fix an invalid quantity, rebuild eight sample events and compare the current orders. |
| [CRM Lead Funnel](https://himanshupandey2001.github.io/#project/crm) | Select channels and compare overall and stage conversion using the same cohort. |
| [QuickMart](https://himanshupandey2001.github.io/#project/quickmart) | Read a feed twice, then introduce a late order behind the watermark. |

The page contains original browser examples and aggregate results. The Python pipelines, private data files, credentials and internal logs are outside this repository. No cloud service or external database runs when a visitor opens a project.

## Add or update a project

[Open the editor](https://himanshupandey2001.github.io/editor.html) · [Hinglish instructions](UPDATE.md) · [Edit projects.json on GitHub](https://github.com/HimanshuPandey2001/himanshupandey2001.github.io/edit/main/docs/projects.json)

The editor prepares a complete JSON file locally. Only a user with repository write access can publish it. New cards use a default illustration and a detail view. Existing project IDs and interactive examples survive edits. A new custom calculator requires JavaScript. The PDF and this README are independent snapshots and can be refreshed separately.

## How it runs

GitHub Pages serves `docs/` from the default branch. `index.html` provides the page shell, `site.js` renders project cards and interactions, and `style.css` handles layout, themes and reduced motion. The only persistent preference is the chosen theme. Resetting an example or closing it does not change another visitor's data.

Run `python -m http.server 8000 --bind 127.0.0.1 --directory docs` from the repository root and open [localhost](http://127.0.0.1:8000/). A web server is needed for the JSON request. Run `python tests/check.py` to validate the public project list. The browser job exercises the site on a local server with Chrome. A successful test job is separate from a Pages deployment.

The self-hosted [Manrope font](https://github.com/google/fonts/tree/main/ofl/manrope) uses the [SIL Open Font License](docs/fonts/OFL.txt).
