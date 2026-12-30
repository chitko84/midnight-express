// V4 atmosphere simulation: no DOM, wall clock or external services.
export const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
export const WEATHER=['Drizzle','Heavy rain','Thunderstorm','Wind and mist'];
export const EVENTS=['whisper','window','shadow','object','passenger'];
export const freshAtmosphere=()=>({time:0,weather:0,weatherClock:0,intensity:.35,wind:.25,lightning:0,thunder:0,battery:100,flashlight:false,event:null,eventRemaining:0,nextEvent:18,landscape:0});
export function toggleFlash(a){a.flashlight=a.battery>0&&!a.flashlight;return a.flashlight;}
export function recharge(a){a.battery=100;}
export function stepAtmosphere(a,s,settings,dt,random=Math.random){
 dt=clamp(Number(dt)||0,0,.05);a.time+=dt;a.weatherClock+=dt;let cue=null;
 if(a.weatherClock>=28){a.weatherClock=0;a.weather=(a.weather+1)%WEATHER.length;}
 const target=[.35,.8,1,.18][a.weather];a.intensity+=(target-a.intensity)*dt*.8;a.wind+=([.25,.6,.9,1][a.weather]-a.wind)*dt*.7;
 a.landscape=Math.floor(a.time/25)%5;a.lightning=Math.max(0,a.lightning-dt*4);a.thunder=Math.max(0,a.thunder-dt);
 if(a.weather===2&&a.thunder===0&&random()<dt*.075){a.lightning=1;a.thunder=4;cue='thunder';}
 if(a.flashlight){a.battery=clamp(a.battery-dt*(.65+.65*clamp(Number(settings.brightness)||.7)),0,100);if(!a.battery)a.flashlight=false;}
 if(a.event){a.eventRemaining=Math.max(0,a.eventRemaining-dt);if(!a.eventRemaining)a.event=null;}
 if(s.midnight&&a.time>=a.nextEvent&&!a.event){a.event=EVENTS[Math.min(EVENTS.length-1,Math.floor(random()*EVENTS.length))];a.eventRemaining=2.8;a.nextEvent=a.time+25+random()*30;cue=a.event;}
 return cue;
}
export const effects=(settings)=>({motion:!settings.reduced,flash:!settings.reduced&&settings.flashes!==false,shake:!settings.reduced&&settings.shake!==false,distort:!settings.reduced&&settings.distortion!==false,scares:settings.scares!==false});
export const eventText={whisper:'A whisper comes from the empty seat.',window:'A face appears beyond the rain.',shadow:'The shadow moves in the wrong direction.',object:'Something shifts behind you.',passenger:'For a moment, a passenger is missing from the glass.'};
