// These sections move between Home, Visit us and Community overview.
// Keep their original DOM nodes, including prayer, giving and calendar handlers.
;(() => {
  const find = selector => document.querySelector(selector)
  function setText(selector, text) {
    const element = find(selector)
    if (element) element.textContent = text
  }
  const heroActions = find('.hero .copy .actions')
  if (heroActions && !find('#fridayHome')) {
    heroActions.insertAdjacentHTML('beforebegin', '<div id="fridayHome"><strong></strong><span></span></div>')
  }
  find('#visit h2')?.insertAdjacentHTML('afterend', '<div id="fridayVisit"><strong></strong><span></span></div>')
  find('#about h2')?.insertAdjacentHTML('afterend', '<p class="dahiraNames"></p>')
  find('#contact')?.insertAdjacentHTML('beforeend', '<p class="dahiraNames"></p>')
  find('#give .pay .methods')?.insertAdjacentHTML('beforebegin', '<div class="giftCheck"><span></span> <a href="tel:+18104796189">+1 (810) 479-6189</a></div>')
  find('#give .pay details')?.insertAdjacentHTML('beforebegin', '<div class="giftContact"><span></span> <a href="mailto:FKRM2021@outlook.com?subject=Keur%20Serigne%20Touba%20%E2%80%94%20Donation%20question">FKRM2021@outlook.com</a></div>')

  function polish() {
    const friday = t('Every Friday at 2 PM · Detroit time', 'Chaque vendredi à 14 h · Heure de Detroit', 'Àjjuma ju nekk ci 14 h · Waxtu Detroit')
    for (const id of ['#fridayHome', '#fridayVisit']) {
      setText(id + ' strong', t('Jumu’ah', 'Jumu’ah', 'Julli àjjuma'))
      setText(id + ' span', friday)
    }
    setText('#visit > div:first-child > p', t(
      'As-salāmu ʿalaykum. We welcome you and your family to join us for Jumu’ah. For other gatherings, call the Dahira to confirm the time and location.',
      'As-salāmu ʿalaykum. Nous vous accueillons avec votre famille pour la prière du vendredi. Pour les autres rencontres, appelez le dahira pour confirmer le lieu et l’heure.',
      'Asalaamu maalekum. Dalal ak jàmm, yaw ak sa njaboot, ci julli àjjuma. Ngir yeneen ndaje yi, wooteel ci daayira bi ngir xam waxtu wi ak bérab bi.'
    ))
    setText('#contact h3', 'Khadimur Rassul Islamic Center of Michigan')
    const names = t(
      'Our Detroit Mouride community, the Dahira, is also known as Touba Michigan. We gather at Keur Serigne Touba, the Islamic center that Fondation Cheikh Ahmadou Bamba helped establish.',
      'Notre communauté mouride de Detroit, le dahira, est aussi connue sous le nom de Touba Michigan. Nous nous réunissons à Keur Serigne Touba, le centre islamique que la Fondation Cheikh Ahmadou Bamba a aidé à créer.',
      'Sunu daayiray murid yi ci Detroit, ñu ngi koy wooye itam Touba Michigan. Ci Keur Serigne Touba lanuy daje, kër gi Fondation Cheikh Ahmadou Bamba jàppale ci sampam.'
    )
    document.querySelectorAll('.dahiraNames').forEach(p => { p.textContent = names })
    setText('#events > div:first-child > span', t(
      'Weekly prayer · Jumu’ah every Friday at 2 PM in Detroit',
      'Prière hebdomadaire · Jumu’ah chaque vendredi à 14 h à Detroit',
      'Julli àjjuma · Àjjuma ju nekk ci 14 h ci Detroit'
    ))
    setText('#ask span', t('Ask about this date', 'Se renseigner sur cette date', 'Laajal bés bii'))
    setText('#members .family > p > span', t(
      'Join us for Friday prayer at 2 PM or listen to a Khassida from home.',
      'Retrouvons-nous le vendredi à 14 h pour la prière ou écoutez une khassida chez vous.',
      'Ñëwal julli àjjuma ci 14 h walla déglu xasida ci kër ga.'
    ))

    // The treasurer has not supplied a verified account display name or campaign total.
    setText('#give .pay > b:first-child', t('Your gift', 'Votre don', 'Sa adiya'))
    setText('#give .pay > p > span', t(
      'Enter the amount and purpose in your payment app.',
      'Indiquez le montant et le motif dans votre application de paiement.',
      'Bindal xaalis bi ak li tax ngay yónnee ci sa aplikasiyoŋ.'
    ))
    setText('#give .giftCheck span', t(
      'Before sending, confirm the recipient’s name with the Dahira at',
      'Avant tout envoi, vérifiez le nom du bénéficiaire auprès du dahira au',
      'Bala ngay yónnee, wooteel ci daayira bi ngir dëggal turu ki koy jot'
    ))
    setText('#zelle p span', t(
      'For Zelle donations, use the fundraising address in your banking app.',
      'Pour un don par Zelle, utilisez cette adresse de collecte dans votre application bancaire.',
      'Ngir joxe adiya ci Zelle, jëfandikool màkkaanu dajale xaalis bii ci aplikasiyoŋu sa bank.'
    ))
    setText('#give .giftContact span', t('Donation questions', 'Questions sur les dons', 'Laaj ci adiya yi'))
    setText('#give a[href="https://linktr.ee/ToubaMichigan"]', t('Touba Michigan · Giving links', 'Touba Michigan · Liens de collecte', 'Touba Michigan · Adiya'))

    // Keep the announcement strip for actual updates instead of rotating duplicate routes.
    find('#bulletins')?.classList.toggle('noDahiraNotice', !window.studioContent?.notice?.trim())
  }
  window.addEventListener('communityready', polish)
  window.addEventListener('hashchange', polish)
  document.querySelector('header select')?.addEventListener('change', polish)
  polish()
})()
