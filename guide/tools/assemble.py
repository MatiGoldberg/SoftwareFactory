import re,sys
d='/mnt/project-files/software-factory-research/guide/sections/'
files=['0-overview.md','1-foundations.md','2-step1-dependency-patching.md','3-step2-small-feature.md','A-templates.md']
out=[];refs={};gaps=[]
for f in files:
    s=open(d+f).read()
    m=re.search(r'\n## Sources cited in this (part|appendix)\n(.*?)(?=\n### Open gaps|\Z)',s,re.S)
    if m:
        for line in m.group(2).splitlines():
            c=[x.strip() for x in line.strip().strip('|').split('|')]
            if len(c)==2 and c[0] not in('ID','---') and not c[0].startswith('-'):
                if c[0] not in refs or 'Part 2' in refs[c[0]]: refs[c[0]]=c[1]
        s=s[:m.start()]+s[m.end():]
    g=re.search(r'\n### Open gaps\n(.*)\Z',s,re.S)
    if g:
        gaps+= [x for x in g.group(1).strip().splitlines() if x.startswith('-')]
        s=s[:g.start()]
    out.append(s.strip()+'\n')
# refs missing in parts but cited in part 0/1
extra={'ADO-BOARDS-COPILOT':'Use GitHub Copilot with Azure Boards, Microsoft Learn: https://learn.microsoft.com/en-us/azure/devops/boards/github/work-item-integration-github-copilot',
'GH-COPILOT-APP-ADO':'Manage Azure DevOps work in the GitHub Copilot app, GitHub Docs: https://docs.github.com/en/copilot/how-tos/github-copilot-app/manage-azure-devops-work',
'MS-ENTRA-AGENTID':'What are agent identities? (Entra Agent ID), Microsoft Learn',
'SPOTIFY-HONK-1':'Spotify background coding agent part 1, Spotify, 2025-11'}
for k,v in extra.items(): refs.setdefault(k,v)
cited=set(re.findall(r'\[([A-Z][A-Z0-9-]+)(?:, ([A-Z][A-Z0-9-]+))*\]','\n'.join(out)))
used=set()
for t in re.findall(r'\[([A-Z][A-Z0-9, -]+)\]','\n'.join(out)):
    for x in t.split(','): used.add(x.strip())
missing=[u for u in used if u not in refs and not u.startswith('GAP')]
print('missing refs:',missing,file=sys.stderr)
txt='\n\n'.join(out)
txt+='\n\n## Appendix B. Open gaps for the team to fill\n\n'+'\n'.join(dict.fromkeys(gaps))+'\n'
txt+='\n\n## Appendix C. Sources\n\n| ID | Source |\n|---|---|\n'+'\n'.join(f'| {k} | {refs[k]} |' for k in sorted(refs))+'\n'
open('/mnt/project-files/software-factory-research/guide/guide.md','w').write(txt)
print(len(txt.split()),'words')
