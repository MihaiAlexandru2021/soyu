# SOYU UI kit

Stilul aplicației (meniu public + admin) trăiește aici. Pagini noi = doar compoziție din kit.

- `tokens.css` — culori, raze, spațieri (`--s-1..6`), fonturi. **Singura** sursă de valori; nu hard-codați culori.
- `ui.css` — clase `ui-*` (butoane, câmpuri, card, alert, tabel, tab-uri, header/footer, layout).
- `index.tsx` — componente React: `Button`, `LinkButton`, `Field`, `Input`, `Select`, `Textarea`, `Checkbox`,
  `Group`, `Card`, `Alert`, `Badge`, `PageHeader`, `DataTable`, `AppHeader`, `Icon`.

Pagină nouă (schelet):

```tsx
<div className="ui-page">
  <AppHeader title="..." />
  <main className="ui-main">
    <PageHeader title="..." actions={<LinkButton to="/x">Nou</LinkButton>} />
    <Card><form className="ui-stack">…<Field label="Nume"><Input /></Field>…<Button type="submit">Salvează</Button></form></Card>
  </main>
</div>
```

Stiluri specifice unei singure pagini (ex. bottom sheet-ul de meniu) merg în `src/menu.css`, tot cu token-uri.
