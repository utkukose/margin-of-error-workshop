# Facilitator guide

*A screen-by-screen guide to a Margin of Error session. Written for the seminar of 23 December 2026 and reusable in other courses and seminars.*

**This guide is updated in line with current developments in the field. First version: December 2026.**

The guide gives away the end of the story. It should not be shared with participants before the session.

## Before the session

1. Open [hatapayi.utkukose.com/present.html](https://hatapayi.utkukose.com/present.html) on the presenter's computer, press "Start a live session" and switch to full screen with `F`.
2. Join the room with two phones. One should use mobile data, the other the wireless network of the room.
3. After the test, the `X` key deletes the answers. The session can also be ended and a new one started.
4. If the internet connection fails, the session can continue with "Rehearse with sample data". The screens are the same. The data are simulated and marked as such.

## Main keys

| Key | What it does |
|---|---|
| `→`, `Space`, `PageDown` | Moves forward, opens an activity, closes an open activity early |
| `←`, `PageUp` | Goes back one step |
| `Shift` + `→` | Jumps to the next scene |
| `D` | Opens and closes the deep layer |
| `+` | Adds 15 seconds |
| `Q` | Shows the QR code for late arrivals |
| `G` | Fills the activity with sample data |
| `A` | Replaces all names with nicknames if somebody enters an unsuitable name |
| `J` | Downloads the collected data as a JSON file |
| `E` | Ends the session |
| `L` | Switches the language of the main screen |
| `K`, `H` | References and all shortcuts |

When the mouse moves, back and forward buttons appear at the edges of the screen. The language button, "JSON" and "End the session" are at the top.

The language button and the `L` key switch between English and Turkish at any time. The screen, the open activity and the collected answers stay as they are. The phones are independent: Each participant can change the language with the button at the top right. The message of the letter game stays in the language in which the game was opened.

## Flow

### Opening, 16 minutes

**Cover, 2 min.** It stays on the screen while people take their seats.

**Joining, 4 min.** The room scans the code. There is no need to wait for everyone, since late arrivals can join at any time.

**Yankı, the AI tool, 2 min.** This screen introduces Yankı as a tool based on generative AI and explains what generative AI is. The first `→` shows what Yankı is used for, and the second what the participants will do. The certain answer to the question about the weather can be pointed out, but the margin of error should not be discussed yet.

**A signal, 3 min.** The first `→` lets Yankı name the source, the second points out that the answer has no margin of error, and the third shows the real "Wow!" signal. Main idea: There is one observation and one certain answer. Neither of them gives a margin of error.

**First estimate, 2 min.** `→` starts a window of 35 seconds. On the result screen, the dots show the distribution of the room and the red line the confidence interval of the mean. The same question returns at the end.

**A random number, 3 min.** The window lasts 20 seconds. The room will probably pile up on 7. The last step shows the same tendency in LLMs. Main idea: A generated answer is not a sample.

### Reading the message, 16 minutes

**The next letter, 4 min.** Markov, Shannon and today's language models estimate the same conditional probability. The difference is the length of the context and the number of parameters. The deep layer has the chain rule and Markov's own count.

**Shannon's game, 3 min.** The English message has ten letters to guess, the Turkish one eleven, with 9 seconds each. When everyone has answered, `→` closes the window early. The guesses of the room appear between the letters, and the next letter opens by itself.

**The room and the model, 3 min.** The surprise per letter, in bits, is compared for the room and the counting model. Yankı reads the message as a spaceship. The deep layer has cross-entropy and perplexity.

**Writing by counting, 4 min.** Each `→` adds one letter of context, and the text begins to look like a language. Keys `1` to `9` generate new text. The last step shows the error on text that the model has never seen.

**Four questions, 2 min.** The rest of the session is built around these four questions.

### How sure?, 15 minutes

**The "I don't know" experiment, 5 min.** Six questions are answered in 100 seconds. North answers the first three without a penalty and the last three with it. South has the reverse order. The result screen gives the effect of the penalty with its confidence interval, and the next step shows the correct answers. If the interval includes zero, the sentence on the screen changes by itself.

**Why LLMs make things up, 5 min.** Keys `1` to `4` change the penalty for a wrong answer. With a penalty c, the threshold is c / (1 + c). Main idea: In a test that counts only correct answers, making something up never hurts.

**Measuring sureness, 4 min.** Calibration cannot be measured from a single answer. Under the Brier score, the best strategy is to state the probability one believes. The deep layer has the decomposition.

**Standings, 1 min.** A short pause.

### How many tries?, 18 minutes

**The p-value, 2 min.** A sample recording introduces the screen that the phones will show in the signal hunt. The first step explains the blue and the light dots and why the two means are compared. The first `→` explains what the p-value means. The second `→` changes two options, and the p-value falls from 0.567 to 0.041. A click on an option of the drawn phone computes the p-value again, so other analyses can be shown as well. The last question goes to the room. The facilitator should not say yet that the sample recording holds no signal.

**Signal hunt, 3 min.** The window lasts 90 seconds. The facilitator should not say here that the recordings are pure noise. The dots on the screen slide below 0.05 as the search goes on. The number next to the clock counts the participants who have marked a decision.

**What the hunt found, 6 min.** The announced signals are read out, followed by a short pause. `→` brings "It was all noise". The next step returns to the sample recording and shows three of its p-values side by side: 0.567 in the first analysis, 0.041 after two choices and 0.950 in the planned analysis. Main idea: The recording is the same, only the analysis has changed. For all recordings together, the planned analysis and the smallest p-values then appear side by side. The last step shows how many recordings give a "significant" result when all 120 analyses are tried. The expected share is about 70%.

**Forking paths, 4 min.** Researchers, 29 teams and LLMs meet the same problem. The third chart is schematic and carries no numerical values.

**Before AI runs the analysis, 3 min.** Four safeguards: The plan, the number of tries, the adjusted threshold and all paths.

### Who made the data?, 10 minutes

**Alien portraits, 3 min.** Three generations follow each other, 24 seconds each, and move on by themselves.

**Lost variety, 4 min.** The standard deviation falls from generation to generation. In the last step, a dashed line simulates what would have happened if real data had stayed in the pool.

**A million generated answers, 3 min.** The interval narrows as the sample grows, but it stays in the wrong place.

### Where is the bias?, 15 minutes

**Counting galaxies, 3 min.** The window lasts 60 seconds. Before it opens, it helps to stress that spirals seen from the side are spirals too.

**Three intervals, 5 min.** Each `→` adds an interval. The fourth step shows the true share. The last step shows what Yankı missed: Its training data had only galaxies seen from above.

**Few labels, many predictions, 3 min.** The same idea was tested with real galaxy data in Science.

**The statistician's desk, 4 min.** The work that AI speeds up and the work that the statistician takes on stand side by side.

### The source, 14 minutes

**A clue, 3 min.** All 25 earlier signals came in office hours. The source should not be revealed here.

**Final estimate, 2 min.** The window lasts 30 seconds. The change is computed within the people who answered both questions.

**The source of the signal, 4 min.** `→` moves the picture towards the kitchen, and the microwave oven appears. The next step tells the real event, and the last one gives the Brier scores.

**Checklist, 2 min.** Six questions for any AI result.

**Results, 2 min.** A personal card opens on the phones. It can be printed or saved as a PDF.

**Thank you, 1 min.** The QR code leads to the repository. After the questions, the session is ended.

## Ending the session and downloading the data

The button "End the session" or the `E` key opens a dialog. "End and download the data" closes the room, shows the closing screen on the phones and downloads the collected data. The file holds no names or nicknames.

If the page is closed before the session is ended, open the main screen again on the same computer. The start screen offers "Return to the open session" and "End the open session". The data of the last session can be downloaded there as well.

## When time is short

`Shift` + `→` skips a screen. "A million generated answers", "Few labels, many predictions" and "Forking paths" can be skipped with the least loss (10 minutes). Skipping the portraits and their result saves 7 more minutes. If the result screen of a skipped activity is opened, sample data take its place.

## When something goes wrong

| Situation | What to do |
|---|---|
| The main screen was closed or reloaded | Open the page again on the same computer and press "Return to the open session". Answers and points are kept |
| A phone lost its connection | It reconnects by itself and keeps its answers |
| A phone cannot scan the code | Type the address shown by `Q` and enter the room code |
| The live server cannot be reached | Continue with "Rehearse with sample data" |

## Questions that may come up

**Is Yankı a real LLM?** No, it is a fictional character. The program that labels the galaxies is real: It is a small classifier trained only on galaxies seen from above, and it runs in the browser.

**Are the 120 analyses independent?** No, they share the same data. The chance of at least one false alarm is therefore about 70% by simulation and not 99.8%. The deep layer of "What the hunt found" explains this.

**Is the assignment to teams random?** Not fully. It resembles minimisation: The levels are kept in balance across the two teams, and ties are broken by a random draw.

**Is there a carry-over effect in the crossover design?** It is expected to be small, because the rule is written above every question, but it is not tested in this session. The average of the two team means removes only the period effect.

**When does prediction-powered inference fail?** It loses its validity when the labelled records are not a random sample. If the AI predictions are unrelated to the labels, its interval can be wider than the interval from the labels alone.

**Is the portrait game the same as model collapse?** It is an analogy. Variety falls in the game because people average. In LLM training, collapse comes from finite samples and approximation error.

**Why 25 signals?** The number of perytons published until then was also 25. According to the paper, all came in office hours and most on weekdays.

---

Prof. Dr. Utku Kose | [utkukose@sdu.edu.tr](mailto:utkukose@sdu.edu.tr) | [ORCID 0000-0002-9652-6415](https://orcid.org/0000-0002-9652-6415) | Content CC BY 4.0
