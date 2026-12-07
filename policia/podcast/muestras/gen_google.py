"""Muestras de 30 s con voces de Google. Prueba primero Cloud Text-to-Speech (Chirp 3 HD) y, si la clave no vale para eso, Gemini TTS."""
import json, os, base64, subprocess, urllib.request, urllib.error, wave
KEY = os.environ['GOOGLE_API_KEY']
L = json.load(open(os.path.join(os.path.dirname(__file__), 'texto.json')))['lines']
if os.environ.get('NOMBRE_A'):
    for l in L: l['t'] = l['t'].replace('Javier', os.environ['NOMBRE_A'])
def post(url, body):
    req = urllib.request.Request(url, data=json.dumps(body).encode(), headers={'Content-Type': 'application/json', 'x-goog-api-key': KEY})
    try: return json.load(urllib.request.urlopen(req, timeout=300))
    except urllib.error.HTTPError as e: print('HTTP', e.code, e.read()[:600].decode(errors='ignore')); return None
def get(url):
    req = urllib.request.Request(url, headers={'x-goog-api-key': KEY})
    try: return json.load(urllib.request.urlopen(req, timeout=60))
    except urllib.error.HTTPError as e: print('HTTP', e.code, e.read()[:400].decode(errors='ignore')); return None
def mp3(src, out):
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', src, '-af', 'loudnorm=I=-16:TP=-1.5', '-ac', '1', '-b:a', '64k', out], check=True)
done = []
# 1) Cloud Text-to-Speech
vs = get('https://texttospeech.googleapis.com/v1/voices?languageCode=es-ES')
if vs and vs.get('voices'):
    males = [v['name'] for v in vs['voices'] if v['ssmlGender'] == 'MALE' and 'Chirp3-HD' in v['name']]
    print('Chirp3 HD hombres:', males)
    pairs = [(males[i], males[i + 1]) for i in range(0, min(len(males) - 1, 8), 2)][:4]
    if os.environ.get('PAIRS'):  # p. ej. "Kore+Algieba,Aoede+Algieba"
        pairs = [tuple(f'es-ES-Chirp3-HD-{v}' for v in pr.split('+')) for pr in os.environ['PAIRS'].split(',')]
        fem = [v['name'].split('-')[-1] for v in vs['voices'] if v['ssmlGender'] == 'FEMALE' and 'Chirp3-HD' in v['name']]
        print('Chirp3 HD mujeres:', fem)
    for n, (a, b) in enumerate(pairs, 1):
        parts = []
        for i, l in enumerate(L):
            r = post('https://texttospeech.googleapis.com/v1/text:synthesize', {'input': {'text': l['t']}, 'voice': {'languageCode': 'es-ES', 'name': a if l['s'] == 'A' else b},
                     'audioConfig': {'audioEncoding': 'LINEAR16', 'sampleRateHertz': 24000}})
            if not r: break
            f = f'p{n}_{i}.wav'; open(f, 'wb').write(base64.b64decode(r['audioContent'])); parts.append(f)
        if len(parts) == len(L):
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono', '-t', '0.3', 'sil.wav'], check=True)
            open('l.txt', 'w').write(''.join(f"file '{p}'\nfile 'sil.wav'\n" for p in parts))
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', 'l.txt', f'g{n}.wav'], check=True)
            mp3(f'g{n}.wav', f'google-{n}.mp3'); done.append(f'google-{n}.mp3 = {a.split("-")[-1]} + {b.split("-")[-1]}')
# 2) Gemini TTS (multivoz)
if not done:
    ms = get('https://generativelanguage.googleapis.com/v1beta/models?pageSize=200') or {}
    tts_models = [m['name'] for m in ms.get('models', []) if 'tts' in m['name']]
    print('Modelos TTS:', tts_models)
    model = sorted(tts_models)[-1] if tts_models else 'models/gemini-2.5-flash-preview-tts'
    guion = '\n'.join(f"{'Javier' if l['s'] == 'A' else 'Marcos'}: {l['t']}" for l in L)
    prompt = ('Lee este diálogo como un podcast entre dos amigos de España que preparan unas oposiciones: castellano peninsular (acento de Madrid), '
              'tono cercano, animado y natural, ritmo ágil, como una conversación real y no como alguien leyendo.\n\n' + guion)
    for n, (va, vb) in enumerate([('Charon', 'Puck'), ('Orus', 'Fenrir'), ('Iapetus', 'Algenib')], 1):
        r = post(f'https://generativelanguage.googleapis.com/v1beta/{model}:generateContent', {
            'contents': [{'parts': [{'text': prompt}]}],
            'generationConfig': {'responseModalities': ['AUDIO'], 'speechConfig': {'multiSpeakerVoiceConfig': {'speakerVoiceConfigs': [
                {'speaker': 'Javier', 'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': va}}},
                {'speaker': 'Marcos', 'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': vb}}}]}}}})
        if not r: continue
        pcm = base64.b64decode(r['candidates'][0]['content']['parts'][0]['inlineData']['data'])
        with wave.open(f'gm{n}.wav', 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(pcm)
        mp3(f'gm{n}.wav', f'gemini-{n}.mp3'); done.append(f'gemini-{n}.mp3 = {va} + {vb}')
print('\n'.join(done) or 'NINGUNA MUESTRA')
