import sys,subprocess,re,json
d,tempo=sys.argv[1],float(sys.argv[2])
src=f'{d}/voice.mp3'
out=subprocess.run(['ffmpeg','-i',src,'-af','silencedetect=n=-38dB:d=0.4','-f','null','-'],capture_output=True,text=True).stderr
st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',out)]; en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',out)]
dur=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',src]))
KEEP=0.28
cuts=[]  # (a,b) removed ranges
for a,b in zip(st,en):
    if a<0.05 or b>dur-0.05: continue
    if b-a>KEEP: m=(a+b)/2; cuts.append((m-(b-a-KEEP)/2, m+(b-a-KEEP)/2))
segs=[];p=0
for a,b in cuts: segs.append((p,a)); p=b
segs.append((p,dur))
def mp(t):
    r=t
    for a,b in cuts:
        if t>=b: r-=b-a
        elif t>a: r-=t-a
    return r/tempo
f=''.join(f'[0:a]atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS[s{i}];' for i,(a,b) in enumerate(segs))
f+=''.join(f'[s{i}]' for i in range(len(segs)))+f'concat=n={len(segs)}:v=0:a=1,atempo={tempo}[o]'
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',src,'-filter_complex',f,'-map','[o]','-b:a','192k',f'{d}/voice_t.mp3'],check=True)
w=json.load(open(f'{d}/words.json'))
json.dump([[t,round(mp(s),2)] for t,s in w],open(f'{d}/words_t.json','w'),ensure_ascii=False)
print(len(cuts),'cuts', subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{d}/voice_t.mp3']).decode().strip())
print(' '.join(f'{s} {t}' for t,s in json.load(open(f'{d}/words_t.json'))))
