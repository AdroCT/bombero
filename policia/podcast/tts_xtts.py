"""Graba UN episodio del podcast con XTTS v2 (dos voces de hombre) y lo sube a la release.
Uso: python policia/podcast/tts_xtts.py T01"""
import json, os, re, subprocess, sys, tempfile, hashlib
import numpy as np, soundfile as sf
os.environ['COQUI_TOS_AGREED'] = '1'
from TTS.api import TTS

D = os.path.dirname(os.path.abspath(__file__)); tid = sys.argv[1]
REPO = os.environ.get('GITHUB_REPOSITORY', 'AdroCT/bombero'); REL = 'podcast-pl'
VOZ = {'A': 'Ferran Simen', 'B': 'Luis Moray'}   # Javier y Marcos
ep = json.load(open(os.path.join(D, 'scripts', f'{tid}.json')))
tts = TTS('tts_models/multilingual/multi-dataset/xtts_v2')
SR = 24000
def pause(sec): return np.zeros(int(SR * sec), np.float32)
chunks = []
prev = None
for i, l in enumerate(ep['lines']):
    t = l['t'].strip()
    # XTTS corta a ~239 caracteres en español: se parte la intervención en frases de hasta ~220
    parts, cur = [], ''
    for sent in re.split(r'(?<=[.!?…])\s+', t):
        if cur and len(cur) + 1 + len(sent) > 220: parts.append(cur); cur = sent
        else: cur = (cur + ' ' + sent).strip()
    if cur: parts.append(cur)
    segs = []
    for ptxt in parts:
        while len(ptxt) > 235:  # frase larguísima: corta por la última coma
            k = ptxt.rfind(',', 0, 220); k = k if k > 60 else 220
            segs.append(ptxt[:k + 1].strip()); ptxt = ptxt[k + 1:].strip()
        segs.append(ptxt)
    aud = []
    for sg in segs:
        x = np.asarray(tts.tts(text=sg, speaker=VOZ[l['s']], language='es', temperature=0.9, repetition_penalty=4.0,
                               top_p=0.92, speed=1.05), dtype=np.float32)
        nz = np.where(np.abs(x) > 0.01)[0]
        if len(nz): x = x[max(0, nz[0] - int(SR * .03)): nz[-1] + int(SR * .08)]
        aud += [x, pause(0.12)]
    a = np.concatenate(aud[:-1])
    # recorta silencios del principio y del final para que el diálogo fluya
    nz = np.where(np.abs(a) > 0.01)[0]
    if len(nz): a = a[max(0, nz[0] - int(SR * .03)): nz[-1] + int(SR * .08)]
    # pausa entre turnos: más corta tras reacciones breves, algo más larga al cambiar de apartado
    gap = 0.22 if len(t) < 40 else 0.38
    if prev is not None and prev == l['s']: gap = 0.30
    chunks += [a, pause(gap)]; prev = l['s']
    if i % 10 == 0: print(tid, i, '/', len(ep['lines']), flush=True)
wav = np.concatenate(chunks)
with tempfile.TemporaryDirectory() as tmp:
    w = os.path.join(tmp, 'a.wav'); sf.write(w, wav, SR)
    out = os.path.join(tmp, f'{tid}.mp3')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', w, '-af',
                    'highpass=f=70,lowpass=f=11000,acompressor=threshold=-21dB:ratio=2.5:attack=8:release=120,loudnorm=I=-16:TP=-1.5:LRA=9',
                    '-ac', '1', '-ar', '24000', '-b:a', '56k', '-metadata', f"title={tid} · {ep['title']}",
                    '-metadata', 'artist=Opopodcast Policía Local CV', out], check=True)
    dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', out], capture_output=True, text=True).stdout)
    subprocess.run(['gh', 'release', 'upload', REL, out, '--clobber', '-R', REPO], check=True)
h = hashlib.sha1(json.dumps(ep, ensure_ascii=False, sort_keys=True).encode()).hexdigest()[:12]
os.makedirs('idx', exist_ok=True)
json.dump({tid: {'title': ep['title'], 'dur': round(dur), 'hash': h, 'v': 'xtts', 'url': f'https://github.com/{REPO}/releases/download/{REL}/{tid}.mp3'}}, open(f'idx/{tid}.json', 'w'), ensure_ascii=False)
print('ok', tid, round(dur), 's')
