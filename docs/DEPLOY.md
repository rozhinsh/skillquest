# GitHub Pages deployment

The current client-only app supports static export. GitHub Free requires a public repository for Pages; paid eligible plans can use private repositories. Do not publish secrets or private information. Repository visibility has not been changed.

In Settings > Pages, select GitHub Actions as the publishing source. Run Deploy SkillQuest from Actions. Check both jobs and the resulting deployment URL: https://rozhinsh.github.io/skillquest/

Progress remains browser-local. Future server features require a separate backend. Build and live deployment must be verified.

For other hosts, the static build output is out/ and the base path defaults to empty outside GitHub Actions.
