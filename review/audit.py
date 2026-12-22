import pathlib, subprocess, concurrent.futures
def audit(p):
 try:
  r=subprocess.run([str(p),'--help'],capture_output=True,timeout=12)
  t=(r.stdout+r.stderr).decode(errors="replace")
  pathlib.Path('review',p.stem+'.txt').write_text(t,encoding='utf8')
  print(p.stem,t[:105])
 except Exception as e:print(e)
with concurrent.futures.ThreadPoolExecutor(4) as pool:list(pool.map(audit,pathlib.Path('D:/Documents/Program Files').glob('*/*-cli.exe')))
