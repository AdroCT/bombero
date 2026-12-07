"""Genera los episodios del podcast (MP3) a partir de los guiones JSON con Piper TTS y los sube a una release de GitHub.
Uso (en GitHub Actions): python policia/podcast/tts.py"""
import json, glob, hashlib, os, subprocess, sys, wave, io, tempfile
from piper import PiperVoice
try:
    from piper import SynthesisConfig
except ImportError:
    SynthesisConfig = None

D = os.path.dirname(os.path.abspath(__file__))
IDX = os.path.join(D, 'index.json')
REL = 'podcast-pl'
REPO = os.environ.get('GITHUB_REPOSITORY', 'AdroCT/bombero')
idx = json.load(open(IDX)) if os.path.exists(IDX) else {}
VOICES = {'A': ('es_ES-sharvard-medium', 'F'), 'B': ('es_ES-davefx-medium', None)}
loaded = {}
def voice(s):
    name, spk = VOICES[s]
    if name not in loaded:
        v = PiperVoice.load(f'voices/{name}.onnx')
        loaded[name] = v
        print(name, 'speakers:', getattr(v.config, 'speaker_id_map', None), flush=True)
    v = loaded[name]
    sid = None
    if spk is not None:
        m = getattr(v.config, 'speaker_id_map', None) or {}
        sid = m.get(spk, 1 if len(m) > 1 else None)
    return v, sid

def synth(text, s, path):
    v, sid = voice(s)
    with wave.open(path, 'wb') as w:
        if SynthesisConfig is not None and hasattr(v, 'synthesize_wav'):
            v.synthesize_wav(text, w, syn_config=SynthesisConfig(speaker_id=sid, length_scale=1.0))
        else:
            v.synthesize(text, w, speaker_id=sid)

only = sys.argv[1:]
for f in sorted(glob.glob(os.path.join(D, 'scripts', 'T*.json'))):
    ep = json.load(open(f)); tid = ep['id']
    if only and tid not in only: continue
    h = hashlib.sha1(json.dumps(ep, ensure_ascii=False, sort_keys=True).encode()).hexdigest()[:12]
    if idx.get(tid, {}).get('hash') == h and not only: continue
    print('==>', tid, len(ep['lines']), 'intervenciones', flush=True)
    with tempfile.TemporaryDirectory() as tmp:
        parts = []
        sil = os.path.join(tmp, 'sil.wav')
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-f', 'lavfi', '-i', 'anullsrc=r=22050:cl=mono', '-t', '0.45', sil], check=True)
        for i, l in enumerate(ep['lines']):
            w = os.path.join(tmp, f'{i:04d}.wav'); synth(l['t'], l['s'], w)
            # normaliza a 22050 Hz mono para concatenar
            n = os.path.join(tmp, f'n{i:04d}.wav')
            subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', w, '-ar', '22050', '-ac', '1', n], check=True)
            parts += [n, sil]
        lst = os.path.join(tmp, 'list.txt')
        open(lst, 'w').write(''.join(f"file '{p}'\n" for p in parts))
        out = os.path.join(tmp, f'{tid}.mp3')
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', lst, '-af', 'loudnorm=I=-16:TP=-1.5',
                        '-ac', '1', '-ar', '22050', '-b:a', '40k', '-metadata', f"title={tid} · {ep['title']}", '-metadata', 'artist=Opopodcast Policía Local CV', out], check=True)
        dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', out], capture_output=True, text=True).stdout.strip())
        subprocess.run(['gh', 'release', 'upload', REL, out, '--clobber', '-R', REPO], check=True)
        idx[tid] = {'title': ep['title'], 'dur': round(dur), 'hash': h, 'url': f'https://github.com/{REPO}/releases/download/{REL}/{tid}.mp3'}
        json.dump(idx, open(IDX, 'w'), ensure_ascii=False, indent=1, sort_keys=True)
        print('   ', tid, round(dur), 's', flush=True)
        if os.environ.get('GITHUB_ACTIONS'):  # publica cada episodio en cuanto está listo
            subprocess.run(['git', 'add', IDX]); subprocess.run(['git', 'commit', '-qm', f'podcast: {tid}'])
            for _ in range(3):
                if subprocess.run(['git', 'pull', '-q', '--rebase']).returncode == 0 and subprocess.run(['git', 'push', '-q']).returncode == 0: break
