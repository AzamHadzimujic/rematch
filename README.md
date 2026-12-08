# Rematch

Rematch is a personal journal for ranked games and sessions. Players save each match with the game result, a screenshot and notes on what went well or wrong, then look back at their progress and recurring mistakes.

# Run the project
npm install
npx expo start

## Screenshots
![Home in light mode](docs/home-light.jpg)
![Home in dark mode](docs/home-dark.jpg)
![Matches tab](docs/matches.jpg)
![Stats tab](docs/stats.jpg)

## Features
- [x] Match list with summary stats (matches, win rate, time played)
- [x] Light and dark theme (follows the phone setting)
- [x] Responsive grid (1, 2 or 3 columns by screen width)
- [x] Loading, error (with retry) and empty states
- [x] Pull to refresh
- [x] Filter by difficulty and sort by newest or longest
- [x] Delete a match with long press and confirmation (local state only for now)
- [x] Match details screen (list-to-detail navigation with a dynamic route)
- [x] About screen, not-found screen and a safe back button
- [x] Tabs: Matches and Stats, with a Stack in each tab
- [x] Modal screen for adding a match (the form comes later)
- [x] Add a match with a validated form (modal)
- [x] Edit a match with the same form
- [ ] Screenshot from the camera or gallery
- [ ] Login and registration with Supabase (email/password), so each player sees only their own matches
- [ ] Matches stored in Supabase, with settings saved locally
- [ ] Extras if time allows: win rate per game, filtering by game, a "mistakes to fix" tag summary, haptic feedback on save

## Add / edit match form

| Field | Input | Keyboard | Rule |
|---|---|---|---|
| Date | text | numbers and punctuation | required, a real date like 2026-10-12, not in the future (prefilled with today) |
| Duration (minutes) | number | decimal pad | required, more than 0, comma or dot accepted (11,5 = 11.5) |
| Result | choice: Win / Loss | chips | required, exactly one |
| Difficulty | choice: easy / medium / hard | chips | required, exactly one |
| Notes | text, optional | default, multiline | shown with the "Add notes" switch; if the switch is on, it cannot be empty |

The id is created by the app. Duration is stored in seconds (minutes × 60).