# Test evidence and how to repeat it

## What's here

| Folder | Contents |
| --- | --- |
| `captures/run-1-original/` | The requests behind Lesson 4. `cap-01` to `cap-03` are the volunteer note, the tool result and the follow-up. The two `earlier-` files are from chats sent before them |
| `captures/run-2-no-key/` | The repeat, with no key |
| `captures/run-2-with-key/` | The repeat with a dummy key, which uses the app's other route |
| `reproduce/` | Three scripts, tidied from the originals. Run 2 used these |

The captures contain only invented data, plus Thunderbolt's own instructions to the model.

### License notice for the captures

The 11 files in `captures/` reproduce long passages of Thunderbolt's instructions, skill descriptions and tool descriptions. That text is copyright its authors and comes from [Thunderbolt](https://github.com/thunderbird/thunderbolt/tree/05c60e44cc060177a27bf18ab4e05555198d5eac), commit `05c60e4`.

> This Source Code Form is subject to the terms of the Mozilla Public License, v. 2.0. If a copy of the MPL was not distributed with this file, You can obtain one at https://mozilla.org/MPL/2.0/.

- **Where it comes from:** mainly `src/ai/prompt.ts`, `src/ai/prompts/`, `src/defaults/skills.ts`, `src/skills/` and `shared/agent-core/`. We searched the source for the opening or closing words of 104 longer lines. All but 8 were found, and those 8 are dates and our own invented text. No match was in the separately licensed `admin/` folder.
- **What we changed:** nothing in Thunderbolt's text. The files are recordings of requests, saved as JSON.
- **Not covered:** the invented messages, project text and `volunteer-update` skill, which are ours.

## Repeat it

You need Git, Node.js 22 or newer, [Bun](https://bun.sh), Python 3 and Playwright for Python with Chromium. We used Linux.

**1. Get the version we tested**

```bash
git clone https://github.com/thunderbird/thunderbolt
cd thunderbolt
git checkout 05c60e44cc060177a27bf18ab4e05555198d5eac
bun install
```

**2. Start the app with no server** (leave it running)

```bash
VITE_THUNDERBOLT_CLOUD_URL="" VITE_SKIP_ONBOARDING=true bunx vite --port 1421 --host 127.0.0.1
```

`VITE_SKIP_ONBOARDING` is a setting from the project's own tests. It skips the welcome screens in this local build. The first page load can take up to a minute.

**3. Start the recorder** in a second terminal, from `evidence/reproduce/`

```bash
node recorder.mjs captures-no-key
```

**4. Run the walkthrough** in a third terminal

```bash
pip install playwright && playwright install chromium
python3 walkthrough.py output-no-key
python3 summarize.py captures-no-key
```

**5. Try the other route.** Stop the recorder, start it with a new folder, then:

```bash
node recorder.mjs captures-with-key      # second terminal
python3 walkthrough.py output-with-key --with-key
python3 summarize.py captures-with-key
```

## What to expect

Three requests each time. The project instructions appear in all of them. The skill's full text appears only from the second request on. The third contains the whole conversation. Lengths will differ with the date, settings and version.

If the walkthrough can't find a button, the app has probably changed. Check the commit first.

## What this doesn't show

How a real model behaves. The recorder was told to ask for the skill. A real model decides for itself.
