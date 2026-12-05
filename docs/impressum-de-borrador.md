# Impressum (DE): borrador para decidir

**Estado:** borrador, sin publicar ni enlazar. La decisión es del usuario.
Preparado el 2026-12-05 en `feat/de-market`.

## Qué hay que decidir

1. **Si se publica un Impressum en `/de-de`.**
   - La obligación alemana (§ 5 DDG, el antiguo § 5 TMG) se aplica a
     proveedores establecidos en Alemania. Para un titular establecido en
     España rige, por el principio de país de origen de la Directiva de
     comercio electrónico, la LSSI española: su art. 10 exige publicar casi
     los mismos datos (nombre, domicilio, email, NIF…).
   - Hoy la web no publica esos datos en ningún idioma. Lo práctico sería
     una sola página de aviso legal ("Aviso legal" / "Legal notice" /
     "Mentions légales" / "Impressum") que cumpla con la LSSI y que en
     alemán se llame Impressum, porque es lo que espera un usuario alemán
     (y lo que suelen mirar los Abmahnanwälte).
   - Opciones: (a) publicarlo ya con DE; (b) publicarlo para todos los
     idiomas a la vez en otra tarea; (c) no publicarlo de momento.
2. **Qué datos publicar** (huecos `[…]` de abajo). Una persona física puede
   publicar una dirección postal donde reciba correo (no hace falta la de su
   casa si tiene otra válida), pero no basta un apartado de correos.
3. **Autoridad de control en la privacidad** (`PrivacyDE.tsx`): hoy dice
   que el usuario puede reclamar ante la autoridad de su Land (art. 77 RGPD)
   y enlaza la lista de la BfDI. Con titular en España, la autoridad
   principal es la **AEPD**; se puede añadir junto a la del Land.

## Texto propuesto (alemán)

```
Impressum

Angaben gemäß § 5 DDG bzw. Art. 10 des spanischen Gesetzes 34/2002 (LSSI)

[Vor- und Nachname]
[Straße und Hausnummer]
[PLZ Ort]
Spanien

Kontakt
E-Mail: [E-Mail-Adresse]
Kontaktformular: https://refurbtrack.com/de-de/contact

[Umsatzsteuer-Identifikationsnummer / NIF: … — nur falls vorhanden]

Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
[Vor- und Nachname], Anschrift wie oben

Hinweis zu Affiliate-Links
Links zu Back Market können Affiliate-Links sein. Kaufst du über einen
solchen Link, erhalten wir möglicherweise eine Provision; für dich ändert
sich der Preis nicht.

Verbraucherstreitbeilegung
Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren
vor einer Verbraucherschlichtungsstelle teilzunehmen.
```

Notas:
- La plataforma ODR de la UE cerró en julio de 2025; ya no hace falta
  enlazarla.
- La frase de afiliación va en condicional para que valga antes y después
  de que Awin apruebe Back Market DE.
- Si se publica: componente `components/content/legal/ImpressumDE.tsx`,
  ruta en `(legal)` y enlace en el footer. Si es para todos los idiomas,
  `localized({ es, en, fr, de })` como el resto de legales.
