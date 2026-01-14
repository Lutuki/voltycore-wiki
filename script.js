
const searchData = [
    
    { id: "cmd-home", title: "/home", desc: "Teletransporarse a una casa", type: "cmd", url: "commands.html#cmd-home", aliases: "/homes" },
    { id: "cmd-sethome", title: "/sethome", desc: "Establecer casa", type: "cmd", url: "commands.html#cmd-sethome", aliases: "/createhome" },
    { id: "cmd-adminhome", title: "/adminhome", desc: "Gestionar casas de otros", type: "cmd", url: "commands.html#cmd-adminhome" },
    { id: "cmd-sharedhomes", title: "/sharedhomes", desc: "Ver casas compartidas", type: "cmd", url: "commands.html#cmd-sharedhomes" },
    { id: "cmd-warps", title: "/warps", desc: "Menú de warps", type: "cmd", url: "commands.html#cmd-warps", aliases: "/warp" },
    { id: "cmd-adminwarp", title: "/adminwarp", desc: "Gestionar warps", type: "cmd", url: "commands.html#cmd-adminwarp" },
    { id: "cmd-spawn", title: "/spawn", desc: "Ir al spawn", type: "cmd", url: "commands.html#cmd-spawn" },
    { id: "cmd-setspawn", title: "/setspawn", desc: "Setear spawn global", type: "cmd", url: "commands.html#cmd-setspawn" },
    { id: "cmd-back", title: "/back", desc: "Volver atrás", type: "cmd", url: "commands.html#cmd-back" },
    { id: "cmd-rtp", title: "/rtp", desc: "Teletransporte aleatorio", type: "cmd", url: "commands.html#cmd-rtp" },
    { id: "cmd-adminrtp", title: "/adminrtp", desc: "Configurar RTP", type: "cmd", url: "commands.html#cmd-adminrtp" },
    { id: "cmd-otp", title: "/otp", desc: "TP a desconectados", type: "cmd", url: "commands.html#cmd-otp", aliases: "/offlinetp" },
    { id: "cmd-tpa", title: "/tpa", desc: "Solicitar TPA", type: "cmd", url: "commands.html#cmd-tpa" },
    { id: "cmd-tpahere", title: "/tpahere", desc: "Solicitar TPAHere", type: "cmd", url: "commands.html#cmd-tpahere" },
    { id: "cmd-tphere", title: "/tphere", desc: "TP forzado hacia ti", type: "cmd", url: "commands.html#cmd-tphere", aliases: "/s" },
    { id: "cmd-tpaccept", title: "/tpaccept", desc: "Aceptar TP", type: "cmd", url: "commands.html#cmd-tpaccept" },
    { id: "cmd-tpadeny", title: "/tpadeny", desc: "Denegar TP", type: "cmd", url: "commands.html#cmd-tpadeny" },
    { id: "cmd-tpacancel", title: "/tpacancel", desc: "Cancelar TP", type: "cmd", url: "commands.html#cmd-tpacancel" },
    { id: "cmd-tpatoggle", title: "/tpatoggle", desc: "Toggle solicitudes TP", type: "cmd", url: "commands.html#cmd-tpatoggle" },
    { id: "cmd-bal", title: "/bal", desc: "Ver saldo", type: "cmd", url: "commands.html#cmd-bal", aliases: "/balance, /money" },
    { id: "cmd-pay", title: "/pay", desc: "Pagar dinero", type: "cmd", url: "commands.html#cmd-pay" },
    { id: "cmd-eco", title: "/eco", desc: "Admin economía", type: "cmd", url: "commands.html#cmd-eco" },
    { id: "cmd-anvil", title: "/anvil", desc: "Abrir yunque", type: "cmd", url: "commands.html#cmd-anvil" },
    { id: "cmd-craft", title: "/craft", desc: "Abrir mesa crafteo", type: "cmd", url: "commands.html#cmd-craft", aliases: "/wb, /workbench" },
    { id: "cmd-grindstone", title: "/grindstone", desc: "Abrir afiladora", type: "cmd", url: "commands.html#cmd-grindstone" },
    { id: "cmd-smithtable", title: "/smithtable", desc: "Abrir mesa herrería", type: "cmd", url: "commands.html#cmd-smithtable" },
    { id: "cmd-cartographytable", title: "/cartographytable", desc: "Abrir cartografía", type: "cmd", url: "commands.html#cmd-cartographytable" },
    { id: "cmd-disposal", title: "/disposal", desc: "Abrir basurero", type: "cmd", url: "commands.html#cmd-disposal", aliases: "/trash" },
    { id: "cmd-hat", title: "/hat", desc: "Poner item de sombrero", type: "cmd", url: "commands.html#cmd-hat" },
    { id: "cmd-skull", title: "/skull", desc: "Conseguir cabeza", type: "cmd", url: "commands.html#cmd-skull" },
    { id: "cmd-fly", title: "/fly", desc: "Modo vuelo", type: "cmd", url: "commands.html#cmd-fly" },
    { id: "cmd-flyspeed", title: "/flyspeed", desc: "Velocidad vuelo", type: "cmd", url: "commands.html#cmd-flyspeed" },
    { id: "cmd-god", title: "/god", desc: "Modo dios", type: "cmd", url: "commands.html#cmd-god" },
    { id: "cmd-heal", title: "/heal", desc: "Curar vida", type: "cmd", url: "commands.html#cmd-heal" },
    { id: "cmd-feed", title: "/feed", desc: "Rellenar hambre", type: "cmd", url: "commands.html#cmd-feed", aliases: "/eat" },
    { id: "cmd-ci", title: "/ci", desc: "Limpiar inventario", type: "cmd", url: "commands.html#cmd-ci" },
    { id: "cmd-ptime", title: "/ptime", desc: "Tiempo personal", type: "cmd", url: "commands.html#cmd-ptime" },
    { id: "cmd-day", title: "/day", desc: "Hacer de día", type: "cmd", url: "commands.html#cmd-day", aliases: "/night" },
    { id: "cmd-sun", title: "/sun", desc: "Poner sol", type: "cmd", url: "commands.html#cmd-sun", aliases: "/rain" },
    { id: "cmd-thor", title: "/thor", desc: "Rayo de Thor", type: "cmd", url: "commands.html#cmd-thor", aliases: "/lightning" },
    { id: "cmd-sudo", title: "/sudo", desc: "Forzar comando", type: "cmd", url: "commands.html#cmd-sudo" },
    { id: "cmd-voltycore", title: "/voltycore reload", desc: "Recargar plugin", type: "cmd", url: "commands.html#cmd-voltycore", aliases: "/vc" },
    { id: "cmd-gmc", title: "/gmc", desc: "Modo Creativo", type: "cmd", url: "commands.html#cmd-gmc" },
    { id: "cmd-gms", title: "/gms", desc: "Modo Survival", type: "cmd", url: "commands.html#cmd-gms" },
    { id: "cmd-gma", title: "/gma", desc: "Modo Aventura", type: "cmd", url: "commands.html#cmd-gma" },
    { id: "cmd-gmsp", title: "/gmsp", desc: "Modo Espectador", type: "cmd", url: "commands.html#cmd-gmsp" },

    
    { id: "perm-admin", title: "voltycore.admin", desc: "Permiso global (OP)", type: "perm", url: "permissions.html#perm-admin" },
    { id: "perm-voltycore", title: "voltycore.command.voltycore", desc: "Comando principal", type: "perm", url: "permissions.html#perm-voltycore" },
    { id: "perm-sudo", title: "voltycore.command.sudo", desc: "Uso de /sudo", type: "perm", url: "permissions.html#perm-sudo" },
    { id: "perm-home", title: "voltycore.command.home", desc: "Uso de /home", type: "perm", url: "permissions.html#perm-home" },
    { id: "perm-sethome", title: "voltycore.command.sethome", desc: "Uso de /sethome", type: "perm", url: "permissions.html#perm-sethome" },
    { id: "perm-adminhome", title: "voltycore.command.adminhome", desc: "Admin homes", type: "perm", url: "permissions.html#perm-adminhome" },
    { id: "perm-sharedhomes", title: "voltycore.command.sharedhomes", desc: "Homes compartidas", type: "perm", url: "permissions.html#perm-sharedhomes" },
    { id: "perm-homes-limit-group", title: "voltycore.homes.limit.<group>", desc: "Límites de homes", type: "perm", url: "permissions.html#perm-homes-limit-group" },
    { id: "perm-homes-limit-admin", title: "voltycore.homes.limit.admin", desc: "Bypass límite homes", type: "perm", url: "permissions.html#perm-homes-limit-admin" },
    { id: "perm-warps", title: "voltycore.command.warps", desc: "Uso de /warps", type: "perm", url: "permissions.html#perm-warps" },
    { id: "perm-adminwarp", title: "voltycore.command.adminwarp", desc: "Admin warps", type: "perm", url: "permissions.html#perm-adminwarp" },
    { id: "perm-rtp", title: "voltycore.command.rtp", desc: "Uso de /rtp", type: "perm", url: "permissions.html#perm-rtp" },
    { id: "perm-adminrtp", title: "voltycore.command.adminrtp", desc: "Admin RTP", type: "perm", url: "permissions.html#perm-adminrtp" },
    { id: "perm-spawn", title: "voltycore.command.spawn", desc: "Uso de /spawn", type: "perm", url: "permissions.html#perm-spawn" },
    { id: "perm-setspawn", title: "voltycore.command.setspawn", desc: "Setear Spawn", type: "perm", url: "permissions.html#perm-setspawn" },
    { id: "perm-back", title: "voltycore.command.back", desc: "Uso de /back", type: "perm", url: "permissions.html#perm-back" },
    { id: "perm-back-passive", title: "voltycore.back", desc: "Guardar death location", type: "perm", url: "permissions.html#perm-back-passive" },
    { id: "perm-otp", title: "voltycore.command.otp", desc: "Uso de /otp", type: "perm", url: "permissions.html#perm-otp" },
    { id: "perm-tpa", title: "voltycore.command.tpa", desc: "Uso de /tpa", type: "perm", url: "permissions.html#perm-tpa" },
    { id: "perm-tpahere", title: "voltycore.command.tpahere", desc: "Uso de /tpahere", type: "perm", url: "permissions.html#perm-tpahere" },
    { id: "perm-tphere", title: "voltycore.command.tphere", desc: "Uso de /tphere", type: "perm", url: "permissions.html#perm-tphere" },
    { id: "perm-tpaccept", title: "voltycore.command.tpaccept", desc: "Uso de /tpaccept", type: "perm", url: "permissions.html#perm-tpaccept" },
    { id: "perm-tpadeny", title: "voltycore.command.tpadeny", desc: "Uso de /tpadeny", type: "perm", url: "permissions.html#perm-tpadeny" },
    { id: "perm-tpacancel", title: "voltycore.command.tpacancel", desc: "Uso de /tpacancel", type: "perm", url: "permissions.html#perm-tpacancel" },
    { id: "perm-tpatoggle", title: "voltycore.command.tpatoggle", desc: "Uso de /tpatoggle", type: "perm", url: "permissions.html#perm-tpatoggle" },
    { id: "perm-bal", title: "voltycore.command.bal", desc: "Uso de /bal", type: "perm", url: "permissions.html#perm-bal" },
    { id: "perm-bal-others", title: "voltycore.command.balance.others", desc: "Ver saldo otros", type: "perm", url: "permissions.html#perm-bal-others" },
    { id: "perm-pay", title: "voltycore.command.pay", desc: "Uso de /pay", type: "perm", url: "permissions.html#perm-pay" },
    { id: "perm-eco", title: "voltycore.command.eco", desc: "Uso de /eco", type: "perm", url: "permissions.html#perm-eco" },
    { id: "perm-anvil", title: "voltycore.command.anvil", desc: "Uso de /anvil", type: "perm", url: "permissions.html#perm-anvil" },
    { id: "perm-craft", title: "voltycore.command.craft", desc: "Uso de /craft", type: "perm", url: "permissions.html#perm-craft" },
    { id: "perm-grindstone", title: "voltycore.command.grindstone", desc: "Uso de /grindstone", type: "perm", url: "permissions.html#perm-grindstone" },
    { id: "perm-smithtable", title: "voltycore.command.smithtable", desc: "Uso de /smithtable", type: "perm", url: "permissions.html#perm-smithtable" },
    { id: "perm-cartographytable", title: "voltycore.command.cartographytable", desc: "Uso de /cartographytable", type: "perm", url: "permissions.html#perm-cartographytable" },
    { id: "perm-disposal", title: "voltycore.command.disposal", desc: "Uso de /disposal", type: "perm", url: "permissions.html#perm-disposal" },
    { id: "perm-hat", title: "voltycore.command.hat", desc: "Uso de /hat", type: "perm", url: "permissions.html#perm-hat" },
    { id: "perm-skull", title: "voltycore.command.skull", desc: "Uso de /skull", type: "perm", url: "permissions.html#perm-skull" },
    { id: "perm-fly", title: "voltycore.command.fly", desc: "Uso de /fly", type: "perm", url: "permissions.html#perm-fly" },
    { id: "perm-fly-others", title: "voltycore.fly.others", desc: "Fly a otros", type: "perm", url: "permissions.html#perm-fly-others" },
    { id: "perm-flyspeed", title: "voltycore.command.flyspeed", desc: "Uso de /flyspeed", type: "perm", url: "permissions.html#perm-flyspeed" },
    { id: "perm-god", title: "voltycore.command.god", desc: "Uso de /god", type: "perm", url: "permissions.html#perm-god" },
    { id: "perm-god-others", title: "voltycore.god.others", desc: "God a otros", type: "perm", url: "permissions.html#perm-god-others" },
    { id: "perm-heal", title: "voltycore.command.heal", desc: "Uso de /heal", type: "perm", url: "permissions.html#perm-heal" },
    { id: "perm-heal-others", title: "voltycore.command.heal.others", desc: "Heal a otros", type: "perm", url: "permissions.html#perm-heal-others" },
    { id: "perm-feed", title: "voltycore.command.feed", desc: "Uso de /feed", type: "perm", url: "permissions.html#perm-feed" },
    { id: "perm-feed-others", title: "voltycore.command.feed.others", desc: "Feed a otros", type: "perm", url: "permissions.html#perm-feed-others" },
    { id: "perm-ci", title: "voltycore.command.ci", desc: "Uso de /ci", type: "perm", url: "permissions.html#perm-ci" },
    { id: "perm-ci-others", title: "voltycore.ci.others", desc: "Clear Inv a otros", type: "perm", url: "permissions.html#perm-ci-others" },
    { id: "perm-ptime", title: "voltycore.command.ptime", desc: "Tiempo personal", type: "perm", url: "permissions.html#perm-ptime" },
    { id: "perm-time", title: "voltycore.time", desc: "Tiempo global", type: "perm", url: "permissions.html#perm-time" },
    { id: "perm-weather", title: "voltycore.weather", desc: "Clima global", type: "perm", url: "permissions.html#perm-weather" },
    { id: "perm-thor", title: "voltycore.command.thor", desc: "Uso de /thor", type: "perm", url: "permissions.html#perm-thor" },
    { id: "perm-gmc", title: "voltycore.command.gmc", desc: "Uso de /gmc", type: "perm", url: "permissions.html#perm-gmc" },
    { id: "perm-gm-creative", title: "voltycore.gamemode.creative", desc: "Permiso Creativo", type: "perm", url: "permissions.html#perm-gm-creative" },
    { id: "perm-gms", title: "voltycore.command.gms", desc: "Uso de /gms", type: "perm", url: "permissions.html#perm-gms" },
    { id: "perm-gm-survival", title: "voltycore.gamemode.survival", desc: "Permiso Survival", type: "perm", url: "permissions.html#perm-gm-survival" },
    { id: "perm-gma", title: "voltycore.command.gma", desc: "Uso de /gma", type: "perm", url: "permissions.html#perm-gma" },
    { id: "perm-gm-adventure", title: "voltycore.gamemode.adventure", desc: "Permiso Aventura", type: "perm", url: "permissions.html#perm-gm-adventure" },
    { id: "perm-gmsp", title: "voltycore.command.gmsp", desc: "Uso de /gmsp", type: "perm", url: "permissions.html#perm-gmsp" },
    { id: "perm-gm-spectator", title: "voltycore.gamemode.spectator", desc: "Permiso Espectador", type: "perm", url: "permissions.html#perm-gm-spectator" },
    { id: "perm-gm-others", title: "voltycore.gamemode.others", desc: "Gamemode a otros", type: "perm", url: "permissions.html#perm-gm-others" },
];

document.addEventListener('DOMContentLoaded', () => {
    
    const mobileToggle = document.createElement('button');
    mobileToggle.className = 'mobile-toggle';
    mobileToggle.innerHTML = '☰';
    document.body.appendChild(mobileToggle);

    const sidebar = document.querySelector('.sidebar');
    const mainContent = document.querySelector('.main-content');

    
    const overlay = document.createElement('div');
    overlay.style.position = 'fixed';
    overlay.style.top = '0';
    overlay.style.left = '0';
    overlay.style.width = '100%';
    overlay.style.height = '100%';
    overlay.style.backgroundColor = 'rgba(0,0,0,0.5)';
    overlay.style.zIndex = '90';
    overlay.style.display = 'none';
    overlay.style.opacity = '0';
    overlay.style.transition = 'opacity 0.3s';
    document.body.appendChild(overlay);

    function toggleSidebar() {
        sidebar.classList.toggle('open');
        if (sidebar.classList.contains('open')) {
            overlay.style.display = 'block';
            setTimeout(() => overlay.style.opacity = '1', 10);
            mobileToggle.innerHTML = '✕';
        } else {
            overlay.style.opacity = '0';
            setTimeout(() => overlay.style.display = 'none', 300);
            mobileToggle.innerHTML = '☰';
        }
    }

    mobileToggle.addEventListener('click', toggleSidebar);
    overlay.addEventListener('click', toggleSidebar);

    
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        }
    });

    
    const toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);

    let toastTimeout;
    function showToast(message) {
        
        const checkIcon = `
        <svg class="toast-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
        </svg>`;

        toast.innerHTML = `${checkIcon} <span>${message}</span>`;
        toast.classList.add('show');

        if (toastTimeout) clearTimeout(toastTimeout);

        toastTimeout = setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    
    const permItems = document.querySelectorAll('.perm-item');
    if (permItems.length > 0) {
        permItems.forEach(item => {
            item.addEventListener('click', () => {
                const node = item.querySelector('.perm-node');
                if (node) {
                    const text = node.textContent.trim();
                    navigator.clipboard.writeText(text).then(() => {
                        showToast(`Copiado: <strong>${text}</strong>`);
                    }).catch(err => {
                        console.error('Error al copiar:', err);
                        showToast('Error al copiar');
                    });
                }
            });
        });
    }

    
    const searchInput = document.getElementById('searchInput');
    const searchContainer = document.querySelector('.search-container');

    
    const resultsContainer = document.createElement('div');
    resultsContainer.className = 'search-results';
    searchContainer.appendChild(resultsContainer);

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        resultsContainer.innerHTML = '';

        if (query.length < 2) {
            resultsContainer.classList.remove('active');
            return;
        }

        const matches = searchData.filter(item =>
            item.title.toLowerCase().includes(query) ||
            item.desc.toLowerCase().includes(query) ||
            item.id.includes(query) ||
            (item.aliases && item.aliases.toLowerCase().includes(query))
        );

        if (matches.length > 0) {
            matches.slice(0, 8).forEach(match => {
                const div = document.createElement('a');
                div.className = 'result-item';
                div.href = match.url;

                const typeClass = match.type === 'cmd' ? 'type-cmd' : 'type-perm';
                const typeLabel = match.type === 'cmd' ? 'CMD' : 'PERM';

                
                let aliasInfo = '';
                if (match.aliases && match.aliases.toLowerCase().includes(query) && !match.title.toLowerCase().includes(query)) {
                    aliasInfo = ` <span style="font-size:0.75em; color:var(--text-muted);">(Alias: ${match.aliases})</span>`;
                }

                div.innerHTML = `
                    <div class="result-title">
                        ${match.title}
                        <span class="result-type ${typeClass}">${typeLabel}</span>
                        ${aliasInfo}
                    </div>
                    <div class="result-desc">${match.desc}</div>
                `;
                resultsContainer.appendChild(div);
            });
            resultsContainer.classList.add('active');
        } else {
            const noRes = document.createElement('div');
            noRes.className = 'result-item';
            noRes.style.cursor = 'default';
            noRes.innerHTML = `<span style="color: var(--text-muted)">No se encontraron resultados</span>`;
            resultsContainer.appendChild(noRes);
            resultsContainer.classList.add('active');
        }
    });

    
    document.addEventListener('click', (e) => {
        if (!searchContainer.contains(e.target)) {
            resultsContainer.classList.remove('active');
        }
    });

    
    document.addEventListener('keydown', (e) => {
        if (e.key === '/' && document.activeElement !== searchInput) {
            e.preventDefault();
            searchInput.focus();
        }
    });

    
    const loader = document.createElement('div');
    loader.id = 'page-loader';
    loader.innerHTML = '<div class="spinner"></div>';
    document.body.appendChild(loader);

    
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 500); 
    });

    
    document.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');

            
            if (href && !href.startsWith('#') && !href.startsWith('http') && !link.target) {
                e.preventDefault();
                loader.classList.remove('hidden'); 

                setTimeout(() => {
                    window.location.href = href;
                }, 400); 
            }
        });
    });
});
