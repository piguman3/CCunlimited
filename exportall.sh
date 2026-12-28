#!/bin/bash

for file in ase/*
do
  y=${file%.*}
  /media/pigu/Data/SteamLibrary/steamapps/common/Aseprite/aseprite -b "$file" --save-as "wip.gif"
  ffmpeg -y -hide_banner -loglevel error -i "wip.gif" -vf "palettegen=max_colors=16" palette.png
  ffmpeg -y -hide_banner -loglevel error -i "wip.gif" -i palette.png -filter_complex "[0][1]paletteuse=dither=none" "gif/${y##*/}.gif"
  echo "Exporting gif/${y##*/}.gif"
done