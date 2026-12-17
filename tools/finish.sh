#!/bin/bash
# usage: finish.sh VOICE.mp3 MUSIC.m4a DURATION OUTDIR "Final name.mp4" [voice_delay_ms=500] [music_start_s=0]
# joins OUTDIR/scene*.mp4, mixes voice over ducked music at -14 LUFS, writes OUTDIR/"Final name.mp4"
set -e
V=$1; M=$2; D=$3; O=$4; N=$5; DL=${6:-500}; MS=${7:-0}
ffmpeg -y -loglevel error -i "$V" -af "highpass=f=70,acompressor=threshold=-22dB:ratio=2.5:attack=10:release=150:makeup=2,adelay=$DL|$DL,apad=whole_dur=$D" -ar 48000 -ac 2 "$O/voice.wav"
ffmpeg -y -loglevel error -ss $MS -i "$M" -i "$O/voice.wav" -filter_complex "[0:a]atrim=0:$D,asetpts=PTS-STARTPTS,aresample=48000,volume=0.5,afade=t=in:d=1,afade=t=out:st=$(echo "$D-2.5"|bc):d=2.5[m];[1:a]asplit=2[vk][vo];[m][vk]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=350[md];[md][vo]amix=inputs=2:normalize=0,alimiter=limit=0.95,loudnorm=I=-14:TP=-1.2:LRA=9" -ar 48000 -ac 2 -t $D "$O/final.wav"
ls "$O"/scene*.mp4 | sort -V | sed "s#^#file '#; s#\$#'#" > "$O/l.txt"
ffmpeg -y -loglevel error -f concat -safe 0 -i "$O/l.txt" -c copy "$O/v.mp4"
ffmpeg -y -loglevel error -i "$O/v.mp4" -i "$O/final.wav" -map 0:v -map 1:a -c:v libx264 -preset veryfast -crf 20 -maxrate 4.5M -bufsize 9M -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -ar 48000 -movflags +faststart -shortest "$O/$N"
echo "done: $O/$N"
