# Zapper-Pro Refresh — Demo prototip

Nežna vizualna posodobitev [zapper-pro.si](https://zapper-pro.si) za predstavitev potencialni stranki. Statičen Next.js prototip z ohranjeno vsebino in navigacijo.

## Kaj je vključeno

- **193 statičnih strani** (85 WP strani + 109 objav)
- **Domača stran** z 20 vsebinskimi karticami (ista tematika kot original)
- **Polna navigacija** z dropdown meniji in mobilnim menijem
- **Posodobljen vizual**: modro-zelena paleta, Literata + Source Sans 3, čiste kartice brez hoverbox efektov
- **Iskalnik** po naslovih strani in člankov
- **Demo opozorila** za skupnost (forum, prijava) in spletno trgovino

## Tehnologije

- Next.js 16 (App Router, statični izvoz)
- Tailwind CSS 4
- Vsebina izvožena iz WordPress REST API

## Razvoj

```bash
npm install
npm run dev
```

Odpri [http://localhost:3000](http://localhost:3000).

## Posodobitev vsebine

Če se vsebina na zapper-pro.si spremeni, ponovno zaženite izvoz:

```bash
npm run export-content
npm run build
```

Skripta `scripts/export-content.py` prenese strani, objave in slike prek WP REST API.

## Deploy na Vercel (ločen projekt)

Ta demo **ne sme** biti pod `salon20` ali drugim obstoječim projektom. Ustvari nov projekt `zapper-pro-refresh`.

### Hitro (priporočeno)

```bash
cd ~/Projects/zapper-pro-refresh
chmod +x scripts/deploy-vercel.sh
./scripts/deploy-vercel.sh
```

Ob prvem zagonu:
1. `vercel login` (če še nisi prijavljen)
2. Ko vpraša **Link to existing project?** → **N** (ne)
3. **Project name** → `zapper-pro-refresh`
4. Potrdi ostale privzete nastavitve

### Ročno

```bash
cd ~/Projects/zapper-pro-refresh
npm run build
npx vercel --name zapper-pro-refresh   # prvič: ustvari nov projekt
npx vercel --prod                       # produkcijski deploy
```

### Če je slučajno povezan na napačen projekt

```bash
rm -rf .vercel
./scripts/deploy-vercel.sh
```

### Alternativa: Vercel Dashboard

1. Pushaj repo na GitHub (nov repozitorij `zapper-pro-refresh`)
2. [vercel.com/new](https://vercel.com/new) → Import → izberi repo
3. Ime projekta: **zapper-pro-refresh** (ne povezuj z obstoječimi)

### Da lahko agent deploya namesto tebe

Agent trenutno nima dostopa do `vercel.com` iz sandboxa. Možnosti:

1. **Zaženi ti** `./scripts/deploy-vercel.sh` v terminalu (najhitreje)
2. **Vercel token**: ustvari na [vercel.com/account/tokens](https://vercel.com/account/tokens), shrani kot `VERCEL_TOKEN` v okolje — potem mi napiši in poskusim znova
3. **GitHub + Vercel**: poveži repo v dashboardu, vsak push avtomatsko deploya

## Build (lokalno)

```bash
npm run build    # generira statične datoteke v out/
npx serve out    # predogled builda
```

## Omejitve demo različice

| Funkcija | Demo | Produkcija (WP) |
|----------|------|-----------------|
| Skupnost / forum / prijava | Statična stran + link | BuddyPress |
| Spletna trgovina / checkout | Vsebina + link | WooCommerce |
| Večjezičnost | Samo SL | 6 jezikov |
| Newsletter | Obrazec (ni povezan) | Mailchimp / plugin |

## Struktura

```
content/          # Izvožena vsebina (JSON)
scripts/          # export-content.py
src/
  app/            # Strani (/, [...slug])
  components/     # Header, Footer, kartice, ...
  lib/            # Branje vsebine, sanitizacija HTML
public/images/    # Prenesene slike iz WP
```

## Pitch

Ta repozitorij je namenjen predstavitvi, kako bi lahko zapper-pro.si izgledal po nežni posodobitvi — brez spremembe vsebine ali strukture, z modernim, zaupanja vrednim videzom.
