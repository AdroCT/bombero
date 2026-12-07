import json, os, re, base64, subprocess, urllib.request, time, sys
KEY = os.environ['GOOGLE_API_KEY']; D = os.path.dirname(os.path.abspath(__file__)); VOZ = 'es-ES-Chirp3-HD-Algieba'
def ts(s): h, m, r = s.split(':'); sec, ms = r.split(','); return int(h)*3600 + int(m)*60 + int(sec) + int(ms)/1000
cues = []
for b in open(f'{D}/guion.srt', encoding='utf-8').read().strip().split('\n\n'):
    l = b.split('\n'); a, z = l[1].split(' --> '); cues.append((ts(a), ts(z), ' '.join(l[2:])))
def synth(text, path):
    body = {'input': {'text': text}, 'voice': {'languageCode': 'es-ES', 'name': VOZ}, 'audioConfig': {'audioEncoding': 'LINEAR16', 'sampleRateHertz': 24000}}
    for i in range(5):
        try:
            req = urllib.request.Request('https://texttospeech.googleapis.com/v1/text:synthesize', data=json.dumps(body).encode(), headers={'Content-Type': 'application/json', 'x-goog-api-key': KEY})
            open(path, 'wb').write(base64.b64decode(json.load(urllib.request.urlopen(req, timeout=120))['audioContent'])); return
        except urllib.error.HTTPError as e:
            print('HTTP', e.code, e.read()[:300], flush=True); time.sleep(5*(i+1))
    raise SystemExit('fallo TTS')
def dur(p): return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout)
os.makedirs('/tmp/v', exist_ok=True); ins, fl = [], []
for i, (a, z, t) in enumerate(cues):
    w = f'/tmp/v/{i:02d}.wav'; synth(t, w)
    # recorta silencios de inicio y fin
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', w, '-af', 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse', f'/tmp/v/t{i:02d}.wav'], check=True)
    w = f'/tmp/v/t{i:02d}.wav'; d = dur(w); slot = z - a; k = 1.0
    if d > slot: k = min(d / slot, 1.3)
    print(f'{i+1:2d} {a:6.1f}s hueco {slot:4.1f}s voz {d:4.1f}s tempo {k:.2f}', flush=True)
    ins += ['-i', w]; fl.append(f'[{i}:a]atempo={k:.3f},adelay={int(a*1000)}:all=1[a{i}]')
n = len(cues)
fc = ';'.join(fl) + ';' + ''.join(f'[a{i}]' for i in range(n)) + f'amix=inputs={n}:normalize=0,apad,atrim=end={dur(D+"/video.mp4")},loudnorm=I=-16:TP=-1.5:LRA=9,aresample=48000[out]'
subprocess.run(['ffmpeg', '-y', '-v', 'error'] + ins + ['-filter_complex', fc, '-map', '[out]', '-ac', '1', '/tmp/v/voz.wav'], check=True)
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', f'{D}/video.mp4', '-i', '/tmp/v/voz.wav', '-map', '0:v:0', '-map', '1:a:0', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '128k', '-shortest', '-movflags', '+faststart', f'{D}/resultado.mp4'], check=True)
print('ok', dur(f'{D}/resultado.mp4'))
