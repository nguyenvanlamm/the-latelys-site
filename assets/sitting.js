// The game's first portrait, playable: the rules of lib/game/sofa.dart for these three ghosts.
(() => {
  const box = document.getElementById('sitting');
  if (!box || typeof ghostSvg !== 'function') return;
  const WHO = {
    pip: { name: 'Pip', needs: 1, want: 'Tires after 3 breaths' },
    wick: { name: 'Wick', needs: 2, want: 'Shows up anywhere. Brings light' },
    maud: { name: 'Maud', needs: 3, want: 'Beside light' },
  };
  const order = ['pip', 'wick', 'maud'];
  const sofa = box.querySelector('.sofa'), hall = box.querySelector('.hall'), say = box.querySelector('.say');
  let seated = [], busy = false;
  const pips = (n, lit) => `<span class="pips" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<i class="${i < lit ? 'lit' : ''}"></i>`).join('')}</span>`;
  const wait = (ms) => new Promise((r) => setTimeout(r, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : ms));
  const change = (i) => {
    const g = seated[i].who;
    if (g === 'pip') return seated[i].breaths + 1 > 3 ? -1 : 1;
    if (g === 'maud') return [seated[i - 1], seated[i + 1]].some((s) => s && s.who === 'wick') ? 1 : 0;
    return 1;
  };
  const breathe = () => {
    const by = seated.map((_, i) => change(i));
    seated.forEach((s, i) => { s.shade = Math.max(0, Math.min(WHO[s.who].needs, s.shade + by[i])); s.breaths++; });
    const faded = seated.findIndex((_, i) => by[i] < 0), dark = seated.findIndex((s, i) => by[i] === 0 && s.shade < WHO[s.who].needs);
    return faded >= 0 ? 'Pip has been sitting too long.' : dark >= 0 ? 'Maud has no light beside her.' : 'Everybody is a little clearer.';
  };
  const draw = () => {
    sofa.innerHTML = [0, 1, 2].map((i) => {
      const s = seated[i];
      if (!s) return `<li><span class="ghost"></span><b>${i + 1}</b></li>`;
      const w = WHO[s.who], solid = 0.28 + (0.72 * s.shade) / w.needs;
      const mood = s.shade === w.needs ? 'shown' : s.shade ? 'awake' : 'asleep';
      return `<li><span class="ghost" style="opacity:${solid}">${ghostSvg(s.who, { mood, w: 112, attrs: 'aria-hidden="true"' })}</span><b>${w.name}</b><span class="sr">, ${s.shade} of ${w.needs} shades</span>${pips(w.needs, s.shade)}</li>`;
    }).join('');
    const over = seated.length === 3 && !busy;
    hall.innerHTML = over ? '<button type="button" data-again>Try another order</button>' : order.map((g) => {
      const w = WHO[g], gone = seated.some((s) => s.who === g);
      return `<button type="button" data-call="${g}" ${gone || busy ? 'disabled' : ''}><span aria-hidden="true">${ghostSvg(g, { w: 52 })}</span><strong>${w.name}</strong>${pips(w.needs, 0)}<small>${w.want}</small></button>`;
    }).join('');
  };
  hall.addEventListener('click', async (e) => {
    const button = e.target.closest('button');
    if (!button || busy) return;
    if ('again' in button.dataset) { seated = []; say.textContent = 'Who comes first?'; box.classList.remove('taken'); draw(); hall.querySelector('button').focus(); return; }
    busy = true;
    seated.push({ who: button.dataset.call, shade: 0, breaths: 0 }); draw(); await wait(260);
    say.textContent = breathe(); draw();
    if (seated.length === 3) {
      await wait(900); say.textContent = 'Hold still…'; await wait(700); breathe(); draw(); await wait(700);
      const missing = seated.filter((s) => s.shade < WHO[s.who].needs).map((s) => WHO[s.who].name);
      say.textContent = missing.length ? `That plate is spoiled. ${missing.join(' and ')} did not show up.` : 'Everybody showed up. That earns a gilt frame.';
      box.classList.toggle('taken', !missing.length);
    }
    busy = false; draw();
    const next = hall.querySelector('button:not([disabled])'); if (next) next.focus({ preventScroll: true });
  });
  box.classList.add('live'); draw();
  // The rest of the family, drawn from the same shapes as in the game.
  document.querySelectorAll('[data-ghost]').forEach((el) => { el.innerHTML = ghostSvg(el.dataset.ghost, { mood: 'shown', w: 92, attrs: 'aria-hidden="true"' }); });
})();
