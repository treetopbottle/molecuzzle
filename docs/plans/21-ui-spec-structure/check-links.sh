#!/bin/sh
# Checks the links to the sections of docs/spec/ui.md. A link to a rule must go to the section that has the rule.
# Any other link must go to a section that exists.
# Run it in the root of the project. It prints each wrong link, and then the number of rules and links.
awk '
  FNR == 1 { file++ }
  file == 1 && /^##+ / { section = tolower($0); sub(/^#+ /, "", section); gsub(/ /, "-", section); sections[section] = 1 }
  file == 1 && /^- / && match($0, /\([A-Z][A-Za-z]+\.[0-9]+\):/) { home[substr($0, RSTART + 1, RLENGTH - 3)] = section; rules++ }
  file > 1 {
    link = FILENAME ~ /ui\.md$/ ? "\\[[^]]+\\]\\(#[a-z-]+\\)" : "\\[[^]]+\\]\\((spec/)?ui\\.md#[a-z-]+\\)"
    for (rest = $0; match(rest, link); rest = substr(rest, RSTART + RLENGTH)) {
      split(substr(rest, RSTART + 1, RLENGTH - 2), part, /\]\([^#]*#/)
      links++
      if (part[1] ~ /^[A-Z][A-Za-z]+\.[0-9]+$/) {
        if (home[part[1]] != part[2]) print FILENAME ":" FNR ": " part[1] " is in #" home[part[1]] ", not #" part[2]
      } else if (!(part[2] in sections)) print FILENAME ":" FNR ": there is no section #" part[2]
    }
  }
  END { print rules " rules, " links " links" }
' docs/spec/ui.md docs/spec/*.md docs/decisions.md
