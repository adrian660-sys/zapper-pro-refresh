# Kako objaviti stran (enostavno)

Pozabi terminal in `routes-manifest` — to so bile tehni?ne težave z napa?nimi nastavitvami.

## Najlažji na?in (5 minut, samo kliki)

### Korak 1: Naloži na GitHub

V terminalu prilepi **vse skupaj** in pritisni Enter:

```bash
cd ~/Projects/zapper-pro-refresh
git init
git add .
git commit -m "Zapper-Pro demo prototip"
gh repo create zapper-pro-refresh --public --source=. --push
```

?e nimaš `gh` (GitHub CLI), naredi ro?no:
1. Odpri [github.com/new](https://github.com/new)
2. Ime repozitorija: `zapper-pro-refresh`
3. Ustvari repozitorij
4. V terminalu:

```bash
cd ~/Projects/zapper-pro-refresh
git init
git add .
git commit -m "Zapper-Pro demo"
git branch -M main
git remote add origin https://github.com/TVOJ-USERNAME/zapper-pro-refresh.git
git push -u origin main
```

(Zamenjaj `TVOJ-USERNAME` s svojim GitHub imenom.)

---

### Korak 2: Poveži z Vercelom (spletna stran)

1. Odpri **[vercel.com/new](https://vercel.com/new)**
2. Klikni **Import** pri repozitoriju `zapper-pro-refresh`
3. **Ne spreminjaj ni?esar** — pusti:
   - Framework: **Next.js** (sam zazna)
   - Build Command: `npm run build`
   - Output Directory: **prazno**
4. Klikni **Deploy**
5. Po?akaj ~1 minuto ? dobiš link tipa `zapper-pro-refresh.vercel.app`

To je to. Brez terminala za deploy.

---

## ?e ho?eš SAMO hitro pokazati stranko (brez Vercela)

1. V terminalu: `cd ~/Projects/zapper-pro-refresh && npm run build && npx serve out`
2. Odpri v brskalniku: **http://localhost:3000** (ali port, ki ga pokaže)
3. Pokaži stranko direktno z laptopa

---

## Kaj je šlo narobe prej (na kratko)

| Problem | Pomen |
|---------|--------|
| `routes-manifest.json` | Vercel je mislil, da je druga?en tip projekta |
| `404 NOT_FOUND` | Deploy je bil "uspešen", ampak ni bilo kaj prikazati |
| `Upload aborted` | Terminal upload 1600+ datotek je spodletel |

Z GitHub + Vercel (korak 2) Vercel sam zgradi projekt — to je zanesljivejše.

---

## Pomo?

?e obti?iš pri koraku 1 ali 2, napiši na katerem koraku si in kaj vidiš na zaslonu.
