# Project Structure

GpsTracker/
│
├── apps/
│   └── clientside/
│       ├── mobile/
│       │   ├── public/
│       │   └── src/
│       │       ├── api/
│       │       ├── components/
│       │       ├── context/
│       │       ├── hooks/
│       │       ├── modules/
│       │       ├── navigation/
│       │       └── utils/
│       │
│       ├── shared/
│       │   ├── public/
│       │   │   └── assets/
│       │   │       └── images/
│       │   └── src/
│       │       ├── api/
│       │       ├── components/
│       │       ├── context/
│       │       ├── hooks/
│       │       ├── modules/
│       │       ├── navigation/
│       │       └── utils/
│       │
│       ├── web/
│       │   ├── public/
│       │   │   └── assets/
│       │   │       └── images/
│       │   └── src/
│       │       ├── api/
│       │       ├── components/
│       │       ├── context/
│       │       ├── hooks/
│       │       ├── modules/
│       │       ├── navigation/
│       │       └── utils/
│       │
│       └── app.js
│
├── server/
│   ├── seeds/
│   ├── src/
│   │   └── modules/
│   │       ├── authentication/
│   │       ├── gpsTracking/
│   │       └── payment/
│   ├── app.js
│   └── server.js
│
└── README.md
└── .env


server setup

react native 
    in GpsTracker\apps\clientside\mobile>npx create-expo-app@latest . --template blank
    Run - npx expo start


Run these commands from the repository root, each in a separate terminal:

```bash
npm run mobile
npm run server
npm run web
```

`npm run web` starts the dedicated web app. Use `npm run mobile` to start the Expo app.

The same commands can be run from their package folders:

- `apps/clientside/mobile`: `npm run mobile`
- `apps/server`: `npm run server`
- `apps/clientside/web`: `npm run web`

run seed :- npm run seed