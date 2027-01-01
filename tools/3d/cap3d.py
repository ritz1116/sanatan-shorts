"""Film an HTML scene that defines window.setT(t) and window.ready.
usage: python cap.py PAGE.html OUTDIR stills t1 t2 ...
       python cap.py PAGE.html OUTDIR full START END INDEX   (writes OUTDIR/sceneINDEX.mp4)
Run two 'full' chunks in parallel, then join with the concat demuxer and -c copy."""
import sys, os, subprocess
from playwright.sync_api import sync_playwright
OUT, mode = sys.argv[2], sys.argv[3]
os.makedirs(OUT, exist_ok=True); FPS = 30
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--enable-webgl'])
    pg = b.new_page(viewport={'width': 1080, 'height': 1920})
    pg.on('pageerror', lambda e: print('pageerror:', e))
    pg.goto(sys.argv[1]); pg.evaluate('window.ready')
    shot = lambda t: (pg.evaluate(f'setT({t})'), pg.screenshot(type='jpeg', quality=92, clip={'x':0,'y':0,'width':1080,'height':1920}))[1]
    if mode == 'stills':
        for t in sys.argv[4:]: open(f'{OUT}/s_{float(t):05.2f}.jpg', 'wb').write(shot(float(t)))
    else:
        a, e, idx = float(sys.argv[4]), float(sys.argv[5]), sys.argv[6]
        tmp = f'{OUT}/scene{idx}.tmp.mp4'
        ff = subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate',str(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-r',str(FPS),tmp], stdin=subprocess.PIPE)
        for n in range(round(a*FPS), round(e*FPS)): ff.stdin.write(shot(n/FPS))
        ff.stdin.close()
        if ff.wait() == 0: os.replace(tmp, f'{OUT}/scene{idx}.mp4')
    b.close()
