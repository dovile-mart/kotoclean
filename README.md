# KotoClean – Siivousyrityksen vuorosuunnittelun toiminnanohjausjärjestelmä

## Projektin kuvaus

KotoClean on selaimessa toimiva minidemo, jonka tarkoituksena on helpottaa siivousyrityksen päivittäistä työnjohtoa ja työntekijöiden sijoittamista eri työpisteisiin.

Sovelluksessa voidaan tarkastella työpisteitä sekä niihin koulutettuja vakituisia työntekijöitä ja sijaisia. Tavoitteena on helpottaa työvuorojen suunnittelua ja työntekijöiden korvaamista poikkeustilanteissa.

## Suunnittellut toiminnallisuudet

- Kirjautuminen työntekijän tai esihenkilön tunnuksilla.
- Erilliset näkymät työntekijälle ja esihenkilölle.
- Työpisteille voidaan määritellä vakituiset työntekijät ja sijaiset.
- Työntekijä näkee hänelle määritellyt työpisteet ja sen erityisvaatimukset (esim.erikseen tilatut tarvikkeet/lisätyöt).
- Työntekijä pystyy merkkamaan poissa-/läsnäolonsa.
- Esihenkilö voi tarkastella työpisteiden henkilöstötilannetta ja huomioimaan mahdolliset resurssivajaukset.
- Poikkeustilanteena voidaan käsitellä työntekijän poissaoloa ja sijaisen tarvetta.

## Projektin tila

Projekti on kehitysvaiheessa, viimeisin toimiva [KotoClean](https://dovile-mart.github.io/kotoclean/) minidemoversio julkaistu GitHub Pages.

- Kirjautuminen toteutettu Firebase Authenticationilla. <img width="698" height="288" alt="image" src="https://github.com/user-attachments/assets/560fe1bc-ea6c-4f7d-8e87-711139f7a6d9" />

- Käyttäjät voivat kirjautua järjestelmään henkilökohtaisilla tunnuksilla. <img width="720" height="546" alt="image" src="https://github.com/user-attachments/assets/307dd6cc-39ae-4887-a2cd-3166035bcfc9" />

- DemoDatassa oletetaan että työkohteissa tehdään säännöllistä siivousta, joten niihin on määritelty vakituiset sekä sijaistyöntekijät.
- Yksi työntekijä on sijainen kaikissa työpisteissä, jotta testausvaiheessa vältetään päällekkäisyyksiä.
- Esihenkilö näkee omassa näkymässään jokaisen työkohteen vakituiset ja sijaiset työntekijät. (ei julkaistussa versiossa) <img width="738" height="532" alt="image" src="https://github.com/user-attachments/assets/1fe3a61e-0752-46bd-9e3d-be5690b10c7c" />
- Käyttäjät voivat tarkastella työpisteitä, joihin heidät on perehdytetty työskentelemään. <img width="731" height="422" alt="image" src="https://github.com/user-attachments/assets/583bb5a2-3d48-49a6-b8c9-a51f45fcc2e1" />

## Seuraavat kehitysvaiheet

- Käyttäjärooleihin liittyvän reitityksen korjaus.
- Väliaikaisen tietokannan siirto Firebase Firestoreen.
- Työntekijän poissaolon ominaisuuden lisäys.
- Esihenkilön näkymän muokkaus käyttäjäystävällisemmaksi korostamalla poissaoleviksi merkatut työntekijät.

## Teknologiat

- React
- JavaScript
- Vite
- React Router
- Firebase Authentication
- Cloud Firestore

## Demoympäristö

Sovellus käyttää kuvitteellisia esimerkkityöntekijöitä ja työpisteitä. Se on erillinen demototeutus, eikä sillä ole yhteyksiä oikean yrityksen järjestelmiin tai henkilötietoihin.

## Käynnistäminen

Asenna riippuvuudet:

```bash
npm install
```

Käynnistä sovellus:

```bash
npm run dev
```

