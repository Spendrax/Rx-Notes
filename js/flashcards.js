// Flashcard mode: studies the entries currently shown (search + filters apply).
// "Study again" sends the card to the back of the deck; "Got it" removes it.
import { el, $ } from './dom.js';
import { t, getLang } from './i18n.js';

function shuffle(cards) {
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}

const line = (label, text, className) => (text ? el('p', { className }, el('strong', {}, `${label}${getLang() === 'fr' ? ' : ' : ': '}`), text) : '');

export function openFlashcards(views) {
  const deck = shuffle([...views]);
  const total = deck.length;
  let answer = null;

  const setButtons = revealed => {
    $('reveal').hidden = revealed || !deck.length;
    $('again').hidden = !revealed;
    $('got-it').hidden = !revealed;
  };

  function show() {
    if (!deck.length) {
      $('card-progress').textContent = '';
      $('card-body').replaceChildren(el('p', { className: 'card-done' }, total ? t('deckDone') : t('noCards')));
      setButtons(false);
      return;
    }
    const card = deck[0];
    $('card-progress').textContent = t('remaining', deck.length);
    answer = el('div', { className: 'answer', hidden: true },
      line(t('brands'), card.brands, 'brands'),
      line(t('category'), card.category),
      line(t('use'), card.use, 'use'),
      line(t('mechanism'), card.mechanism, 'mechanism'),
      line(t('nursing'), card.nursing, 'nursing'),
      line(t('sideEffects'), card.sideEffects, 'side-effects'));
    $('card-body').replaceChildren(el('h3', {}, card.name), answer);
    setButtons(false);
  }

  $('reveal').onclick = () => { answer.hidden = false; setButtons(true); };
  $('again').onclick = () => { deck.push(deck.shift()); show(); };
  $('got-it').onclick = () => { deck.shift(); show(); };
  $('close-cards').onclick = () => $('cards').close();

  show();
  $('cards').showModal();
}
