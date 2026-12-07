import json, os, sys, subprocess, tempfile, soundfile as sf, numpy as np
L = json.load(open(os.path.join(os.path.dirname(__file__), 'texto.json')))['lines']
eng = sys.argv[1]; out = sys.argv[2]
SR = 24000; chunks = []
if eng == 'kokoro':
    from kokoro import KPipeline
    pipe = KPipeline(lang_code='e')
    V = {'A': 'ef_dora', 'B': 'em_alex'}
    for l in L:
        for _, _, a in pipe(l['t'], voice=V[l['s']], speed=1.0):
            chunks.append(np.asarray(a, dtype=np.float32))
        chunks.append(np.zeros(int(SR * 0.4), np.float32))
elif eng.startswith('xtts'):
    os.environ['COQUI_TOS_AGREED'] = '1'
    from TTS.api import TTS
    tts = TTS('tts_models/multilingual/multi-dataset/xtts_v2')
    print('speakers:', tts.speakers[:60])
    A, B = (sys.argv[3], sys.argv[4]) if len(sys.argv) > 4 else ('Claribel Dervla', 'Damien Black')
    V = {'A': A, 'B': B}
    for l in L:
        v = V[l['s']]
        if v.endswith('.wav'): a = tts.tts(text=l['t'], speaker_wav=v, language='es')
        else: a = tts.tts(text=l['t'], speaker=v, language='es')
        chunks.append(np.asarray(a, dtype=np.float32)); chunks.append(np.zeros(int(SR * 0.4), np.float32))
wav = np.concatenate(chunks); tmp = out.replace('.mp3', '.wav'); sf.write(tmp, wav, SR)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', tmp, '-af', 'loudnorm=I=-16:TP=-1.5', '-ac', '1', '-b:a', '64k', out], check=True)
print('ok', out)
