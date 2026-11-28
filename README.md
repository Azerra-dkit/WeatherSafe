# WeatherSafe

**Developed by Team Azerra | Dundalk Institute of Technology | Collaborative Project**

WeatherSafe is a mobile personal safety application designed to resemble an everyday weather app. The project aims to provide discreet access to personal safety features. This development version is a runnable application shell, not an operational emergency service.

## Current implementation

- Responsive weather dashboard with sample current conditions, hourly forecasts and a five-day outlook.
- Forecast, Radar, Saved and Settings navigation.
- Shared theme, reusable cards and icons, and responsive layout handling.
- WeatherSafe application branding and environment configuration template.

Weather data is mocked. Radar, Saved and Settings are placeholders. Authentication, real weather data, backend services and safety alerts are not implemented.

## Technology stack

| Technology | Version / purpose |
| --- | --- |
| Expo | SDK 58 |
| React Native | 0.88.1 |
| React | 19.3.0 |
| TypeScript | ~6.0.3 |
| Expo Router | File-based navigation |
| npm | Dependency management |
| Git / GitHub | Version control and collaboration |

## Getting started

### Prerequisites

Install Git, Node.js and npm. The initial shell was tested with Node.js 26.13.1, npm 11.20.0 and Git 2.45.1 on Windows. These are tested versions, not established minimum requirements. Use a compatible Expo Go version for physical-device testing.

### Clone and install

```powershell
git clone https://github.com/Azerra-dkit/WeatherSafe.git
cd WeatherSafe
cd mobile
npm ci
```

Before the app-shell pull request is merged, reviewers should run `git switch feature/app-shell` from the repository root after cloning and before installing dependencies.

### Run the application

```powershell
npx expo start
```

Scan the QR code using Expo Go on Android or the supported iOS workflow. Keep the development computer and phone on the same network. Press `w` in the Expo terminal to open the web version. If local network discovery fails, check firewall and network settings.

For a clean Metro restart:

```powershell
npx expo start --clear
```

No API keys or backend credentials are required for the current shell.

## Repository structure

```text
WeatherSafe/
├── mobile/
│   ├── assets/images/       # Branding assets
│   ├── src/
│   │   ├── app/             # Expo Router layouts and routes
│   │   │   └── (tabs)/       # Forecast, Radar, Saved, Settings
│   │   ├── components/
│   │   │   ├── ui/          # Shared UI components
│   │   │   └── weather/     # Weather dashboard components
│   │   ├── constants/       # Shared theme
│   │   ├── data/            # Mock weather data
│   │   ├── features/        # Reserved for feature modules
│   │   ├── hooks/           # Shared React hooks
│   │   ├── services/        # Reserved for service integrations
│   │   └── types/           # TypeScript data definitions
│   ├── .env.example
│   ├── app.json
│   ├── package.json
│   └── package-lock.json
├── backend/                 # Reserved for backend implementation
├── docs/                    # Project documentation
├── .gitignore
├── .gitattributes
└── README.md
```

## Development conventions

- Create a feature branch from the latest `main` for each backlog item.
- Use descriptive branch names and imperative commit messages.
- Keep commits focused and review changes before staging.
- Submit pull requests for team review before merging into `main`.
- Use `theme.ts` for shared colours, spacing and typography, `AppIcon` for Feather icons, and `useResponsive` when viewport-dependent styling is necessary.
- Prefer flexible layouts where possible. Test changes on mobile and web.
- Keep dependency lockfile changes committed when dependencies change. Use `npm ci` for reproducible installations.
- Follow repository line-ending rules in `.gitattributes`.

## Environment configuration and security

The optional `mobile/.env.example` documents the public backend URL convention. When needed, copy it to `.env` inside `mobile`:

```powershell
Copy-Item .env.example .env
```

`EXPO_PUBLIC_API_URL` is currently unused. Values prefixed with `EXPO_PUBLIC_` are public application configuration and must never contain secrets. Keep private credentials on the backend. Do not commit real environment files, private keys or personal safety data. Ignore rules reduce accidental exposure but do not replace review.

## Quality checks

Run from `mobile/`:

```powershell
npx tsc --noEmit
npx expo-doctor
npm audit
```

The initial shell passed TypeScript and all 20 Expo Doctor checks on 28 November 2026. Web and physical Android testing were reported successful. The lint script exists, but lint configuration and results have not yet been verified.

### Known dependency finding

The audit on 28 November 2026 reported three moderate findings associated with `minimatch` through `@expo/fingerprint` and `expo` ([GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249)). The suggested forced fix would downgrade Expo to 52.0.49. Do not run `npm audit fix --force` without reviewing compatibility. Track the finding, assess exposure and review compatible updates before release.

## Known limitations

- Sample weather data only; no operational safety or emergency functionality.
- Radar, Saved and Settings are placeholders.
- Native launcher icon and splash screen require verification in an installed native build; Expo Go is not sufficient.
- iOS testing and independent clean setup remain unverified at the initial handover.
- Backend architecture and implementation remain subject to team decisions.

## Contributors

Team Azerra. Development and review are coordinated through the project backlog and GitHub pull requests.
