# Reference chapter files

**Provisional, pending owner approval.** These files are preserved as delivered on 28 December 2026. They aren't part of the live Learning Hub. Start from [REFERENCE-CHAPTER.md](../REFERENCE-CHAPTER.md).

| Folder | Contents |
| --- | --- |
| [`markdown/`](markdown/) | The four lessons as text |
| [`html/`](html/) | The original interactive chapter. Download the folder and open `index.html` |
| [`interactive/`](interactive/) | The content of each interactive element, as data |
| [`original-assets/`](original-assets/) | Full-size screenshots and the cover diagram |

`html/index.html` loads two web fonts from Google when it's online. It sends nothing else, and it keeps typed answers only in the browser that opened it.

## Withheld images

| File in the package | Here | Why |
| --- | --- | --- |
| `html/img/official.webp` | A labelled placeholder with the same name and size, so the page still works | Cropped Thunderbolt marketing screenshot. Reuse hasn't been agreed, and our own guide asks for permission first |
| `original-assets/thunderbolt-marketing-desktop-light.webp` | Not stored | The uncropped picture also shows another website's article and US postage stamp artwork |

The full-size picture is identical to `web/public/images/marketing/screenshots/desktop-light.webp` in Thunderbolt's repository at commit `05c60e4`. That repository's MPL 2.0 license may cover Thunderbolt's own part, but it can't grant rights to the other website or the stamps. The alt text and paragraph in Lesson 1 still describe the original picture.

The owner can approve the cropped image, or replace it with a screenshot made for this project. The originals are in the owner's PL.00.04 package.

## Credits

The other screenshots show Thunderbolt's community client, version 0.1.182, run locally with invented data. Thunderbolt's community code is under the [Mozilla Public License 2.0](https://github.com/thunderbird/thunderbolt/blob/05c60e44cc060177a27bf18ab4e05555198d5eac/LICENSE), as described in its [licensing notes](https://github.com/thunderbird/thunderbolt/blob/05c60e44cc060177a27bf18ab4e05555198d5eac/LICENSING.md). Product names and logos in the pictures belong to their owners and appear only because the app shows them.
