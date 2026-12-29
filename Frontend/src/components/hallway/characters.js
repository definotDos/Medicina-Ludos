/*
 * The people in the login and logout pop-ups, from left to right. Change a name here to rename one.
 *
 * Each body is drawn as text, 14 wide x 14 tall, facing right: one letter = one pixel,
 * "." = empty. Letters are looked up in the character's `colors`, then in BASE_COLORS
 * (sprites.js), which also adds the legs: d = trousers, b = shoes.
 */
export const CHARACTERS = [
  {
    name: 'Dos', // nurse
    colors: { h: '#3a2430', c: '#20bba8', d: '#17827c', b: '#f7fffd' },
    body: [
      '....oooooo....',
      '...owwrrwwo...',
      '..ohwwrrwwho..',
      '..ohhhhhhhho..',
      '..ohhhssssso..',
      '..ohhsesseso..',
      '..ohhsesseso..',
      '..ohspsssspo..',
      '...osssssso...',
      '...occwwcco...',
      '..occccccrco..',
      '..osccccccso..',
      '..osoccccoso..',
      '...ooccccoo...',
    ],
  },
  {
    name: 'AJ', // patient
    colors: { h: '#7a4a2b', s: '#d99a6c', p: '#cf7a5c', c: '#8fd3f0', k: '#4a9cc7', d: '#d99a6c', b: '#4a9cc7' },
    body: [
      '....oooooo....',
      '...ohhhhhho...',
      '..ohhhhhhhho..',
      '..owwwwwrwwo..',
      '..ohhhssssso..',
      '..ohhsesseso..',
      '..ohhsesseso..',
      '..ohspsssspo..',
      '...osssssso...',
      '...occcccco...',
      '..occkccckco..',
      '..osckcckcso..',
      '..osoccckoso..',
      '...ookcccoo...',
    ],
  },
  {
    name: 'Hazel', // doctor
    colors: { h: '#8b9aa3', g: '#a9e8f5', t: '#17827c', d: '#2c5a78', b: '#3b2a26' },
    body: [
      '....oooooo....',
      '...ohhhhhho...',
      '..ohhhhhhhho..',
      '..ohhhhhhhso..',
      '..ohhhssssso..',
      '..ohhgeggego..',
      '..ohhgeggego..',
      '..ohspsssspo..',
      '...osssssso...',
      '...owtwwtwo...',
      '..owwtwwtwwo..',
      '..oswwttwwso..',
      '..osowwwwoso..',
      '...oowwwwoo...',
    ],
  },
  {
    name: 'Gwen', // surgeon
    colors: { h: '#d9a441', c: '#8a6fd1', m: '#cfeef5', d: '#6a52ab', b: '#f7fffd' },
    body: [
      '....oooooo....',
      '...occcccco...',
      '..occcccccco..',
      '..occcccccco..',
      '..ohhhssssso..',
      '..ohhsesseso..',
      '..ohhsesseso..',
      '..ohmmmmmmmo..',
      '...ommmmmmo...',
      '...occsscco...',
      '..occcccccco..',
      '..osccccccso..',
      '..osoccccoso..',
      '...ooccccoo...',
    ],
  },
  {
    name: 'Kai', // paramedic
    colors: { h: '#2b211f', s: '#b97a4e', p: '#a8633f', c: '#f08030', y: '#ffe37a', d: '#2f5288', b: '#4a4a52' },
    body: [
      '....oooooo....',
      '...oddddddo...',
      '..oddddwwddo..',
      '..odddddddddo.',
      '..ohhhssssso..',
      '..ohhsesseso..',
      '..ohhsesseso..',
      '..ohspsssspo..',
      '...osssssso...',
      '...occyycco...',
      '..occcyyccco..',
      '..osyyyyyyso..',
      '..osoccccoso..',
      '...ooccccoo...',
    ],
  },
  {
    name: 'Grace', // pharmacist
    colors: { h: '#c2502e', c: '#e86fa0', d: '#8c3f66', b: '#5a2a40' },
    body: [
      '....oooooo....',
      '...ohhhhhho...',
      '..ohhhhhhhho..',
      '..ohhhhhhsso..',
      '..ohhhssssso..',
      '..ohhsesseso..',
      '..ohhsesseso..',
      '..ohhpsssspo..',
      '..ohhssssso...',
      '..ohwwccwwo...',
      '..owwwccwwwo..',
      '..oswwccwwso..',
      '..osowwwwoso..',
      '...oowwwwoo...',
    ],
  },
];
