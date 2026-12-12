export const worksheetRequest = {
  /**
   * Keep this off until Iepe has approved how the worksheets are distributed
   * and under which conditions. Set VITE_WORKSHEETS_ENABLED=true to activate
   * the page; the server also checks WORKSHEETS_ENABLED.
   */
  enabled: import.meta.env.VITE_WORKSHEETS_ENABLED === 'true',
  eyebrow: 'Werkbladen bij het boek',
  title: 'Werkbladen bij het boek',
  intro: 'Wil je de werkbladen en hulpmiddelen uit het boek ontvangen?',
  body: 'Je hoeft je gegevens niet opnieuw in te vullen. We gebruiken de gegevens van je bestelling en sturen de werkbladen naar het e-mailadres dat je bij het bestellen hebt gebruikt.',
  button: 'Vraag de werkbladen aan',
  sending: 'Bezig met aanvragen…',
  successTitle: 'Je aanvraag is verstuurd.',
  successBody:
    'Je ontvangt de werkbladen per e-mail. Vragen? Mail gerust naar info@cirkelvanimpact.nl.',
  disabledTitle: 'Deze aanvraag is nog niet beschikbaar.',
  disabledBody:
    'De werkbladen worden later beschikbaar gesteld. Iepe bepaalt nog de precieze verstrekking en voorwaarden.',
  missingTitle: 'Deze aanvraaglink is niet compleet.',
  missingBody:
    'Gebruik de knop in je bevestigingsmail. Lukt dat niet, mail dan naar info@cirkelvanimpact.nl.',
  errorTitle: 'De aanvraag lukte niet.',
  errorBody:
    'Probeer het later opnieuw of mail naar info@cirkelvanimpact.nl. Je aanvraag is niet verstuurd.'
}
