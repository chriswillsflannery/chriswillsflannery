# Writing style rulebook

The rules for prose on this site. Apply both files, in this order:

1. [upstream/humanizer.md](upstream/humanizer.md): the base rules, §1 to §26.
2. [personal.md](personal.md): my additions, §27 onward. These override the base rules where they conflict.

## Upstream

`upstream/humanizer.md` is an unmodified copy of `SKILL.md` from [blader/humanizer](https://github.com/blader/humanizer), version 4.0.0, commit `a32f24407364c74c812b43c15926d638bee1e072`, MIT licensed (see `upstream/LICENSE`). Keep it unmodified so it can be replaced when upstream changes. Put changes and additions in `personal.md`.

To update:

```sh
gh api repos/blader/humanizer/contents/SKILL.md --jq .content | base64 -d > style/upstream/humanizer.md
gh api repos/blader/humanizer/commits/main --jq .sha
```

Then update the version and commit above, and check that §27 onward in `personal.md` still continues the upstream numbering.

## Adding a rule

Add it to `personal.md` under the next number, in the upstream format: **Watch for**, **Problem**, then a **Before** and **After** example.
