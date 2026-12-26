# Revisit Atlas

**Can the same four visits reverse a wetland ranking without a single change in occupancy?**

A browser-based exercise on imperfect detection. It uses one fictional bird species, two fictional marshes and 24 fixed sampling stations.

## Run it in a minute

Open `index.html` in a browser with its three companion files (`style.css`, `survey.js`, `app.js`) in the same folder. No network, package installation, credentials or build step is needed. The reference links require internet access.

1. Choose a first impression. Open Inlet leads 6 to 3.
2. Visit both again. At three visits the cumulative totals tie. At four, the leader changes.
3. Reveal occupancy. Select R03, then R05. Both show 0000, with opposite underlying states.
4. Test the model. At four visits, a 35% single-visit detection probability leads to 82.1% detection under independence and 35.0% under perfect dependence. The slider leaves the survey histories intact.
5. Export the CSV with and without the answer key. Only visits through the selected round appear.

## What the numbers mean

The numerator counts stations where a bird has been detected at least once. Both denominators are 12. No station is counted twice.

| Marsh | Visit 1 | Through 2 | Through 3 | Through 4 | Occupied in key |
| --- | ---: | ---: | ---: | ---: | ---: |
| Reed Basin | 3 | 5 | 7 | 8 | 9 |
| Open Inlet | 6 | 7 | 7 | 7 | 7 |

The histories were deliberately constructed to show a rank reversal. The key is fixed over the four visits. No field survey, statistical fit or observed learning gain is claimed. This example cannot estimate actual marsh quality, bird abundance or conservation priority.

The separate model asks for the probability of at least one detection **given occupancy**. It assumes no false positives and fixed occupancy. With equal per-visit probability p and conditionally independent visits the chance of missing every time is (1 − p)^k. With perfectly linked visits the same Bernoulli outcome repeats. Neither calculation estimates the probability of presence given a history of zeros. Real observers should document effort, timing, habitat, observer and possible closure violations.

## Reproduce the checks

Run `node test.cjs` with Node.js 18 or newer. There are no dependencies. The checks cover cumulative counts and nested histories, station identities, the all-zero pair, eight CSV variants, input bounds and a separate enumeration of detection outcomes at 101 values of p, four visit counts and two dependence assumptions.

In `survey.js`, each five-character record contains the presence key followed by visits 1 to 4. In the CSV, 1 means a detection and 0 means no detection. The key column `synthetic_occupied` is exported only on reveal. The exercise is transparent, so the key is visible to anyone who reads the source.

## Scientific references

- [MacKenzie et al. (2002), Ecology, 83, 2248–2255](https://www.usgs.gov/publications/estimating-site-occupancy-rates-when-detection-probabilities-are-less-one) on occupancy and imperfect detection.
- [MacKenzie & Royle (2005), Journal of Applied Ecology](https://www.usgs.gov/publications/designing-occupancy-studies-general-advice-and-allocating-survey-effort) on allocating survey effort.
- [Cornell Lab of Ornithology, Bird Monitoring Methods](https://www.birds.cornell.edu/landtrust/bird-monitoring-methods/) for practical survey context.

## Authorship and scope

ESTONA commissioned this competition project. OpenAI ChatGPT and Codex devised the exercise, wrote the synthetic histories, copy, code and tests, drew the vector scenes in code and performed the software checks. No external datasets, photos, AI image services or third-party libraries are bundled. The cited authors and institutions have not reviewed or endorsed this exercise.
