'use strict';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const fmt=n=>Number(n||0).toLocaleString((()=>{try{return JSON.parse(localStorage.getItem('vdv_lang'))==='en'?'en-US':'pt-BR'}catch(e){return'pt-BR'}})());
const store={get(k,d){try{const v=localStorage.getItem('vdv_'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('vdv_'+k,JSON.stringify(v));return true}catch(e){return false}}};
/* ---------- idioma PT-BR / English ---------- */
const LANG=store.get('lang','pt')==='en'?'en':'pt';
const locale=()=>LANG==='en'?'en-US':'pt-BR';
const itemName=i=>LANG==='en'?(i.en||i.name):i.name;
const heroName=h=>LANG==='en'?(h.nameEn||h.name):h.name;
const skinHeroName=n=>LANG==='en'?({'Rei Bárbaro':'Barbarian King','Rainha Arqueira':'Archer Queen','Príncipe Servo':'Minion Prince','Grande Guardião':'Grand Warden','Campeã Real':'Royal Champion','Duque Dragão':'Dragon Duke'}[n]||n):n;
const EN_TEXT=[
["Privacidade","Privacy"],["Termos","Terms"],["Guias da vila","Village guides"],
["📲 Como colocar o app na tela inicial do celular","📲 How to put the app on your phone home screen"],
["É rápido e gratuito: o ícone da Varredura fica junto dos seus outros aplicativos e abre em tela cheia, sem precisar procurar o link toda vez.","It is quick and free: the Village Scan icon sits with your other apps and opens full screen, so you do not need to find the link every time."],
["Android (Chrome)","Android (Chrome)"],
["Abra este site no navegador Chrome.","Open this site in the Chrome browser."],
["Toque em “Instalar app” ou “Adicionar à tela inicial”.","Tap “Install app” or “Add to Home screen”."],
["Confirme em “Instalar” ou “Adicionar”.","Confirm with “Install” or “Add”."],
["Pronto: o ícone da Varredura aparece na tela inicial, junto dos outros apps.","Done: the Village Scan icon appears on your home screen, with your other apps."],
["iPhone (Safari)","iPhone (Safari)"],
["Abra este site no navegador Safari.","Open this site in the Safari browser."],
["Toque no botão Compartilhar, o quadradinho com a seta para cima.","Tap the Share button, the square with the upward arrow."],
["Toque em “Adicionar”, no canto superior direito.","Tap “Add” in the top-right corner."],
["Não precisa baixar nada da loja de aplicativos nem criar conta. As atualizações chegam automaticamente quando você abrir o app com internet.","You do not need to download anything from an app store or create an account. Updates arrive automatically when you open the app while online."],
["Material de fã, não oficial — sem afiliação ou endosso da Supercell.","Unofficial fan material — not affiliated with or endorsed by Supercell."],
["BR VIRTUAL 10 apresenta","BR VIRTUAL 10 presents"],["Varredura da Vila","Village Scan"],
["Quantos dias faltam para maximizar seu Centro de Vila — do CV1 ao CV19, item por item, sem chute.","How many days until you max your Town Hall — from TH1 to TH19, item by item, no guessing."],
["100% gratuito","100% free"],["Heróis","Heroes"],["nível","level"],["no CV","at TH"],
["🏆 Troféus","🏆 Trophies"],["⏰ Alarmes","⏰ Alarms"],["Evolução dos CVs","Town Hall Evolution"],["Além do jogo","Beyond the Game"],["Jogos da Supercell","Supercell Games"],["❤️ Apoiar","❤️ Support"],["Sobre","About"],["⚔️ Guerra","⚔️ War"],["Varredura","Scan"],
["(material de fã)","(fan material)"],["© 2026 BR VIRTUAL 10 — produção do aplicativo. Todos os direitos reservados.","© 2026 BR VIRTUAL 10 — app production. All rights reserved."],
["Contato:","Contact:"],["Clash of Clans, imagens, personagens e marcas são propriedade da Supercell Oy. Material de fã, não oficial, sem afiliação/endosso. Agradecemos à Supercell pelas imagens.","Clash of Clans, images, characters and trademarks are property of Supercell Oy. Unofficial fan material, with no affiliation/endorsement. Thanks to Supercell for the images."],
["Acessibilidade em Libras pelo VLibras, ferramenta gratuita do Governo Federal: toque no botão azul na lateral e depois no texto que quer traduzir.","Brazilian Sign Language accessibility via VLibras, a free Brazilian Federal Government tool: tap the blue button on the side, then the text you want translated."],
["Carregando a vila…","Loading the village…"],["Versão","Version"],["Tabela do jogo","Game table"],
["Ops…","Oops…"],["Não consegui carregar os dados do aplicativo. Confira a conexão e recarregue a página.","Could not load the app data. Check your connection and reload the page."],
["✅ Copiado!","✅ Copied!"],["Não consegui copiar automaticamente — copie manualmente:","Could not copy automatically — copy manually:"],
["🏆 Troféu desbloqueado:","🏆 Trophy unlocked:"],["Limite de 60 alarmes atingido. Apague um para criar outro.","Limit of 60 alarms reached. Delete one to create another."],
["Título","Title"],["Ex.: Construtor liberando","E.g.: Builder freeing up"],["Tipo","Type"],["Quando","When"],["Avisar","Notify"],["Na hora","At the time"],["15 min antes","15 min before"],["1 hora antes","1 hour before"],["3 horas antes","3 hours before"],["1 dia antes","1 day before"],["Repetir","Repeat"],["⏰ Programar alarme","⏰ Set alarm"],
["⏰ Alarme programado neste aparelho!","⏰ Alarm set on this device!"],["Baixar também o arquivo de calendário (.ics) para avisar com o app fechado?","Also download the calendar file (.ics) to be notified with the app closed?"],
["Construtor liberando","Builder freeing up"],["Laboratório","Laboratory"],["Herói","Hero"],["Guerra","War"],["Skin voltando","Skin returning"],["Outro","Other"],["Só uma vez","Once only"],["Todo dia","Every day"],["Toda semana","Every week"],["Todo mês","Every month"],
["Sua vila: CV","Your village: TH"],["do caminho até maximizar o CV","of the way to maxing TH"],
["para fechar o CV${r.th} (estimativa com filas sempre ocupadas; só níveis liberados neste CV) — data estimada:","to max out (estimate assuming queues always busy) — estimated date:"],
["Construtores trabalhando","Builders working"],["🔨 Construtores","🔨 Builders"],["🧪 Laboratório","🧪 Laboratory"],["🐾 Casa dos Pets","🐾 Pet House"],["👑 Heróis","👑 Heroes"],
["fila de evolução","upgrade queue"],["tudo maximizado aqui 🎉","all maxed here 🎉"],["Maximizado 🎉","Maxed 🎉"],
["níveis no CV","levels at TH"],["ainda não desbloqueado neste CV","not unlocked yet at this TH"],
["Prédio nível","Building level"],["máximo","max"],["falta","remaining"],["de construtor no prédio","of builder time on the building"],["prédio maximizado","building maxed"],
["Pesquisas de tropas, feitiços e cerco:","Troop, spell and siege research:"],["níveis","levels"],["pronto ~","ready ~"],
["Laboratório desbloqueia no CV3","Laboratory unlocks at TH3"],
["nível máximo do prédio é","the building's max level is"],["você está no","you are at"],["Tempo de pesquisas até maximizar tropas, feitiços e máquinas de cerco neste CV:","Research time to max troops, spells and siege machines at this TH:"],
["dias), pronto ~","days), ready ~"],["já está maximizado 🎉","already maxed 🎉"],["com o laboratório sempre pesquisando e sem itens mágicos.","with the laboratory always researching and no magic items."],
["💰 Recursos que faltam","💰 Resources still needed"],["⏳ Evoluindo agora","⏳ Upgrading now"],["pronto em","ready in"],["pronto","ready"],["⏰ Alarmar","⏰ Set alarm"],
["💾 Salvar esta varredura","💾 Save this scan"],["Item","Item"],["Nível","Level"],["Falta","Remaining"],["Custo","Cost"],
["Fora da conta: Vila do Construtor e itens fora da tabela do jogo","Not included: Builder Base and items outside the game table"],["sem inventar número.","without inventing numbers."],
["Com","With"],["construtores:","builders:"],["para maximizar","to max out"],["💾 Varredura salva neste aparelho!","💾 Scan saved on this device!"],
["dia","day"],["dias","days"],["ano","year"],["anos","years"],["mês","month"],["meses","months"],["e","and"],
["Ouro","Gold"],["Elixir Negro","Dark Elixir"],["Gemas","Gems"],["Minério Brilhante","Shiny Ore"],["Minério Reluzente","Glowy Ore"],["Minério Estrelado","Starry Ore"],
["Construções e defesas","Buildings and defenses"],["Muros","Walls"],["Armadilhas","Traps"],["Guardiões","Guardians"],["Laboratório (tropas, feitiços e cerco)","Laboratory (troops, spells and siege)"],["Equipamentos de herói","Hero equipment"],
["▶ Assistir aqui","▶ Watch here"],["Abrir no YouTube","Open on YouTube"],
["Varra sua vila em 4 passos","Scan your village in 4 steps"],
["Sendo honesto:","Honestly:"],["tag sozinha não varre","a tag alone cannot scan"],["a Supercell não libera construções, muros e armadilhas pela tag (a API exige chave). A varredura usa o","Supercell does not expose buildings, walls and traps via tag (the API requires a key). The scan uses the"],
["JSON exportado pelo próprio jogo","JSON exported by the game itself"],[", sem login e sem senha, e a análise acontece",", with no login and no password, and the analysis happens"],["só no seu aparelho","only on your device"],
["No jogo:","In game:"],["Configurações","Settings"],["Mais configurações","More settings"],["Exportar dados","Export data"],["Copiar","Copy"],["e colar aqui embaixo","and paste it below"],
["Cole aqui o JSON da vila, ex.:","Paste the village JSON here, e.g.:"],["JSON da vila","Village JSON"],
["📋 Colar e varrer","📋 Paste and scan"],["🔍 Fazer varredura","🔍 Run scan"],["🧪 Testar com uma vila de exemplo","🧪 Try a sample village"],
["💾 Varreduras salvas neste aparelho","💾 Scans saved on this device"],["Reabrir","Reopen"],["Apagar","Delete"],
["achou um amigo novo?","found a new friend?"],["Veja a vila do seu amigo","See your friend's village"],["Isto","This"],["não é varredura","is not a scan"],["é só visitar o perfil oficial do amigo pela tag dele.","it just visits your friend's official profile via their tag."],
["Tag do amigo, ex.:","Friend's tag, e.g.:"],["Tag do amigo","Friend's tag"],["🤝 Conferir tag e visitar","🤝 Check tag and visit"],
["antes de atacar, calcula","calculate before attacking"],["direto do canal @Bartolomeu_Paulo","straight from @Bartolomeu_Paulo channel"],["Como atacar","How to attack"],
["Buscar mais Clash no canal","Search more Clash on the channel"],["🎯 Calculadora de guerra","🎯 War calculator"],["Meu CV","My TH"],["CV inimigo","Enemy TH"],["Calcular","Calculate"],
["JSON inválido: confira se copiou do { inicial ao } final.","Invalid JSON: check you copied from the opening { to the closing }."],
["Esse JSON não parece o da vila (faltou \"buildings\").","This JSON does not look like a village export (missing \"buildings\")."],
["Não consegui ler a área de transferência — cole manualmente na caixa.","Could not read the clipboard — paste manually into the box."],
["Varredura apagada.","Scan deleted."],
["Tag inválida: ela só usa 0 2 8 9 P Y L Q G R J C U V. Confira e tente de novo.","Invalid tag: it only uses 0 2 8 9 P Y L Q G R J C U V. Check it and try again."],
["copiada!","copied!"],["Tag válida:","Valid tag:"],["Abrir perfil oficial no jogo","Open official in-game profile"],
["✅ Ataque favorável — seu CV está acima, vai pra cima!","✅ Favorable attack — your TH is higher, go for it!"],
["⚔️ Duelo de igual para igual — estratégia decide.","⚔️ Even duel — strategy decides."],
["🔥 Ataque de baixo para cima — difícil, mas 2 estrelas valem ouro.","🔥 Attacking up — hard, but 2 stars are worth gold."],
["Ataque contra CV","Attack against TH"],
["🏆 Troféus da Vila","🏆 Village Trophies"],
["Bronze, prata, ouro e a platina de fechar tudo — com troféus ocultos no meio do caminho e um som próprio para cada nível. Seu progresso fica salvo","Bronze, silver, gold and the platinum for completing everything — with hidden trophies along the way and a sound for each tier. Your progress is saved"],
["neste aparelho","on this device"],["Nível","Level"],["pts","pts"],["troféus","trophies"],["sequência atual:","current streak:"],["dia(s)","day(s)"],["recorde:","best:"],
["Som ao desbloquear","Sound on unlock"],["Ligado","On"],["Desligado","Off"],["Volume","Volume"],["baixo","low"],["medio","medium"],["alto","high"],
["No iPhone, o modo silencioso pode abafar o som.","On iPhone, silent mode may muffle the sound."],
["🎯 Próximos troféus","🎯 Next trophies"],["🏆 Tudo desbloqueado. Platina da Vila!","🏆 Everything unlocked. Village Platinum!"],
["Todos","All"],["Desbloqueados","Unlocked"],["Faltam","Missing"],["Ocultos","Hidden"],
["✅ Mural Central de reviews","✅ Central Reviews Wall"],
["Ainda nenhuma vila no mural — as reviews são registradas pelo dono depois do review feito. Quer a sua aqui? Peça o review na aba ❤️ Apoiar.","No villages on the wall yet — reviews are recorded by the owner after the review. Want yours here? Request a review in the ❤️ Support tab."],
["Sua vila no mural","Your village on the wall"],["Nome da vila","Village name"],["Nome da sua vila","Your village name"],["Tag (opcional)","Tag (optional)"],["Salvar neste aparelho","Save on this device"],["✅ Salvo:","✅ Saved:"],
["❓ Troféu oculto","❓ Hidden trophy"],["Conquista rara — descubra jogando.","Rare achievement — discover it by playing."],["✅ Desbloqueado","✅ Unlocked"],["Nenhum troféu aqui ainda.","No trophies here yet."],
["Prata","Silver"],["Ouro","Gold"],["Platina","Platinum"],
["Preferência de som salva.","Sound preference saved."],["✅ Salvo neste aparelho:","✅ Saved on this device:"],["✅ Vila salva neste aparelho!","✅ Village saved on this device!"],
["⏰ Alarmes da vila","⏰ Village alarms"],
["Despertadores discretos guardados","Discreet reminders saved"],["(máx. 60): construtor, laboratório, herói, guerra e skin voltando no dia 15. Com o app aberto eles tocam aqui; para avisar com o app fechado, baixe o arquivo de calendário (.ics). Sem promessa de push.","(max. 60): builder, laboratory, hero, war and skins returning on the 15th. With the app open they ring here; to be notified with the app closed, download the calendar file (.ics). No push promise."],
["🔔 Permitir notificações do navegador","🔔 Allow browser notifications"],["Meus alarmes","My alarms"],["repete","repeats"],["já tocou","already rang"],
["Nenhum alarme ainda. Programe o primeiro aí em cima e desbloqueie o troféu Pontual ⏰","No alarms yet. Set the first one above and unlock the On Time trophy ⏰"],
["Este navegador não suporta notificações.","This browser does not support notifications."],["🔔 Notificações permitidas!","🔔 Notifications allowed!"],["Notificações não permitidas — os alarmes tocam com o app aberto.","Notifications not allowed — alarms ring with the app open."],
["Heróis por Centro de Vila","Heroes by Town Hall"],["Nenhum herói no CV1, CV2 e CV3. O primeiro é o Rei Bárbaro, no CV4.","No heroes at TH1, TH2 or TH3. The first is the Barbarian King, at TH4."],
["Centro de Vila","Town Hall"],["nenhum herói ainda.","no heroes yet."],["O Rei Bárbaro chega no CV4.","The Barbarian King arrives at TH4."],
["é só o Rei Bárbaro nível 1 — ele começa a evoluir a partir do CV7.","only Barbarian King level 1 — he starts upgrading from TH7."],
["chega no CV","arrives at TH"],["Nível máximo no CV","Max level at TH"],["Ainda não chegou no CV","Not available yet at TH"],["libera no CV","unlocks at TH"],
["Toque para ver o gráfico 📊","Tap to see the chart 📊"],["Toque para fechar o gráfico","Tap to close the chart"],["Nível máximo por Centro de Vila","Max level by Town Hall"],
["nível máximo","max level"],["Rei Bárbaro","Barbarian King"],["Rainha Arqueira","Archer Queen"],["Príncipe Servo","Minion Prince"],["Grande Guardião","Grand Warden"],["Campeã Real","Royal Champion"],["Duque Dragão","Dragon Duke"],
["viu, gostou, copiou","see it, like it, copy it"],["Layouts prontos","Ready-made layouts"],
["Escolha seu Centro de Vila, toque na foto da vila e copie o código. São","Choose your Town Hall, tap the village photo and copy the code. There are"],["layouts","layouts"],["(guerra e farm, CV13–CV19). O código copia o desenho, não as construções — você precisa ter as defesas do seu CV.","(war and farm, TH13–TH19). The code copies the design, not the buildings — you need your TH defenses."],
["Escolha o CV e o tipo","Choose TH and type"],["Copie o código ou abra no jogo","Copy the code or open in game"],["Confirme no jogo e salve como base","Confirm in game and save as a base"],
["⚔️ Guerra","⚔️ War"],["🌾 Farm","🌾 Farm"],["layout(s) aqui.","layout(s) here."],["Foto do layout CV","Photo of TH layout"],
["📋 Copiar código","📋 Copy code"],["🎮 Abrir no jogo","🎮 Open in game"],
["No celular e no iPad abre direto no jogo. No PC, copie o código e abra no celular.","On phone and iPad it opens straight in the game. On PC, copy the code and open it on your phone."],
["Não inventamos código: ainda não há layout","We do not invent codes: there is no"],["de farm","farm"],["conferido para esse CV. Volte em breve.","layout checked for this TH yet. Come back soon."],
["⭐ Layouts mais utilizados","⭐ Most used layouts"],["Ranking das cópias feitas","Ranking of copies made"],["(no site público, sem servidor, cada aparelho tem o seu ranking).","(on the public site, with no server, each device has its own ranking)."],
["★ Top 1 geral","★ Overall Top 1"],["cópia(s) neste aparelho","copy(ies) on this device"],
["Nenhuma cópia ainda neste aparelho. Copie um layout aí em cima e o ranking nasce aqui.","No copies on this device yet. Copy a layout above and the ranking starts here."],
["🔒 Montar meu próprio layout","🔒 Build my own layout"],["Em desenvolvimento futuro","Future development"],
["Essa parte ainda está em desenvolvimento e não dá para mexer por enquanto. Enquanto isso, use os layouts prontos acima: é só copiar o código e abrir no jogo.","This part is still in development and cannot be used yet. Meanwhile, use the ready-made layouts above: just copy the code and open it in game."],
["✅ Código do layout CV","✅ TH layout code"],["copiado!","copied!"],
["roupinha dos heróis","hero outfits"],["skins lançadas até hoje.","skins released so far."],["Volta estimada:","Estimated return:"],["1 ano depois do lançamento, no dia 15","1 year after release, on the 15th"],["daquele mês. Exclusivas de colaboração não voltam. As Majestic dos 6 heróis são","of that month. Collaboration exclusives do not return. The 6 heroes' Majestic skins are"],["grátis no Hall de Evolução, para todo mundo","free in the Hero Hall, for everyone"],
["Base conferida em","Database checked on"],["Buscar skin ou herói (ex.: gladiador, rainha)…","Search skin or hero (e.g.: gladiator, queen)…"],["Buscar skin","Search skin"],
["Toque num herói para ver todas as skins dele:","Tap a hero to see all their skins:"],["skins","skins"],
["Ordenar pela volta","Sort by return"],["Volta mais cedo","Returning sooner"],["Volta mais tarde","Returning later"],
["🔜 Voltando em breve","🔜 Returning soon"],["volta estimada em","estimated return on"],
["Mostrando","Showing"],["de","of"],["Hall de Evolução — grátis para todos","Hero Hall — free for everyone"],["Exclusiva — não volta","Exclusive — does not return"],["Sem volta anunciada","No return announced"],["Já voltou — confira na loja","Already back — check the shop"],["Volta est.","Est. return"],["👕 Ver grande","👕 View large"],
["Nenhuma skin encontrada com esse filtro.","No skins found with this filter."],["Mostrar mais skins","Show more skins"],
["lançamento","release"],["Grátis no Hall de Evolução, para todo mundo.","Free in the Hero Hall, for everyone."],
["Já voltou em","Already returned on"],["— confira na loja do jogo.","— check the in-game shop."],["Volta estimada em","Estimated return on"],["(regra de 1 ano, dia 15).","(1-year rule, on the 15th)."],
["Sem volta anunciada / exclusiva.","No return announced / exclusive."],["⏰ Alarmar a volta","⏰ Alarm the return"],["Fechar","Close"],
["Skin voltando:","Skin returning:"],["⏰ Alarme da skin programado neste aparelho!","⏰ Skin alarm set on this device!"],["Baixar também o arquivo de calendário (.ics)?","Also download the calendar file (.ics)?"],
["Todas","All"],["Voltando em breve","Returning soon"],["Já voltaram","Already back"],["Não voltam / sem anúncio","Not returning / unannounced"],
["subiu de CV? começa por aqui","just upgraded TH? start here"],
["Os vídeos do Bartolomeu para evoluir cada Centro de Vila do jeito certo — começando bem no CV15, em destaque. Toque e assiste aqui mesmo, sem sair do aplicativo.","Bartolomeu's videos to upgrade each Town Hall the right way — starting strong at TH15, featured. Tap and watch right here, without leaving the app."],
["Ataque de cada CV, do 13 ao 19","Attack for each TH, 13 to 19"],["Buscar Clash no canal @Bartolomeu_Paulo","Search Clash on @Bartolomeu_Paulo channel"],
["A estratégia de CV 13/14 que a Supercell não quer que você descubra","The TH13/14 strategy Supercell does not want you to discover"],
["Como fechar 3 estrelas fácil no CV 15 — estratégia insana de ataque","How to easily 3-star at TH15 — insane attack strategy"],
["Super Yetis CV 16 — ataques testados que estão destruindo tudo","Super Yetis TH16 — tested attacks destroying everything"],
["Domine o ataque de Ciclopes no CV 17 — PT fácil","Master the Cyclops attack at TH17 — easy PT"],
["Esse ataque está destruindo tudo no CV 18 e CV 19","This attack is destroying everything at TH18 and TH19"],
["O segredo da evolução CV15 em 2027 — como ficar maximizado rápido e ir bem na liga","The TH15 upgrade secret in 2027 — how to max fast and do well in league"],
["Começando bem no CV15","Starting strong at TH15"],
["O vídeo completo para quem acabou de chegar no CV15: o que evoluir primeiro, como maximizar rápido e já entrar bem na liga. São 35 minutos que economizam meses de vila torta — pega um café e assiste até o fim.","The full video for those who just reached TH15: what to upgrade first, how to max fast and enter league well. 35 minutes that save months of a crooked village — grab a coffee and watch to the end."],
["CV16 imatável! 2 estratégias de ataque que estão detonando tudo","Unkillable TH16! 2 attack strategies wrecking everything"],
["CV16 · ataque","TH16 · attack"],["Subiu para o CV16? Duas estratégias testadas para continuar fechando 3 estrelas enquanto a vila evolui.","Just reached TH16? Two tested strategies to keep 3-starring while your village upgrades."],
["o jogo é pausa, não esconderijo","the game is a break, not a hiding place"],
["Vídeos do Bartolomeu relacionados ao Clash of Clans — e à vida fora da tela. Começando pelo motivacional, em destaque. Toque e assiste aqui mesmo.","Bartolomeu's videos related to Clash of Clans — and life off screen. Starting with the motivational one, featured. Tap and watch right here."],
["Para assistir depois","Watch later"],["Canal @Bartolomeu_Paulo no YouTube","@Bartolomeu_Paulo channel on YouTube"],
["A armadilha invisível dos jogos: o que ninguém vê enquanto você joga!","The invisible trap of games: what nobody sees while you play!"],["Motivacional","Motivational"],
["Você passa horas fortalecendo uma vila que não existe enquanto deixa a sua própria vida sem defesa? Uma conversa sincera sobre a armadilha silenciosa do vício em jogos — e sobre quem está no comando da sua história: você ou a tela.","You spend hours strengthening a village that does not exist while leaving your own life undefended? An honest talk about the silent trap of gaming addiction — and who is in command of your story: you or the screen."],
["Não é sobre Clash of Clans! Uma mensagem de vida para quem precisa de ajuda hoje","It is not about Clash of Clans! A life message for anyone who needs help today"],["Mensagem de vida","Life message"],["Para o dia em que o jogo é só o fundo da tela e a batalha de verdade é outra.","For the day the game is just background and the real battle is elsewhere."],
["Vazou o calendário novembro 2026! Todas as skins Titãs e cenários do Clash of Clans","November 2026 calendar leaked! All Titan skins and Clash of Clans sceneries"],["As skins que vêm aí — combina com a aba Skins aqui do aplicativo.","Upcoming skins — pairs with the Skins tab in this app."],
["Erros bizarros no Clash! Os ataques mais bisonhos que custaram guerras e ligas","Bizarre Clash mistakes! The weirdest attacks that cost wars and leagues"],["Resenha","Review"],["Para rir dos outros e nunca repetir na sua guerra.","To laugh at others and never repeat in your war."],
["O exército mais forte do momento? Testando o ataque Cíclope!","The strongest army right now? Testing the Cyclops attack!"],["Teste de exército","Army test"],["O Bartolomeu testando na prática se o Cíclope é tudo isso mesmo.","Bartolomeu testing in practice whether Cyclops is really all that."],
["direto das lojas oficiais","straight from the official stores"],
["Baixe só pelos links oficiais (App Store e Google Play, Supercell Oy). Grátis, com compras dentro do jogo.","Download only from official links (App Store and Google Play, Supercell Oy). Free, with in-game purchases."],
["⭐ Destaque","⭐ Featured"],["O jogo desta varredura: construa a vila, treine tropas, entre para um clã e vá à guerra — do CV1 ao CV19.","The game behind this scan: build your village, train troops, join a clan and go to war — from TH1 to TH19."],
["Duelos de cartas em tempo real: monte o deck e derrube as torres do rival.","Real-time card duels: build your deck and knock down your rival's towers."],
["Batalhas 3x3 e Battle Royale rápidas, feitas para o celular.","Fast 3v3 and Battle Royale battles, made for mobile."],
["A fazenda tranquila da Supercell: plante, crie animais e explore o vale.","Supercell's peaceful farm: plant, raise animals and explore the valley."],
["Estratégia militar numa ilha tropical: monte a base e liberte o arquipélago.","Military strategy on a tropical island: build your base and free the archipelago."],
["RPG de ação online: cace monstros em mundos paralelos com os amigos.","Online action RPG: hunt monsters in parallel worlds with friends."],
["📱 Instalar este app na tela inicial","📱 Install this app on your home screen"],["Este site é instalável, sem baixar nada de loja:","This site is installable, without downloading from a store:"],
["Depois é só abrir pelo ícone, como qualquer aplicativo.","Then just open it from the icon, like any app."],
["estilo Kickstarter + Patreon, do nosso jeito","Kickstarter + Patreon style, our way"],["Apoie a Vila","Support the Village"],
["O aplicativo é e continua 100% gratuito. Quem ajuda o canal e o site a crescer entra para o mural de apoiadores com o nome da vila — e desbloqueia um troféu de ouro.","The app is and remains 100% free. Those who help the channel and site grow join the supporters wall with their village name — and unlock a gold trophy."],
["Vilas apoiadoras:","Supporting villages:"],["marcas da régua:","milestones:"],
["Apoiador","Supporter"],["O nome da sua vila entra na lista de apoiadores e você desbloqueia o troféu de ouro Coração da Vila.","Your village name joins the supporters list and you unlock the gold Heart of the Village trophy."],
["Guardião da Vila","Village Guardian"],["Tudo do Apoiador, com o nome da vila em destaque dourado no mural de quem segura o projeto de pé.","Everything from Supporter, with your village name highlighted in gold on the wall of those keeping the project standing."],
["Lenda do Clash","Clash Legend"],["O topo do mural: selo de lenda ao lado do nome da vila, para quem ajuda forte o canal e o site a crescer.","Top of the wall: a legend seal beside your village name, for those who strongly help the channel and site grow."],
["🎁 Ajuda grátis na sua vila","🎁 Free help for your village"],
["Quem apoia recebe ajuda grátis de ataque e defesa: varredura e apontamentos na própria vila, o que melhorar na defesa, onde sua vila está fraca e como atacar melhor no seu CV. Tudo pelo WhatsApp: assim que você apoiar, a gente identifica o seu e-mail, entra em contato para combinar, e a ajuda acontece na conversa, direto com o Bartolomeu, 1x por mês enquanto o apoio estiver ativo.","Supporters receive free attack and defense help: a scan and notes on their own village, what to improve on defense, where the village is weak and how to attack better at their TH. All via WhatsApp: once you support, we identify your email, contact you to arrange it, and help happens in conversation, directly with Bartolomeu, once a month while support is active."],
["O apoio é a partir de R$ 5 — esse é o valor mínimo, e daí para cima você escolhe quanto quer e em qual nível entra, sem pressão nenhuma. Assim que você apoiar, a gente identifica o seu e-mail e entra em contato para agradecer, registrar o nome da sua vila no mural e combinar a ajuda.","Support starts at R$ 5 — that is the minimum, and above that you choose how much and which tier, with no pressure. Once you support, we identify your email and contact you to thank you, register your village name on the wall and arrange the help."],
["Apoio","Support"],["a partir de R$","starting at R$"],["via Pix. A chave Pix é o e-mail:","via Pix. The Pix key is the email:"],
["Atenção: no final é o número 10","Attention: it ends with the number 10"],
["📋 Copiar chave Pix (e-mail)","📋 Copy Pix key (email)"],["❤️ Quero apoiar","❤️ I want to support"],
["A ajuda é orientação de ataque e defesa pelo WhatsApp — sem item, sem recurso e sem ligação com a Supercell.","Help is attack and defense guidance via WhatsApp — no items, no resources and no connection to Supercell."],
["O nome da vila só entra no mural com a sua permissão — e sai quando você pedir.","Your village name only joins the wall with your permission — and is removed whenever you ask."],
["🏰 Vilas apoiadoras","🏰 Supporting villages"],["O mural ainda está vazio — seja a primeira vila aqui. O nome só entra com a sua permissão.","The wall is still empty — be the first village here. Names only join with permission."],
["✅ Review da sua vila","✅ Review of your village"],
["Conquista rara: vilas que ganham review entram no Mural Central. Peça pelo e-mail","Rare achievement: reviewed villages join the Central Wall. Request via email"],["— sem garantia de prazo, é feito com calma.","— with no deadline guarantee, done carefully."],
["🛒 Supercell Store oficial","🛒 Official Supercell Store"],["Compre direto da fonte, com os bônus da própria Supercell:","Buy straight from the source, with Supercell's own bonuses:"],["como funciona","how it works"],
["✅ Chave Pix copiada. Confira o 10 no final!","✅ Pix key copied. Check the 10 at the end!"],["✅ Copiada! Confira: no final é o número 10.","✅ Copied! Check: it ends with the number 10."],["Copie manualmente:","Copy manually:"],
["Sobre o aplicativo","About the app"],
["é o aplicativo de fã da","is the fan app by"],["para Clash of Clans: varredura pelo JSON do jogo com dias e recursos para maximizar do CV1 ao CV19, troféus com sons e Mural Central, alarmes discretos, heróis por CV,","for Clash of Clans: game JSON scan with days and resources to max from TH1 to TH19, trophies with sounds and Central Wall, discreet alarms, heroes by TH,"],
["layouts prontos com copiar código,","ready-made layouts with copy code,"],["skins com volta estimada, vídeos de evolução e de ataque do canal @Bartolomeu_Paulo, calculadora de guerra, visita à vila do amigo pela tag e os jogos oficiais da Supercell.","skins with estimated returns, upgrade and attack videos from @Bartolomeu_Paulo, war calculator, friend village visit by tag and official Supercell games."],
["Versão:","Version:"],["Produção:","Production:"],
["Tabela de evolução: jogo 19.32.5 (27/11/2026), cobrindo até o CV19, a partir de dados públicos da comunidade (Goblins Farm, CC BY 4.0).","Upgrade table: game 19.32.5 (27/11/2026), covering up to TH19, from public community data (Goblins Farm, CC BY 4.0)."],
["Este aplicativo nunca pede login, senha ou código da sua conta. A varredura usa apenas o JSON que o próprio jogo exporta, e as estimativas assumem filas sempre ocupadas, sem poções, passe dourado ou ajudantes — por isso são estimativas, não promessas.","This app never asks for your account login, password or code. The scan only uses the JSON exported by the game itself, and estimates assume queues always busy, without potions, gold pass or helpers — so they are estimates, not promises."],
["🍪 Cookies neste aparelho","🍪 Cookies on this device"],
["Este site guarda suas preferências, troféus, alarmes e varreduras salvas","This site stores your preferences, trophies, alarms and saved scans"],["(armazenamento local do navegador). Nada é enviado para servidor, não há rastreadores nem cookies de terceiros. Aceitar libera notificações de alarme; recusar não bloqueia o uso básico.","(browser local storage). Nothing is sent to a server, there are no trackers or third-party cookies. Accepting enables alarm notifications; refusing does not block basic use."],
["✅ Você aceitou. Obrigado!","✅ You accepted. Thank you!"],["Você recusou — o básico continua funcionando.","You refused — the basics keep working."],["Ainda não escolheu.","No choice yet."],
["Aceitar","Accept"],["Recusar","Refuse"],["🍪 Aceito! Obrigado.","🍪 Accepted! Thank you."],["Recusado — o básico continua funcionando.","Refused — the basics keep working."],
["antes de atacar, calcula","calculate before attacking"],["Escolha o","Choose the"],["CV do inimigo","enemy TH"],["e veja o vídeo de ataque do canal @Bartolomeu_Paulo para aquele CV. Sem exército inventado: quem ensina é o vídeo.","and watch @Bartolomeu_Paulo's attack video for that TH. No invented army: the video teaches."],
["⚔️ Ver como atacar","⚔️ See how to attack"],["🎬 Como atacar, por CV","🎬 How to attack, by TH"],
["🛡️ Layouts de guerra prontos","🛡️ Ready-made war layouts"],["Defesa forte para Guerra de Clãs, CV13–CV19, com copiar código na aba Layouts.","Strong Clan War defense, TH13–TH19, with copy code in the Layouts tab."],
["Ver layouts de guerra","See war layouts"],["Sem vídeo específico para esse CV ainda — veja os vídeos abaixo.","No specific video for this TH yet — see the videos below."],
["Guerra anti 3 estrelas","Anti-3-star war"],["Torres Inferno e Disseminadores bem posicionados e Castelo do Clã no centro. Dica da fonte: 2 Golems de Gelo no Castelo.","Well-placed Inferno Towers and Scattershots with Clan Castle in the center. Source tip: 2 Ice Golems in the Castle."],
["Anti Dragão Elétrico","Anti Electro Dragon"],["Defesas espaçadas para quebrar o dano em cadeia dos Dragões Elétricos e segurar o ataque aéreo.","Spaced defenses to break Electro Dragon chain damage and hold air attacks."],
["Farm — proteção de recursos","Farm — resource protection"],["Vila Principal focada em guardar Ouro, Elixir e Elixir Negro enquanto você evolui.","Home Village focused on protecting Gold, Elixir and Dark Elixir while you upgrade."],
["Guerra de Clãs — defesa forte","Clan War — strong defense"],["Funis estreitos controlam o caminho das tropas e mantêm o ataque exposto às defesas por mais tempo.","Narrow funnels control troop pathing and keep attacks exposed to defenses longer."],
["Anti tudo para guerra","Anti-everything war"],["Feito contra Poderosas Heras, Dragões Elétricos e ataques híbridos, com muros anti-funil.","Built against Root Riders, Electro Dragons and hybrid attacks, with anti-funnel walls."],
["Layout de Vila Principal para proteger os depósitos no dia a dia de farm.","Home Village layout to protect storages in everyday farming."],
["(2x Fúria)","(2x Rage)"],["A Torre de Fúria fortalece o Monólito, o Duque Dragão e a Campeã Real. Dica da fonte: Superdragão no Castelo do Clã.","Rage Tower boosts the Monolith, Dragon Duke and Royal Champion. Source tip: Super Dragon in the Clan Castle."],
["CWL anti Caminhada da Campeã","CWL anti Champion Walk"],["Pensado para a Liga de Guerra contra quem depende de caminhada de herói para abrir a vila.","Designed for Clan War League against hero-walk openers."],
["Layout de Vila Principal para guardar recursos enquanto as defesas evoluem.","Home Village layout to protect resources while defenses upgrade."],
["Guerra — 2x Veneno e zonas mortas","War — 2x Poison and dead zones"],["Zonas mortas ao redor do Centro de Vila quebram o caminho direto e as Torres de Veneno enfraquecem os heróis.","Dead zones around the Town Hall break direct pathing and Poison Towers weaken heroes."],
["Guerra anti 2 estrelas","Anti-2-star war"],["Monólito protegendo o Centro de Vila e Torre de Invisibilidade escondendo o núcleo. Dica da fonte: Superservos no Castelo.","Monolith protecting the Town Hall and Invisibility Tower hiding the core. Source tip: Super Minions in the Castle."],
["Farm anti 2 estrelas (2x Veneno)","Anti-2-star farm (2x Poison)"],["Proteção de Elixir Negro com duas Torres de Veneno, para segurar saque e estrela.","Dark Elixir protection with two Poison Towers, to hold loot and stars."],
["Farm anti Goblin Ardiloso","Anti Sneaky Goblin farm"],["Proteção total de recursos: atrai as tropas para compartimentos externos e atrasa o saque.","Total resource protection: draws troops to outer compartments and delays looting."],
["Guerra anti tudo — Lança-bolos","Anti-everything war — Ricochet Cannon"],["O Lança-bolos pune tropa agrupada com dano em área, defendendo terrestre e aéreo.","Ricochet Cannon punishes grouped troops with splash damage, defending ground and air."],
["Guerra anti Golem Meteórico","Anti Meteor Golem war"],["Vários compartimentos atrasam os Golems Meteóricos sob dano constante até o Centro de Vila.","Multiple compartments delay Meteor Golems under constant damage toward the Town Hall."],
["Farm híbrido — Elixir Negro protegido","Hybrid farm — Dark Elixir protected"],["Protege o Elixir Negro e dificulta o saque de Ouro e Elixir na Vila Principal.","Protects Dark Elixir and makes Gold and Elixir harder to loot in the Home Village."],
["Farm anti aéreo — depósitos no centro","Anti-air farm — storages in center"],["Depósitos ao redor do Centro de Vila e Defesas Aéreas cobrindo os recursos mais valiosos.","Storages around the Town Hall and Air Defenses covering the most valuable resources."],
["Guerra anti 2 estrelas — heróis nas entradas","Anti-2-star war — heroes at entrances"],["Rei e Duque de um lado, Rainha e Campeã do outro, protegendo Infernos, Disseminadores e X-Bestas.","King and Duke on one side, Queen and Champion on the other, protecting Infernos, Scattershots and X-Bows."],
["Anti 3 estrelas — zona morta em V","Anti-3-star — V dead zone"],["Zonas mortas em V desviam as tropas da Torre Vingativa para as construções externas.","V-shaped dead zones divert troops from the Revenge Tower to outer buildings."],
["Farm anti tudo — recursos protegidos","Anti-everything farm — resources protected"],["Defesa de farm para proteger Ouro e Elixir e dificultar as 3 estrelas na Vila Principal.","Farm defense to protect Gold and Elixir and make 3 stars harder in the Home Village."],
["Depósitos de Ouro e Elixir mais protegidos no centro, contra saque rápido de Goblin Ardiloso.","Gold and Elixir storages better protected in the center, against fast Sneaky Goblin looting."],
["Guerra — Torres Espinhosas e Santuário","War — Spiky Towers and Sanctuary"],["Torres Espinhosas nas laterais e Santuário dos Guardiões no centro empurrando as tropas das defesas principais.","Spiky Towers on the sides and Guardian Sanctuary in the center pushing troops away from main defenses."],
["Guerra anti Ciclope — Torres Pirotécnicas","Anti Cyclops war — Pyrotechnic Towers"],["Zona vazia ao redor do Centro de Vila faz os Ciclopes contornarem, sob fogo das Torres Pirotécnicas com Fúria.","Empty zone around the Town Hall makes Cyclops go around, under fire from Rage-boosted Pyrotechnic Towers."],
["Primeiro passo","First step"],["Abra o aplicativo pela primeira vez.","Open the app for the first time."],["Constância","Consistency"],
["Pegando o ritmo","Getting the rhythm"],["Entre 3 dias seguidos.","Visit 3 days in a row."],["dias seguidos","days in a row"],
["Semana firme","Solid week"],["Entre 7 dias seguidos, sem falhar um.","Visit 7 days in a row, without missing one."],
["Quinzena de guerra","War fortnight"],["Entre 15 dias seguidos.","Visit 15 days in a row."],
["Mês de ferro","Iron month"],["Entre 30 dias seguidos.","Visit 30 days in a row."],
["Lenda dos 60 dias","60-day legend"],["60 dias seguidos sem perder um único dia de entrar.","60 days in a row without missing a single visit."],
["Veterano da vila","Village veteran"],["Some 30 dias de visita no total.","Reach 30 total visit days."],["dias no total","total days"],
["Cem dias de vila","100 village days"],["Some 100 dias de visita no total.","Reach 100 total visit days."],
["Olho na vila","Eye on the village"],["Faça sua primeira varredura com o JSON do jogo.","Run your first scan with the game JSON."],["vila varrida","village scanned"],
["Fiscal de vilas","Village inspector"],["Varra 3 vilas diferentes.","Scan 3 different villages."],["vilas varridas","villages scanned"],
["Guardado no cofre","Stored in the vault"],["Salve uma varredura para reabrir depois.","Save a scan to reopen later."],["varredura salva","saved scan"],
["Arquivo da vila","Village archive"],["Tenha 5 varreduras salvas.","Have 5 saved scans."],["varreduras salvas","saved scans"],
["Meio caminho andado","Halfway there"],["Varra uma vila com pelo menos 50% do caminho até maximizar.","Scan a village at least 50% of the way to max."],["% até maximizar","% to max"],
["Quase lá","Almost there"],["Varra uma vila com pelo menos 90% do caminho até maximizar.","Scan a village at least 90% of the way to max."],
["Maximizado!","Maxed!"],["Varra uma vila 100% maximizada no Centro de Vila dela.","Scan a village 100% maxed at its Town Hall."],
["Topo do jogo","Top of the game"],["Varra uma vila de Centro de Vila 19.","Scan a Town Hall 19 village."],["CV varrido","TH scanned"],
["Só testando","Just testing"],["Teste a vila de exemplo.","Try the sample village."],["teste","test"],
["Base nova","New base"],["Copie ou abra seu primeiro layout pronto.","Copy or open your first ready-made layout."],["layout copiado","layout copied"],
["Colecionador de bases","Base collector"],["Copie 5 layouts diferentes da galeria.","Copy 5 different layouts from the gallery."],["layouts copiados","layouts copied"],
["Mestre dos layouts","Layout master"],["Copie 15 layouts diferentes da galeria.","Copy 15 different layouts from the gallery."],
["De CV em CV","TH to TH"],["Copie layouts de todos os CVs da galeria, do 13 ao 19.","Copy layouts from every TH in the gallery, 13 to 19."],["CVs diferentes","different THs"],
["Guerra e farm","War and farm"],["Copie um layout de guerra e um de farm.","Copy one war layout and one farm layout."],["tipos de layout","layout types"],
["Aperta o play","Press play"],["Assista a um vídeo do canal aqui no aplicativo.","Watch a channel video here in the app."],["vídeo","video"],["Vídeos","Videos"],
["Maratona do canal","Channel marathon"],["Assista a 6 vídeos diferentes do aplicativo.","Watch 6 different app videos."],["vídeos","videos"],
["Cinema da Vila","Village cinema"],["Assista a todos os 12 vídeos do aplicativo.","Watch all 12 app videos."],
["Elenco completo","Full cast"],["Conheça os 6 heróis na aba Heróis.","Meet the 6 heroes in the Heroes tab."],["heróis","heroes"],["Heróis e skins","Heroes and skins"],
["Vitrine aberta","Showcase open"],["Abra a prévia grande de uma skin.","Open a skin's large preview."],["skin vista","skin viewed"],
["Guarda-roupa cheio","Full wardrobe"],["Veja 10 skins diferentes em tamanho grande.","View 10 different skins full-size."],["skins vistas","skins viewed"],
["Olho de ouro","Golden eye"],["Veja 25 skins diferentes em tamanho grande.","View 25 different skins full-size."],
["Pontual","On time"],["Programe seu primeiro alarme discreto.","Set your first discreet alarm."],["alarme","alarm"],["Alarmes e companhia","Alarms and more"],
["Relógio da vila","Village clock"],["Programe 5 alarmes diferentes.","Set 5 different alarms."],["alarmes","alarms"],
["De olho no dia 15","Eye on the 15th"],["Programe um alarme para uma skin voltando.","Set an alarm for a returning skin."],["alarme de skin","skin alarm"],
["Amigo novo","New friend"],["Confira a tag de um amigo para visitar a vila dele.","Check a friend's tag to visit their village."],["tag conferida","tag checked"],
["Estrategista","Strategist"],["Use a calculadora de guerra contra um CV inimigo.","Use the war calculator against an enemy TH."],["cálculo de guerra","war calculation"],
["Explorador","Explorer"],["Visite todas as abas do aplicativo.","Visit every app tab."],["abas visitadas","tabs visited"],
["Direto da fonte","Straight from the source"],["Abra um link oficial da Supercell pelo aplicativo.","Open an official Supercell link through the app."],["link oficial","official link"],
["Coruja da vila","Village owl"],["Abra o aplicativo de madrugada, entre 23h e 5h.","Open the app late at night, between 11pm and 5am."],["madrugada","late night"],
["Coração da Vila","Heart of the Village"],["Sua vila entra para a lista de apoiadores que ajudam o canal e o site a crescer.","Your village joins the supporters list helping the channel and site grow."],["vila apoiadora","supporting village"],["Mural e apoio","Wall and support"],
["Vila em destaque","Featured village"],["Sua vila ganha um review e entra no Mural Central.","Your village gets a review and joins the Central Wall."],["review","review"],
["Platina da Vila","Village Platinum"],["Desbloqueie todos os outros troféus. Fechar tudo!","Unlock every other trophy. Complete it all!"],
["Quero apoiar a Varredura da Vila — Clash of Clans","I want to support Village Scan — Clash of Clans"],
["Olá! Apoiei a Varredura da Vila — Clash of Clans. Nome da minha vila: ","Hello! I supported Village Scan — Clash of Clans. My village name: "],
["Pedido de review da minha vila","Review request for my village"],
["Alarme da Varredura da Vila — Clash of Clans (BR VIRTUAL 10) — material de fã.","Village Scan — Clash of Clans alarm (BR VIRTUAL 10) — fan material."],
["Marca oficial BR VIRTUAL 10 no jogo: guardião azul de pedra, barba vermelha e tronco gigante","Official BR VIRTUAL 10 in-game mark: blue stone guardian, red beard and giant trunk"],
["Abas do aplicativo","App tabs"],["Idioma","Language"],
];
const EN_SORTED=[...EN_TEXT].sort((a,b)=>b[0].length-a[0].length);
function translateText(s){
  if(LANG!=='en'||!s)return s;
  let out=String(s);
  for(const [pt,en] of EN_SORTED){
    if(!out.includes(pt))continue;
    const escRe=pt.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
    out=out.replace(new RegExp('(?<![\\p{L}\\p{N}])'+escRe+'(?![\\p{L}\\p{N}])','gu'),en);
  }
  out=out.replace(/\bCV(\d)/g,'TH$1').replace(/\bCV\b/g,'TH');
  out=out.replace(/chega no TH/g,'arrives at TH').replace(/\bno TH(\d)/g,'at TH$1')
    .replace(/do caminho até maximizar o TH/g,'of the way to maxing TH')
    .replace(/(?<![\p{L}])só(?![\p{L}])/gu,'only')
    .replace(/Vila Principal/g,'Home Village').replace(/(?<![\p{L}])vila(?![\p{L}])/gu,'village');
  return out;
}
function translateDOM(root){
  if(LANG!=='en')return;
  const scope=root||document.body;if(!scope)return;
  const walker=document.createTreeWalker(scope,NodeFilter.SHOW_TEXT);
  const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
  nodes.forEach(n=>{if(n.parentElement&&!['SCRIPT','STYLE','TEXTAREA'].includes(n.parentElement.tagName))n.nodeValue=translateText(n.nodeValue)});
  scope.querySelectorAll&&scope.querySelectorAll('[placeholder],[aria-label],[title],[alt]').forEach(el=>{
    ['placeholder','aria-label','title','alt'].forEach(a=>{if(el.hasAttribute(a))el.setAttribute(a,translateText(el.getAttribute(a)))});
  });
}
function applyLang(){
  document.documentElement.lang=LANG==='en'?'en':'pt-BR';
  document.querySelectorAll('[data-lang]').forEach(b=>{
    const on=b.dataset.lang===LANG;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));
  });
  if(LANG==='en'){
    document.title='Village Scan — Clash of Clans (fan) — BR VIRTUAL 10';
    const meta=document.querySelector('meta[name="description"]');
    if(meta)meta.content='Village Scan — Clash of Clans — unofficial fan material. How many days to max your Town Hall, TH1 to TH19. 100% free, by BR VIRTUAL 10.';
    translateDOM(document.body);
  }
}
document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>{
  if(b.dataset.lang===LANG)return;store.set('lang',b.dataset.lang);location.reload();
}));
/* ---------- orientação da tela: Vertical / Horizontal (v35) ----------
   No iPhone o Safari não gira a página por botão: o modo Horizontal aplica
   o layout largo na hora e pede para virar o celular. Onde o navegador
   permite travar a orientação (tela cheia no Android), tenta travar. */
function applyOrient(mode,fromClick){
  const horiz=mode==='horizontal';
  document.documentElement.classList.toggle('orient-horizontal',horiz);
  document.documentElement.classList.toggle('orient-vertical',!horiz);
  document.querySelectorAll('[data-orient]').forEach(b=>{
    const on=b.dataset.orient===mode;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false');
  });
  const hint=document.getElementById('orientHint');
  const portrait=window.matchMedia('(orientation: portrait)').matches;
  if(hint){
    if(horiz&&portrait){hint.hidden=false;hint.textContent=LANG==='en'?'Wide layout on. Turn your phone sideways for the full horizontal screen.':'Layout largo ligado. Vire o celular de lado para a tela horizontal completa.'}
    else if(!horiz&&!portrait){hint.hidden=false;hint.textContent=LANG==='en'?'Vertical layout on. Turn your phone upright for the full vertical screen.':'Layout vertical ligado. Vire o celular em pé para a tela vertical completa.'}
    else hint.hidden=true;
  }
  if(fromClick){
    store.set('orient',mode);
    try{
      if(screen.orientation&&screen.orientation.lock)screen.orientation.lock(horiz?'landscape':'portrait').catch(()=>{});
    }catch(e){}
    toast(horiz?(LANG==='en'?'Horizontal screen':'Tela horizontal'):(LANG==='en'?'Vertical screen':'Tela vertical'));
  }
}
document.querySelectorAll('[data-orient]').forEach(b=>b.addEventListener('click',()=>applyOrient(b.dataset.orient,true)));
window.addEventListener('orientationchange',()=>setTimeout(()=>applyOrient(store.get('orient','vertical'),false),80));
window.addEventListener('resize',()=>applyOrient(store.get('orient','vertical'),false));
applyOrient(store.get('orient','vertical'),false);
if(LANG==='en'){
  const nativeConfirm=window.confirm.bind(window);
  window.confirm=msg=>nativeConfirm(translateText(msg));
  new MutationObserver(muts=>{
    muts.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1)translateDOM(n);else if(n.nodeType===3)n.nodeValue=translateText(n.nodeValue)}));
  }).observe(document.body,{childList:true,subtree:true});
}

let D={layouts:[],skins:[],trophies:[],cat:null,game:null};
let tab='varredura';
function toast(msg){const t=$('#toast');t.textContent=translateText(msg);t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),3200)}
async function copyText(txt,okMsg){
  try{await navigator.clipboard.writeText(txt);toast(okMsg||'✅ Copiado!');return true}
  catch(e){
    const ta=document.createElement('textarea');ta.value=txt;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();
    let ok=false;try{ok=document.execCommand('copy')}catch(_){}
    ta.remove();toast(ok?(okMsg||'✅ Copiado!'):'Não consegui copiar automaticamente — copie manualmente: '+txt);return ok;
  }
}
/* ---------- troféus / métricas locais ---------- */
function metrics(){return store.get('metrics',{})}
function bump(key,val,mode){
  const m=metrics();const cur=m[key];
  if(mode==='set')m[key]=Math.max(Number(cur||0),Number(val||0));
  else if(mode==='addset'){const a=new Set(cur||[]);a.add(val);m[key]=[...a]}
  else m[key]=Number(cur||0)+Number(val||1);
  store.set('metrics',m);checkTrophies();return m;
}
function metricValue(metric){
  const m=metrics();
  if(metric==='visitDays')return (store.get('visitDays',[])).length;
  if(metric==='streakBest')return streak().best;
  if(metric==='unlockedCount')return store.get('unlocked',[]).filter(id=>id!=='platina-da-vila').length;
  const v=m[metric];return Array.isArray(v)?v.length:Number(v||0);
}
function streak(){
  const days=[...new Set(store.get('visitDays',[]))].sort();
  let best=0,run=0,prev=null;
  for(const d of days){const t=new Date(d+'T12:00:00');run=(prev&&t-prev===86400000)?run+1:1;best=Math.max(best,run);prev=t}
  const today=new Date().toISOString().slice(0,10);
  let cur=0;const set=new Set(days);let d=new Date(today+'T12:00:00');
  while(set.has(d.toISOString().slice(0,10))){cur++;d=new Date(d-86400000)}
  return{best,cur,days};
}
function sound(tier){
  if(store.get('soundOn',true)===false)return;
  const vol={baixo:.05,medio:.12,alto:.22}[store.get('soundVol','medio')]||.12;
  try{
    const ctx=sound.ctx||(sound.ctx=new(window.AudioContext||window.webkitAudioContext)());
    const notes={bronze:[523,659],prata:[523,659,784],ouro:[523,659,784,1047],platina:[523,659,784,1047,1319,1568]}[tier]||[523];
    notes.forEach((f,i)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=f;o.type='triangle';g.gain.setValueAtTime(vol,ctx.currentTime+i*.13);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+i*.13+.35);o.connect(g).connect(ctx.destination);o.start(ctx.currentTime+i*.13);o.stop(ctx.currentTime+i*.13+.4)});
  }catch(e){}
}
function checkTrophies(){
  if(!D.trophies.length)return;
  const unlocked=new Set(store.get('unlocked',[]));let changed=false;
  for(const t of D.trophies){
    if(!unlocked.has(t.id)&&metricValue(t.metric)>=t.target){unlocked.add(t.id);changed=true;sound(t.tier);toast('🏆 Troféu desbloqueado: '+t.name)}
  }
  if(changed)store.set('unlocked',[...unlocked]);
}
function registerVisit(){
  const today=new Date().toISOString().slice(0,10);const days=store.get('visitDays',[]);
  if(!days.includes(today)){days.push(today);store.set('visitDays',days)}
  const h=new Date().getHours();if(h>=23||h<5)bump('night',1,'set');
}
/* ---------- alarmes ---------- */
function alarms(){return store.get('alarms',[])}
function saveAlarm(a){
  const list=alarms();if(list.length>=60){toast('Limite de 60 alarmes atingido. Apague um para criar outro.');return false}
  list.push(a);store.set('alarms',list);bump('alarms');if(a.kind==='skin')bump('skinAlarms');return true;
}
function icsFor(a){
  const dt=new Date(a.when);const f=d=>d.toISOString().replace(/[-:]/g,'').split('.')[0]+'Z';
  const rule=a.repeat==='daily'?'RRULE:FREQ=DAILY':a.repeat==='weekly'?'RRULE:FREQ=WEEKLY':a.repeat==='monthly'?'RRULE:FREQ=MONTHLY':'';
  const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//BR VIRTUAL 10//Varredura da Vila Clash of Clans//PT','BEGIN:VEVENT','UID:'+a.id+'@varreduradavila','DTSTAMP:'+f(new Date()),'DTSTART:'+f(dt),'SUMMARY:⏰ '+translateText(a.title),rule,'DESCRIPTION:'+translateText('Alarme da Varredura da Vila — Clash of Clans (BR VIRTUAL 10) — material de fã.'),'END:VEVENT','END:VCALENDAR'].filter(Boolean).join('\r\n');
  const url=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));
  const link=document.createElement('a');link.href=url;link.download='alarme-varredura.ics';link.click();setTimeout(()=>URL.revokeObjectURL(url),4000);
}
function alarmFormHTML(kind,title,when){
  const kinds=(D.cat?.alarms?.kinds||[{key:'outro',label:'Outro'}]);
  return `<form class="alarm-form" data-kind="${esc(kind||'outro')}">
    <label>Título<input name="title" required value="${esc(title||'')}" placeholder="Ex.: Construtor liberando"></label>
    <label>Tipo<select name="kind">${kinds.map(k=>`<option value="${k.key}"${k.key===kind?' selected':''}>${k.icon||''} ${esc(k.label)}</option>`).join('')}</select></label>
    <label>Quando<input name="when" type="datetime-local" required value="${esc(when||'')}"></label>
    <label>Avisar<select name="before"><option value="0">Na hora</option><option value="15">15 min antes</option><option value="60">1 hora antes</option><option value="180">3 horas antes</option><option value="1440">1 dia antes</option></select></label>
    <label>Repetir<select name="repeat">${(D.cat?.alarms?.repeats||[{key:'none',label:'Só uma vez'}]).map(r=>`<option value="${r.key}">${esc(r.label)}</option>`).join('')}</select></label>
    <button class="btn" type="submit">⏰ Programar alarme</button>
  </form>`;
}
function bindAlarmForms(root){
  root.querySelectorAll('.alarm-form').forEach(form=>{
    form.addEventListener('submit',e=>{
      e.preventDefault();const fd=new FormData(form);
      const a={id:Date.now().toString(36),title:String(fd.get('title')).trim(),kind:String(fd.get('kind')),when:new Date(String(fd.get('when'))).getTime()-Number(fd.get('before')||0)*60000,repeat:String(fd.get('repeat'))};
      if(!a.title||!a.when)return;
      if(saveAlarm(a)){toast('⏰ Alarme programado neste aparelho!');if(confirm('Baixar também o arquivo de calendário (.ics) para avisar com o app fechado?'))icsFor(a);render()}
    });
  });
}
function checkAlarms(){
  const now=Date.now();let list=alarms();let changed=false;
  for(const a of list){
    if(!a.fired&&a.when<=now){
      a.fired=true;changed=true;toast('⏰ '+a.title);
      if('Notification' in window&&Notification.permission==='granted'&&store.get('cookies',null)==='accept'){try{new Notification(translateText('Varredura da Vila — Clash of Clans'),{body:a.title})}catch(e){}}
      sound('prata');
    }
  }
  if(changed)store.set('alarms',list);
}
/* ---------- varredura ---------- */
const RES=['gold','elixir','dark','gems'];
function scanVillage(v){
  const items=D.game.items;const byId={};items.forEach(i=>byId[i.id]=i);
  const thEntry=(v.buildings||[]).find(b=>b.data===1000001);
  const th=thEntry?thEntry.lvl:1;
  let builders=0;(v.buildings||[]).forEach(b=>{if(b.data===1000015||b.data===1000064)builders+=(b.cnt||1)});
  builders=Math.min(6,Math.max(1,builders||5));
  const rows=[];const queues={builder:0,lab:0,pet:0,hero:0,equip:0};
  const queueStats={builder:{items:0,done:0,total:0},lab:{items:0,done:0,total:0},pet:{items:0,done:0,total:0},hero:{items:0,done:0,total:0}};
  const costs={};let doneLevels=0,totalLevels=0;const evolving=[];
  const labEntry=(v.buildings||[]).find(b=>b.data===1000007);
  const labLvl=labEntry?labEntry.lvl:0;
  const labMax=th>=3?Math.min(17,th-2):0;
  const labItem=byId[1000007];
  let labUpgradeSec=0;
  if(labItem)for(let l=labLvl;l<labMax;l++)labUpgradeSec+=(labItem.levels[l]||[])[2]||0;
  if(labEntry&&labEntry.timer)labUpgradeSec=Math.max(0,labUpgradeSec-((labItem.levels[labLvl]||[])[2]||0))+labEntry.timer;
  const blacksmithItem=byId[1000070];
  const blacksmithMax=blacksmithItem?blacksmithItem.levels.reduce((m,l,idx)=>l[3]<=th?idx+1:m,0):0;
  const squadBarracksLvl=((v.buildings||[]).find(b=>b.data===1000106)||{}).lvl||0;
  const fields=[...new Set(items.map(i=>i.field))];
  for(const field of fields){
    const entries=v[field]||[];
    const have={};
    entries.forEach(e=>{have[e.data]=have[e.data]||[];for(let n=0;n<(e.cnt||1);n++)have[e.data].push(e)});
    items.filter(i=>i.field===field).forEach(item=>{
      const ownedAll=have[item.id]||[];
      let want;
      if(Array.isArray(item.counts))want=item.counts[th-1]||0;
      else if(field==='equipment')want=(ownedAll.length&&blacksmithMax>0)?1:0;
      else if(item.squadIndex)want=(ownedAll.length||squadBarracksLvl>=item.squadIndex)?1:0;
      else want=((item.levels[0]||[])[3]||99)<=th?1:0;
      if(!want)return;
      const owned=ownedAll.slice(0,want);
      const maxLvl=field==='equipment'?item.levels.reduce((m,l,idx)=>l[3]<=blacksmithMax?idx+1:m,0):item.levels.reduce((m,l,idx)=>l[3]<=th?idx+1:m,0);
      if(!maxLvl)return;
      /* Muros no CV19: só 150 peças chegam ao nível 20 por enquanto; as
         outras 200 param no 19. Alvo peça a peça, muros mais altos primeiro. */
      const isWall=item.id===1000010;
      let targets=null;
      if(isWall&&th>=19&&maxLvl>=20){targets=[...Array(Math.min(150,want)).fill(20),...Array(Math.max(0,want-150)).fill(19)]}
      const ownedSorted=targets?[...owned].sort((a,b)=>(b.lvl||0)-(a.lvl||0)):owned;
      let remainSec=0,remainCost={};let minLvl=Infinity,doneHere=0;
      for(let n=0;n<want;n++){
        const e=ownedSorted[n];const lvl=e?e.lvl:0;minLvl=Math.min(minLvl,lvl);
        const target=targets?targets[n]:maxLvl;
        doneHere+=Math.min(lvl,target);doneLevels+=Math.min(lvl,target);totalLevels+=target;
        if(e&&e.timer){remainSec+=e.timer;const q0=field==='heroes'?'hero':field==='pets'?'pet':(item.queue||'builder');evolving.push({name:itemName(item),sec:e.timer,queue:q0,field,id:item.id,lvl:e.lvl})}
        for(let l=lvl+(e&&e.timer?1:0);l<target;l++){
          const row=item.levels[l];if(!row)break;
          if(field==='equipment'){remainSec+=0;['shiny','glowy','starry'].forEach((r,idx)=>{remainCost[r]=(remainCost[r]||0)+(row[idx]||0)})}
          else{remainSec+=row[2]||0;const r=RES[row[1]]||'gold';remainCost[r]=(remainCost[r]||0)+(row[0]||0)}
        }
      }
      Object.entries(remainCost).forEach(([r,c])=>costs[r]=(costs[r]||0)+c);
      const q=field==='heroes'?'hero':field==='pets'?'pet':(item.queue||'builder');
      queues[q]=(queues[q]||0)+remainSec;
      if(queueStats[q]){queueStats[q].items++;queueStats[q].done+=doneHere;queueStats[q].total+=targets?targets.reduce((a,b)=>a+b,0):maxLvl*want}
      rows.push({name:itemName(item),cat:item.cat,queue:q,want,minLvl:minLvl===Infinity?0:minLvl,maxLvl,remainSec,remainCost});
    });
  }
  /* Resumo dos muros do CV atual, direto do JSON varrido (sem inventar):
     total do CV, já no nível máximo, quantos faltam e nível de cada um. */
  let walls=null;
  const wallItem=byId[1000010];
  if(wallItem&&Array.isArray(wallItem.counts)){
    const total=wallItem.counts[th-1]||0;
    const maxWallLvl=wallItem.levels.reduce((m,l,idx)=>l[3]<=th?idx+1:m,0);
    if(total>0&&maxWallLvl>0){
      const byLevel={};let placed=0;
      (v.buildings||[]).filter(b=>b.data===1000010).forEach(b=>{const c=b.cnt||1;byLevel[b.lvl]=(byLevel[b.lvl]||0)+c;placed+=c});
      const capTop=(th>=19&&maxWallLvl>=20)?150:total;
      const atTop=Math.min(byLevel[maxWallLvl]||0,capTop);
      let atTarget=atTop;
      if(capTop<total)atTarget+=Math.min(Math.max(0,(byLevel[maxWallLvl-1]||0)-Math.max(0,capTop-(byLevel[maxWallLvl]||0))),total-capTop);
      walls={total,placed,notPlaced:Math.max(0,total-placed),maxLvl:maxWallLvl,capTop,atMax:atTop,atTarget,missing:Math.max(0,total-atTarget),byLevel};
    }
  }
  const knownNames={1000001:'Centro de Vila',93000000:'Aprendiz de Construtor',93000001:'Assistente de Laboratório',93000002:'Prospector',103000008:'Torrefador (defesa artesanal)',103000009:'Bombas Aéreas (defesa artesanal)',103000010:'Lançador de Lava (defesa artesanal)',103000011:'Vela Quente (defesa artesanal)',103000012:'Caçador de Heróis (defesa artesanal)',103000013:'Catapulta de Bolo (defesa artesanal)'};
  const mainFields=['buildings','traps','units','siege_machines','spells','heroes','pets','equipment','guardians','helpers'];
  const unknown=[];
  mainFields.forEach(f=>{(v[f]||[]).forEach(e=>{if(!byId[e.data]&&e.data!==1000001)unknown.push({field:f,id:e.data,lvl:e.lvl||1,name:knownNames[e.data]||null})})});
  const builderNames={1000033:'Muro',1000034:'Salão do Construtor',1000035:'Coletor de Elixir',1000036:'Armazém de Elixir',1000037:'Mina de Ouro',1000038:'Armazém de Ouro',1000039:'Torre do Relógio',1000040:'Quartel do Construtor',1000041:'Canhão Duplo',1000042:'Acampamento',1000043:'Tesla Oculta',1000044:'Canhão',1000045:'Morteiro Múltiplo',1000046:'Laboratório Estelar',1000048:'Torre de Arqueiras',1000049:'Acampamento de Reforços',1000050:'Fogos de Artifício',1000051:'Posto de Guarda',1000052:'Mega Tesla',1000053:'Altar da Máquina de Batalha',1000054:'Bombas Aéreas',1000055:'Esmagador',1000056:'Torrefador',1000057:'Canhão Gigante',1000058:'Mina de Gemas',1000063:'Lançador de Lava',1000065:'Controle do B.O.B',1000078:'Posto Avançado do O.T.T.O',1000080:'Altar do Helicóptero de Batalha',1000081:'Besta',1000082:'Cabana de Cura',12000010:'Armadilha de Mola',12000011:'Armadilha de Empurrão',12000013:'Mina',12000014:'Mega Mina',4000031:'Bárbaro Enfurecido',4000032:'Arqueira Sorrateira',4000033:'Servo Beta',4000034:'Gigante Boxeador',4000035:'Bombardeiro',4000036:'P.E.K.K.A Poderosa',4000037:'Carrinho de Canhão',4000038:'Dirigível Esqueleto',4000041:'Dragão Bebê',4000042:'Bruxa da Noite',4000070:'Planador Corredor',4000106:'Mago de Fogo Elétrico',28000003:'Máquina de Batalha',28000005:'Helicóptero de Batalha'};
  const builderFields=['buildings2','traps2','units2','heroes2'];
  let builderRecords=0;const builderSeen={};
  builderFields.forEach(f=>{(v[f]||[]).forEach(e=>{builderRecords++;const n=builderNames[e.data];if(n)builderSeen[n]=Math.max(builderSeen[n]||0,e.lvl||1)})});
  const builderBase={records:builderRecords,items:Object.entries(builderSeen).map(([name,lvl])=>({name,lvl})).sort((a,b)=>a.name.localeCompare(b.name))};
  if(thEntry&&thEntry.timer)evolving.push({name:'Centro de Vila',sec:thEntry.timer,queue:'builder',field:'buildings',id:1000001,lvl:th});
  (v.helpers||[]).forEach(e=>{if(e.timer)evolving.push({name:knownNames[e.data]||'Ajudante',sec:e.timer,queue:'helper',field:'helpers',id:e.data,lvl:e.lvl})});
  builderFields.forEach(f=>{(v[f]||[]).forEach(e=>{if(e.timer)evolving.push({name:builderNames[e.data]||'Vila do Construtor',sec:e.timer,queue:f==='units2'?'starlab':'builderbase',field:f,id:e.data,lvl:e.lvl})})});
  const builderDays=(queues.builder+queues.hero)/86400/builders;
  const days=Math.max(builderDays,(queues.lab||0)/86400,(queues.pet||0)/86400);
  const pct=totalLevels?Math.round(doneLevels/totalLevels*1000)/10:0;
  return{th,builders,rows,queues,queueStats,walls,unknown,builderBase,lab:{lvl:labLvl,max:labMax,upgradeSec:labUpgradeSec,researchSec:queues.lab||0},costs,days,pct,evolving:evolving.sort((a,b)=>a.sec-b.sec),tag:v.tag||'',timestamp:v.timestamp||0};
}
function fmtDur(sec){
  if(!sec)return'—';const d=Math.floor(sec/86400),h=Math.floor(sec%86400/3600);
  if(d>0)return d+'d'+(h?' '+h+'h':'');if(h>0)return h+'h';return Math.max(1,Math.round(sec/60))+'min';
}
function fmtLongDur(sec){
  if(!sec)return'0 dias';
  const days=Math.ceil(sec/86400);
  if(days<60)return days+(days===1?' dia':' dias');
  const years=Math.floor(days/365),months=Math.floor((days-years*365)/30),rest=days-years*365-months*30;
  const parts=[];
  if(years)parts.push(years+(years===1?' ano':' anos'));
  if(months)parts.push(months+(months===1?' mês':' meses'));
  if(rest&&!years)parts.push(rest+(rest===1?' dia':' dias'));
  return '≈ '+parts.join(' e ');
}
function costText(c){
  const labels=LANG==='en'?{gold:'Gold',elixir:'Elixir',dark:'Dark Elixir',gems:'Gems',shiny:'Shiny Ore',glowy:'Glowy Ore',starry:'Starry Ore'}:D.game.constants.costLabel;
  return Object.entries(c).filter(([,v])=>v>0).map(([r,v])=>fmt(v)+' '+(labels[r]||r)).join(' · ')||'—';
}

/* ---------- v39: Minhas vilas, filas agora e avisos ---------- */
const QUEUE_META={builder:['🔨','Construtor'],lab:['🧪','Laboratório'],pet:['🐾','Casa dos Pets'],hero:['👑','Herói'],helper:['🧑‍🔧','Ajudante'],builderbase:['🏝️','Vila do Construtor'],starlab:['⭐','Laboratório Estelar']};
function snapshotBase(v,savedAt){const t=Number(v&&v.timestamp||0);const ts=t>1e12?t:t>1e9?t*1000:0;return ts||savedAt||Date.now()}
function queueEvents(r,base,tag){return (r.evolving||[]).map(e=>({...e,tag:tag||r.tag||'',finish:base+e.sec*1000,remain:Math.max(0,Math.round((base+e.sec*1000-Date.now())/1000))})).sort((a,b)=>a.finish-b.finish)}
function finishText(ev){return ev.remain>0?fmtDur(ev.remain)+' · '+new Date(ev.finish).toLocaleString(locale(),{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}):'já terminou — exporte de novo para atualizar'}
function queueSummary(r,base){
 const ev=queueEvents(r,base);const busy=ev.filter(e=>e.queue==='builder'||e.queue==='hero').length;
 const by=q=>ev.filter(e=>e.queue===q);
 return{ev,busy,free:Math.max(0,r.builders-busy),nextBuilder:ev.find(e=>e.queue==='builder'||e.queue==='hero'),lab:by('lab')[0],pet:by('pet')[0],hero:by('hero')[0],helper:by('helper')[0],builderbase:ev.find(e=>e.queue==='builderbase'||e.queue==='starlab')};
}
function eventsHTML(ev,limit){return ev.slice(0,limit||30).map(e=>`<p class="queue-row"><span>${(QUEUE_META[e.queue]||['⏳','Fila'])[0]} <strong>${esc(e.name)}</strong>${e.tag?' · '+esc(e.tag):''}<br><small>${esc((QUEUE_META[e.queue]||[])[1]||e.queue)} · ${esc(finishText(e))}</small></span><button class="btn ghost alarm-event" data-title="${esc(e.name+' pronto'+(e.tag?' · '+e.tag:''))}" data-when="${e.finish}" data-kind="${e.queue==='lab'||e.queue==='starlab'?'laboratorio':e.queue==='hero'?'heroi':'construtor'}">⏰ Avisar</button></p>`).join('')||'<p>Nenhuma fila ativa nesta foto. Exporte o JSON de novo depois de iniciar uma evolução.</p>'}
function filasAgoraHTML(r,base){
 const q=queueSummary(r,base);
 const line=(label,ev,empty)=>`<div class="item"><strong>${label}</strong><p>${ev?esc(ev.name)+'<br>'+esc(finishText(ev)):empty}</p></div>`;
 return `<div class="filas-card" id="filasAgora"><h3>⏱️ Filas agora</h3>
 <div class="big">${q.free}/${r.builders}</div><p><strong>construtores livres</strong> · ${q.busy} ocupado(s)${q.nextBuilder?'<br>Próximo a liberar: <strong>'+esc(q.nextBuilder.name)+'</strong> · '+esc(finishText(q.nextBuilder)):''}</p>
 <div class="grid2">${line('🧪 Laboratório',q.lab,'Nenhuma pesquisa ativa nesta foto.')}${line('🐾 Casa dos Pets',q.pet,r.th>=14?'Nenhum pet evoluindo nesta foto.':'Pets ainda não liberados neste CV.')}${line('👑 Heróis',q.hero,'Nenhum herói evoluindo nesta foto.')}${line('🧑‍🔧 Ajudantes',q.helper,'Nenhum ajudante com tempo nesta foto.')}${line('🏝️ Vila do Construtor',q.builderbase,'Nenhuma fila ativa na Vila do Construtor nesta foto.')}</div>
 <h4>Ordem de término</h4>${eventsHTML(q.ev,30)}
 <p><button class="btn alarm-all" data-tag="${esc(r.tag||'')}">🔔 Avisar de tudo</button> <button class="btn sec ics-all" data-tag="${esc(r.tag||'')}">📅 Calendário de tudo (.ics)</button></p>
 <p><small>Foto do JSON: se iniciar outra evolução no jogo, exporte e cole de novo. Ajudantes, poções e boosts podem não vir completos no export.</small></p></div>`;
}
function savedVillageRows(){
 const seen=new Map();
 for(const s of store.get('scans',[])){try{const v=JSON.parse(s.json);const tag=(v.tag||s.tag||'').toUpperCase();const key=tag||s.id;if(!seen.has(key))seen.set(key,{...s,v,tag,base:snapshotBase(v,s.savedAt)})}catch(e){}}
 return[...seen.values()].map(s=>{const r=scanVillage(s.v);return{...s,r,q:queueSummary(r,s.base)}}).sort((a,b)=>((a.q.ev[0]?.finish||Infinity)-(b.q.ev[0]?.finish||Infinity)));
}
function minhasVilasHTML(){
 const rows=savedVillageRows();if(!rows.length)return'';
 const all=rows.flatMap(s=>queueEvents(s.r,s.base,s.tag)).sort((a,b)=>a.finish-b.finish);
 return `<section class="card" id="minhasVilas"><h2>🏰 Minhas vilas</h2><p>Todas as contas salvas neste aparelho, em ordem do próximo término. Salvar a mesma tag atualiza a foto, sem duplicar.</p>
 ${rows.map(s=>`<div class="item village-card"><h3>CV${s.r.th}${s.tag?' · '+esc(s.tag):''} · ${s.r.pct}%</h3>
 <p><strong>${s.q.free}/${s.r.builders} construtores livres</strong> · ${s.q.busy} ocupado(s)${s.q.nextBuilder?'<br>Próximo construtor: '+esc(s.q.nextBuilder.name)+' · '+esc(finishText(s.q.nextBuilder)):''}
 <br>🧪 Lab: ${s.q.lab?esc(s.q.lab.name)+' · '+esc(finishText(s.q.lab)):'sem pesquisa ativa'}<br>🐾 Pets: ${s.q.pet?esc(s.q.pet.name)+' · '+esc(finishText(s.q.pet)):(s.r.th>=14?'sem pet evoluindo':'não liberados neste CV')}
 ${Date.now()-s.base>86400000?'<br><strong>⚠️ Foto antiga:</strong> exporte de novo para conferir os tempos.':''}</p>
 <p><button class="btn ghost reopen-scan" data-id="${s.id}">Reabrir</button> <button class="btn ghost alarm-village" data-id="${s.id}">🔔 Avisar de tudo</button> <button class="btn ghost ics-village" data-id="${s.id}">📅 Calendário</button> <button class="btn ghost delete-scan" data-id="${s.id}">Apagar</button></p></div>`).join('')}
 <h3>🗓️ Linha do tempo de todas as vilas</h3>
 <label>Filtrar fila<select id="queueFilter"><option value="all">Todas</option>${Object.entries(QUEUE_META).map(([k,m])=>`<option value="${k}">${m[0]} ${m[1]}</option>`).join('')}</select></label>
 <div id="queueTimeline">${eventsHTML(all,60)}</div>
 <p><button class="btn alarm-all-villages">🔔 Avisar de tudo</button> <button class="btn sec ics-all-villages">📅 Calendário de tudo (.ics)</button></p></section>`;
}
function addAlarms(events){
 let list=alarms(),added=0;const keys=new Set(list.map(a=>a.title+'|'+a.when));
 for(const e of events){if(e.finish<=Date.now())continue;const title=e.name+' pronto'+(e.tag?' · '+e.tag:'');const key=title+'|'+e.finish;if(keys.has(key)||list.length>=60)continue;list.push({id:Date.now().toString(36)+added,title,kind:e.queue==='lab'||e.queue==='starlab'?'laboratorio':e.queue==='hero'?'heroi':'construtor',when:e.finish,repeat:'none'});keys.add(key);added++}
 store.set('alarms',list);if(added)bump('alarms',added);return added;
}
function icsMany(events){
 const f=d=>d.toISOString().replace(/[-:]/g,'').split('.')[0]+'Z';const now=f(new Date());
 const body=events.filter(e=>e.finish>Date.now()).map((e,i)=>['BEGIN:VEVENT','UID:varredura-'+e.finish+'-'+i+'@varreduradavila','DTSTAMP:'+now,'DTSTART:'+f(new Date(e.finish)),'SUMMARY:⏰ '+e.name+' pronto'+(e.tag?' · '+e.tag:''),'DESCRIPTION:Alarme da Varredura da Vila — Clash of Clans (BR VIRTUAL 10) — material de fã.','END:VEVENT'].join('\r\n')).join('\r\n');
 if(!body){toast('Nenhum término futuro para o calendário.');return}
 const url=URL.createObjectURL(new Blob([['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//BR VIRTUAL 10//Varredura da Vila Clash of Clans//PT',body,'END:VCALENDAR'].join('\r\n')],{type:'text/calendar'}));
 const a=document.createElement('a');a.href=url;a.download='varredura-filas.ics';a.click();setTimeout(()=>URL.revokeObjectURL(url),4000);
}
function bindQueueButtons(root,getEvents){
 root.querySelectorAll('.alarm-event').forEach(b=>b.onclick=()=>{const n=addAlarms([{name:b.dataset.title.replace(/ pronto.*$/,''),tag:'',queue:b.dataset.kind==='laboratorio'?'lab':b.dataset.kind==='heroi'?'hero':'builder',finish:Number(b.dataset.when)}]);toast(n?'⏰ Alarme programado neste aparelho!':'Esse alarme já existe ou o tempo já passou.')});
 const all=root.querySelector('.alarm-all');if(all)all.onclick=()=>toast(addAlarms(getEvents())+' alarme(s) programado(s) neste aparelho!');
 const ics=root.querySelector('.ics-all');if(ics)ics.onclick=()=>icsMany(getEvents());
}

let lastScan=null,lastVillage=null;
function renderScanResult(v,isDemo){
  const r=scanVillage(v);lastScan=r;lastVillage=v;
  bump('scans');bump('scanProgress',Math.floor(r.pct),'set');bump('maxTh',r.th,'set');if(isDemo)bump('demo',1,'set');
  const date=new Date(Date.now()+r.days*86400000).toLocaleDateString(locale());
  const cats={};r.rows.forEach(row=>{(cats[row.cat]=cats[row.cat]||[]).push(row)});
  const catLabels=LANG==='en'?{construcoes:'Buildings and defenses',muros:'Walls',armadilhas:'Traps',herois:'Heroes',guardioes:'Guardians',laboratorio:'Laboratory (troops, spells and siege)',pets:'Pets',equipamentos:'Hero equipment'}:D.game.constants.categoryLabel;
  const labDate=new Date(Date.now()+r.lab.researchSec*1000).toLocaleDateString(locale());
  const q=(label,sec,div,key,extra)=>{
    const st=r.queueStats[key]||{items:0,done:0,total:0};
    const detail=extra||(st.total?`${st.done} de ${st.total} níveis no CV${r.th}`:'ainda não desbloqueado neste CV');
    return `<div class="item"><strong>${label}</strong><div class="big">${sec>0?fmtLongDur(sec/(div||1)):(st.total?'Maximizado 🎉':'—')}</div><p>${sec>0?'fila de evolução · '+fmtDur(sec/(div||1)):'tudo maximizado aqui 🎉'}<br>${detail}</p></div>`;
  };
  const labDetail=r.lab.max?`Prédio nível ${r.lab.lvl} → máximo ${r.lab.max} no CV${r.th}${r.lab.upgradeSec>0?' · falta '+fmtDur(r.lab.upgradeSec)+' de construtor no prédio':' · prédio maximizado'}<br>Pesquisas de tropas, feitiços e cerco: ${r.queueStats.lab.done} de ${r.queueStats.lab.total} níveis${r.lab.researchSec>0?' · pronto ~'+labDate:''}`:'Laboratório desbloqueia no CV3';
  return `<section class="card" id="scanResult">
    <h2>🔍 Sua vila: CV${r.th}${r.tag?' · '+esc(r.tag):''}</h2>
    <div class="big">${r.pct}%</div><p>do caminho até fechar o CV${r.th} — só o seu CV atual, nada de CV acima</p>
    <div class="progress"><i style="width:${Math.min(100,r.pct)}%"></i></div>
    <p><strong>${r.days<1?fmtDur(r.days*86400):fmtLongDur(r.days*86400)+' ('+Math.ceil(r.days)+' dias)'}</strong> para maximizar (estimativa com filas sempre ocupadas) — data estimada: <strong>${date}</strong>.</p>
    <label>Construtores trabalhando<select id="buildersSel">${[1,2,3,4,5,6].map(n=>`<option${n===r.builders?' selected':''}>${n}</option>`).join('')}</select></label>
    ${filasAgoraHTML(r,snapshotBase(v))}
    <div class="grid2">${q('🔨 Construtores ('+r.builders+')',r.queues.builder,r.builders,'builder')}${q('🧪 Laboratório',r.queues.lab,1,'lab',labDetail)}${q('🐾 Casa dos Pets',r.queues.pet,1,'pet')}${q('👑 Heróis',r.queues.hero,r.builders,'hero')}</div>
    <p>🧪 <strong>Laboratório no CV${r.th}:</strong> nível máximo do prédio é <strong>${r.lab.max||'—'}</strong> (você está no ${r.lab.lvl}). Tempo de pesquisas até maximizar tropas, feitiços e máquinas de cerco neste CV: <strong>${r.lab.researchSec>0?fmtLongDur(r.lab.researchSec)+' ('+Math.ceil(r.lab.researchSec/86400)+' dias), pronto ~'+labDate:'já está maximizado 🎉'}</strong>, com o laboratório sempre pesquisando e sem itens mágicos.</p>
    <h3>💰 Gasto total para fechar o CV${r.th}</h3><p>Só itens e níveis liberados no CV${r.th}. Nada de CV acima entra nesta conta.</p><p>${esc(costText(r.costs))}</p>
    ${r.walls?`<div class="muros-card" id="murosCard">
      <h3>🧱 ${LANG==='en'?'Walls TH'+r.th+': level '+r.walls.maxLvl:'Muros CV'+r.th+': nível '+r.walls.maxLvl}</h3>
      <div class="muros-faltam">${fmt(r.walls.missing)}</div>
      <p><strong>${r.walls.missing===1?(LANG==='en'?'wall still missing':'muro ainda falta'):(LANG==='en'?'walls still missing':'muros ainda faltam')}</strong> ${LANG==='en'?'to max your walls at TH'+r.th+'. Max wall level at TH'+r.th+' is level '+r.walls.maxLvl:'para fechar os muros do CV'+r.th+'. Nível máximo dos muros no CV'+r.th+' é o nível '+r.walls.maxLvl}${r.walls.capTop<r.walls.total?(LANG==='en'?', and only '+fmt(r.walls.capTop)+' walls can reach it for now; the rest stop at level '+(r.walls.maxLvl-1):', e só '+fmt(r.walls.capTop)+' muros chegam nele por enquanto; o resto para no nível '+(r.walls.maxLvl-1)):''}.</p>
      <p>${LANG==='en'?'You are TH'+r.th+'. Total walls at TH'+r.th+': <strong>'+fmt(r.walls.total)+'</strong> · already at wall level '+r.walls.maxLvl+': <strong>'+fmt(r.walls.atMax)+'</strong>'+(r.walls.capTop<r.walls.total?' · already done for this TH: <strong>'+fmt(r.walls.atTarget)+'</strong>':''):'Você é CV'+r.th+'. Total de muros do CV'+r.th+': <strong>'+fmt(r.walls.total)+'</strong> · já no nível '+r.walls.maxLvl+' de muro: <strong>'+fmt(r.walls.atMax)+'</strong>'+(r.walls.capTop<r.walls.total?' · já fechados para este CV: <strong>'+fmt(r.walls.atTarget)+'</strong>':'')}${r.walls.notPlaced?' · '+(LANG==='en'?'not placed yet: ':'ainda não colocados: ')+'<strong>'+fmt(r.walls.notPlaced)+'</strong>':''}</p>
      <div class="muros-niveis">${Object.keys(r.walls.byLevel).map(Number).sort((a,b)=>b-a).map(l=>`<span${l>=r.walls.maxLvl?' class="max"':''}>${LANG==='en'?'Level':'Nível'} ${l}: ${fmt(r.walls.byLevel[l])}</span>`).join('')}${r.walls.notPlaced?`<span>${LANG==='en'?'Not placed':'Não colocados'}: ${fmt(r.walls.notPlaced)}</span>`:''}</div>
    </div>`:''}
    ${r.evolving.length?`<h3>⏳ Evoluindo agora</h3>${r.evolving.map(e=>`<p><strong>${esc(e.name)}</strong> — pronto em ${fmtDur(e.sec)} <button class="btn ghost alarm-one" data-title="${esc(e.name)} pronto" data-sec="${e.sec}">⏰ Alarmar</button></p>`).join('')}`:''}
    <button class="btn" id="saveScan">💾 Salvar esta varredura</button>
    ${Object.entries(cats).map(([cat,rows])=>`<h3>${esc(catLabels[cat]||cat)}</h3><table><tr><th>Item</th><th>Nível</th><th>Falta</th><th>Custo</th></tr>${rows.map(row=>`<tr><td>${esc(row.name)}${row.want>1?' ×'+row.want:''}</td><td>${row.minLvl} → ${row.maxLvl}</td><td>${fmtDur(row.remainSec)}</td><td>${esc(costText(row.remainCost))}</td></tr>`).join('')}</table>`).join('')}
    <h3>Fora da conta</h3>
    ${r.builderBase.records?`<p>A Vila do Construtor veio no JSON (${r.builderBase.records} registros detectados${r.builderBase.items.length?': '+r.builderBase.items.map(i=>esc(i.name)+' nível '+i.lvl).join(', '):''}), mas esta varredura calcula só a Vila Principal — nada dela entra no gasto do CV${r.th}.</p>`:''}
  </section>`;
}
function bindScanResult(root){
  const sel=root.querySelector('#buildersSel');
  if(sel)sel.addEventListener('change',()=>{
    const r=lastScan;if(!r)return;r.builders=Number(sel.value);
    const days=Math.max((r.queues.builder+r.queues.hero)/86400/r.builders,(r.queues.lab||0)/86400,(r.queues.pet||0)/86400);
    toast('Com '+r.builders+' construtores: '+fmtLongDur(days*86400)+' para maximizar');
  });
  bindQueueButtons(root,()=>queueEvents(lastScan,snapshotBase(lastVillage)));
  root.querySelectorAll('.alarm-one').forEach(b=>b.addEventListener('click',()=>{
    const when=Date.now()+Number(b.dataset.sec)*1000;
    if(saveAlarm({id:Date.now().toString(36),title:b.dataset.title,kind:'construtor',when,repeat:'none'}))toast('⏰ Alarme programado neste aparelho!');
  }));
  const save=root.querySelector('#saveScan');
  if(save)save.addEventListener('click',()=>{
    const tag=(lastVillage.tag||'').toUpperCase();
    const scans=store.get('scans',[]).filter(s=>{if(!tag)return true;try{return (JSON.parse(s.json).tag||s.tag||'').toUpperCase()!==tag}catch(e){return true}});
    scans.unshift({id:Date.now().toString(36),savedAt:Date.now(),tag,date:new Date().toLocaleString(locale()),th:lastScan.th,pct:lastScan.pct,json:JSON.stringify(lastVillage)});
    store.set('scans',scans.slice(0,20));bump('savedScans',store.get('scans',[]).length,'set');toast('💾 Vila salva neste aparelho!');render();
  });
}
function videoCard(v,badge){
  return `<div class="item"><img src="${esc(v.imageUrl)}" alt="" loading="lazy" onerror="this.remove()">
    ${badge||v.badge?`<span class="badge">${esc(badge||v.badge)}</span>`:''}${v.duration?`<span class="badge blue">${esc(v.duration)}</span>`:''}
    <h3>${esc(v.title)}</h3>${v.blurb?`<p>${esc(v.blurb)}</p>`:''}
    <button class="btn play-video" data-id="${esc(v.youtubeId)}" data-title="${esc(v.title)}">▶ Assistir aqui</button>
    <a class="btn sec" href="${esc(v.url)}" target="_blank" rel="noopener">Abrir no YouTube</a>
    <div class="player"></div></div>`;
}
function bindVideos(root){
  root.querySelectorAll('.play-video').forEach(b=>b.addEventListener('click',()=>{
    bump('videos',b.dataset.id,'addset');
    const origin=encodeURIComponent(location.origin);
    b.parentElement.querySelector('.player').innerHTML=`<iframe class="video" src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(b.dataset.id)}?autoplay=1&playsinline=1&rel=0&origin=${origin}" title="${esc(b.dataset.title)}" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    b.remove();
  }));
}
/* ---------- abas ---------- */
const views={};
views.varredura=()=>{
  const scans=store.get('scans',[]);
  return `<section class="card"><h2>Varra sua vila em 4 passos</h2>
  <p>Sendo honesto: <strong>tag sozinha não varre</strong> — a Supercell não libera construções, muros e armadilhas pela tag (a API exige chave). A varredura usa o <strong>JSON exportado pelo próprio jogo</strong>, sem login e sem senha, e a análise acontece <strong>só no seu aparelho</strong>.</p>
  <ol><li>No jogo: <strong>Configurações</strong></li><li><strong>Mais configurações</strong></li><li><strong>Exportar dados</strong></li><li><strong>Copiar</strong> e colar aqui embaixo</li></ol>
  <textarea id="json" placeholder='Cole aqui o JSON da vila, ex.: {"buildings":[...]}' aria-label="JSON da vila"></textarea>
  <button class="btn" id="pasteScan">📋 Colar e varrer</button>
  <button class="btn ghost" id="clearScan" style="min-height:44px">🧹 Limpar</button>
  <button class="btn sec" id="doScan">🔍 Fazer varredura</button>
  <button class="btn ghost" id="demoScan">🧪 Testar com uma vila de exemplo</button>
  <div id="scanOut"></div></section>
  ${minhasVilasHTML()}
  <section class="card"><p class="kicker">achou um amigo novo?</p><h2>Veja a vila do seu amigo</h2>
  <p>Isto <strong>não é varredura</strong>: é só visitar o perfil oficial do amigo pela tag dele.</p>
  <input id="friendTag" placeholder="Tag do amigo, ex.: #2PP0GL9Q" aria-label="Tag do amigo">
  <button class="btn" id="friendGo">🤝 Conferir tag e visitar</button><p id="friendMsg"></p></section>
  <section class="card"><p class="kicker">direto do canal @Bartolomeu_Paulo</p><h2>Como atacar</h2>
  <div class="grid2">${D.cat.attackVideos.map(v=>videoCard(v,'CV'+v.townHall)).join('')}</div>
  <p><a href="https://www.youtube.com/@Bartolomeu_Paulo/search?query=Clash" target="_blank" rel="noopener">Buscar mais Clash no canal</a></p></section>
  <section class="card"><p class="kicker">antes de atacar, calcula</p><h2>🎯 Calculadora de guerra</h2>
  <label>Meu CV<select id="warMe">${[13,14,15,16,17,18,19].map(n=>`<option>${n}</option>`).join('')}</select></label>
  <label>CV inimigo<select id="warEnemy">${[13,14,15,16,17,18,19].map(n=>`<option${n===15?' selected':''}>${n}</option>`).join('')}</select></label>
  <button class="btn" id="warGo">Calcular</button><div id="warOut"></div></section>`;
};
function bindVarredura(root){
  const run=(txt,isDemo)=>{
    let v;try{v=JSON.parse(txt)}catch(e){toast('JSON inválido: confira se copiou do { inicial ao } final.');return}
    if(!v||typeof v!=='object'||!Array.isArray(v.buildings)){toast('Esse JSON não parece o da vila (faltou "buildings").');return}
    root.querySelector('#scanOut').innerHTML=renderScanResult(v,isDemo);
    bindScanResult(root);root.querySelector('#scanResult').scrollIntoView({behavior:'smooth'});
  };
  root.querySelector('#doScan').addEventListener('click',()=>run(root.querySelector('#json').value.trim(),false));
  root.querySelector('#clearScan').addEventListener('click',()=>{const box=root.querySelector('#json');box.value='';root.querySelector('#scanOut').innerHTML='';lastScan=null;lastVillage=null;box.focus();toast('🧹 Limpo! Cole o JSON da próxima vila.');});
  root.querySelector('#pasteScan').addEventListener('click',async()=>{
    try{const t=await navigator.clipboard.readText();root.querySelector('#json').value=t;run(t,false)}
    catch(e){toast('Não consegui ler a área de transferência — cole manualmente na caixa.')}
  });
  root.querySelector('#demoScan').addEventListener('click',()=>run(JSON.stringify(D.game.demoVillage),true));
  root.querySelectorAll('.reopen-scan').forEach(b=>b.addEventListener('click',()=>{
    const s=store.get('scans',[]).find(x=>x.id===b.dataset.id);if(s){root.querySelector('#json').value=s.json;run(s.json,false)}
  }));
  root.querySelectorAll('.delete-scan').forEach(b=>b.addEventListener('click',()=>{
    store.set('scans',store.get('scans',[]).filter(x=>x.id!==b.dataset.id));toast('Varredura apagada.');render(true);
  }));

  const rowsById={};savedVillageRows().forEach(s=>rowsById[s.id]=s);
  bindQueueButtons(root,()=>savedVillageRows().flatMap(s=>queueEvents(s.r,s.base,s.tag)));
  root.querySelectorAll('.alarm-village').forEach(b=>b.onclick=()=>{const s=rowsById[b.dataset.id];toast(addAlarms(queueEvents(s.r,s.base,s.tag))+' alarme(s) programado(s)!')});
  root.querySelectorAll('.ics-village').forEach(b=>b.onclick=()=>{const s=rowsById[b.dataset.id];icsMany(queueEvents(s.r,s.base,s.tag))});
  const av=root.querySelector('.alarm-all-villages');if(av)av.onclick=()=>toast(addAlarms(savedVillageRows().flatMap(s=>queueEvents(s.r,s.base,s.tag)))+' alarme(s) programado(s)!');
  const iv=root.querySelector('.ics-all-villages');if(iv)iv.onclick=()=>icsMany(savedVillageRows().flatMap(s=>queueEvents(s.r,s.base,s.tag)));
  const qf=root.querySelector('#queueFilter');if(qf)qf.onchange=()=>{const all=savedVillageRows().flatMap(s=>queueEvents(s.r,s.base,s.tag)).sort((a,b)=>a.finish-b.finish);root.querySelector('#queueTimeline').innerHTML=eventsHTML(qf.value==='all'?all:all.filter(e=>e.queue===qf.value),60);bindQueueButtons(root,()=>all)};
  root.querySelector('#friendGo').addEventListener('click',async()=>{
    const raw=root.querySelector('#friendTag').value.trim().toUpperCase().replace(/^#/,'');
    const msg=root.querySelector('#friendMsg');
    if(!/^[0289PYLQGRJCUV]{3,}$/.test(raw)){msg.textContent='Tag inválida: ela só usa 0 2 8 9 P Y L Q G R J C U V. Confira e tente de novo.';return}
    bump('friend');await copyText('#'+raw,'✅ Tag #'+raw+' copiada!');
    msg.innerHTML=`Tag válida: <strong>#${esc(raw)}</strong>. <a href="https://link.clashofclans.com/${LANG==='en'?'en':'pt'}?action=OpenPlayerProfile&tag=${encodeURIComponent(raw)}" target="_blank" rel="noopener">Abrir perfil oficial no jogo</a>`;
  });
  root.querySelector('#warGo').addEventListener('click',()=>{
    const me=Number(root.querySelector('#warMe').value),en=Number(root.querySelector('#warEnemy').value);
    bump('war');
    const verdict=me>en?'✅ Ataque favorável — seu CV está acima, vai pra cima!':me===en?'⚔️ Duelo de igual para igual — estratégia decide.':'🔥 Ataque de baixo para cima — difícil, mas 2 estrelas valem ouro.';
    const v=D.cat.attackVideos.find(x=>x.townHall===en);
    root.querySelector('#warOut').innerHTML=`<p><strong>CV${me} × CV${en}:</strong> ${verdict}</p>${v?videoCard(v,'Ataque contra CV'+en):''}`;
    bindVideos(root);
  });
  bindVideos(root);
}
views.trofeus=()=>{
  const unlocked=new Set(store.get('unlocked',[]));
  const pts=D.trophies.filter(t=>unlocked.has(t.id)).reduce((a,t)=>a+t.points,0);
  const th=D.cat.trophiesMeta.levelThresholds;let level=1;th.forEach((v,i)=>{if(pts>=v)level=i+1});
  const st=streak();
  const next=D.trophies.filter(t=>!unlocked.has(t.id)&&!t.hidden).slice(0,6);
  const profile=store.get('profile',{});
  return `<section class="card"><h2>🏆 Troféus da Vila</h2>
  <p>Bronze, prata, ouro e a platina de fechar tudo — com troféus ocultos no meio do caminho e um som próprio para cada nível. Seu progresso fica salvo <strong>neste aparelho</strong>.</p>
  <div class="big">Nível ${level} · ${pts} pts</div>
  <p><strong>${unlocked.size} de 40 troféus</strong> · sequência atual: <strong>${st.cur} dia(s)</strong> · recorde: ${st.best} dia(s)</p>
  <div class="progress"><i style="width:${unlocked.size/40*100}%"></i></div>
  <label>Som ao desbloquear<select id="soundOn"><option value="1"${store.get('soundOn',true)?' selected':''}>Ligado</option><option value="0"${!store.get('soundOn',true)?' selected':''}>Desligado</option></select></label>
  <label>Volume<select id="soundVol">${['baixo','medio','alto'].map(v=>`<option${store.get('soundVol','medio')===v?' selected':''}>${v}</option>`).join('')}</select></label>
  <p>No iPhone, o modo silencioso pode abafar o som.</p>
  ${next.length?`<h3>🎯 Próximos troféus</h3>${next.map(t=>`<p>${t.icon} <strong>${esc(t.name)}</strong> — ${esc(t.description)} (${metricValue(t.metric)}/${t.target} ${esc(t.unit)})</p>`).join('')}`:'<p>🏆 Tudo desbloqueado. Platina da Vila!</p>'}
  <div class="filters" id="trophyFilters">${[['todos','Todos'],['desbloqueados','Desbloqueados'],['faltam','Faltam'],['ocultos','Ocultos']].map(([k,l],i)=>`<button data-f="${k}" class="${i===0?'on':''}">${l}</button>`).join('')}</div>
  <div class="grid2" id="trophyGrid"></div></section>
  <section class="card"><h2>✅ Mural Central de reviews</h2>
  <p>Ainda nenhuma vila no mural — as reviews são registradas pelo dono depois do review feito. Quer a sua aqui? Peça o review na aba ❤️ Apoiar.</p>
  <h3>Sua vila no mural</h3>
  <form id="profileForm"><label>Nome da vila<input name="name" value="${esc(profile.name||'')}" placeholder="Nome da sua vila"></label>
  <label>Tag (opcional)<input name="tag" value="${esc(profile.tag||'')}" placeholder="#2PP0GL9Q"></label>
  <button class="btn" type="submit">Salvar neste aparelho</button></form>
  <p id="profileMsg">${profile.name?'✅ Salvo: '+esc(profile.name)+(profile.tag?' · '+esc(profile.tag):''):''}</p></section>`;
};
function bindTrofeus(root){
  const unlocked=new Set(store.get('unlocked',[]));
  const draw=f=>{
    const list=D.trophies.filter(t=>f==='todos'?true:f==='desbloqueados'?unlocked.has(t.id):f==='faltam'?!unlocked.has(t.id):t.hidden);
    root.querySelector('#trophyGrid').innerHTML=list.map(t=>{
      const has=unlocked.has(t.id);const hide=t.hidden&&!has;
      return `<div class="item trophy${has?'':' locked-t'}"><span class="badge ${t.tier==='ouro'||t.tier==='platina'?'gold':'blue'}">${esc(D.cat.trophiesMeta.tierLabels[t.tier])} · ${t.points} pts</span>
      <h3>${hide?'❓ Troféu oculto':t.icon+' '+esc(t.name)}</h3>
      <p>${hide?'Conquista rara — descubra jogando.':esc(t.description)}</p>
      <p>${has?'✅ Desbloqueado':metricValue(t.metric)+'/'+t.target+' '+esc(t.unit)} · ${esc(t.group)}</p></div>`;
    }).join('')||'<p>Nenhum troféu aqui ainda.</p>';
  };
  draw('todos');
  root.querySelectorAll('#trophyFilters button').forEach(b=>b.addEventListener('click',()=>{
    root.querySelectorAll('#trophyFilters button').forEach(x=>x.classList.remove('on'));b.classList.add('on');draw(b.dataset.f);
  }));
  root.querySelector('#soundOn').addEventListener('change',e=>{store.set('soundOn',e.target.value==='1');toast('Preferência de som salva.')});
  root.querySelector('#soundVol').addEventListener('change',e=>{store.set('soundVol',e.target.value);sound('ouro')});
  root.querySelector('#profileForm').addEventListener('submit',e=>{
    e.preventDefault();const fd=new FormData(e.target);
    const p={name:String(fd.get('name')).trim(),tag:String(fd.get('tag')).trim().toUpperCase()};
    store.set('profile',p);root.querySelector('#profileMsg').textContent='✅ Salvo neste aparelho: '+p.name+(p.tag?' · '+p.tag:'');
    toast('✅ Vila salva neste aparelho!');
  });
}
views.alarmes=()=>{
  const list=alarms().slice().sort((a,b)=>a.when-b.when);
  return `<section class="card"><h2>⏰ Alarmes da vila</h2>
  <p>Despertadores discretos guardados <strong>neste aparelho</strong> (máx. 60): construtor, laboratório, herói, guerra e skin voltando no dia 15. Com o app aberto eles tocam aqui; para avisar com o app fechado, baixe o arquivo de calendário (.ics). Sem promessa de push.</p>
  <button class="btn sec" id="notifBtn">🔔 Permitir notificações do navegador</button>
  ${alarmFormHTML('construtor','','')}
  <h3>Meus alarmes (${list.length})</h3>
  ${list.length?list.map(a=>`<p><strong>${esc(a.title)}</strong> — ${new Date(a.when).toLocaleString(locale())}${a.repeat!=='none'?' · repete':''}${a.fired?' · já tocou':''}
    <button class="btn ghost ics-one" data-id="${a.id}">📅 .ics</button>
    <button class="btn ghost del-alarm" data-id="${a.id}">Apagar</button></p>`).join(''):'<p>Nenhum alarme ainda. Programe o primeiro aí em cima e desbloqueie o troféu Pontual ⏰</p>'}
  <h3>🗓️ Próximos términos das vilas salvas</h3>${eventsHTML(savedVillageRows().flatMap(s=>queueEvents(s.r,s.base,s.tag)).sort((a,b)=>a.finish-b.finish),30)}<p><button class="btn alarm-all">🔔 Avisar de tudo</button> <button class="btn sec ics-all">📅 Calendário de tudo (.ics)</button></p></section>`;
};
function bindAlarmes(root){
  bindAlarmForms(root);bindQueueButtons(root,()=>savedVillageRows().flatMap(s=>queueEvents(s.r,s.base,s.tag)));
  root.querySelector('#notifBtn').addEventListener('click',async()=>{
    if(!('Notification' in window)){toast('Este navegador não suporta notificações.');return}
    const p=await Notification.requestPermission();toast(p==='granted'?'🔔 Notificações permitidas!':'Notificações não permitidas — os alarmes tocam com o app aberto.');
  });
  root.querySelectorAll('.del-alarm').forEach(b=>b.addEventListener('click',()=>{
    store.set('alarms',alarms().filter(a=>a.id!==b.dataset.id));render(true);
  }));
  root.querySelectorAll('.ics-one').forEach(b=>b.addEventListener('click',()=>{
    const a=alarms().find(x=>x.id===b.dataset.id);if(a)icsFor(a);
  }));
}
let heroCV=19;
views.herois=()=>{
  const heroes=D.cat.heroes||D.heroes||[];
  return `<section class="card"><h2>Heróis por Centro de Vila</h2>
  <p>Nenhum herói no CV1, CV2 e CV3. O primeiro é o Rei Bárbaro, no CV4.</p>
  <label>Centro de Vila<select id="heroCV">${Array.from({length:19},(_,i)=>i+1).map(n=>`<option${n===heroCV?' selected':''}>${n}</option>`).join('')}</select></label>
  <div id="heroOut"></div></section>`;
};
function bindHerois(root){
  const heroes=D.cat.heroes||D.heroes||[];
  const draw=()=>{
    const cv=heroCV;
    let note='';
    if(cv<=3)note='<p><strong>CV'+cv+': nenhum herói ainda.</strong> O Rei Bárbaro chega no CV4.</p>';
    else if(cv<=6)note='<p>No CV'+cv+' é só o Rei Bárbaro nível 1 — ele começa a evoluir a partir do CV7.</p>';
    root.querySelector('#heroOut').innerHTML=note+`<div class="grid2">${heroes.map(h=>{
      const max=(h.maxLevelByTownHall.find(x=>x.townHall===cv)||{}).maxLevel||0;
      const topo=Math.max(...h.maxLevelByTownHall.map(x=>x.maxLevel),1);
      const grafico='<div class="grafico" hidden><p><strong>Nível máximo por Centro de Vila</strong></p>'+h.maxLevelByTownHall.filter(x=>x.maxLevel>0).map(x=>'<div class="barra-linha"><span>CV'+x.townHall+'</span><div class="barra"><i style="width:'+Math.round(x.maxLevel/topo*100)+'%;background:'+esc(h.color)+'"></i></div><b>'+x.maxLevel+'</b></div>').join('')+'</div>';
      return `<div class="item heroi-card" role="button" tabindex="0" aria-expanded="false"><img class="contain" src="${esc(h.imageUrl)}" alt="${esc(heroName(h))}" loading="lazy" onerror="this.remove()">
      <span class="badge" style="background:${esc(h.color)};color:#111">chega no CV${h.unlockTownHall}</span>
      <h3>${esc(heroName(h))}</h3><p>${max>0?'Nível máximo no CV'+cv+': <strong>'+max+'</strong>':'Ainda não chegou no CV'+cv+' — libera no CV'+h.unlockTownHall+'.'}</p><p class="dica">Toque para ver o gráfico 📊</p>${grafico}</div>`;
    }).join('')}</div>`;
    root.querySelectorAll('.heroi-card').forEach(c=>{const abre=()=>{const g=c.querySelector('.grafico');g.hidden=!g.hidden;c.setAttribute('aria-expanded',String(!g.hidden));const dica=c.querySelector('.dica');if(dica)dica.textContent=g.hidden?'Toque para ver o gráfico 📊':'Toque para fechar o gráfico'};c.addEventListener('click',abre);c.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();abre()}})});
    bump('heroes',heroes.length,'set');
  };
  draw();
  root.querySelector('#heroCV').addEventListener('change',e=>{heroCV=Number(e.target.value);draw()});
}
let layoutCV='todos',layoutType='todos';
views.vila=()=>{
  const copies=store.get('layoutCopies',{});
  const ranked=D.layouts.map(l=>({...l,copies:copies[l.id]||0})).sort((a,b)=>b.copies-a.copies).filter(l=>l.copies>0).slice(0,5);
  return `<section class="card"><p class="kicker">viu, gostou, copiou</p><h2>Layouts prontos</h2>
  <p>Escolha seu Centro de Vila, toque na foto da vila e copie o código. São <strong>${D.layouts.length} layouts</strong> (guerra e farm, CV13–CV19). O código copia o desenho, não as construções — você precisa ter as defesas do seu CV.</p>
  <ol><li>Escolha o CV e o tipo</li><li>Copie o código ou abra no jogo</li><li>Confirme no jogo e salve como base</li></ol>
  <p class="aviso-layouts">📱 <strong>No celular e no iPad abre direto no jogo. No PC, copie o código e abra no celular.</strong></p>
  <div class="filters" id="layoutCVs">${['todos',13,14,15,16,17,18,19].map(n=>`<button data-cv="${n}" class="${String(layoutCV)===String(n)?'on':''}">${n==='todos'?'Todos':'CV'+n}</button>`).join('')}</div>
  <div class="filters" id="layoutTypes">${[['todos','Todos'],['guerra','⚔️ Guerra'],['farm','🌾 Farm']].map(([k,l])=>`<button data-t="${k}" class="${layoutType===k?'on':''}">${l}</button>`).join('')}</div>
  <p id="layoutCount"></p><div class="grid2" id="layoutGrid"></div></section>
  <section class="card"><h2>⭐ Layouts mais utilizados</h2>
  <p>Ranking das cópias feitas <strong>neste aparelho</strong> (no site público, sem servidor, cada aparelho tem o seu ranking).</p>
  ${ranked.length?ranked.map((l,i)=>`<p>${i===0?'★ <strong>Top 1 geral</strong> — ':''}<strong>CV${l.townHall} · ${esc(l.title)}</strong> — ${l.copies} cópia(s) neste aparelho</p>`).join(''):'<p>Nenhuma cópia ainda neste aparelho. Copie um layout aí em cima e o ranking nasce aqui.</p>'}
  </section>
  <section class="card locked"><h2>🔒 Montar meu próprio layout</h2>
  <span class="badge gold">Em desenvolvimento futuro</span>
  <p>Essa parte ainda está em desenvolvimento e não dá para mexer por enquanto. Enquanto isso, use os layouts prontos acima: é só copiar o código e abrir no jogo.</p></section>`;
};
function bindVila(root){
  const draw=()=>{
    const list=D.layouts.filter(l=>(layoutCV==='todos'||l.townHall===Number(layoutCV))&&(layoutType==='todos'||l.type===layoutType));
    root.querySelector('#layoutCount').textContent=list.length+' layout(s) aqui.';
    root.querySelector('#layoutGrid').innerHTML=list.length?list.map(l=>`
      <div class="item"><img src="${esc(l.imageUrl)}" alt="Foto do layout CV${l.townHall} ${esc(l.title)}" loading="lazy" onerror="this.remove()">
      <span class="badge">CV${l.townHall}</span><span class="badge ${l.type==='guerra'?'blue':'green'}">${l.type==='guerra'?'⚔️ Guerra':'🌾 Farm'}</span>
      <h3>${esc(l.title)}</h3><p>${esc(l.description)}</p>
      <button class="btn copy-layout" data-id="${l.id}">📋 Copiar código</button>
      <a class="btn sec open-layout" data-id="${l.id}" href="${esc(l.copyLink)}" target="_blank" rel="noopener">🎮 Abrir no jogo</a></div>`).join('')
      :'<p>Não inventamos código: ainda não há layout '+(layoutType==='farm'?'de farm':'')+' conferido para esse CV. Volte em breve.</p>';
    const register=id=>{
      const l=D.layouts.find(x=>x.id===id);if(!l)return;
      const copies=store.get('layoutCopies',{});copies[id]=(copies[id]||0)+1;store.set('layoutCopies',copies);
      bump('layouts',id,'addset');bump('layoutCvs',l.townHall,'addset');bump('layoutTypes',l.type,'addset');
    };
    root.querySelectorAll('.copy-layout').forEach(b=>b.addEventListener('click',async()=>{
      const l=D.layouts.find(x=>x.id===b.dataset.id);register(l.id);
      await copyText(decodeURIComponent(l.copyCode),'✅ Código do layout CV'+l.townHall+' copiado!');
    }));
    root.querySelectorAll('.open-layout').forEach(a=>a.addEventListener('click',()=>register(a.dataset.id)));
  };
  draw();
  root.querySelectorAll('#layoutCVs button').forEach(b=>b.addEventListener('click',()=>{layoutCV=b.dataset.cv;render(true)}));
  root.querySelectorAll('#layoutTypes button').forEach(b=>b.addEventListener('click',()=>{layoutType=b.dataset.t;render(true)}));
}
let skinState={q:'',hero:'todos',filter:'todas',sort:'cedo',page:1};
function skinReturn(s){return s.estimatedReturnDate?new Date(s.estimatedReturnDate+'T12:00:00'):null}
views.skins=()=>{
  const heroes=[['todos','Todos'],['BK','Rei Bárbaro'],['AQ','Rainha Arqueira'],['MP','Príncipe Servo'],['GW','Grande Guardião'],['RC','Campeã Real'],['DD','Duque Dragão']];
  return `<section class="card"><p class="kicker">roupinha dos heróis</p><h2>Skins</h2>
  <p><strong>${D.skins.length} skins lançadas até hoje.</strong> Volta estimada: <strong>1 ano depois do lançamento, no dia 15</strong> daquele mês. Exclusivas de colaboração não voltam. As Majestic dos 6 heróis são <strong>grátis no Hall de Evolução, para todo mundo</strong>.</p>
  <p>Base conferida em ${esc(D.cat.app.skinsUpdated)}.</p>
  <input id="skinSearch" placeholder="Buscar skin ou herói (ex.: gladiador, rainha)…" value="${esc(skinState.q)}" aria-label="Buscar skin">
  <p><strong>Toque num herói para ver todas as skins dele:</strong></p>
  <div class="hero-faces" id="skinHeroes"><button data-h="todos" class="hero-face ${skinState.hero==='todos'?'on':''}"><span class="hero-face-emoji">👑</span>Todos<br><small>${D.skins.length} skins</small></button>${(D.heroes||[]).map(h=>`<button data-h="${esc(h.code)}" class="hero-face ${skinState.hero===h.code?'on':''}"><img src="${esc(h.imageUrl)}" alt="${esc(heroName(h))}" onerror="this.remove()">${esc(h.name)}<br><small>${D.skins.filter(s=>s.hero===h.code).length} skins</small></button>`).join('')}</div>
  <div class="filters" id="skinFilters">${D.cat.skinsMeta.filters.map(f=>`<button data-f="${f.key}" class="${skinState.filter===f.key?'on':''}">${esc(f.label)}</button>`).join('')}</div>
  <label>Ordenar pela volta<select id="skinSort"><option value="cedo"${skinState.sort==='cedo'?' selected':''}>Volta mais cedo</option><option value="tarde"${skinState.sort==='tarde'?' selected':''}>Volta mais tarde</option></select></label>
  <div id="skinSoon"></div><p id="skinCount"></p><div class="grid" id="skinGrid"></div>
  <button class="btn" id="skinMore">Mostrar mais skins</button></section>`;
};
function bindSkins(root){
  const now=new Date();
  const soon=D.skins.filter(s=>{const r=skinReturn(s);return s.exclusive===0&&r&&(r-now)/86400000>=0&&(r-now)/86400000<=75}).sort((a,b)=>skinReturn(a)-skinReturn(b));
  root.querySelector('#skinSoon').innerHTML=soon.length?`<h3>🔜 Voltando em breve</h3>${soon.slice(0,8).map(s=>`<p><strong>${esc(s.name)}</strong> (${esc(skinHeroName(s.heroName))}) — volta estimada em ${skinReturn(s).toLocaleDateString(locale())}</p>`).join('')}`:'';
  const filtered=()=>{
    let list=D.skins.filter(s=>{
      if(skinState.hero!=='todos'&&s.hero!==skinState.hero)return false;
      if(skinState.q&&!norm(s.name+' '+s.heroName+' '+skinHeroName(s.heroName)).includes(norm(skinState.q)))return false;
      const r=skinReturn(s);
      if(skinState.filter==='voltando')return s.exclusive===0&&r&&(r-now)/86400000>=0&&(r-now)/86400000<=75;
      if(skinState.filter==='na-loja')return s.exclusive===0&&r&&r<now;
      if(skinState.filter==='gold')return s.goldPass;
      if(skinState.filter==='nunca')return s.exclusive===1||s.exclusive===2;
      return true;
    });
    list.sort((a,b)=>{const ra=skinReturn(a)||new Date('2999-01-01'),rb=skinReturn(b)||new Date('2999-01-01');return skinState.sort==='cedo'?ra-rb:rb-ra});
    return list;
  };
  const draw=()=>{
    const list=filtered();const shown=list.slice(0,skinState.page*36);
    root.querySelector('#skinCount').textContent='Mostrando '+shown.length+' de '+list.length+' skins.';
    root.querySelector('#skinGrid').innerHTML=shown.map(s=>`
      <div class="item"><img class="contain" src="${esc(s.imageUrl)}" alt="${esc(s.name)}" loading="lazy" onerror="this.remove()">
      <h3>${esc(s.name)}</h3><p>${esc(skinHeroName(s.heroName))} · ${esc(s.launchMonth)}</p>
      ${s.goldPass?'<span class="badge gold">Gold Pass</span>':''}
      ${s.exclusive===3?'<span class="badge green">Hall de Evolução — grátis para todos</span>':s.exclusive===1?'<span class="badge">Exclusiva — não volta</span>':s.exclusive===2?'<span class="badge blue">Sem volta anunciada</span>':skinReturn(s)<new Date()?'<span class="badge green">Já voltou — confira na loja</span>':'<span class="badge blue">Volta est. '+skinReturn(s).toLocaleDateString(locale())+'</span>'}
      <button class="btn ghost skin-preview" data-name="${esc(s.name)}">👕 Ver grande</button></div>`).join('')||'<p>Nenhuma skin encontrada com esse filtro.</p>';
    root.querySelector('#skinMore').style.display=shown.length<list.length?'':'none';
    root.querySelectorAll('.skin-preview').forEach(b=>b.addEventListener('click',()=>{
      const s=D.skins.find(x=>x.name===b.dataset.name);bump('skins',s.name,'addset');
      const modal=$('#modal');modal.hidden=false;
      modal.innerHTML=`<div class="box"><img src="${esc(s.imageUrl)}" alt="${esc(s.name)}" onerror="this.remove()">
      <h3>${esc(s.name)}</h3><p>${esc(skinHeroName(s.heroName))} · lançamento ${esc(s.launchMonth)}${s.goldPass?' · Gold Pass':''}</p>
      <p>${s.exclusive===3?'Grátis no Hall de Evolução, para todo mundo.':s.exclusive===0?(skinReturn(s)<new Date()?'Já voltou em '+skinReturn(s).toLocaleDateString(locale())+' — confira na loja do jogo.':'Volta estimada em '+skinReturn(s).toLocaleDateString(locale())+' (regra de 1 ano, dia 15).'):'Sem volta anunciada / exclusiva.'}</p>
      ${s.exclusive===0&&skinReturn(s)>=new Date()?`<button class="btn skin-alarm" data-name="${esc(s.name)}" data-date="${s.estimatedReturnDate}">⏰ Alarmar a volta</button>`:''}
      <button class="btn sec" id="modalClose">Fechar</button></div>`;
      modal.querySelector('#modalClose').addEventListener('click',()=>{modal.hidden=true;modal.innerHTML=''});
      modal.addEventListener('click',e=>{if(e.target===modal){modal.hidden=true;modal.innerHTML=''}});
      bindSkinAlarms(modal);
    }));
  };
  const bindSkinAlarms=r=>r.querySelectorAll('.skin-alarm').forEach(b=>b.addEventListener('click',()=>{
    const when=new Date(b.dataset.date+'T10:00:00').getTime();
    if(saveAlarm({id:Date.now().toString(36),title:'Skin voltando: '+b.dataset.name,kind:'skin',when,repeat:'none'})){
      toast('⏰ Alarme da skin programado neste aparelho!');
      if(confirm('Baixar também o arquivo de calendário (.ics)?'))icsFor(alarms().slice(-1)[0]);
    }
  }));
  draw();bindSkinAlarms(root);
  root.querySelector('#skinSearch').addEventListener('input',e=>{skinState.q=e.target.value;skinState.page=1;draw()});
  root.querySelectorAll('#skinHeroes button').forEach(b=>b.addEventListener('click',()=>{skinState.hero=b.dataset.h;skinState.page=1;render(true)}));
  root.querySelectorAll('#skinFilters button').forEach(b=>b.addEventListener('click',()=>{skinState.filter=b.dataset.f;skinState.page=1;render(true)}));
  root.querySelector('#skinSort').addEventListener('change',e=>{skinState.sort=e.target.value;skinState.page=1;draw()});
  root.querySelector('#skinMore').addEventListener('click',()=>{skinState.page++;draw()});
}
views.evolucao=()=>{
  const e=D.cat.evolutionVideos;
  return `<section class="card"><p class="kicker">${esc(e.kicker)}</p><h2>${esc(e.title)}</h2><p>${esc(e.intro)}</p>
  <div class="grid2">${videoCard(e.featured)}</div>
  <h3>Ataque de cada CV, do 13 ao 19</h3>
  <div class="grid2">${D.cat.attackVideos.map(v=>videoCard(v,'CV'+v.townHall)).join('')}${videoCard(e.extra)}</div>
  <p><a href="${esc(e.channelSearchUrl)}" target="_blank" rel="noopener">Buscar Clash no canal @Bartolomeu_Paulo</a></p></section>`;
};
views.alem=()=>{
  const e=D.cat.relatedVideos;
  return `<section class="card"><p class="kicker">${esc(e.kicker)}</p><h2>${esc(e.title)}</h2><p>${esc(e.intro)}</p>
  <div class="grid2">${videoCard(e.featured)}</div>
  <h3>Para assistir depois</h3>
  <div class="grid2">${e.videos.map(v=>videoCard(v)).join('')}</div>
  <p><a href="${esc(e.channelUrl)}" target="_blank" rel="noopener">Canal @Bartolomeu_Paulo no YouTube</a></p></section>`;
};
views.jogos=()=>{
  const g=D.cat.supercellGames;
  const card=(game,featured)=>`<div class="item"><span class="badge" style="background:${esc(game.color)};color:#111">${featured?'⭐ Destaque':'Supercell'}</span>
    <h3>${esc(game.name)}</h3><p>${esc(game.tagline)}</p>
    <a class="btn store-link" href="${esc(game.appStore)}" target="_blank" rel="noopener">🍎 App Store</a>
    <a class="btn sec store-link" href="${esc(game.googlePlay)}" target="_blank" rel="noopener">▶ Google Play</a></div>`;
  return `<section class="card"><p class="kicker">direto das lojas oficiais</p><h2>Jogos da Supercell</h2>
  <p>Baixe só pelos links oficiais (App Store e Google Play, Supercell Oy). Grátis, com compras dentro do jogo.</p>
  <div class="grid2">${card(g.featured,true)}${g.games.map(x=>card(x,false)).join('')}</div></section>
`;
};
function bindJogos(root){
  root.querySelectorAll('.store-link').forEach(a=>a.addEventListener('click',()=>bump('supercell')));
}
views.apoiar=()=>{
  const s=D.cat.support;const pix=s.pixKey.replace(/10@/, '<span class="dez">10</span>@');
  return `<section class="card"><p class="kicker">${esc(s.kicker)}</p><h2>❤️ ${esc(s.title)}</h2>
  <p>${esc(s.intro)}</p>
  <p>Vilas apoiadoras: <strong>0</strong> — marcas da régua: ${s.milestones.join(' · ')}</p>
  <div class="progress"><i style="width:0%"></i></div>
  <div class="grid2">${s.tiers.map(t=>`<div class="item">${t.tier==='lenda'?'<img class="contain" src="assets/marca.png?v=20" alt="Guardião da BR VIRTUAL 10">':''}<h3>${t.icon} ${esc(t.name)}${t.tier==='lenda'?' 👑':''}</h3><p>${esc(t.description)}</p></div>`).join('')}</div>
  <div class="item"><h3>🎁 ${esc(s.helpTitle)}</h3><p>${esc(s.helpText)}</p></div>
  <p>${esc(s.minimumText)}</p>
  <p>Apoio <strong>a partir de R$ ${s.minimumBrl}</strong> via Pix. A chave Pix é o e-mail:</p>
  <div class="pix">${pix}</div>
  <p><strong>${esc(s.pixKeyNote)}.</strong></p>
  <button class="btn" id="copyPix">📋 Copiar chave Pix (e-mail)</button>
  <a class="btn sec" href="mailto:${esc(s.pixKey)}?subject=${encodeURIComponent(translateText('Quero apoiar a Varredura da Vila — Clash of Clans'))}&body=${encodeURIComponent(translateText('Olá! Apoiei a Varredura da Vila — Clash of Clans. Nome da minha vila: '))}">❤️ Quero apoiar</a>
  <p id="pixMsg" aria-live="polite"></p>
  ${s.notes.map(n=>`<p>${esc(n)}</p>`).join('')}</section>
  <section class="card"><h2>🏰 Vilas apoiadoras</h2>
  <p>O mural ainda está vazio — seja a primeira vila aqui. O nome só entra com a sua permissão.</p>
  <h3>✅ Review da sua vila</h3>
  <p>Conquista rara: vilas que ganham review entram no Mural Central. Peça pelo e-mail <a href="mailto:${esc(s.pixKey)}?subject=${encodeURIComponent(translateText('Pedido de review da minha vila'))}">${esc(s.pixKey)}</a> — sem garantia de prazo, é feito com calma.</p>
  <h3>🛒 Supercell Store oficial</h3>
  <p>Compre direto da fonte, com os bônus da própria Supercell: <a class="store-link" href="${esc(s.supercellStoreUrl)}" target="_blank" rel="noopener">store.supercell.com</a> · <a href="${esc(s.supercellStoreHelpUrl)}" target="_blank" rel="noopener">como funciona</a></p></section>`;
};
function bindApoiar(root){
  root.querySelector('#copyPix').addEventListener('click',async()=>{
    const ok=await copyText(D.cat.support.pixKey,'✅ Chave Pix copiada. Confira o 10 no final!');
    root.querySelector('#pixMsg').textContent=ok?'✅ Copiada! Confira: no final é o número 10.':'Copie manualmente: '+D.cat.support.pixKey;
  });
  root.querySelectorAll('.store-link').forEach(a=>a.addEventListener('click',()=>bump('supercell')));
}
views.sobre=()=>{
  const a=D.cat.about;const cookies=store.get('cookies',null);
  return `<section class="card"><h2>Sobre o aplicativo</h2>
  <p><strong>Varredura da Vila — Clash of Clans</strong> é o aplicativo de fã da <strong>BR VIRTUAL 10</strong> para Clash of Clans: varredura pelo JSON do jogo com dias e recursos para maximizar do CV1 ao CV19, troféus com sons e Mural Central, alarmes discretos, heróis por CV, ${D.layouts.length} layouts prontos com copiar código, ${D.skins.length} skins com volta estimada, vídeos de evolução e de ataque do canal @Bartolomeu_Paulo, calculadora de guerra, visita à vila do amigo pela tag e os jogos oficiais da Supercell.</p>
  <p><strong>Versão:</strong> ${esc(D.cat.app.version)}<br><strong>Produção:</strong> ${esc(a.production)}<br>
  <strong>Contato:</strong> <a href="mailto:${esc(a.contactEmail)}">${esc(a.contactEmail)}</a><br>${esc(a.evolutionTable)}</p>
  <p>${esc(a.safety)}</p>
  <p>${esc(D.cat.app.credits.brecho)}<br>${esc(D.cat.app.credits.supercell)}</p></section>
  <section class="card"><h2>🍪 Cookies neste aparelho</h2>
  <p>Este site guarda suas preferências, troféus, alarmes e varreduras salvas <strong>só neste aparelho</strong> (armazenamento local do navegador). Nada é enviado para servidor, não há rastreadores nem cookies de terceiros. Aceitar libera notificações de alarme; recusar não bloqueia o uso básico.</p>
  <p id="cookieMsg">${cookies==='accept'?'✅ Você aceitou. Obrigado!':cookies==='refuse'?'Você recusou — o básico continua funcionando.':'Ainda não escolheu.'}</p>
  <button class="btn" id="cookieAccept">Aceitar</button>
  <button class="btn sec" id="cookieRefuse">Recusar</button></section>`;
};
function bindSobre(root){
  root.querySelector('#cookieAccept').addEventListener('click',()=>{store.set('cookies','accept');toast('🍪 Aceito! Obrigado.');render()});
  root.querySelector('#cookieRefuse').addEventListener('click',()=>{store.set('cookies','refuse');toast('Recusado — o básico continua funcionando.');render()});
}

views.guerra=()=>`<section class="card"><p class="kicker">antes de atacar, calcula</p><h2>⚔️ Guerra</h2>
<p>Escolha o <strong>CV do inimigo</strong> e veja o vídeo de ataque do canal @Bartolomeu_Paulo para aquele CV. Sem exército inventado: quem ensina é o vídeo.</p>
<label>Meu CV<select id="warMe2">${[13,14,15,16,17,18,19].map(n=>`<option>${n}</option>`).join('')}</select></label>
<label>CV inimigo<select id="warEnemy2">${[13,14,15,16,17,18,19].map(n=>`<option${n===15?' selected':''}>${n}</option>`).join('')}</select></label>
<button class="btn" id="warGo2">⚔️ Ver como atacar</button><div id="warOut2"></div></section>
<section class="card"><h2>🎬 Como atacar, por CV</h2>
<div class="grid2">${D.cat.attackVideos.map(v=>videoCard(v,'CV'+v.townHall)).join('')}</div>
<p><a href="https://www.youtube.com/@Bartolomeu_Paulo/search?query=Clash" target="_blank" rel="noopener">Buscar mais Clash no canal</a></p></section>
<section class="card"><h2>🛡️ Layouts de guerra prontos</h2>
<p>Defesa forte para Guerra de Clãs, CV13–CV19, com copiar código na aba Layouts.</p>
<button class="btn" id="warLayouts">Ver layouts de guerra</button></section>`;
function bindGuerra(root){
  root.querySelector('#warGo2').addEventListener('click',()=>{
    const me=Number(root.querySelector('#warMe2').value),en=Number(root.querySelector('#warEnemy2').value);
    bump('war');
    const verdict=me>en?'✅ Ataque favorável — seu CV está acima, vai pra cima!':me===en?'⚔️ Duelo de igual para igual — estratégia decide.':'🔥 Ataque de baixo para cima — difícil, mas 2 estrelas valem ouro.';
    const v=D.cat.attackVideos.find(x=>x.townHall===en);
    root.querySelector('#warOut2').innerHTML=`<p><strong>CV${me} × CV${en}:</strong> ${verdict}</p>${v?videoCard(v,'Ataque contra CV'+en):'<p>Sem vídeo específico para esse CV ainda — veja os vídeos abaixo.</p>'}`;
    bindVideos(root);
  });
  root.querySelector('#warLayouts').addEventListener('click',()=>{layoutType='guerra';tab='vila';render()});
  bindVideos(root);
}

const binders={guerra:bindGuerra,varredura:bindVarredura,trofeus:bindTrofeus,alarmes:bindAlarmes,herois:bindHerois,vila:bindVila,skins:bindSkins,evolucao:bindVideos,alem:bindVideos,jogos:bindJogos,apoiar:bindApoiar,sobre:bindSobre};
function render(manter){
  const y=window.scrollY;
  document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.tab===tab));
  const app=$('#app');app.innerHTML=views[tab]();
  if(binders[tab])binders[tab](app);
  translateDOM(app);
  bump('tabs',tab,'addset');
  if(manter){window.scrollTo({top:y});requestAnimationFrame(()=>window.scrollTo({top:y}))}
  else{const t=document.querySelector('#tabs');if(t)window.scrollTo({top:t.offsetTop,behavior:'smooth'})}
}
async function loadJSON(path){const r=await fetch(path);if(!r.ok)throw new Error(path);return r.json()}
async function boot(){
  try{
    const [layouts,skins,trophies,cat,game]=await Promise.all([
      loadJSON('data/layouts.json?v=20'),loadJSON('data/skins.json'),loadJSON('data/trophies.json'),
      loadJSON('data/catalogue.json?v=39c'),loadJSON('data/gamedata.json?v=32')]);
    D.layouts=layouts.layouts||layouts;D.skins=skins.skins||skins;D.trophies=trophies.trophies||trophies;
    D.cat=cat.catalogue||cat;D.heroes=cat.heroes||D.cat.heroes;D.game=game;
    $('#versao').textContent='Versão '+D.cat.app.version+' · Tabela do jogo '+D.cat.app.gameBuild;
    const tabsAll=[...D.cat.tabs];const li=tabsAll.findIndex(t=>t.key==='vila');tabsAll.splice(li+1,0,{key:'guerra',label:'⚔️ Guerra'});const rows=[2,3,3,4];let at=0;$('#tabs').innerHTML=rows.map((n,i)=>{const part=tabsAll.slice(at,at+n);at+=n;return `<div class="tab-row tab-row-${i+1}">${part.map(t=>`<button data-tab="${t.key}">${esc(t.label)}</button>`).join('')}</div>`}).join('');
    document.querySelectorAll('#tabs button').forEach(b=>b.addEventListener('click',()=>{tab=b.dataset.tab;render()}));
    $('#heroStrip').innerHTML=(D.heroes||[]).map(h=>{
      const max=(h.maxLevelByTownHall.find(x=>x.townHall===19)||{}).maxLevel;
      return `<button class="hero-chip" data-hero="${esc(heroName(h))}" data-max="${max}"><img src="${esc(h.imageUrl)}" alt="" onerror="this.remove()">${esc(heroName(h))}<br>nível ${max} no CV19</button>`;
    }).join('');
    document.querySelectorAll('.hero-chip').forEach(b=>b.addEventListener('click',()=>{tab='herois';render();document.querySelector('#tabs').scrollIntoView({behavior:'smooth'});toast(b.dataset.hero+': nível máximo '+b.dataset.max+' no CV19')}));
    applyLang();
    registerVisit();checkTrophies();checkAlarms();setInterval(checkAlarms,30000);
    render();
  }catch(e){
    $('#app').innerHTML='<section class="card"><h2>Ops…</h2><p>Não consegui carregar os dados do aplicativo. Confira a conexão e recarregue a página.</p></section>';
  }
  if('serviceWorker' in navigator){navigator.serviceWorker.register('sw.js').catch(()=>{})}
}
boot();
