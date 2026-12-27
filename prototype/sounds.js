// Temporary map coordinates in pixels from the centre, not acoustic measurements.
const mint = '#91e7c9', apricot = '#ffbf88', lilac = '#c6aeff', sky = '#95d5ff';
const sine = cycles => Math.sin(2 * Math.PI * cycles);
const decay = x => Math.exp(-x);
const sounds = [
  { name: 'Lamp hum', x: 0, y: -24, color: mint, seconds: 4,
    sample: (t, n) => .46 * sine(100*t) + .14 * sine(300*t) + .035 * n },
  { name: 'Glass ping', x: 234, y: -142, color: lilac, seconds: 2,
    sample: t => decay(3*t) * (.5 * sine(843*t) + .2 * sine(2240*t)) },
  { name: 'Soft knock', x: -238, y: 105, color: apricot, seconds: 1.2,
    sample: (t, n) => decay(22*(t % .42)) * (.65 * sine(170*t) + .12 * n) },
  { name: 'Sea wash', x: -303, y: -139, color: sky, seconds: 5,
    sample: (t, n, low) => low * (1 - .85 * sine(.32*t)) },
  { name: 'Spark', x: 304, y: 88, color: apricot, seconds: 1.1,
    sample: (t, n) => n * decay(6*t) * (.3 + .3 * sine(19*t)) },
  { name: 'Sonar', x: 56, y: 182, color: sky, seconds: 3,
    sample: t => .45 * decay(4*(t % 1)) * sine(650*t) },
  { name: 'Rotor', x: -90, y: -226, color: mint, seconds: 4,
    sample: (t, n, low) => (.34 * sine(76*t) + low) * (.6 + .4 * sine(9*t)) },
  { name: 'Wire twang', x: -514, y: 4, color: lilac, seconds: 2.4,
    sample: t => .5 * decay(2*t) * sine(221*t + 3 * decay(3*t) * sine(443*t)) },
  { name: 'Steam vent', x: 528, y: -41, color: mint, seconds: 3,
    sample: (t, n) => .22 * n * decay(.9*t) },
  { name: 'Low rumble', x: -423, y: 260, color: sky, seconds: 4,
    sample: (t, n, low) => .28 * (sine(61*t) + sine(63*t)) + .65 * low },
  { name: 'Bubble', x: 412, y: 275, color: lilac, seconds: 1,
    sample: t => .6 * decay(13*t) * sine(330*t + 1800*t*t) },
  { name: 'Clockwork', x: 40, y: -411, color: apricot, seconds: 3,
    sample: (t, n) => decay(90*(t % .5)) * (.3 * n + .45 * sine(1230*t)) },
];

function renderSound(context, sound) {
  const rate = context.sampleRate;
  const buffer = context.createBuffer(1, Math.round(rate * sound.seconds), rate);
  const data = buffer.getChannelData(0);
  let low = 0;
  for (let i = 0; i < data.length; i++) {
    const t = i / rate;
    const noise = Math.random() * 2 - 1;
    low += .06 * (noise - low);
    const fade = Math.min(1, t / .004, (sound.seconds - t) / .03);
    data[i] = .4 * fade * sound.sample(t, noise, low);
  }
  return buffer;
}
