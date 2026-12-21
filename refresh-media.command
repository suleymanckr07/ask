#!/bin/zsh

# Yeni fotoğraf/video ekledikten sonra çift tıkla: küçük kopyaları üretir ve listeyi yeniler.
cd "$(dirname "$0")" || exit 1
node tools/optimize-media.js
