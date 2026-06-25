#!/bin/bash
# Clean modal interaction test using refs + screenshot review
set +e
cd /home/z/my-project

code=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000 2>/dev/null)
if [ "$code" != "200" ]; then
  echo "[v3] restarting dev server..."
  pkill -f "next dev" 2>/dev/null; pkill -f "next-server" 2>/dev/null; sleep 2
  setsid bash -c 'exec bun run dev' </dev/null >/home/z/my-project/dev.log 2>&1 &
  for i in $(seq 1 25); do sleep 1; code=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000 2>/dev/null); [ "$code" = "200" ] && { echo "[v3] ready"; break; }; done
fi

agent-browser close >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
agent-browser open http://localhost:3000 --timeout 30000 2>&1 | tail -1
sleep 2
agent-browser wait --load networkidle --timeout 20000 2>&1 | tail -1

echo "=== Click header CTA 'Quiero ser aviso' (ref e4) ==="
agent-browser click @e4 2>&1 | tail -2
sleep 2
echo "--- modal snapshot ---"
agent-browser snapshot -i 2>&1 | head -25

echo ""
echo "=== Get refs for modal fields ==="
REFS=$(agent-browser snapshot -i 2>&1)
echo "$REFS" | grep -iE "textbox|combobox|avísame|close" | head -10

# Extract email textbox ref, city combobox ref, submit button ref
EMAIL_REF=$(echo "$REFS" | grep "textbox" | grep -oP 'ref=e\K[0-9]+' | head -1)
CITY_REF=$(echo "$REFS" | grep "combobox" | grep -oP 'ref=e\K[0-9]+' | head -1)
SUBMIT_REF=$(echo "$REFS" | grep "Avísame cuando llegue" | grep -oP 'ref=e\K[0-9]+' | head -1)
echo "email_ref=$EMAIL_REF city_ref=$CITY_REF submit_ref=$SUBMIT_REF"

echo "=== Fill email ==="
agent-browser fill "@e${EMAIL_REF}" "sandra.cruz@familyfarm.bo" 2>&1 | tail -1
echo "=== Open city select ==="
agent-browser click "@e${CITY_REF}" 2>&1 | tail -1
sleep 1
echo "--- options snapshot ---"
agent-browser snapshot -i 2>&1 | grep -iE "la paz|cochabamba|option" | head -8
# Click Cochabamba option
echo "=== Click Cochabamba option ==="
agent-browser find role option click --name "Cochabamba" 2>&1 | tail -1
sleep 1
echo "=== Submit ==="
agent-browser click "@e${SUBMIT_REF}" 2>&1 | tail -2
sleep 3
echo "--- result snapshot ---"
agent-browser snapshot -i 2>&1 | head -15
echo "=== console errors after submit ==="
agent-browser errors 2>&1 | tail -10

echo ""
echo "=== Verify lead saved in DB via API ==="
curl -s http://localhost:3000/api/leads | head -c 300
echo ""

echo "[v3] DONE"
