"""Graba episodios del podcast con Google Cloud Text-to-Speech (Chirp 3 HD, castellano de España).
Uso: python policia/podcast/tts_google.py T01 [T02 ...]   (sin argumentos: los que han cambiado)"""
import json, os, re, sys, base64, glob, hashlib, subprocess, tempfile, urllib.request, urllib.error, time
KEY = os.environ['GOOGLE_API_KEY']
APP = os.environ.get('APP', 'policia')   # policia | urjc
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
D = os.path.join(ROOT, APP, 'podcast'); IDX = os.path.join(D, 'index.json')
REPO = os.environ.get('GITHUB_REPOSITORY', 'AdroCT/bombero'); REL = {'policia': 'podcast-pl', 'urjc': 'podcast-urjc'}[APP]
ARTIST = {'policia': 'Opopodcast Policía Local CV', 'urjc': 'Opopodcast URJC Escala Administrativa'}[APP]
VOZ = {'A': 'es-ES-Chirp3-HD-Despina', 'B': 'es-ES-Chirp3-HD-Algieba'}   # Laura y Marcos
idx = json.load(open(IDX)) if os.path.exists(IDX) else {}

def synth(text, voice, path):
    body = {'input': {'text': text}, 'voice': {'languageCode': 'es-ES', 'name': voice},
            'audioConfig': {'audioEncoding': 'LINEAR16', 'sampleRateHertz': 24000}}
    for intento in range(5):
        try:
            req = urllib.request.Request('https://texttospeech.googleapis.com/v1/text:synthesize', data=json.dumps(body).encode(),
                                         headers={'Content-Type': 'application/json', 'x-goog-api-key': KEY})
            r = json.load(urllib.request.urlopen(req, timeout=120)); open(path, 'wb').write(base64.b64decode(r['audioContent'])); return
        except urllib.error.HTTPError as e:
            msg = e.read()[:300].decode(errors='ignore'); print('HTTP', e.code, msg, flush=True)
            if e.code in (429, 500, 503): time.sleep(5 * (intento + 1)); continue
            raise
    raise RuntimeError('demasiados reintentos')

def hsh(ep): return hashlib.sha1(json.dumps(ep, ensure_ascii=False, sort_keys=True).encode()).hexdigest()[:12]
only = sys.argv[1:]
for f in sorted(glob.glob(os.path.join(D, 'scripts', '*.json'))):
    ep = json.load(open(f)); tid = ep['id']; h = hsh(ep)
    if only and tid not in only: continue
    if not only and idx.get(tid, {}).get('hash') == h and idx.get(tid, {}).get('v') == 'google': continue
    print('==>', tid, flush=True)
    with tempfile.TemporaryDirectory() as tmp:
        lst = []
        for gap in (0.22, 0.38):
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono', '-t', str(gap), f'{tmp}/s{gap}.wav'], check=True)
        for i, l in enumerate(ep['lines']):
            w = f'{tmp}/{i:04d}.wav'; synth(l['t'], VOZ[l['s']], w)
            lst += [w, f"{tmp}/s{0.22 if len(l['t']) < 40 else 0.38}.wav"]
        open(f'{tmp}/l.txt', 'w').write(''.join(f"file '{p}'\n" for p in lst))
        out = f'{tmp}/{tid}.mp3'
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', f'{tmp}/l.txt', '-af', 'loudnorm=I=-16:TP=-1.5:LRA=9',
                        '-ac', '1', '-ar', '24000', '-b:a', '40k', '-metadata', f"title={tid} · {ep['title']}", '-metadata', f'artist={ARTIST}', out], check=True)
        dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', out], capture_output=True, text=True).stdout)
        # se sirve desde la propia web (GitHub Pages) con tipo audio/mpeg: el iPhone no reproduce los archivos de las releases
        os.makedirs(os.path.join(D, 'audio'), exist_ok=True); import shutil; shutil.copy(out, os.path.join(D, 'audio', f'{tid}.mp3'))
    idx[tid] = {'title': ep['title'], 'dur': round(dur), 'hash': h, 'v': 'google', 'url': f'podcast/audio/{tid}.mp3'}
    json.dump(idx, open(IDX, 'w'), ensure_ascii=False, indent=1, sort_keys=True)
    print('ok', tid, round(dur), 's', flush=True)
