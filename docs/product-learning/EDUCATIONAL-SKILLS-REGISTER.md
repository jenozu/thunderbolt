# Educational skills register

Status: **provisional**. Proposed, pending owner approval. Consulted 28 December 2026.

These six repositories informed the reference chapter. **None was installed.** Each was downloaded and read as reference material. "Read" below means exactly that part and nothing more.

## Which one to use

| You are | Start with |
| --- | --- |
| Deciding what a lesson should achieve | alterlab `teaching-design` |
| Cutting a lesson that feels heavy | claude-education-skills `cognitive-load-analyser` |
| Writing the opening | claude-education-skills `lesson-opening-designer` |
| Building a worked example | claude-education-skills `worked-example-fading-designer` |
| Planning a diagram | claude-education-skills `dual-coding-designer` |
| Writing recall or explanation questions | claude-education-skills `retrieval-practice-generator`, `self-explanation-prompt-designer` |
| Checking tone and plain wording | claude-skills-for-educators `accessible-language`, `humanizing-course-design` |
| Building an interactive page | teaching-explainer |
| Writing wrong answers for a quiz | k12-teacher-skills `k12-check-for-understanding` |

One or two per lesson is usually enough. Our own [philosophy](EDUCATIONAL-PHILOSOPHY.md) and [guide](LESSON-AUTHORING-GUIDE.md) win when a skill disagrees with them.

## The repositories

### claude-education-skills

- **URL:** https://github.com/deepshukla/claude-education-skills
- **Commit:** `8709a442d145b1b3dcb9d5524fa567a75043d5c8` (4 April 2026)
- **License:** its README says CC BY-SA 4.0. The repository has no separate license file.
- **Read:** the purpose, evidence summary, inputs and first design principles of `cognitive-load-analyser`, `worked-example-fading-designer`, `dual-coding-designer` and `lesson-opening-designer`; the purpose and evidence sections of `retrieval-practice-generator` and `self-explanation-prompt-designer`.
- **Contributed:** a limit on new ideas, recall at the start of lessons, reasons attached to each step of the worked request, pictures kept beside their explanation.
- **Limits:** written mainly for classroom teachers, so ignore year groups and lesson timings. 108 skills is far too many to load at once. Its README and plugin file point to `GarethManning/claude-education-skills`, which appears to be the original project.

### alterlab-academic-skills

- **URL:** https://github.com/alterlab-ieu/alterlab-academic-skills
- **Commit:** `ef837de0630953922228d16e20f41ca160a8c187` (10 December 2026)
- **License:** MIT license file. Its plugin listing says "MIT AND CC-BY-NC-4.0" for the group containing this skill, so check before reusing its text commercially.
- **Read:** the first third or so of `skills/core/alterlab-teaching-design/SKILL.md`, covering outcomes and backward design.
- **Contributed:** planning from what the learner can do at the end.
- **Limits:** aimed at university courses. Its rubrics and accreditation material would pull us back toward scoring. Most of its 243 skills are unrelated.

### harness-100

- **URL:** https://github.com/revfactory/harness-100
- **Commit:** `8e8d35c6a19166614d1af1df85512266d51121ae` (23 March 2026)
- **License:** Apache 2.0
- **Read:** the first part of `en/08-course-builder/.claude/skills/learning-design/skill.md` and `en/08-course-builder/.claude/agents/content-writer.md`.
- **Contributed:** the rule of about three new ideas per lesson.
- **Limits:** it's a complete team of agents that takes over a project's Claude setup. Its fixed explain, example, practice, summary pattern makes lessons sound alike. Read it. Don't run it here.

### claude-skills-for-educators

- **URL:** https://github.com/macfarlanem-cloud/claude-skills-for-educators
- **Commit:** `6e656ed9ba8d6f8553a56c8e793849884aebddb8` (14 September 2026)
- **License:** CC BY 4.0 (credit Michelle Macfarlane if you reuse text)
- **Read:** `humanizing-course-design` and `accessible-language`, in full.
- **Contributed:** starting from the learner, a warm and direct voice, plain words in place of academic ones.
- **Limits:** `accessible-language` is written for one college's staff. Use its word choices and skip its local rules. `humanizing-course-design` asks for design notes in the output. Ours go in the companion notes.

### teaching-explainer

- **URL:** https://github.com/rlfordon/teaching-explainer
- **Commit:** `1b2aabb51a67e973d63bb2b07639a9a02c03513e` (1 July 2026)
- **License:** MIT, with third-party notices
- **Read:** `teaching-explainer/SKILL.md` in full and the start of `references/pedagogy.md`.
- **Contributed:** predicting before revealing, feedback that explains and allows another try, no decorative visuals, a separate pass for unexplained jargon.
- **Limits:** it produces one self-contained HTML file with inline scripts and styles, which the Learning Hub's security policy blocks. Use its method and rebuild the result in the Hub. It starts by interviewing the instructor, so give it our brief.

### k12-teacher-skills

- **URL:** https://github.com/anthropics/k12-teacher-skills
- **Commit:** `48a3b672c2a5ee785140c27695de97848a69fcf1` (7 December 2026)
- **License:** Apache 2.0
- **Read:** the first part of `plugin/skills/k12-check-for-understanding/SKILL.md`.
- **Contributed:** wrong answers based on real misunderstandings, and small checks that show what to teach next.
- **Limits:** built for school mathematics and school standards. Only the general idea transfers.

## Using them in Claude Code

**What we checked:** on 28 December 2026 we ran `claude plugin validate` from Claude Code 2.1.358 against three downloaded copies. That checks a plugin's description file. It doesn't install anything. The commands below come from each project's README unless marked otherwise, and **we haven't run them**.

| Repository | Validation | Documented way to install |
| --- | --- | --- |
| alterlab-academic-skills | Passed | Plugin marketplace |
| k12-teacher-skills | Passed | Plugin marketplace from a local copy |
| claude-education-skills | **Failed**: two errors in `plugin.json` | README gives `/plugin install GarethManning/claude-education-skills`. Given the failure, copy single skills instead |
| claude-skills-for-educators | Not a plugin | Copy a skill folder |
| teaching-explainer | Not a plugin | Copy or link the skill folder |
| harness-100 | Not a plugin | README copies a whole `.claude/` folder. **Don't do this here.** It could overwrite this project's own instructions |

**Recommended: copy only the skills you need.** Work outside this repository, at the commit we read:

```bash
mkdir -p ~/education-skills ~/.claude/skills && cd ~/education-skills

git clone https://github.com/macfarlanem-cloud/claude-skills-for-educators
git -C claude-skills-for-educators checkout 6e656ed9ba8d6f8553a56c8e793849884aebddb8
cp -r claude-skills-for-educators/accessible-language ~/.claude/skills/

git clone https://github.com/deepshukla/claude-education-skills
git -C claude-education-skills checkout 8709a442d145b1b3dcb9d5524fa567a75043d5c8
cp -r claude-education-skills/skills/memory-learning-science/cognitive-load-analyser ~/.claude/skills/

git clone https://github.com/rlfordon/teaching-explainer
git -C teaching-explainer checkout 1b2aabb51a67e973d63bb2b07639a9a02c03513e
cp -r teaching-explainer/teaching-explainer ~/.claude/skills/
```

The READMEs of claude-skills-for-educators and teaching-explainer document copying a folder into `~/.claude/skills/`. Doing the same with one folder from claude-education-skills is our adaptation.

**Plugin commands from the READMEs:**

```text
# alterlab. The teaching skill is in the alterlab-core plugin, with nine others
/plugin marketplace add AlterLab-IEU/AlterLab-Academic-Skills
/plugin install alterlab-core@alterlab-academic-skills
/reload-plugins
```

```bash
# k12-teacher-skills
git clone https://github.com/anthropics/k12-teacher-skills
claude plugin marketplace add ./k12-teacher-skills
claude plugin install k12-education@k12-teacher-skills
```

Read a skill before you install it. It becomes instructions that Claude follows.

## Using them in an ordinary chat

Nothing needs installing. In Claude or ChatGPT:

1. Open the `SKILL.md` on GitHub at the commit above.
2. Attach it or paste it, or give the link if the assistant can read web pages.
3. Say how to use it:

> Use the attached skill as a reference for method. Our own educational philosophy and authoring guide take priority where they differ. Tell me which parts you used. Don't say the skill is installed.

4. If the assistant can't open the link, it should say so. A description from memory isn't a substitute for reading it.

`claude-skills-for-educators` also documents uploading a zipped skill in Claude's settings. We haven't tried it.

## Keeping this register honest

- Record only what was opened, and how much of it.
- Update the commit when someone reads a newer version.
- "Consulted" means read. "Installed" means a person installed it and saw it load. Never swap them.
- If a skill leads to a worse lesson, write that down too.
