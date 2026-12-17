# Nexverse Night Crew

A team of AI agents, built with [Tirion](https://github.com/tirioncode/tirion) and running on [Omega](https://github.com/future-agi/omega), that works overnight on the [Nexverse](https://github.com/Raunakaga2004/nexverse) codebase: it reads SonarQube issues, has Tirion fix them and write tests, and opens a pull request only when the tests and the SonarQube quality gate pass.

Built for the WeMakeDevs Night Shift hackathon (Dec 17 to 23, 2026).

## Layout

- `target/nexverse` - the target codebase, linked as a git submodule. The agents' fixes go to Nexverse as their own pull requests; this repo never copies its code.

## Getting the code

```
git clone --recurse-submodules https://github.com/Raunakaga2004/nexverse-night-crew
```

Setup and run steps will be added as the crew is built.
