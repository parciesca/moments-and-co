/* Sound cues. Silent for now: every moment that should make a sound calls MC.Sound.cue(name),
   and each era names its background mood (ERA.mood). The sound pass fills in play() and setMood().
   Plan: sounds made in code with Web Audio (no files to license), started on the first tap,
   with a mute toggle in the menu. Test on an iPhone: its silent switch affects web audio. */
(function () {
const MC = window.MC = window.MC || {};
const CUES = {
  bell: 'the shop door bell as a customer comes in',
  talk: 'a soft murmur as a speech bubble pops',
  select: 'a light tap as a ware is picked up',
  sold: 'a warm chime as the echo floats up',
  tip: 'a little sparkle on top of a sale',
  miss: 'a gentle "hmm", never a buzzer',
  declined: 'a soft shrug',
  swapped: 'a page turn as Marlowe trades',
  owlHop: 'a flutter as the owl hops down',
  motes: 'a rising shimmer as an echo flies into the memory picture',
  memory: "this chapter's memory theme (a short tune)",
  calendar: 'a page tearing off the calendar in the morning',
  open: 'the sign turning to Open',
  close: 'the sign turning to Closed, the street going quiet',
  coin: 'buying at the market',
  pack: 'a pack being opened',
  lamp: 'the gas lamp lighting',
  watch: 'the pocket watch being wound',
  quill: 'a quill scratching',
  spyglass: 'a brass spyglass sliding open',
  seal: 'warm wax pressed under a seal',
  haggle: 'a bronze coin spinning on the counter',
  astrolabe: 'the brass rings of an astrolabe turning',
  finale: 'the first market: the oldest, simplest version of the theme',
  ledger: 'a ledger closing, or left open',
  credits: 'the end-credits song',
  landmark: 'a bright flourish as a landmark comes out of a pack',
  equip: 'a keepsake set on the counter',
  window: 'the window opening onto a new era',
};
const recent = [];
MC.Sound = {
  CUES, mood:null, muted:false,
  cue(name) {
    if (!CUES[name]) return;
    recent.push(name); if (recent.length > 60) recent.shift();
    /* sound pass: play the cue here */
  },
  setMood(name) {
    if (name === this.mood) return;
    this.mood = name;
    /* sound pass: fade to this era's background here */
  },
  recent:() => recent.slice(),
};
})();
