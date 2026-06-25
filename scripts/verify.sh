#!/bin/bash
# Verify the Family Farm Bolivia site with agent-browser, all in one session
# so the dev server stays alive during verification.
set +e
cd /home/z/my-project

pkill -f "next dev" 2>/dev/null
pkill -f "next-server" 2>/dev/null
sleep 2

# Start dev server detached
setsid bash -c 'exec bun run dev' </dev/null >/home/z/my-project/dev.log 2>&1 &
SRV=$!
echo "[verify] dev server launched, pid=$SRV"

# Wait for ready
READY=0
for i in $(seq 1 25); do
  sleep 1
  code=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000 2>/dev/null)
  if [ "$code" = "200" ]; then
    echo "[verify] dev server ready after ${i}s (HTTP $code)"
    READY=1
    break
  fi
done
if [ "$READY" != "1" ]; then
  echo "[verify] dev server NOT ready. dev.log tail:"
  tail -20 /home/z/my-project/dev.log
  exit 1
fi

# Close any existing browser, then open the page
agent-browser close >/dev/null 2>&1
echo "[verify] opening http://localhost:3000"
agent-browser open http://localhost:3000 --timeout 30000 2>&1 | tail -2
sleep 2
agent-browser wait --load networkidle --timeout 20000 2>&1 | tail -1

echo "=== TITLE ==="
agent-browser get title 2>&1 | tail -1
echo "=== URL ==="
agent-browser get url 2>&1 | tail -1

echo "=== INTERACTIVE ELEMENTS (top 50) ==="
agent-browser snapshot -i 2>&1 | head -50

echo "=== FULL PAGE SCREENSHOT ==="
agent-browser screenshot /home/z/my-project/verify-full.png --full 2>&1 | tail -1
echo "[verify] screenshot saved to /home/z/my-project/verify-full.png"

echo "=== PAGE ERRORS ==="
agent-browser errors 2>&1 | tail -15

echo "=== CONSOLE ==="
agent-browser console 2>&1 | tail -15

echo "[verify] DONE"
