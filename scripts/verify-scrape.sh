#!/bin/bash
# Verify the Instagram-scraped data is reflected on the site
set +e
cd /home/z/my-project

code=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000 2>/dev/null)
if [ "$code" != "200" ]; then
  pkill -f "next dev" 2>/dev/null; pkill -f "next-server" 2>/dev/null; sleep 2
  setsid bash -c 'exec bun run dev' </dev/null >/home/z/my-project/dev.log 2>&1 &
  for i in $(seq 1 25); do sleep 1; code=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000 2>/dev/null); [ "$code" = "200" ] && { echo "[sv] ready"; break; }; done
fi

agent-browser close >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
agent-browser open http://localhost:3000 --timeout 30000 2>&1 | tail -1
sleep 2
agent-browser wait --load networkidle --timeout 20000 2>&1 | tail -1

echo "=== TITLE (should have 'Come sin culpa' SEO) ==="
agent-browser get title 2>&1 | tail -1

echo ""
echo "=== HERO: real tagline check ==="
agent-browser eval "document.querySelector('h1')?.innerText" 2>&1 | tail -1
agent-browser eval "document.body.innerText.includes('un solo ingrediente') || document.body.innerText.includes('Un solo ingrediente')" 2>&1 | tail -1
agent-browser eval "document.body.innerText.includes('Come sin culpa') || document.body.innerText.includes('come sin culpa')" 2>&1 | tail -1

echo ""
echo "=== STORY: real origin story + founder IG ==="
agent-browser eval "document.body.innerText.includes('alergia a la proteína de la leche de vaca')" 2>&1 | tail -1
agent-browser eval "document.body.innerText.includes('@sandrids')" 2>&1 | tail -1
agent-browser eval "document.body.innerText.includes('no procesadas')" 2>&1 | tail -1

echo ""
echo "=== PRODUCTS: availability + price ==="
agent-browser eval "document.getElementById('productos').innerText.includes('Disponible')" 2>&1 | tail -1
agent-browser eval "document.getElementById('productos').innerText.includes('Próximamente')" 2>&1 | tail -1
agent-browser eval "document.getElementById('productos').innerText.includes('Bs 13')" 2>&1 | tail -1
agent-browser eval "document.getElementById('productos').innerText.includes('110g')" 2>&1 | tail -1

echo ""
echo "=== FIND US: real stores + retailers ==="
agent-browser eval "document.getElementById('encuentranos').innerText.includes('Macarena')" 2>&1 | tail -1
agent-browser eval "document.getElementById('encuentranos').innerText.includes('Greenhouse')" 2>&1 | tail -1
agent-browser eval "document.getElementById('encuentranos').innerText.includes('Zucchini')" 2>&1 | tail -1
agent-browser eval "document.getElementById('encuentranos').innerText.includes('Hipermaxi')" 2>&1 | tail -1
agent-browser eval "document.getElementById('encuentranos').innerText.includes('Farmacorp')" 2>&1 | tail -1
agent-browser eval "document.getElementById('encuentranos').innerText.includes('Bs 13.00')" 2>&1 | tail -1

echo ""
echo "=== FOOTER: real IG handle ==="
agent-browser eval "document.querySelector('footer').innerText.includes('@familyfarm_bolivia')" 2>&1 | tail -1

echo ""
echo "=== Instagram link points to real handle ==="
agent-browser eval "Array.from(document.querySelectorAll('a')).filter(a=>a.href.includes('instagram.com/familyfarm_bolivia')).length" 2>&1 | tail -1

echo ""
echo "=== ERRORS ==="
agent-browser errors 2>&1 | tail -8

echo ""
echo "=== FULL PAGE SCREENSHOT ==="
agent-browser screenshot /home/z/my-project/sv-full.png --full 2>&1 | tail -1

echo "[sv] DONE"
