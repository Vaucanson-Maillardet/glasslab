const refs=[
 ['Design et optique',[
 ['Apple · Meet Liquid Glass','Le relief des commandes flottantes et la lumière qui réagit au toucher.','https://developer.apple.com/videos/play/wwdc2025/219/'],
 ['Kube · Liquid Glass in the Browser','Le calcul du biseau, les lentilles convexes et concaves, le lecteur audio et les curseurs.','https://kube.io/blog/liquid-glass-css-svg/'],
 ['Outpace Studios','La copie alignée du décor sous la lentille et le déplacement du verre entre deux menus.','https://glass.outpacestudios.com/']]],
 ['Dépôts GitHub',[
 ['rdev / liquid-glass-react','Les franges chromatiques et le réglage de la déformation.','https://github.com/rdev/liquid-glass-react'],
 ['shuding / liquid-glass','Une exploration des filtres SVG pour déplacer les pixels.','https://github.com/shuding/liquid-glass'],
 ['bilalgursen / liquid-glass','Les interrupteurs et les curseurs traités comme des lentilles à ressort.','https://github.com/bilalgursen/liquid-glass'],
 ['9und30 / glassy-liquid','La déclinaison d’une matière sur une famille de commandes.','https://github.com/9und30/glassy-liquid'],
 ['jeantimex / glass-effect-webgpu','Le flou progressif et les reflets en temps réel avec WebGPU.','https://github.com/jeantimex/glass-effect-webgpu'],
 ['AndrewPrifer / liquid-dom','Une piste pour appliquer les effets optiques aux éléments d’une page.','https://github.com/AndrewPrifer/liquid-dom'],
 ['lucasromerodb / liquid-glass-effect-macos','La mise en scène des icônes du dock et des menus flottants.','https://github.com/lucasromerodb/liquid-glass-effect-macos']]],
 ['X / Twitter',[
 ['Jesse Vermeulen','Le changement de forme du verre entre les menus. Publication repérée dans les notes de Kevin Liu.','https://x.com/jesse_vermeulen/status/2068672515077992636'],
 ['Outpace · la technique','La présentation associée au menu de Jesse Vermeulen, relayée par Kevin Liu.','https://x.com/jesse_vermeulen/status/2069764589969957138'],
 ['Andrew Prifer','La démonstration liée à liquid-dom référencée par le projet Overdrive.','https://x.com/AndrewPrifer/status/2056923983581446529'],
 ['Bouton à appui prolongé','L’appui continu et le retour visuel du bouton en verre. Démonstration citée par Creative Bloq.','https://x.com/i/status/1933219442860691853']]],
 ['Relais des publications',[
 ['Kevin Liu','Liens vers les démonstrations de Jesse Vermeulen et explications techniques.','https://wiki.kevinliu.studio/wiki/design/liquid-glass-for-the-web'],
 ['Overdrive','Référence de la publication d’Andrew Prifer et du dépôt liquid-dom.','https://github.com/radustefandumitru/overdrive/blob/main/docs/VERIFIED_SOURCES.md'],
 ['Creative Bloq','Exemples de boutons et limites de lisibilité du verre en interface.','https://www.creativebloq.com/web-design/ux-ui/its-time-to-stop-the-apple-inspired-obsession-with-glass-ui-before-it-starts']]]
]
$('#references').innerHTML=refs.map(([h,list],i)=>`<h2>${h}</h2>${i===2?'<p>Ces publications ont été repérées à travers les relais ci-dessous. Leur contenu direct peut nécessiter un compte X.</p>':''}${list.map(([name,desc,url])=>`<a href="${url}" target="_blank" rel="noopener noreferrer"><b>${name}</b><small>${desc}</small>${I('arrow-up-right',17)}</a>`).join('')}`).join('')+`<h2>Réalisation</h2><p>Les démos utilisent un rendu local sur Canvas et CSS. Les exemples sont des interprétations pour le Web. Les quinze décors sont dessinés en code. Le plan est fictif. Le fond Mire montre la déviation des lignes sous le verre. Les sons du lecteur sont synthétisés dans le navigateur. Les formulaires, les messages, le micro et les données des widgets sont des simulations.</p><details><summary>Polices et icônes · Inter et Lucide</summary><pre id="licenses"></pre></details>`

$('#licenses').textContent=credits
