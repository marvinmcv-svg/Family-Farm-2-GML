#!/bin/bash
# Comprehensive verification: real product photos, WhatsApp widget, CTAs, videos, errors
set +e
cd /home/z/my-project

code=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000 2>/dev/null)
if [ "$code" != "200" ]; then
  pkill -f "next dev" 2>/dev/null; pkill -f "next-server" 2>/dev/null; sleep 2
  setsid bash -c 'exec bun run dev' </dev/null >/home/z/my-project/dev.log 2>&1 &
  for i in $(seq 1 25); do sleep 1; code=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000 2>/dev/null); [ "$code" = "200" ] && { echo "[wv] ready"; break; }; done
fi

agent-browser close >/dev/null 2>&1
agent-browser set viewport 1440 900 >/dev/null 2>&1
agent-browser open http://localhost:3000 --timeout 30000 2>&1 | tail -1
sleep 3
agent-browser wait --load networkidle --timeout 20000 2>&1 | tail -1

echo "=== HERO: video + CTAs ==="
agent-browser eval "const v=document.querySelector('#inicio video'); v? 'hero video OK, src='+v.currentSrc.split('/').pop()+', readyState='+v.readyState : 'NO HERO VIDEO'" 2>&1 | tail -1
agent-browser eval "document.querySelector('#inicio')?.innerText.includes('Pedir ahora')" 2>&1 | tail -1
agent-browser eval "Array.from(document.querySelectorAll('#inicio a')).filter(a=>a.href.includes('wa.me')).length+' wa.me links in hero'" 2>&1 | tail -1
agent-browser eval "document.querySelector('#inicio')?.innerText.includes('Wellness Wellness')" 2>&1 | tail -1
echo "badge text (should NOT have double Wellness):"
agent-browser eval "document.querySelector('#inicio .inline-flex')?.innerText" 2>&1 | tail -1

echo ""
echo "=== HEADER: CTA is now Pedir ahora ==="
agent-browser eval "document.querySelector('header')?.innerText.includes('Pedir ahora')" 2>&1 | tail -1
agent-browser eval "document.querySelector('header')?.innerText.includes('Quiero ser aviso')" 2>&1 | tail -1
agent-browser eval "Array.from(document.querySelectorAll('header a')).filter(a=>a.href.includes('wa.me')).length+' wa.me links in header'" 2>&1 | tail -1

echo ""
echo "=== PRODUCTS: real photos + Pedir ahora + Con Sal naming ==="
agent-browser eval "document.getElementById('productos').innerText.includes('Sin Sal')" 2>&1 | tail -1
agent-browser eval "document.getElementById('productos').innerText.includes('Con Sal')" 2>&1 | tail -1
agent-browser eval "document.getElementById('productos').innerText.includes('Salado')" 2>&1 | tail -1
agent-browser eval "document.getElementById('productos').innerText.includes('Pedir ahora')" 2>&1 | tail -1
echo "product images (should be .webp for sin-sal/con-sal):"
agent-browser eval "Array.from(document.querySelectorAll('#productos article img')).map(i=>i.src.split('/').pop())" 2>&1 | tail -2
echo "product images loaded:"
agent-browser eval "Array.from(document.querySelectorAll('#productos article img')).map(i=>i.src.split('/').pop()+':'+i.naturalWidth)" 2>&1 | tail -2

echo ""
echo "=== WHATSAPP WIDGET (floating) ==="
agent-browser eval "document.querySelector('button[aria-label*=\"pedido\"]')?.outerHTML?.slice(0,120) || 'NOT FOUND'" 2>&1 | tail -1
echo "scroll down to reveal widget:"
agent-browser eval "window.scrollTo(0,400)" >/dev/null 2>&1; sleep 2
agent-browser eval "const b=document.querySelector('button[aria-label*=\"pedido\"]'); b? 'widget visible, aria='+b.getAttribute('aria-label') : 'NOT FOUND'" 2>&1 | tail -1
echo "click widget to open panel:"
agent-browser eval "document.querySelector('button[aria-label=\"Hacer un pedido ahora\"]')?.click() || document.querySelector('button[aria-label*=\"pedido\"]')?.click(); 'clicked'" 2>&1 | tail -1
sleep 1
echo "panel opened? (should see WhatsApp + Instagram DM options):"
agent-browser eval "document.body.innerText.includes('WhatsApp') && document.body.innerText.includes('Instagram DM')" 2>&1 | tail -1
agent-browser eval "document.body.innerText.includes('591') || document.body.innerText.includes('Envíos a todo Bolivia')" 2>&1 | tail -1
echo "wa.me link in panel:"
agent-browser eval "Array.from(document.querySelectorAll('a')).filter(a=>a.href.includes('wa.me')).length+' total wa.me links on page'" 2>&1 | tail -1

echo ""
echo "=== FIND US: Pedir ahora + real stores ==="
agent-browser eval "document.getElementById('encuentranos').innerText.includes('Pedir ahora')" 2>&1 | tail -1
agent-browser eval "document.getElementById('encuentranos').innerText.includes('Macarena')" 2>&1 | tail -1
agent-browser eval "document.getElementById('encuentranos').innerText.includes('Pedir por Instagram')" 2>&1 | tail -1
echo "price format (should be Bs 13 and Bs 13.5, no Bs 13.00):"
agent-browser eval "document.getElementById('encuentranos').innerText.match(/Bs [0-9.]+/g)" 2>&1 | tail -1

echo ""
echo "=== STORY: origin video still works ==="
agent-browser eval "const v=document.querySelector('#filosofia video'); v? 'story video OK, readyState='+v.readyState : 'NO STORY VIDEO'" 2>&1 | tail -1

echo ""
echo "=== SEO: JSON-LD + metadataBase + skip link ==="
agent-browser eval "document.querySelector('script[type=\"application/ld+json\"]')?.textContent?.slice(0,80) || 'NO JSON-LD'" 2>&1 | tail -1
agent-browser eval "document.querySelector('a[href=\"#inicio\"]')?.className?.includes('sr-only') || 'NO SKIP LINK'" 2>&1 | tail -1

echo ""
echo "=== ERROR SCAN ==="
agent-browser errors 2>&1 | tail -10
echo "--- console ---"
agent-browser console 2>&1 | grep -iE "error|warn|fail" | head -8

echo ""
echo "=== FULL PAGE SCREENSHOT ==="
agent-browser eval "window.scrollTo(0,0)" >/dev/null 2>&1
agent-browser screenshot /home/z/my-project/wv-hero.png 2>&1 | tail -1
agent-browser eval "document.getElementById('productos').scrollIntoView({behavior:'instant',block:'start'})" >/dev/null 2>&1; sleep 2
agent-browser screenshot /home/z/my-project/wv-products.png 2>&1 | tail -1

echo "[wv] DONE"
