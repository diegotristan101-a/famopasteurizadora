#!/bin/sh
# Compila src/ en assets/app.js (three.js queda incluido, sin CDN)
npx esbuild src/main.js --bundle --minify --format=iife --target=es2020 --outfile=assets/app.js
