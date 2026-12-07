import json, os, sys, subprocess, numpy as np, soundfile as sf
os.environ['COQUI_TOS_AGREED'] = '1'
L = json.load(open(os.path.join(os.path.dirname(__file__), 'texto.json')))['lines']
mode = sys.argv[1]; out = sys.argv[2]; SR = 24000
V = {'A': 'Ferran Simen', 'B': 'Luis Moray'}


def trim(a, sr):
    nz = np.where(np.abs(a) > 0.01)[0]
    return a[max(0, nz[0] - int(sr * .03)): nz[-1] + int(sr * .08)] if len(nz) else a


def save(chunks, sr):
    wav = np.concatenate(chunks); tmp = out + '.wav'; sf.write(tmp, wav, sr)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', tmp, '-af',
                    'highpass=f=70,lowpass=f=11000,acompressor=threshold=-21dB:ratio=2.5:attack=8:release=120,loudnorm=I=-16:TP=-1.5:LRA=9',
                    '-ac', '1', '-b:a', '64k', out], check=True)


if mode.startswith('xtts'):
    from TTS.api import TTS
    tts = TTS('tts_models/multilingual/multi-dataset/xtts_v2')
    kw = dict(temperature=0.7, top_p=0.85, repetition_penalty=5.0) if mode == 'xtts' else dict(temperature=0.9, top_p=0.92, repetition_penalty=4.0, speed=1.05)
    ch = []
    for l in L:
        a = trim(np.asarray(tts.tts(text=l['t'], speaker=V[l['s']], language='es', **kw), np.float32), SR)
        ch += [a, np.zeros(int(SR * (0.22 if len(l['t']) < 40 else 0.38)), np.float32)]
    save(ch, SR)
    if mode == 'xtts':  # referencias para F5
        REF = 'Buenos días. Hoy vamos a repasar con calma uno de los temas más importantes de la oposición, porque cae casi siempre en el examen.'
        for s in 'AB':
            sf.write(f'ref{s}.wav', trim(np.asarray(tts.tts(text=REF, speaker=V[s], language='es', temperature=0.7), np.float32), SR), SR)
        open('ref.txt', 'w').write(REF)
elif mode == 'f5':
    from f5_tts.api import F5TTS
    from huggingface_hub import hf_hub_download, list_repo_files
    files = list_repo_files('jpgallegoar/F5-Spanish')
    ck_name = sorted(f for f in files if f.endswith('.safetensors'))[-1]
    ck = hf_hub_download('jpgallegoar/F5-Spanish', ck_name)
    vo = hf_hub_download('jpgallegoar/F5-Spanish', 'vocab.txt') if 'vocab.txt' in files else ''
    try:
        f5 = F5TTS(model='F5TTS_Base', ckpt_file=ck, vocab_file=vo)
    except Exception:
        f5 = F5TTS(model_type='F5-TTS', ckpt_file=ck, vocab_file=vo)
    REF = open('ref.txt').read(); ch = []; sr0 = 24000
    for l in L:
        wav, sr0, _ = f5.infer(ref_file=f"ref{l['s']}.wav", ref_text=REF, gen_text=l['t'], speed=1.0, remove_silence=True)
        a = trim(np.asarray(wav, np.float32), sr0)
        ch += [a, np.zeros(int(sr0 * (0.22 if len(l['t']) < 40 else 0.38)), np.float32)]
    save(ch, sr0)
print('ok', out)
