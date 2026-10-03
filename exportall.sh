#!/bin/bash

for file in ase/*
do
  y=${file%.*}
  /media/pigu/Data/SteamLibrary/steamapps/common/Aseprite/aseprite -b "$file" --save-as "gif/${y##*/}.gif"
done