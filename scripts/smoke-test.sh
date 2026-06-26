#!/bin/bash
# Full smoke test: desktop + mobile. Verifies WhatsApp number, Dulce image,
# all CTAs, WhatsApp widget, videos, lead modal, responsive layout, errors.
set +e
cd /home/z/my-project

ensure_server() {
  code=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000 2>/dev/null)
  if [ "$code" != "200" ]; then
    pkill -f "next dev" 2>/dev/null; pkill -f "next-server" 2>/dev/null; sleep 2
    setsid bash -c 'exec bun run dev' </dev/null >/home/z/my-project/dev.log 2>&1 &
    for i in $(seq 1 25); do sleep 1; code=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000 2>/dev/null); [ "$code" = "200" ] && { echo "[smoke] server ready"; break; }; done
  fi
}

ensure_server
agent-browser close >/dev/null 2>&1

echo "########## DESKTOP (1440x900) ##########"
agent-browser set viewport 1440 900 >/dev/null 2>&1
agent-browser open http://localhost:3000 --timeout 30000 2>&1 | tail -1
sleep 3
agent-browser wait --load networkidle --timeout 20000 2>&1 | tail -1

echo "=== D1. WhatsApp number updated everywhere ==="
echo "wa.me links on page (all should contain 59175019023):"
agent-browser eval "Array.from(document.querySelectorAll('a[href*=\"wa.me\"]')).map(a=>a.href).filter((v,i,arr)=>arr.indexOf(v)===i)" 2>&1 | tail -8
echo "any OLD number 59170000000 still present?"
agent-browser eval "document.body.innerHTML.includes('59170000000')" 2>&1 | tail -1
echo "display number +591 75019023 visible (widget/footer)?"
agent-browser eval "document.body.innerText.includes('75019023') || document.body.innerText.includes('+591 75019023')" 2>&1 | tail -1

echo ""
echo "=== D2. Dulce image now uses sin-sal.webp ==="
agent-browser eval "document.getElementById('productos').scrollIntoView({behavior:'instant',block:'start'})" >/dev/null 2>&1; sleep 2
agent-browser eval "Array.from(document.querySelectorAll('#productos article')).map(a=>{const h=a.querySelector('h3')?.innerText; const img=a.querySelector('img')?.src.split('/').pop(); return h+' -> '+img})" 2>&1 | tail -3

echo ""
echo "=== D3. All product images load (no broken) ==="
agent-browser eval "Array.from(document.querySelectorAll('#productos article img')).map(i=>i.src.split('/').pop()+':'+(i.naturalWidth>0?'OK '+i.naturalWidth:'BROKEN'))" 2>&1 | tail -3

echo ""
echo "=== D4. Hero video + Story video ==="
agent-browser eval "window.scrollTo(0,0)" >/dev/null 2>&1; sleep 1
agent-browser eval "const hv=document.querySelector('#inicio video'); hv?'hero video readyState='+hv.readyState+' src='+hv.currentSrc.split('/').pop():'NO HERO VIDEO'" 2>&1 | tail -1
agent-browser eval "document.getElementById('filosofia').scrollIntoView({behavior:'instant',block:'start'})" >/dev/null 2>&1; sleep 1
agent-browser eval "const sv=document.querySelector('#filosofia video'); sv?'story video readyState='+sv.readyState:'NO STORY VIDEO'" 2>&1 | tail -1

echo ""
echo "=== D5. Lead modal still works (La Paz coming-soon) ==="
agent-browser eval "document.getElementById('encuentranos').scrollIntoView({behavior:'instant',block:'start'})" >/dev/null 2>&1; sleep 1
agent-browser eval "Array.from(document.querySelectorAll('#encuentranos button')).find(b=>b.innerText.includes('Avísame cuando llegue'))?.click(); 'clicked'" 2>&1 | tail -1
sleep 2
agent-browser eval "document.body.innerText.includes('Sé de los primeros')" 2>&1 | tail -1
agent-browser eval "document.querySelector('input[type=email]')?'email field present':'NO EMAIL FIELD'" 2>&1 | tail -1
echo "submit a test lead:"
agent-browser eval "const e=document.querySelector('input[type=email]'); e.value='smoke@test.bo'; e.dispatchEvent(new Event('input',{bubbles:true})); 'filled'" 2>&1 | tail -1
agent-browser eval "document.querySelector('[role=combobox]')?.click(); 'opened city'" 2>&1 | tail -1
sleep 1
agent-browser eval "Array.from(document.querySelectorAll('[role=option]')).find(o=>o.textContent.includes('La Paz'))?.click(); 'selected'" 2>&1 | tail -1
sleep 1
agent-browser eval "document.querySelector('button[type=submit]')?.click(); 'submitted'" 2>&1 | tail -1
sleep 3
agent-browser eval "document.body.innerText.includes('Estás en la lista') || document.body.innerText.includes('Gracias')" 2>&1 | tail -1
agent-browser eval "document.querySelector('[role=dialog] button')?.click(); 'closed'" 2>&1 | tail -1
sleep 1

echo ""
echo "=== D6. WhatsApp widget (desktop) ==="
agent-browser eval "window.scrollTo(0,500)" >/dev/null 2>&1; sleep 2
agent-browser eval "const b=document.querySelector('button[aria-label=\"Hacer un pedido ahora\"]'); b?'widget visible':'NOT FOUND'" 2>&1 | tail -1
agent-browser eval "document.querySelector('button[aria-label=\"Hacer un pedido ahora\"]')?.click(); 'opened'" 2>&1 | tail -1
sleep 2
agent-browser eval "document.body.innerText.includes('WhatsApp') && document.body.innerText.includes('Instagram DM')" 2>&1 | tail -1
agent-browser eval "Array.from(document.querySelectorAll('a')).filter(a=>a.href.includes('wa.me/59175019023')).length+' links with NEW number'" 2>&1 | tail -1
agent-browser eval "document.querySelector('button[aria-label=\"Cerrar panel de pedido\"]')?.click() || document.querySelector('button[aria-label=\"Hacer un pedido ahora\"]')?.click(); 'closed'" 2>&1 | tail -1
sleep 1

echo ""
echo "=== D7. Error scan (desktop) ==="
agent-browser errors 2>&1 | tail -6

echo ""
echo "########## MOBILE (390x844 — iPhone 14) ##########"
agent-browser close >/dev/null 2>&1
agent-browser set viewport 390 844 >/dev/null 2>&1
agent-browser open http://localhost:3000 --timeout 30000 2>&1 | tail -1
sleep 3
agent-browser wait --load networkidle --timeout 20000 2>&1 | tail -1

echo "=== M1. Mobile header + hamburger menu ==="
agent-browser eval "document.querySelector('header button[aria-label=\"Abrir menú\"]')?'hamburger present':'NO HAMBURGER'" 2>&1 | tail -1
echo "horizontal overflow check (scrollWidth should == clientWidth):"
agent-browser eval "'scroll='+document.documentElement.scrollWidth+' client='+document.documentElement.clientWidth+' overflow='+(document.documentElement.scrollWidth>document.documentElement.clientWidth+5)" 2>&1 | tail -1

echo ""
echo "=== M2. Mobile hero (video + CTAs stack) ==="
agent-browser eval "const hv=document.querySelector('#inicio video'); hv?'hero video OK readyState='+hv.readyState:'NO VIDEO'" 2>&1 | tail -1
agent-browser eval "document.querySelector('#inicio')?.innerText.includes('Pedir ahora')" 2>&1 | tail -1
echo "hero CTAs stack vertically? (flex-col on mobile):"
agent-browser eval "const c=document.querySelector('#inicio .flex.flex-col.sm\\:flex-row'); c?'stacked container present':'NOT FOUND'" 2>&1 | tail -1

echo ""
echo "=== M3. Mobile hamburger menu opens + has Pedir ahora ==="
agent-browser eval "document.querySelector('header button[aria-label=\"Abrir menú\"]')?.click(); 'opened menu'" 2>&1 | tail -1
sleep 2
agent-browser eval "document.body.innerText.includes('Pedir ahora')" 2>&1 | tail -1
agent-browser eval "document.body.innerText.includes('Filosofía') && document.body.innerText.includes('Encuéntranos')" 2>&1 | tail -1
echo "close menu:"
agent-browser eval "document.querySelector('[data-state=open] button')?.click() || document.body.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'})); 'closed'" 2>&1 | tail -1
sleep 1

echo ""
echo "=== M4. Mobile products (cards stack, real photos, Pedir ahora) ==="
agent-browser eval "document.getElementById('productos').scrollIntoView({behavior:'instant',block:'start'})" >/dev/null 2>&1; sleep 2
agent-browser eval "Array.from(document.querySelectorAll('#productos article')).map(a=>a.querySelector('h3')?.innerText+' | '+(a.innerText.includes('Pedir ahora')||a.innerText.includes('Avísame')?'CTA OK':'NO CTA'))" 2>&1 | tail -3
agent-browser eval "Array.from(document.querySelectorAll('#productos article img')).every(i=>i.naturalWidth>0)?'all product images load':'BROKEN IMG'" 2>&1 | tail -1

echo ""
echo "=== M5. Mobile WhatsApp widget ==="
agent-browser eval "window.scrollTo(0,600)" >/dev/null 2>&1; sleep 2
agent-browser eval "const b=document.querySelector('button[aria-label=\"Hacer un pedido ahora\"]'); b?'widget visible, size='+b.offsetWidth+'x'+b.offsetHeight:'NOT FOUND'" 2>&1 | tail -1
echo "widget doesn't cover content (position fixed bottom-right):"
agent-browser eval "const b=document.querySelector('button[aria-label=\"Hacer un pedido ahora\"]'); b?'pos: right='+Math.round(b.getBoundingClientRect().right)+' bottom='+Math.round(b.getBoundingClientRect().bottom)+' viewport=390x844':'NF'" 2>&1 | tail -1
echo "open panel on mobile:"
agent-browser eval "document.querySelector('button[aria-label=\"Hacer un pedido ahora\"]')?.click(); 'opened'" 2>&1 | tail -1
sleep 2
agent-browser eval "document.body.innerText.includes('WhatsApp')?'panel content OK':'PANEL BROKEN'" 2>&1 | tail -1
echo "panel fits mobile width (<=390):"
agent-browser eval "const p=document.querySelector('[class*=fixed][class*=bottom-4] > div:last-child > div')||document.querySelector('[class*=min-\\[20rem\\]]'); p?'panel width='+p.offsetWidth:'NF'" 2>&1 | tail -1

echo ""
echo "=== M6. Mobile gallery + footer ==="
agent-browser eval "document.getElementById('galeria').scrollIntoView({behavior:'instant',block:'start'})" >/dev/null 2>&1; sleep 2
agent-browser eval "document.querySelectorAll('#galeria figure').length+' gallery items (should be 6)'" 2>&1 | tail -1
agent-browser eval "Array.from(document.querySelectorAll('#galeria img')).every(i=>i.naturalWidth>0)?'all gallery images load':'BROKEN'" 2>&1 | tail -1
agent-browser eval "document.querySelector('footer')?'footer present':'NO FOOTER'" 2>&1 | tail -1

echo ""
echo "=== M7. Sticky footer check (short content vs long) ==="
agent-browser eval "window.scrollTo(0,0)" >/dev/null 2>&1; sleep 1
agent-browser eval "const f=document.querySelector('footer'); const fb=f.getBoundingClientRect().bottom; 'footer bottom='+Math.round(fb)+' viewportHeight=844 stickyAtBottom='+(fb<=845)" 2>&1 | tail -1

echo ""
echo "=== M8. Mobile error scan ==="
agent-browser errors 2>&1 | tail -6
echo "--- console errors/warnings ---"
agent-browser console 2>&1 | grep -iE "error|warn|fail|hydration" | head -6

echo ""
echo "########## SCREENSHOTS ##########"
agent-browser eval "window.scrollTo(0,0)" >/dev/null 2>&1; sleep 1
agent-browser screenshot /home/z/my-project/smoke-mobile-hero.png 2>&1 | tail -1
agent-browser eval "document.getElementById('productos').scrollIntoView({behavior:'instant',block:'start'})" >/dev/null 2>&1; sleep 2
agent-browser screenshot /home/z/my-project/smoke-mobile-products.png 2>&1 | tail -1
agent-browser eval "document.querySelector('button[aria-label=\"Hacer un pedido ahora\"]')?.click()" >/dev/null 2>&1; sleep 2
agent-browser screenshot /home/z/my-project/smoke-mobile-whatsapp.png 2>&1 | tail -1

echo ""
echo "[smoke] DONE"
