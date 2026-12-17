# Nexverse Night Crew

A team of AI agents, built with [Tirion](https://github.com/tirioncode/tirion) and running on [Omega](https://github.com/future-agi/omega), that works overnight on the [Nexverse](https://github.com/Raunakaga2004/nexverse) codebase: it reads SonarQube issues, has Tirion fix them and write tests, and opens a pull request only when the tests and the SonarQube quality gate pass.

Built for the WeMakeDevs Night Shift hackathon (Dec 17 to 23, 2026).

## Layout

- `target/nexverse` - a copy of the [Nexverse](https://github.com/Raunakaga2004/nexverse) code (Spring Boot backend in `nexverse/`, Angular frontend in `nexverse-fe/`), taken from commit `5c2fc7c`. This is the codebase the agents work on. Exclude it from this repo's own SonarQube analysis.

## Getting the code

```
git clone https://github.com/Raunakaga2004/nexverse-night-crew
```

Setup and run steps will be added as the crew is built.
