# Intake

**Your personal nutrition guide — built for the way you eat.**

Intake is an iOS-first calorie and macro tracking app designed for Africans. It uses the Mifflin-St Jeor formula to calculate personalised calorie targets and comes with a pan-African food database covering Nigeria, Kenya, Uganda, Tanzania, Ethiopia, Ghana, Senegal, Côte d'Ivoire, Cameroon, Sierra Leone, and more.

---

## Features

- **Personalised onboarding** — goal, sex, age, height, weight, activity level, and target pace are all collected upfront and used to compute accurate daily calorie and macro targets
- **Mifflin-St Jeor engine** — BMR → TDEE → goal calories → protein/carbs/fat/fiber macros, all recalculated live whenever profile settings change
- **Pan-African food database** — 200+ foods from West Africa, East Africa, and the broader global database, with correct local names, serving sizes, and calorie figures
- **Log meals** — search by name, alias, or category; tap to add a serving to today's log
- **Dashboard** — live calorie ring and macro progress that update as meals are logged
- **Progress screen** — weekly calorie chart, streak tracking, and macro breakdowns
- **Editable profile** — tap any stat (goal, activity, weight, age, etc.) to edit it; all targets recalculate instantly
- **Persistent storage** — all data saved locally with AsyncStorage; no account or internet connection required

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Expo](https://expo.dev) SDK 54 (managed workflow) |
| Runtime | React Native 0.81 + React 19 |
| State | [Zustand](https://github.com/pmndrs/zustand) 4.5 + AsyncStorage |
| Navigation | React Navigation v7 (Stack + Bottom Tabs) |
| Fonts | Syne (display) + Plus Jakarta Sans (body) |
| Icons | `@expo/vector-icons` Ionicons |
| Haptics | `expo-haptics` |

---

## Food Database Coverage

### Nigeria
Swallows (Eba, Pounded Yam, Amala, Tuwo Shinkafa, Semovita), Jollof Rice, Ofada Rice, Egusi, Ogbono, Efo Riro, Banga, Afang, Okra Soup, Pepper Soup, Oha, Groundnut Soup, Suya, Kilishi, Asun, Nkwobi, Moi Moi, Akara, Puff Puff, Chin Chin, Fried Plantain, Bole, Ogi (Pap), Yam Porridge, Indomie, Beans, Zobo, Kunu, Palm Wine, Fura da Nono, and more.

### East Africa (Kenya, Uganda, Tanzania, Ethiopia, Eritrea, Rwanda)
Ugali, Injera, Chapati, Matooke, Pilau, Wali wa Nazi, Biryani, Sukuma Wiki, Doro Wat, Misir Wat, Shiro, Githeri, Maharagwe, Luwombo, Isombe, Nyama Choma, Tibs, Kitfo, Mshikaki, Mutura, Mandazi, Rolex, Chips Mayai, Zanzibar Mix, Kachumbari, Uji, Irio, Mukimo, Chai ya Tangawizi, Mursik, Tej, and more.

### Other West Africa (Ghana, Senegal, Côte d'Ivoire, Cameroon, Sierra Leone, Gambia, Mali)
Fufu, Banku, Kenkey, Attiéké, Foutou Banane, Tuo Zaafi, Bobolo, Fufu Corn, Achu, Waakye, Thiéboudienne, Omo Tuo, Ndolé, Red Red, Kontomire, Abenkwan, Yassa Poulet, Mafé, Eru, Plasas, Kedjenou, Chichinga, Koobi, Kelewele, Bofrot, Tatale, Garba, Alloco, Kanya, Thiakry, Koki, Bissap/Sobolo, Café Touba, and more.

---

## Getting Started

### Prerequisites
- Node.js 18+
- [Expo Go](https://expo.dev/go) installed on your iOS device or simulator

### Install

```bash
git clone https://github.com/gideon-adeleye/Intake-App.git
cd Intake-App
npm install
```

### Run

```bash
npx expo start --clear
```

Scan the QR code with Expo Go (iOS) or press `i` to open in the simulator.

> **Note:** `--clear` is important after any package or config change to prevent Metro cache issues.

---

## Project Structure

```
intake-app/
├── App.js                          # Entry point, font loading, store init
├── app.json                        # Expo config
├── babel.config.js
├── metro.config.js
├── src/
│   ├── components/
│   │   └── OnboardingComponents.js  # Shared onboarding UI primitives
│   ├── data/
│   │   └── foods/
│   │       ├── index.js            # DB loader + search + categories
│   │       ├── ng.js               # Nigerian foods
│   │       ├── ea.js               # East African foods
│   │       ├── wa.js               # Other West African foods
│   │       └── global.js           # Universal foods (eggs, water, etc.)
│   ├── navigation/
│   │   └── index.js                # Stack + Tab navigator
│   ├── screens/
│   │   ├── onboarding/             # Welcome → Goal → … → Results
│   │   └── main/
│   │       ├── DashboardScreen.js  # Calorie ring + macro cards
│   │       ├── LogScreen.js        # Food search + meal logging
│   │       ├── ProgressScreen.js   # Weekly chart + streak
│   │       └── ProfileScreen.js    # Profile stats + inline editing
│   ├── store/
│   │   └── index.js                # Zustand store (user, targets, log, history)
│   ├── theme/
│   │   └── index.js                # Colors, Typography, Spacing, Radius, Shadow
│   └── utils/
│       └── calculations.js         # BMR / TDEE / macros (Mifflin-St Jeor)
└── assets/
    ├── fonts/                      # Syne + Plus Jakarta Sans TTFs
    ├── icon.png
    └── splash.png
```

---

## Calorie Calculation Method

Intake uses the **Mifflin-St Jeor** equation:

- **Male:** BMR = (10 × weight kg) + (6.25 × height cm) − (5 × age) + 5
- **Female:** BMR = (10 × weight kg) + (6.25 × height cm) − (5 × age) − 161
- **TDEE** = BMR × activity multiplier (1.2 – 1.9)
- **Target calories** = TDEE + goal adjustment (−750 to +400 kcal/day)
- **Macros:** protein from body-weight ratio, fat at 25% of calories, carbs from remainder

---

## License

MIT — free to use, modify, and distribute.
