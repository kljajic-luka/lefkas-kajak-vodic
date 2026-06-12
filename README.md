# lefkas-kajak-vodic

Jednostavan mobilni vodič za 4 dana Lefkade, kajaka i obilaska iz Kalamitsija.

## Kako pokrenuti lokalno

```bash
npm install
npm run dev
```

Vite će prikazati lokalnu adresu, najčešće:

```text
http://localhost:5173
```

## Kako deploy na Vercel

1. Push projekta na GitHub.
2. Otvori Vercel i klikni **Add New Project**.
3. Izaberi GitHub repo `lefkas-kajak-vodic`.
4. Vercel će automatski prepoznati Vite.
5. Proveri podešavanja:
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Klikni **Deploy**.

## Kako promeniti koordinate

1. Otvori `src/app.js`.
2. Nađi `TOUR_DAYS` objekat.
3. Promeni `lat`, `lng`, nazive ili tekstove.
4. Za bazu promeni `BASE_LOCATION`.
5. Za Lukin telefon promeni:

```js
const LUKA_PHONE = "+381606533303";
```

## Kako dodati novu stanicu

U `src/app.js`, u željenom danu, dodaj novi objekat u `otherPoints`:

```js
otherPoints: [
  {
    name: "Naziv nove stanice",
    coordinates: {
      lat: 38.123456,
      lng: 20.123456
    }
  }
]
```

## PWA podrška

Sajt ima `manifest.json`, `service-worker.js` i SVG ikonicu. Posle prvog otvaranja, osnovni vodič može da radi i bez interneta, ali Google Maps linkovi i vremenska prognoza traže internet.
