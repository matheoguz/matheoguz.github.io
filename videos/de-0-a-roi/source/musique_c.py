# Musique seulement pendant les présentations (Nico, Lina, Maximo)
import numpy as np, json, wave, sys
SR = 44100
T = json.load(open(sys.argv[1])); TOTAL = T[-1]['t0'] + T[-1]['d']; N = int(TOTAL * SR) + SR
L = np.zeros(N); R = np.zeros(N); rng = np.random.default_rng(3)
src = open('musique.py').read(); exec(src[src.index('def add'):src.index('# grille')])
BPM = 140; B = 60 / BPM; BAR = 4 * B
CH = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [52, 56, 59]]; BASS = [33, 29, 36, 28]
def segment(t0, d, dark=False):
    hit = t0 + (.7 if not dark else .3)
    add(riser(1.0), hit - 1.0, .55); add(impact(), hit, .55)
    end = t0 + d - .05; t = hit; k = 0
    while t < end:
        i = int((t - hit) / BAR) % 4; pos = k % 16
        if pos == 0: add(pad(CH[i] if not dark else [m - 2 for m in CH[i]], BAR + .3), t, .35)
        if pos in (0, 6, 10): add(kick(), t, .75)
        if pos in (0, 6): add(k808(nfreq(BASS[i] - (2 if dark else 0)), 1.0), t, .5)
        if pos == 8: add(clap(), t, .5)
        if pos % 2 == 0 and not dark: add(hat(), t, .2, pan=.35)
        if dark and pos in (4, 12): add(bell(81, .6), t, .1, pan=-.4)
        t += B / 2; k += 1
    if not dark:
        for j, m in enumerate([76, 79, 81, 84]): add(bell(m, .9), hit + .15 + j * B / 2, .3, pan=-.2 + j * .13)
    return end
cuts = []
for s in T:
    if s.get('intro'): cuts.append(segment(s['t0'], s['d']))
for s in T:
    if s.get('maxi'): cuts.append(segment(s['t0'], s['d'], dark=True))
mix = np.stack([L, R], 1)[: int(TOTAL * SR)]
env_ = np.zeros(len(mix))
for s in T:
    if s.get('intro') or s.get('maxi'):
        a = int((s['t0'] - 1.1) * SR); b = int((s['t0'] + s['d']) * SR); env_[max(a, 0):b] = 1
fade = int(.35 * SR); kern = np.ones(fade) / fade; env_ = np.convolve(env_, kern, 'same')
mix *= env_[:, None]
rms = np.sqrt(np.mean(mix[env_ > .5] ** 2)) + 1e-9; mix = np.tanh(mix * (.2 / rms)); mix *= .9 / (np.max(np.abs(mix)) + 1e-9)
w = wave.open(sys.argv[2], 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes()); w.close(); print('ok')
