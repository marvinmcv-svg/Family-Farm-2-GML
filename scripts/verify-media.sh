#!/bin/bash
# Verify the media allocation: Story (origin), Products (featured banner),
# Recipes (real photos), new Gallery section, and responsive checks.
set +e
cd /home/z/my-project

code=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000 2>/dev/null)
if [ "$code" != "200" ]; then
  echo "[mv] restarting dev server..."
  pkill -f "next dev" 2>/dev/null; pkill -f "next-server" 2>/dev/null; sleep 2
  setsid bash -c 'exec bun run dev' </dev/null >/home/z/my-project/dev.log 2>&1 &
  for i in $(seq 1 25); do sleep 1; code=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000 2>/dev/null); [ "$code" = "200" ] && { echo "[mv] ready"; break; }; done
fi

agent-browser close >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
agent-browser open http://localhost:3000 --timeout 30000 2>&1 | tail -1
sleep 2
agent-browser wait --load networkidle --timeout 20000 2>&1 | tail -1

echo "=== TITLE ==="
agent-browser get title 2>&1 | tail -1

echo ""
echo "=== ALL SECTIONS PRESENT? ==="
agent-browser snapshot 2>&1 | grep -iE "region|heading" | grep -iE "filosof|producto|nutric|recet|galer|encuentr|bienvenid" | head -15

echo ""
echo "=== GALLERY SECTION CHECK ==="
agent-browser snapshot 2>&1 | grep -iE "galer|inspiraci|combinaciones|dulce|salado|instagram" | head -10

echo ""
echo "=== IMAGE COUNT ON PAGE ==="
agent-browser eval "document.images.length" 2>&1 | tail -1
echo "=== BROKEN IMAGES? (naturalWidth===0 means broken) ==="
agent-browser eval "Array.from(document.images).filter(i=>i.naturalWidth===0).map(i=>i.src)" 2>&1 | tail -3

echo ""
echo "=== SCREENSHOT: full page (desktop) ==="
agent-browser screenshot /home/z/my-project/mv-full.png --full 2>&1 | tail -1

echo ""
echo "=== SCREENSHOT: Gallery section ==="
agent-browser eval "document.getElementById('galeria').scrollIntoView({behavior:'instant',block:'start'})" >/dev/null 2>&1
sleep 1
agent-browser screenshot /home/z/my-project/mv-gallery.png 2>&1 | tail -1

echo ""
echo "=== SCREENSHOT: Story section (origin) ==="
agent-browser eval "document.getElementById('filosofia').scrollIntoView({behavior:'instant',block:'start'})" >/dev/null 2>&1
sleep 1
agent-browser screenshot /home/z/my-project/mv-story.png 2>&1 | tail -1

echo ""
echo "=== SCREENSHOT: Products (featured banner) ==="
agent-browser eval "document.getElementById('productos').scrollIntoView({behavior:'instant',block:'start'})" >/dev/null 2>&1
sleep 1
agent-browser screenshot /home/z/my-project/mv-products.png 2>&1 | tail -1

echo ""
echo "=== ERRORS ==="
agent-browser errors 2>&1 | tail -10

echo ""
echo "=== MOBILE GALLERY CHECK ==="
agent-browser set viewport 390 844 >/dev/null 2>&1
agent-browser open http://localhost:3000 --timeout 30000 2>&1 | tail -1
sleep 2
agent-browser wait --load networkidle --timeout 20000 2>&1 | tail -1
agent-browser eval "document.getElementById('galeria').scrollIntoView({behavior:'instant',block:'start'})" >/dev/null 2>&1
sleep 1
agent-browser screenshot /home/z/my-project/mv-gallery-mobile.png 2>&1 | tail -1
echo "=== broken images on mobile ==="
agent-browser eval "Array.from(document.images).filter(i=>i.naturalWidth===0).length" 2>&1 | tail -1

echo "[mv] DONE"
