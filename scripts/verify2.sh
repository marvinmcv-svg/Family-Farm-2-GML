#!/bin/bash
# Interaction + API + responsive verification
set +e
cd /home/z/my-project

# Ensure dev server is up
code=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000 2>/dev/null)
if [ "$code" != "200" ]; then
  echo "[verify2] dev server down ($code), restarting..."
  pkill -f "next dev" 2>/dev/null; pkill -f "next-server" 2>/dev/null; sleep 2
  setsid bash -c 'exec bun run dev' </dev/null >/home/z/my-project/dev.log 2>&1 &
  for i in $(seq 1 25); do
    sleep 1
    code=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000 2>/dev/null)
    [ "$code" = "200" ] && { echo "[verify2] ready after ${i}s"; break; }
  done
fi

echo "=== API TEST: valid lead ==="
curl -s -X POST http://localhost:3000/api/leads -H "Content-Type: application/json" -d '{"email":"test@familyfarm.bo","city":"La Paz"}' | head -c 400
echo ""
echo "=== API TEST: duplicate lead (should be idempotent) ==="
curl -s -X POST http://localhost:3000/api/leads -H "Content-Type: application/json" -d '{"email":"test@familyfarm.bo","city":"La Paz"}' | head -c 400
echo ""
echo "=== API TEST: invalid email ==="
curl -s -X POST http://localhost:3000/api/leads -H "Content-Type: application/json" -d '{"email":"not-an-email","city":"La Paz"}' | head -c 300
echo ""
echo "=== API TEST: invalid city ==="
curl -s -X POST http://localhost:3000/api/leads -H "Content-Type: application/json" -d '{"email":"ok@familyfarm.bo","city":"Sucre"}' | head -c 300
echo ""
echo "=== API TEST: GET counts ==="
curl -s http://localhost:3000/api/leads | head -c 300
echo ""

echo ""
echo "=== BROWSER INTERACTION TEST: lead modal ==="
agent-browser close >/dev/null 2>&1
agent-browser open http://localhost:3000 --timeout 30000 2>&1 | tail -1
sleep 2
agent-browser wait --load networkidle --timeout 20000 2>&1 | tail -1
# Scroll to Find Us section and click the La Paz "Avísame cuando llegue" button
agent-browser scroll down 2200 2>&1 | tail -1
sleep 1
agent-browser snapshot -i 2>&1 | grep -i "avísame" | head -5
# Click the first "Avísame cuando llegue" (La Paz)
agent-browser find text "Avísame cuando llegue" click 2>&1 | tail -2
sleep 1
echo "--- modal snapshot ---"
agent-browser snapshot -i 2>&1 | head -30
echo "--- fill email ---"
agent-browser find label "Correo electrónico" fill "sandra@familyfarm.bo" 2>&1 | tail -1
echo "--- select city ---"
agent-browser find label "Tu ciudad" click 2>&1 | tail -1
sleep 1
agent-browser find text "Cochabamba" click 2>&1 | tail -1
sleep 1
echo "--- submit ---"
agent-browser find text "Avísame cuando llegue" click 2>&1 | tail -2
sleep 2
echo "--- result snapshot ---"
agent-browser snapshot -i 2>&1 | head -20

echo ""
echo "=== RESPONSIVE: mobile viewport screenshot ==="
agent-browser set viewport 390 844 2>&1 | tail -1
agent-browser open http://localhost:3000 --timeout 30000 2>&1 | tail -1
sleep 2
agent-browser wait --load networkidle --timeout 20000 2>&1 | tail -1
agent-browser screenshot /home/z/my-project/verify-mobile.png 2>&1 | tail -1
echo "[verify2] mobile screenshot saved"

echo ""
echo "=== RESPONSIVE: desktop viewport screenshot (hero) ==="
agent-browser set viewport 1440 900 2>&1 | tail -1
agent-browser open http://localhost:3000 --timeout 30000 2>&1 | tail -1
sleep 2
agent-browser wait --load networkidle --timeout 20000 2>&1 | tail -1
agent-browser screenshot /home/z/my-project/verify-desktop.png 2>&1 | tail -1
echo "[verify2] desktop screenshot saved"

echo "[verify2] DONE"
