"""Five original synthesized 40-second finale arrangements; no samples or third-party compositions."""
from pathlib import Path
import numpy as np,wave,subprocess,tempfile
root=Path(__file__).resolve().parents[1];sr=22050;duration=40;n=sr*duration
# Four distinct 5-second harmonies repeated with altered voicing in second half.
arr={
'beginning':([48,55,57,53],[0,4,7],[67,71,72,76,74,72,69,67]),
'farewell':([45,41,48,43],[0,3,7],[64,67,69,72,69,67,65,64]),
 'truth':([50,46,53,48],[0,3,7],[62,65,69,70,69,65,62,60]),
'eternal':([47,44,47,46],[0,3,6],[59,62,65,62,59,58,62,59]),
'beyond':([54,50,57,52],[0,4,7],[66,71,73,78,76,73,71,66])}
for k,(roots,intervals,mel) in arr.items():
 mix=np.zeros((n,2),np.float32)
 def note(m,start,length,amp,pan,kind):
  a=int(sr*start);nn=min(int(length*sr),n-a)
  if nn<=0:return
  t=np.arange(nn)/sr;f=440*2**((m-69)/12); env=np.minimum(t/(.025 if kind=='piano' else .45),1)*np.minimum((length-t)/(.12 if kind=='piano' else .7),1);env=np.maximum(env,0)
  if kind=='piano':sig=(np.sin(2*np.pi*f*t)+.27*np.sin(4*np.pi*f*t)+.09*np.sin(6*np.pi*f*t))*np.exp(-t*2.7)*env
  else:sig=(np.sin(2*np.pi*f*t)+.13*np.sin(2*np.pi*(f*1.004)*t)+.06*np.sin(4*np.pi*f*t))*env
  mix[a:a+nn,0]+=amp*sig*np.sqrt((1-pan)/2);mix[a:a+nn,1]+=amp*sig*np.sqrt((1+pan)/2)
 for bar in range(8):
  rootnote=roots[bar%4];start=bar*5
  for j,d in enumerate(intervals):note(rootnote+d,start,4.95,.038,-.35+j*.35,'pad')
  note(rootnote-12,start,.95,.07,0,'piano');note(rootnote,start+2.5,1.6,.035,-.2,'piano')
  for j in range(4):note(mel[(bar*2+j)%8]+(12 if bar>=4 and j==3 and k=='beyond' else 0),start+.55+j*1.02,1.6,.062,.24 if j%2 else -.24,'piano')
 # Low feedback-free stereo room echo and short boundary fade prevent loud loop discontinuities.
 delay=int(sr*.17);mix[delay:]+=.10*mix[:-delay,::-1];fade=int(sr*.15);mix[:fade]*=np.linspace(0,1,fade)[:,None];mix[-fade:]*=np.linspace(1,0,fade)[:,None]
 out=np.clip(mix*2.4,-.85,.85); tmp=Path(tempfile.gettempdir())/f'me-{k}-finale.wav'
 with wave.open(str(tmp),'wb') as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((out*32767).astype('<i2').tobytes())
 subprocess.run(['ffmpeg','-loglevel','error','-y','-i',str(tmp),'-codec:a','libmp3lame','-b:a','96k',str(root/'assets/audio'/f'finale-{k}.mp3')],check=True);tmp.unlink()
