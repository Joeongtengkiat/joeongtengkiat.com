/*
 * Projects and hackathons shown on the site.
 * Each entry becomes a card in the sidebar and a page at /work/<slug>.
 *
 * Fields:
 *   kind      'project' (green crater), 'hackathon' (blue crater) or 'internship' (yellow, linked from Experience)
 *   style     card look: 'inked' (shipped), 'stencil' (coursework), 'solid' (hackathon)
 *   builds    [{ title, text, points, images }]  -> one section per thing built (used for the internship page)
 *   images    [{ src, alt, caption }]   -> real screenshots (first one is the hero)
 *   ascii     fallback hero drawing when there are no images
 *   links     [{ label, url }]          -> buttons on the page (repo, live site, model...)
 *   noLinks   text shown when there are no links
 *   award     hackathons only: 'gold' | 'silver' | 'bronze' (sparkly outline) or 'finalist' (purple outline).
 *             Leave it out if there was no placing — the card stays plain blue.
 *   learnt    projects: the 'What I learnt' paragraph
 *   result    the badge text, e.g. '1ST PLACE · 13 TEAMS' or 'FINALIST · TOP 10'
 */
window.WORK = [
  /* ------------------------------ PROJECTS ------------------------------ */
  {
    slug: 'heat-stress-prediction',
    kind: 'project', style: 'stencil', crater: 'G-02',
    title: 'Predicting Urban Heat Stress',
    meta: 'SC3021 · REGRESSION',
    oneLiner: 'Climate and air-quality data in, a heat-stress forecast for 10 major cities out.',
    summary: [
      'A group project for SC3021 asking one question: how can we use climate data to predict heat stress? We merged three public datasets into one daily table covering 10 major cities from 2014 to 2024, then trained a regression model to predict the UTCI, a measure of how hot conditions actually feel to the human body.',
      'Tested on a full year it had never seen (2023), the model reached an R² of 0.927, with an average error of 2.0 °C. Mapped onto the five-level Copernicus heat-stress scale, it picked the right category 85% of the time, and every miss landed in a neighbouring category, never "No stress" on a dangerous day.'
    ],
    how: [
      'Data: daily weather from Kaggle, daily PM2.5 from Copernicus CAMS, and daily UTCI from Copernicus Thermal Trace as the target, merged on city and date into 40,180 rows.',
      'Cleaning: per-city outlier flags (extreme days are kept, because they are the signal), a log transform for heavily skewed rainfall, and date split into year, month and day of year.',
      'Feature engineering: geography (latitude, longitude, elevation, climate zone) plus two physiological features, Heat Index and Apparent Temperature.',
      'Model: a LightGBM regressor with a time-aware split (train 2014–2022, test 2023) so the model never sees the future.',
      'Findings: day of year, wind speed and apparent temperature matter most, and PM2.5 ranks in the top 5, so air quality really does shape heat stress.'
    ],
    learnt: 'I learnt about the importance of time in modelling, and about classification models. I also learnt how much good data and data gathering matter: each dataset we found did not have enough information on its own, so we had to find several and combine them into one big dataset before we could train. And I saw why volume matters for anything seasonal. The seasons in 2023 alone were very different from one another, so the model needs year-on-year data to learn them accurately.',
    stack: ['Python', 'pandas', 'NumPy', 'LightGBM', 'scikit-learn', 'Matplotlib', 'Google Colab'],
    images: [
      { src: '/img/work/sc3021-actual-vs-predicted.png', alt: 'Scatter plot of actual versus predicted UTCI for the 2023 test set. Points cluster tightly along the diagonal, R² = 0.9271.', caption: 'Predicted vs actual UTCI on the 2023 test year: R² = 0.927.' },
      { src: '/img/work/sc3021-confusion.png', narrow: true, alt: 'Confusion matrix of heat-stress categories. Most predictions sit on the diagonal, and every error falls in an adjacent category.', caption: 'Every misclassification lands in a neighbouring category, never a dangerous jump.' }
    ],
    links: [
      { label: 'Repo', url: 'https://github.com/Joeongtengkiat/Projects/tree/main/SC3021_Heat_Stress_Prediction' }
    ]
  },
  {
    slug: 'estonian-pos-tagging',
    kind: 'project', style: 'stencil', crater: 'G-01',
    title: 'Estonian POS Tagging',
    meta: 'HG2051 · NLP',
    oneLiner: 'NLTK vs a fine-tuned transformer: which one tags Estonian parts of speech better?',
    summary: [
      'A course project comparing two ways to label the part of speech of every word in Estonian sentences: a classic NLTK tagger, and a fine-tuned transformer.',
      'Both were trained on Universal Dependencies treebanks and tested on a 1968 Estonian Bible translation, older text neither model had seen. The fine-tuned transformer reached 88.4% accuracy there, more than double NLTK\'s 42%, and 97.8% on the modern treebank test set.'
    ],
    how: [
      'Training data: the Estonian Dependency Treebank (EDT) and the Estonian Web Treebank (EWT) from Universal Dependencies.',
      'The NLTK tagger was trained with cross-validation and saved as a reusable model.',
      'The transformer is XLM-RoBERTa fine-tuned for token classification with Hugging Face Transformers.',
      'The final model was then used to tag a partially annotated Estonian Bible corpus (TaggedPBC).'
    ],
    learnt: 'I learnt what pre-trained models actually do, and the different ways to train a model when data is limited. That matters for languages like Estonian: with fewer speakers, they are studied less, so there is far less labelled data to learn from.',
    stack: ['Python', 'NLTK', 'PyTorch', 'Hugging Face Transformers', 'scikit-learn'],
    images: [
      { src: '/img/work/hg2051-accuracy.png', alt: 'Bar chart of POS tagging accuracy. On the 1968 Bible text, NLTK scores 42.0% and XLM-RoBERTa 88.4%. On the modern UD test set, XLM-RoBERTa scores 97.8%.', caption: 'On older Bible text neither model trained on, the transformer more than doubles NLTK\'s accuracy.' },
      { src: '/img/work/hg2051-token-alignment.png', narrow: true, alt: 'Table showing how the words Hello and Estonian are split into sub-word tokens, with each word\'s tag kept on its first token and the rest marked -100.', caption: 'Aligning word-level tags to XLM-RoBERTa\'s sub-word tokens: each tag sits on a word\'s first token, the rest (-100) are ignored in training.' },
      { src: '/img/work/hg2051-training-loss.png', narrow: true, alt: 'Training loss curve falling steeply from about 0.56 to about 0.05 over 9,000 steps.', caption: 'Fine-tuning loss over about 9,000 steps.' }
    ],
    links: [
      { label: 'Repo', url: 'https://github.com/Joeongtengkiat/Projects/tree/main/HG2051_NLTKandBERT' },
      { label: 'Model on Hugging Face', url: 'https://huggingface.co/PitchayaS/xlm-roberta-estonian-pos' }
    ]
  },



  /* ---------------- INTERNSHIP (linked from the Experience panel) ---------------- */
  {
    slug: 'nook-theory',
    kind: 'internship', style: 'solid', crater: 'Y-01',
    title: 'Nook Theory',
    meta: 'AI SPECIALIST INTERN · AUG 2026 → NOW',
    oneLiner: 'What I built to bring AI into an Amazon business.',
    summary: [
      'Nook Theory sells home, travel and lifestyle products on Amazon. As the AI Specialist Intern, I integrate AI into how the business runs and automate the checks behind everyday decisions, so the team spends less time in spreadsheets and decides faster. Together, these automations cut the team\'s time on routine checks from a few hours to 30 minutes.',
      'Everything follows one rule: the tools flag, people decide. Nothing changes on the Amazon account until the owner has reviewed it.'
    ],
    disclaimer: 'The screenshots on this page are mock-ups made with fake products and numbers to protect the privacy of the company.',
    builds: [
      {
        title: 'Automated listing audit',
        text: 'The ads team only wants to put money behind listings that already convert, but checking every listing against competitors by hand took too long to do often.',
        flow: [
          { k: 'SOURCE', t: 'Amazon SP-API', d: 'Product and competitor listing data' },
          { k: 'RUNS ON', t: 'Audit script', d: 'Conversion checks, competitor comparison, copy and image flags. Hosted on AWS Lightsail.', hl: true },
          { k: 'OUTPUT', t: 'Weekly HTML report', d: 'Plus deeper monthly and quarterly passes' },
          { k: 'DELIVERY', t: 'Lark bot', d: 'Posts to the team chat; rerun on demand' }
        ],
        flowNote: '/S_rerun reruns with the weekly data; /L_rerun asks for the monthly inputs first.',
        images: [
          { src: '/img/work/nook-audit-hub.jpg', alt: 'Mock-up of the Listing Audit Hub: a sidebar of listings ranked by severity, a summary saying 4 of 12 listings lost money in the last 30 days with sales and ACoS figures, and a list of what changed since the last run.', caption: 'The Listing Audit Hub (mock-up, fake products and numbers).' },
          { src: '/img/work/nook-audit-lark.jpg', alt: 'Mock-up of the Lark chatroom: a teammate mentions the Listing Audit bot with /S_rerun, and the bot replies that the rerun has started and attaches the audit hub as an HTML file.', caption: 'A teammate triggers a rerun from Lark and the bot posts the updated hub (mock-up).' }
        ],
        points: [
          'Pulls product and competitor data from Amazon\'s Selling Partner API (SP-API).',
          'Weekly: an automated report on every listing, with conversion checks and suggested copy and image fixes.',
          'Monthly and quarterly: deeper passes on ratings, reviews, competitor ratings and A+ content.',
          'A Lark bot posts each report to the team chat, and anyone can rerun it with /S_rerun or /L_rerun.',
          'Runs on the company\'s AWS Lightsail server, so it keeps working without me.'
        ]
      },
      {
        title: 'Amazon fee monitor',
        text: 'Amazon fees are easy to miss: storage on stock that sits too long, a fee when inventory runs low, and warehousing costs. Each is small, but together they add up.',
        flow: [
          { k: 'SOURCE', t: 'Amazon exports', d: 'Inventory and advertising reports' },
          { k: 'CHECKS', t: 'Fee rules', d: 'Ageing stock, low inventory, AWD warehousing costs', hl: true },
          { k: 'OUTPUT', t: 'Flagged spreadsheet', d: 'Each issue flagged by type in Excel, with a suggested action' },
          { k: 'DECISION', t: 'Owner review', d: 'Nothing changes until it is approved' }
        ],
        points: [
          'Reads Amazon\'s inventory and advertising exports.',
          'Flags ageing stock before aged-inventory fees kick in, and suggests a stepped markdown.',
          'Flags SKUs at risk of the low-inventory-level fee, and calculates warehousing (AWD) costs.',
          'Rolls it up into a storage-fee summary in Excel.'
        ]
      },
      {
        title: 'FBA reimbursement checks',
        text: 'When Amazon loses or damages stock, or receives less than was shipped, the seller is owed money, but only if someone spots it. That checking used to fall to the owner.',
        flow: [
          { k: 'SOURCE', t: 'FBA reports', d: 'Shipments, receipts and warehouse events, via Scale Insights' },
          { k: 'CHECKS', t: 'Compare', d: 'Units shipped vs received; stock lost or damaged in the warehouse', hl: true },
          { k: 'OUTPUT', t: 'Likely claims', d: 'A short list in Excel instead of reports to compare by hand' },
          { k: 'DECISION', t: 'Owner files', d: 'The owner reviews and submits the claims' }
        ],
        points: [
          'Compares units shipped against units received.',
          'Flags stock reported lost or damaged in Amazon\'s warehouses.',
          'Leaves the owner with a short list of likely claims instead of spreadsheets to compare.'
        ]
      }
    ],
    stack: ['Claude', 'Claude Code', 'Amazon SP-API', 'Lark', 'AWS Lightsail', 'Scale Insights']
  },
  /* ----------------------------- HACKATHONS ----------------------------- */
  {
    slug: 'systemearth',
    kind: 'hackathon', style: 'solid', crater: 'B-03',
    title: 'SystemEarth',
    meta: 'HACK & HIRE · 2026',
    event: 'SystemEarth Hack & Hire 2026',
    result: '1ST PLACE · 13 TEAMS',
    award: 'gold',
    oneLiner: 'Fast, faithful EU deforestation checks for rubber plots, straight from satellite layers.',
    summary: [
      'The EU Deforestation Regulation (EUDR) says a farm plot passes if its land wasn\'t forest on 31 December 2020, or if that forest hasn\'t been cleared since. Checking that means reading about 20 satellite layers from 2000 to 2026.',
      'We squeezed those 21 layers — 234.5 MB for a single half-degree box — into one 32-bit number per pixel, stored it in Neon (cloud PostgreSQL), and checked whole batches of plots in one query, with exactly the answer the original layers give.',
      'Our showcase was natural rubber in Jambi, Sumatra: 36 million pixels at 10 m. Rubber is tricky — plantations look like forest and replanting looks like clearing — so clearing on rubber land is flagged "needs review", not failed.'
    ],
    how: [
      'Step 1 — compaction: one 10 m grid, only the facts the EUDR rule reads, with time stored as event years instead of yearly maps.',
      'Step 2 — storage in Neon, compared two ways: "stencils" (8×8 bitmaps zipped per 256×256 page, answered on your computer) vs "outlines" (PostGIS polygons, answered inside the database).',
      'A desktop app shows the map, lets you draw or load farms, and gives each one a verdict: compliant, not compliant, or needs review — including whether it sits in a protected area.',
      'A built-in benchmark compares the two approaches on batches of 1, 10, 100 and 1,000 farms.'
    ],
    reflection: 'Understanding the problem statement and being decisive about which area to evaluate were pivotal to our win. Deciding early and understanding our stakeholders\' needs let us tailor the final product to them, which I believe is what won it for us.',
    stack: ['Python', 'PostgreSQL + PostGIS (Neon)', 'rasterio', 'GeoPandas', 'PyQt5', 'Leaflet'],
    images: [
      { src: '/img/work/systemearth-app.jpg', alt: 'The desktop app: a satellite map of Jambi coloured by forest, deforestation and needs-review areas, with farm outlines labelled compliant or not compliant, and a results panel comparing the two storage approaches.', caption: 'The farm checker: every plot gets a verdict, and the panel on the right compares the two storage approaches.' },
      { src: '/img/work/systemearth-overview.jpg', alt: 'System overview diagram: 21 satellite layers are compacted by eudr_layers.py, stored in Neon PostgreSQL with PostGIS, then farm plots are checked in one batched query.', caption: 'From about 20 satellite layers to a plot verdict.' }
    ],
    links: [
      { label: 'Repo', url: 'https://github.com/Joeongtengkiat/Hackathons/tree/main/HackNhire_2026_First_place_Submission' }
    ]
  },
  {
    slug: 'aigc-detector',
    kind: 'hackathon', style: 'solid', crater: 'B-02',
    title: 'AIGC Image Detector',
    meta: 'TIKTOK TECHJAM · 2026',
    event: 'TikTok TechJam 2026',
    oneLiner: 'Spotting AI-generated images — even after they\'ve been compressed, blurred and reposted.',
    summary: [
      'A tool that flags AI-generated images, and measures how well that holds up after the things that happen to images online: JPEG compression, blurring, resizing and social-media reposts.',
      'We benchmarked it on 8,717 images (4,998 real, 3,719 AI-generated). In a robustness sweep on a 200-image sample, it scored 93.5% accuracy on untouched images and never fell below 91.0% across 7 kinds of edits at 5 strengths each, 35 combinations in total. The hardest case was cropping away half the image.'
    ],
    how: [
      'CLIP ViT-L/14 is used as a frozen feature extractor, with a small trained head on top.',
      'Every image is re-encoded as JPEG before it\'s analysed, so the model can\'t cheat by learning "real = JPEG, AI = PNG".',
      'Training images are put through compression, blur, noise, downscaling and repost chains, and the model is scored on its worst-case version of each image.',
      'Reports AUC alongside accuracy, since the best threshold shifts between image sets. Comes with a desktop app for browsing results and running robustness sweeps.'
    ],
    reflection: 'Different image generators create images in different ways, so images from one generator can look very different from another\'s. That meant our model needed data from many different generators to become robust, but we only found this out near the end of the hackathon. Our choice of pretrained model could also have been better had we done more research.',
    stack: ['Python', 'PyTorch', 'CLIP ViT-L/14', 'Hugging Face', 'scikit-learn', 'PyQt6'],
    images: [
      { src: '/img/work/aigc-robustness.jpg', alt: 'The desktop app\'s Robustness tab: a sweep of 7 image transforms at 5 severities, showing 93.5% accuracy on untouched images, a worst case of 91.0% for a 50% centre crop, and a chart where every transform stays close to the clean baseline.', caption: 'Robustness sweep in the desktop app: 93.5% on untouched images, and no worse than 91.0% across 35 transform and severity combinations.' },
      { src: '/img/work/aigc-images.jpg', alt: 'The desktop app\'s Images tab: a benchmark of 8,717 images listed with their scores, true labels and results, with a false positive marked in red and a preview of the selected photo.', caption: 'The Images view: every image in the 8,717-image benchmark with its score and result, false positives marked in red.' }
    ],
    links: [
      { label: 'Repo', url: 'https://github.com/Joeongtengkiat/Hackathons/tree/main/Tik-Tok_TechJam2026' }
    ]
  },
  {
    slug: 'naisc-singtel',
    kind: 'hackathon', style: 'solid', crater: 'B-01',
    title: 'Churn Under Drift',
    meta: 'NAISC × SINGTEL · 2026',
    event: 'National AI Student Challenge × Singtel 2026 · team Shaun-Coders',
    oneLiner: 'Predicting which customers will leave, when the data keeps shifting under you.',
    summary: [
      'Singtel\'s challenge: predict the probability that each customer churns — when the test period doesn\'t look like the months the model was trained on.',
      'Our pipeline measures that drift first, then reweights the training data towards the test period before training the model, so it learns from the customers that look most like today\'s.'
    ],
    how: [
      'Drift detection, one feature at a time: Kolmogorov–Smirnov, PSI and Wasserstein distance for numbers; chi-square or total variation distance for categories; Benjamini–Hochberg correction across all the tests.',
      'Drift detection across features: a classifier that tries to tell train from test, Maximum Mean Discrepancy, PCA-based tests, covariance shift, and leave-one-month-out scores to catch concept drift.',
      'Mitigation: every training row gets a weight — from feature proximity, category frequencies, month similarity and a density-ratio correction — combined and normalised before training a LightGBM model.',
      'Output: a churn probability for every customer.'
    ],
    reflection: 'As it was my first hackathon, there was a lot I didn\'t know about machine learning and data preprocessing. It was a humbling experience that showed us how little we really knew about machine learning and data science. But it was also an amazing learning opportunity: it deepened my understanding of both and left me with more questions to dwell on.',
    stack: ['Python', 'LightGBM', 'scikit-learn', 'SciPy', 'pandas', 'Streamlit', 'Plotly'],
    images: [
      { src: '/img/work/naisc-drift.jpg', alt: 'Heatmap of the top 15 features\' importance per month from January to October 2025. Contract dominates until July, then internet type, tenure and number of referrals take over from August.', caption: 'Why drift matters: "Contract" drives the model until July, then tenure and referrals take over.' }
    ],
    links: [
      { label: 'Repo', url: 'https://github.com/Joeongtengkiat/Hackathons/tree/main/Singtel%27s_National_AI_Challenge_2026' }
    ]
  }
];
