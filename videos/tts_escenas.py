"""Narración por escenas para los vídeos cortos (Google Chirp 3 HD). Uso: python videos/tts_escenas.py videos/reforma"""
import json, os, sys, base64, urllib.request, subprocess
KEY = os.environ['GOOGLE_API_KEY']; d = sys.argv[1]; g = json.load(open(os.path.join(d, 'guion.json')))
os.makedirs(os.path.join(d, 'voz'), exist_ok=True)
for e in g['escenas']:
    body = {'input': {'text': e['t']}, 'voice': {'languageCode': 'es-ES', 'name': g['voz']}, 'audioConfig': {'audioEncoding': 'LINEAR16', 'sampleRateHertz': 48000, 'speakingRate': g.get('rate', 1.08)}}
    req = urllib.request.Request('https://texttospeech.googleapis.com/v1/text:synthesize', data=json.dumps(body).encode(), headers={'Content-Type': 'application/json', 'x-goog-api-key': KEY})
    wav = os.path.join(d, 'voz', e['id'] + '.wav'); open(wav, 'wb').write(base64.b64decode(json.load(urllib.request.urlopen(req, timeout=120))['audioContent']))
    print(e['id'], subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', wav], capture_output=True, text=True).stdout.strip())
