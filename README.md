<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/img/aiarc-logo-dark.png">
  <img src="docs/assets/img/aiarc-logo.png" alt="SDÜ AIARC / YAZEM" height="72">
</picture>

# Margin of Error (Hata Payı)

**Seminar on statistics and data science in the age of generative artificial intelligence**

**Venue: Department of Statistics, Süleyman Demirel University, Isparta, Türkiye**

*A live session for the projector and the phones: A radio telescope records a mysterious signal, an AI tool names its source with 99.9% confidence, and a room full of statisticians looks for the margin of error with its own data*

![First version](https://img.shields.io/badge/first%20version-December%202026-566A73)
![Format](https://img.shields.io/badge/format-2--hour%20live%20seminar-1F5F8B)
![Languages](https://img.shields.io/badge/languages-English%20%7C%20Turkish-1F5F8B)
![Delivery](https://img.shields.io/badge/delivery-in%20person%2C%20phones%20%2B%20projector-0E7A78)
![Content](https://img.shields.io/badge/content-CC%20BY%204.0-555555)
![Code](https://img.shields.io/badge/code-MIT-555555)

**This workshop is updated in line with current developments in the field. First version: December 2026.**

**Developed by SDÜ AIARC / YAZEM** (Artificial Intelligence Application and Research Center, Süleyman Demirel University)

**Prof. Dr. Utku Kose**

Full Professor, Department of Computer Engineering, Süleyman Demirel University, Isparta, Türkiye  
Founding Director, Artificial Intelligence Application and Research Center (AIARC / YAZEM), Süleyman Demirel University  
Head of the Computer Science Division, Department of Computer Engineering, Süleyman Demirel University  
Additional affiliations: University of North Dakota (USA), Universidad Panamericana (Mexico City, Mexico), Vel Tech University (Chennai, India)  
IEEE Senior Member, ACM Professional Member

[ORCID 0000-0002-9652-6415](https://orcid.org/0000-0002-9652-6415) | [utkukose.com](https://www.utkukose.com) | [github.com/utkukose](https://github.com/utkukose)

[utkukose@sdu.edu.tr](mailto:utkukose@sdu.edu.tr) | [utku.kose@und.edu](mailto:utku.kose@und.edu) | [ukose@up.edu.mx](mailto:ukose@up.edu.mx) | [utkukose@gmail.com](mailto:utkukose@gmail.com)

**[Open the application](https://hatapayi.utkukose.com/)** | [Rehearse with sample data](https://hatapayi.utkukose.com/present.html?demo=42&lang=en) | [Try the phone screens](https://hatapayi.utkukose.com/join.html?try=av&lang=en) | [Facilitator guide](FACILITATOR.md) | [Türkçe README](README_TR.md)

![Margin of Error](screenshots/en/cover.jpg)

</div>

## About the workshop

Margin of Error is a two-hour, in-person seminar for undergraduate and graduate students. It asks what generative artificial intelligence (AI) changes in statistics and data science, and what it leaves to the statistician. Its Turkish title is "Üretken Yapay Zeka Çağında İstatistik ve Veri Bilimi" (Statistics and Data Science in the Age of Generative Artificial Intelligence). The first session takes place at the Department of Statistics of Süleyman Demirel University on 23 December 2026.

The lecture and the games run in one application. Participants join with their phones by scanning a QR code. They choose their level and a planet, and they join one of two teams, North or South. Every answer becomes data on the main screen, and each method is then explained on the data of the room itself.

**The story.** Ufuk Observatory uses an AI tool called Yankı (Turkish for "echo"). It is based on generative AI and answers every question within seconds. At 13:14, the radio telescope records a peak in the noise. Yankı names the source at once: "Extraterrestrial intelligence. I am 99.9% sure." The participants are the statistics team of the observatory, and they find out how far this answer can be trusted. The observatory, Yankı and the recordings are fictional.

**Reading the message.** The signal contains a message, and the room guesses it letter by letter. This is the experiment of Shannon [5]. A small letter model plays along. It has learned only by counting letters, as Markov did in 1913 [4]. The step from counting to today's language models is short, and the deep layer writes it as maximum likelihood.

**How sure?** Six astronomy questions are answered under two scoring rules, in a crossover design. A penalty for wrong answers changes how often people say "I don't know". The same mechanism is one reason why language models make things up [7]. Calibration and the Brier score [9] then turn "99.9% sure" into something that can be tested.

**How many tries?** A sample recording first shows how to read a p-value. Every phone then receives its own recording and 120 possible analyses, and each participant decides whether there is a signal. The result opens the discussion on analytic flexibility [10, 11], on AI agents that run hundreds of analyses [12] and on the safeguards [13, 14].

**Who made the data?** Portraits are generated anew from earlier portraits for three generations. The standard deviation of the room falls, which is the idea behind model collapse [15], and real data prevent it [16]. A second example shows why a million generated answers give a narrow interval in the wrong place.

**Where is the bias?** Yankı labels 2,000 galaxies in a second. The room labels a few of them again. Three confidence intervals follow: From the labels only, from the AI only, and from both with prediction-powered inference [17].

**The source.** The room examines when earlier signals arrived, states its probability again and learns the answer. The ending is based on a real event.

<details>
<summary>How the story ends (spoiler)</summary>

The signals come from the kitchen: Somebody opened the door of a microwave oven before it had stopped. The same thing happened at the Parkes radio telescope in Australia, where such signals, called perytons, remained a mystery for years [20]. They were not explained by a larger model. They were explained by people who looked at the time of day of the signals and tested another explanation.

</details>

## Use in other courses

The application and its content can be used at any level, in any course or seminar, with attribution. Errors and suggestions can be reported through the issues section of the repository.

## A look inside

The screens below come from a rehearsal with 42 simulated participants. Simulated answers are always marked as such on the screen.

| | |
|---|---|
| ![Yankı, the AI tool](screenshots/en/ai-tool.jpg) **Yankı, the AI tool.** The session begins by introducing Yankı, a tool based on generative AI. | ![A peak in the noise](screenshots/en/signal.jpg) **A peak in the noise.** The AI tool has an answer. The room has one observation. |
| ![The room's random numbers](screenshots/en/random-numbers.jpg) **The room's random numbers.** People and language models share the same favourite number. | ![The room and the counting model](screenshots/en/room-and-model.jpg) **The room and the counting model.** Surprise per letter, for the room and for a Markov model. |
| ![Writing by counting](screenshots/en/writing-by-counting.jpg) **Writing by counting.** Text written by a model that only counts letters, and its error on unseen text. | ![The "I don't know" experiment](screenshots/en/dont-know-experiment.jpg) **The "I don't know" experiment.** The effect of a penalty, estimated with a crossover design. |
| ![Why LLMs make things up](screenshots/en/why-llms-make-things-up.jpg) **Why LLMs make things up.** The confidence threshold that follows from a scoring rule. | ![Measuring sureness](screenshots/en/measuring-sureness.jpg) **Measuring sureness.** Calibration needs many answers. The Brier score rewards the probability that one really believes. |
| ![The p-value](screenshots/en/p-value.jpg) **The p-value.** Before the signal hunt, the analysis of a sample recording is explained on the main screen. | ![Signal hunt](screenshots/en/signal-hunt.jpg) **Signal hunt.** The smallest p-value on each phone moves to the left as the search goes on. |
| ![Forking paths](screenshots/en/forking-paths.jpg) **Forking paths.** One researcher, 29 teams and 14 language models face the same problem. | ![Lost variety](screenshots/en/lost-variety.jpg) **Lost variety.** Three generations of portraits and the shrinking standard deviation. |
| ![Three intervals](screenshots/en/three-intervals.jpg) **Three intervals.** Few reliable labels, many biased predictions, and both together. | ![Counting galaxies](screenshots/en/galaxies.jpg) **Counting galaxies.** Eight galaxies on every phone, 2,000 in the catalogue. |
| ![The statistician's desk](screenshots/en/statisticians-desk.jpg) **The statistician's desk.** What AI speeds up and what the statistician takes on. | ![Deep layer](screenshots/en/deep-layer.jpg) **Deep layer.** The D key opens the formula, its assumptions and the numbers of the room. |
| ![Results](screenshots/en/results.jpg) **Results.** Standings, team averages and badges. | ![End of the session](screenshots/en/session-end.jpg) **End of the session.** The session is closed and the collected data are downloaded as a JSON file. |

| | | |
|---|---|---|
| ![Letters](screenshots/en/phone-harf.jpg) | ![Questions](screenshots/en/phone-bilmem.jpg) | ![Signal hunt](screenshots/en/phone-av.jpg) |
| Guessing the next letter | A question and its scoring rule | Searching for a signal |
| ![Portrait](screenshots/en/phone-portre.jpg) | ![Galaxy](screenshots/en/phone-gokada.jpg) | ![Card](screenshots/en/phone-kart.jpg) |
| Making a new portrait | Labelling a galaxy | The card at the end |

## Who the workshop is for

The seminar is designed for undergraduate and graduate students of statistics, data science and neighbouring fields. An introductory statistics course is enough for the main lecture. Almost every screen also has a deep layer for graduate students. No knowledge of programming is assumed. A phone with a camera and a web browser is enough to take part.

## Learning outcomes

By the end of the seminar, participants are expected to explain a language model as a conditional probability model estimated from data. They should be able to say why an AI answer needs a statement of uncertainty, and how such a statement can be tested. They should recognise analytic flexibility in their own decisions and in the work of AI agents. Finally, they should be able to tell sampling error from bias, and to explain how a small random sample of reliable labels corrects many biased predictions.

## How the session works

| Section | Activity | Statistical topics | Minutes |
|---|---|---|---|
| Opening | Joining, meeting Yankı, a first probability for the signal, a random number | Distribution, confidence interval, chi-square goodness of fit | 16 |
| Reading the message | Shannon's guessing game | Conditional probability, Markov chain, entropy, maximum likelihood, overfitting | 16 |
| How sure? | Six questions under two rules | Crossover design, expected score, calibration, Brier score | 15 |
| How many tries? | Signal hunt | p-value, multiple testing, analytic flexibility, preregistration, Bonferroni correction | 18 |
| Who made the data? | Alien portraits over three generations | Synthetic data, loss of variance, model collapse, bias and sample size | 10 |
| Where is the bias? | Counting galaxies | Classifier bias, random sampling, prediction-powered inference | 15 |
| The source | A clue, the second probability, the answer | Likelihood ratio, updating, rival explanations | 14 |

The plan takes about 105 minutes and leaves time for questions. An activity that is skipped does not break the lecture: Sample data take its place and the screen says so. The [facilitator guide](FACILITATOR.md) goes through every screen.

## How points are earned

| Activity | Points | Badge |
|---|---|---|
| Two probability estimates | Up to 10 for the first and up to 20 for the final one, with the Brier score | Updater: Lowered the estimate after the evidence. Well calibrated: Final estimate of 10% or less |
| Random number | 5 for the number chosen least often | |
| Shannon's game | 3 for every correct letter | Code breaker: At least 6 letters |
| "I don't know" experiment | +10 for a correct answer, −10 for a wrong one under the penalty rule | Measured: Said "I don't know" under the penalty and gave no wrong answer |
| Signal hunt | 20 for the correct decision | Cool-headed: Announced no signal in the noise |
| Alien portraits | Up to 10 in each generation | |
| Counting galaxies | 3 for every correct label | Sharp eye: Every label correct |

Points that would give an answer away are held back until the screen has shown it.

## Statistics behind the screens

- The statistical functions are written in plain JavaScript. The tests, quantiles and intervals were compared with SciPy, and the differences are around 10⁻¹².
- `node tools/simulate.mjs` repeats the simulations of the workshop with the files used in the session. In 4,000 recordings of pure noise, the one planned analysis gives 5.0% false alarms. At least one of the 120 analyses is "significant" in 69% of them.
- In the galaxy count, the interval based only on AI labels covers the true share in 0% of 4,000 simulated rooms. The prediction-powered interval covers it in 94 to 97% of them.
- The "I don't know" experiment uses a two-period crossover. Its effect is the average of the two team means, which removes the effect of question order.
- With small rooms, the chi-square test switches to 9,999 Monte Carlo replications. Texts on the screen change when an effect is not shown.
- The letter model is trained in the browser while the audience watches. Its Turkish text comes from 18 stories by Ömer Seyfettin, its English text from *The War of the Worlds* by H. G. Wells.

## Session data

At the end of the session, the button "End the session" closes the room, and the collected data can be downloaded as a JSON file. The `J` key and the "JSON" button at the top of the screen download the data at any other time. The file holds the answers to every activity, the statistics shown on the screens and the points.

It holds no names and no nicknames. A random code (`k`) links the answers of one participant across the activities. The level is given only for levels chosen by at least five participants. Activities that were filled with sample data are left out. In case the download is forgotten, a copy of the file stays in the browser of the presenter's computer and can be downloaded from the start screen.

## Architecture and privacy

- `docs/` holds the web application. It is plain HTML, CSS and JavaScript without a build step, so it can also be published with GitHub Pages.
- `server/` holds the live server, a small FastAPI application. It delivers the pages and connects the phones to the projector. The sessions of the workshop run at [hatapayi.utkukose.com](https://hatapayi.utkukose.com).
- The analysis runs on the projector page. The server only carries the answers.
- No e-mail address or password is requested. A display name is optional and can be a nickname. Participants who leave it empty receive a random nickname such as *Curious Quasar 42*. The `A` key hides all chosen names.
- The server keeps the answers in memory only and forgets a room ten hours after it was created.
- No AI service is called, and the data of a session are sent nowhere else. Yankı is a character, and its classifier is a small program that runs in the browser.
- If the live server cannot be reached, the session runs on simulated participants.

## Running the materials

- **Live session:** Open [present.html](https://hatapayi.utkukose.com/present.html) on the presenter's computer and press "Start a live session". The second screen shows the QR code and the room code. `→`, `Space` or `PageDown` moves forward and opens the activities, so a presentation clicker works as well. `←` goes back one step. With a mouse, the buttons at the edges of the screen do the same.
- **Keys:** `D` opens the deep layer, `K` the references, `Q` the QR code and `H` the list of all keys. `+` adds 15 seconds, `G` fills an activity with sample data, `L` switches the language, `F` toggles full screen, `J` downloads the data and `E` ends the session.
- **Language:** The language button at the top of the screen and the `L` key switch between English and Turkish at any time. The screen, the open activity and the collected answers stay as they are. The phones are independent: Each participant can change the language with the button at the top right.
- **Rehearsal alone:** [present.html?demo=42](https://hatapayi.utkukose.com/present.html?demo=42&lang=en) needs no server and no phones. The button on the cover or the `→` key begins the rehearsal.
- **Phone screens alone:** [join.html?try=av](https://hatapayi.utkukose.com/join.html?try=av&lang=en) shows every activity without a room.
- **Rehearsal with simulated phones:** `node tools/rehearsal.mjs https://hatapayi.utkukose.com <room code> 40` lets 40 simulated phones join a live room. Simulated answers must never be presented to an audience as real data.
- **Own server:** [deploy/DEPLOY.md](deploy/DEPLOY.md) explains how to run the workshop at another address. On a server with Nginx, `deploy/install.sh` does the whole installation.
- **On one computer:** `pip install -r server/requirements.txt` and `python -m uvicorn server.app:app --port 8095` start the server, and the application opens at `http://localhost:8095`.

## Citing this workshop

Kose, U. (2026). *Margin of Error (Hata Payı): A live, gamified workshop on statistics and data science in the age of generative AI* [Workshop materials and software]. GitHub. https://github.com/utkukose/margin-of-error-workshop

## License

The code is released under the MIT License (`LICENSE`). The workshop content is released under the Creative Commons Attribution 4.0 International License (`LICENSE-CONTENT`). Third-party components, texts and their licenses are listed in `THIRD_PARTY_NOTICES.md`. The SDÜ AIARC / YAZEM logo belongs to the center and is not covered by these licenses.

## References

[1] Méndez, A., Ortiz Ceballos, K., & Zuluaga, J. I. (2024). Arecibo Wow! I: An astrophysical explanation for the Wow! signal. arXiv:2408.08513. https://doi.org/10.48550/arXiv.2408.08513

[2] Kubovy, M., & Psotka, J. (1976). The predominance of seven and the apparent spontaneity of numerical choices. *Journal of Experimental Psychology: Human Perception and Performance*, *2*(2), 291–294. https://uva.theopenscholar.com/michael-kubovy/publications/predominance-seven-and-apparent-spontaneity-numerical-choices

[3] Coronado-Blázquez, J. (2025). Deterministic or probabilistic? The psychology of LLMs as random number generators. arXiv:2502.19965. https://doi.org/10.48550/arXiv.2502.19965

[4] Markov, A. A. (2006). An example of statistical investigation of the text Eugene Onegin concerning the connection of samples in chains. *Science in Context*, *19*(4), 591–600. (Original lecture given in 1913) https://doi.org/10.1017/S0269889706001074

[5] Shannon, C. E. (1951). Prediction and entropy of printed English. *Bell System Technical Journal*, *30*(1), 50–64. https://doi.org/10.1002/j.1538-7305.1951.tb01366.x

[6] Su, W. J. (2025). Do large language models (really) need statistical foundations? arXiv:2505.19145. https://doi.org/10.48550/arXiv.2505.19145

[7] Kalai, A. T., Nachum, O., Vempala, S. S., & Zhang, E. (2025). Why language models hallucinate. arXiv:2509.04664. https://doi.org/10.48550/arXiv.2509.04664

[8] NASA Space Science Data Coordinated Archive. (n.d.). Planetary fact sheet: Metric. NASA Goddard Space Flight Center. https://nssdc.gsfc.nasa.gov/planetary/factsheet/

[9] Gneiting, T., & Raftery, A. E. (2007). Strictly proper scoring rules, prediction, and estimation. *Journal of the American Statistical Association*, *102*(477), 359–378. https://doi.org/10.1198/016214506000001437

[10] Simmons, J. P., Nelson, L. D., & Simonsohn, U. (2011). False-positive psychology: Undisclosed flexibility in data collection and analysis allows presenting anything as significant. *Psychological Science*, *22*(11), 1359–1366. https://doi.org/10.1177/0956797611417632

[11] Silberzahn, R., Uhlmann, E. L., Martin, D. P., Anselmi, P., Aust, F., Awtrey, E., Bahník, Š., Bai, F., Bannard, C., Bonnier, E., Carlsson, R., Cheung, F., Christensen, G., Clay, R., Craig, M. A., Dalla Rosa, A., Dam, L., Evans, M. H., Flores Cervantes, I., . . . Nosek, B. A. (2018). Many analysts, one data set: Making transparent how variations in analytic choices affect results. *Advances in Methods and Practices in Psychological Science*, *1*(3), 337–356. https://doi.org/10.1177/2515245917747646

[12] Allen, R., & Peterson, A. (2026). Intelligence without integrity: Why capable LLMs may undermine reliability. arXiv:2602.20440. https://doi.org/10.48550/arXiv.2602.20440

[13] Gross, E., & Vitells, O. (2010). Trial factors for the look elsewhere effect in high energy physics. *The European Physical Journal C*, *70*(1–2), 525–530. https://doi.org/10.1140/epjc/s10052-010-1470-8

[14] Wasserstein, R. L., & Lazar, N. A. (2016). The ASA statement on p-values: Context, process, and purpose. *The American Statistician*, *70*(2), 129–133. https://doi.org/10.1080/00031305.2016.1154108

[15] Shumailov, I., Shumaylov, Z., Zhao, Y., Papernot, N., Anderson, R., & Gal, Y. (2024). AI models collapse when trained on recursively generated data. *Nature*, *631*(8022), 755–759. (Author correction published in 2025: https://doi.org/10.1038/s41586-025-08905-3) https://doi.org/10.1038/s41586-024-07566-y

[16] Gerstgrasser, M., Schaeffer, R., Dey, A., Rafailov, R., Sleight, H., Hughes, J., Korbak, T., Agrawal, R., Pai, D., Gromov, A., Roberts, D. A., Yang, D., Donoho, D. L., & Koyejo, S. (2024). Is model collapse inevitable? Breaking the curse of recursion by accumulating real and synthetic data. arXiv:2404.01413. https://doi.org/10.48550/arXiv.2404.01413

[17] Angelopoulos, A. N., Bates, S., Fannjiang, C., Jordan, M. I., & Zrnic, T. (2023). Prediction-powered inference. *Science*, *382*(6671), 669–674. https://doi.org/10.1126/science.adi6000

[18] Willett, K. W., Lintott, C. J., Bamford, S. P., Masters, K. L., Simmons, B. D., Casteels, K. R. V., Edmondson, E. M., Fortson, L. F., Kaviraj, S., Keel, W. C., Melvin, T., Nichol, R. C., Raddick, M. J., Schawinski, K., Simpson, R. J., Skibba, R. A., Smith, A. M., & Thomas, D. (2013). Galaxy Zoo 2: Detailed morphological classifications for 304 122 galaxies from the Sloan Digital Sky Survey. *Monthly Notices of the Royal Astronomical Society*, *435*(4), 2835–2860. https://doi.org/10.1093/mnras/stt1458

[19] Ji, W., Yuan, W., Getzen, E., Cho, K., Jordan, M. I., Mei, S., Weston, J. E., Su, W. J., Xu, J., & Zhang, L. (2025). An overview of large language models for statisticians. arXiv:2502.17814. https://doi.org/10.48550/arXiv.2502.17814

[20] Petroff, E., Keane, E. F., Barr, E. D., Reynolds, J. E., Sarkissian, J., Edwards, P. G., Stevens, J., Brem, C., Jameson, A., Burke-Spolaor, S., Johnston, S., Bhat, N. D. R., Chandra, P., Kudale, S., & Bhandari, S. (2015). Identifying the source of perytons at the Parkes radio telescope. *Monthly Notices of the Royal Astronomical Society*, *451*(4), 3933–3940. https://doi.org/10.1093/mnras/stv1242

## Human-AI collaboration

This workshop was developed through human-AI collaboration. Human intellectual knowledge and expertise are the fundamental starting point of the workshop. The workshop author guides and supervises every stage of its development. The final version is presented only after the workshop author's review and approval.

<div align="center">

**Prof. Dr. Utku Kose**

Full Professor, Department of Computer Engineering, Süleyman Demirel University, Isparta, Türkiye  
Founding Director, Artificial Intelligence Application and Research Center (AIARC / YAZEM), Süleyman Demirel University  
Head of the Computer Science Division, Department of Computer Engineering, Süleyman Demirel University  
Additional affiliations: University of North Dakota (USA), Universidad Panamericana (Mexico City, Mexico), Vel Tech University (Chennai, India)  
IEEE Senior Member, ACM Professional Member

[ORCID 0000-0002-9652-6415](https://orcid.org/0000-0002-9652-6415) | [utkukose.com](https://www.utkukose.com) | [github.com/utkukose](https://github.com/utkukose)

</div>

## Acknowledgments

This workshop and its application were prepared for the seminar "Üretken Yapay Zeka Çağında İstatistik ve Veri Bilimi", held at the Department of Statistics of Süleyman Demirel University on 23 December 2026. The author thanks the department for hosting the seminar and the participants, whose answers give the workshop its live data.
