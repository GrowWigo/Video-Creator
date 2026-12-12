#!/usr/bin/env bash
# Synthetic kid-friendly sfx -> public/sfx/*.wav
mkdir -p public/sfx; cd public/sfx
g(){ ffmpeg -y -loglevel error -f lavfi -i "aevalsrc='$2':d=$3:s=44100" $1.wav; }
g pop   '0.8*sin(2*PI*(400+1500*t)*t)*exp(-28*t)' 0.2
g boing '0.7*sin(2*PI*(260+220*sin(2*PI*7*t))*t)*exp(-4*t)' 0.7
g tada  '0.5*(sin(2*PI*523*t)+sin(2*PI*659*t)+sin(2*PI*784*t))/3*exp(-2.5*t)+0.3*(sin(2*PI*1047*t))*exp(-4*t)' 1.0
g thud  '0.9*sin(2*PI*(90-50*t)*t)*exp(-14*t)' 0.35
g whoosh '0.4*sin(2*PI*(300+900*t)*t)*sin(PI*t/0.5)' 0.5
g splash '0.5*(random(0)*2-1)*exp(-9*t)*(1-exp(-80*t))' 0.5
