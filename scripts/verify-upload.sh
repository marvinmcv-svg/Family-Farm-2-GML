#!/bin/bash
# Verify new media: origin video, 6-item gallery with dinner, updated breakfast/salmon
set +e
cd /home/z/my-project

code=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000 2>/dev/null)
if [ "$code" != "200" ]; then
  pkill -f "next dev" 2>/dev/null; pkill -f "next-server" 2>/dev/null; sleep 2
  setsid bash -c 'exec bun run dev' </dev/null >/home/z/my-project/dev.log 2>&1 &
  for i in $(seq 1 25); do sleep 1; code=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000 2>/dev/null); [ "$code" = "200" ] && { echo "[uv] ready"; break; }; done
fi

agent-browser close >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
agent-browser open http://localhost:3000 --timeout 30000 2>&1 | tail -1
sleep 3
agent-browser wait --load networkidle --timeout 20000 2>&1 | tail -1

echo "=== STORY: video element present + loading ==="
agent-browser eval "const v=document.querySelector('video'); v? 'video found, src='+v.src+', readyState='+v.readyState+', paused='+v.paused : 'NO VIDEO'" 2>&1 | tail -1
agent-browser eval "document.querySelector('video')?.videoWidth || 0" 2>&1 | tail -1

echo ""
echo "=== GALLERY: scroll to it then check ==="
agent-browser eval "document.getElementById('galeria').scrollIntoView({behavior:'instant',block:'start'})" >/dev/null 2>&1
sleep 3
agent-browser wait --load networkidle --timeout 15000 2>&1 | tail -1
echo "Gallery items count:"
agent-browser eval "document.querySelectorAll('#galeria figure').length" 2>&1 | tail -1
echo "Dinner item present (caption + tag):"
agent-browser eval "document.getElementById('galeria').innerText.includes('¿No sabés qué cenar?')" 2>&1 | tail -1
agent-browser eval "document.getElementById('galeria').innerText.includes('Cena')" 2>&1 | tail -1
echo "Gallery images loaded (naturalWidth>0):"
agent-browser eval "Array.from(document.querySelectorAll('#galeria img')).filter(i=>i.naturalWidth>0).length+'/'+document.querySelectorAll('#galeria img').length" 2>&1 | tail -1
echo "Dinner image loaded:"
agent-browser eval "Array.from(document.querySelectorAll('#galeria img')).find(i=>i.src.includes('idea-dinner'))?.naturalWidth || 'NF'" 2>&1 | tail -1
echo "Breakfast image (updated v3) loaded:"
agent-browser eval "Array.from(document.querySelectorAll('#galeria img')).find(i=>i.src.includes('recipe-breakfast'))?.naturalWidth || 'NF'" 2>&1 | tail -1
echo "Salmon image (hi-res) loaded:"
agent-browser eval "Array.from(document.querySelectorAll('#galeria img')).find(i=>i.src.includes('idea-savory'))?.naturalWidth || 'NF'" 2>&1 | tail -1

echo ""
echo "=== ERRORS ==="
agent-browser errors 2>&1 | tail -8

echo ""
echo "=== SCREENSHOTS ==="
agent-browser eval "document.getElementById('filosofia').scrollIntoView({behavior:'instant',block:'start'})" >/dev/null 2>&1
sleep 2
agent-browser screenshot /home/z/my-project/uv-story.png 2>&1 | tail -1
agent-browser eval "document.getElementById('galeria').scrollIntoView({behavior:'instant',block:'start'})" >/dev/null 2>&1
sleep 2
agent-browser screenshot /home/z/my-project/uv-gallery.png 2>&1 | tail -1

echo "[uv] DONE"
