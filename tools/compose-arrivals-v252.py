"""Generate original 24-second synthesized ending cues. Development only: NumPy and FFmpeg.
No network, sampled recordings or third-party music required."""
import numpy as np, wave, subprocess
from pathlib import Path
P=Path(__file__).resolve().parents[1]
tracks={
 'beginning':([60,64,67,72,71,67,64,62],[48,53,55,48]),
 'farewell':([69,65,64,62,60,64,65,62],[45,41,48,43]),
 'truth':([62,65,69,68,65,63,62,57],[38,46,41,45]),
 'eternal':([57,58,64,61,58,57,52,56],[33,34,40,33]),
 'beyond':([64,66,71,73,71,69,66,64],[40,45,47,40])
}
def audio_track(name,melody,bass):
 sr=22050;dur=24;arr=np.zeros(sr*dur,dtype=np.float64)
 def voice(note,start,length,gain,kind):
  n=min(int(sr*length),len(arr)-int(sr*start));t=np.arange(n)/sr;hz=440*2**((note-69)/12)
  if kind=='piano':
   env=(1-np.exp(-t*90))*np.exp(-t*2.8)*np.minimum(1,(length-t)/.20)
   v=sum(np.sin(2*np.pi*hz*k*t)*g for k,g in [(1,1),(2,.22),(3,.10),(4,.04)])
  else:
   env=np.minimum(1,t/.8)*np.minimum(1,(length-t)/.8)
   v=np.sin(2*np.pi*hz*t)+.25*np.sin(2*np.pi*hz*1.003*t)+.12*np.sin(2*np.pi*hz*2*t)
  i=int(start*sr);arr[i:i+n]+=gain*env*v
 for k,b in enumerate(bass):
  voice(b,k*6,6,.047,'pad');voice(b+7,k*6,6,.023,'pad')
 for k,n in enumerate(melody):
  voice(n,k*3,2.6,.13,'piano');voice(n-12,k*3+1.5,1.4,.036,'piano')
 arr*=np.minimum(1,np.arange(len(arr))/sr/.25)*np.minimum(1,(len(arr)-1-np.arange(len(arr)))/sr/.25)
 tmp=P/'tools'/f'temp-{name}.wav'
 with wave.open(str(tmp),'wb') as w:w.setparams((1,2,sr,0,'NONE','not compressed'));w.writeframes((np.clip(arr,-.9,.9)*32767).astype('<i2').tobytes())
 out=P/'assets/audio'/f'arrival-{name}.mp3'
 subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i',str(tmp),'-codec:a','libmp3lame','-b:a','64k',str(out)],check=True)
 tmp.unlink()
for k,(m,b) in tracks.items():audio_track(k,m,b)
