document.addEventListener('DOMContentLoaded', () => {

    
    let currentRank = "";
    let selectedPerms = new Map(); 

    
    const step1 = document.getElementById('step-1');
    const step2 = document.getElementById('step-2');
    const step3 = document.getElementById('step-3');

    const inputRank = document.getElementById('rankName');
    const displayRank = document.getElementById('displayRankName');
    const permGrid = document.getElementById('permGrid');
    const resultOutput = document.getElementById('resultOutput');

    
    function showStep(stepId) {
        [step1, step2, step3].forEach(el => el.classList.remove('active'));
        document.getElementById(stepId).classList.add('active');
    }

    
    document.getElementById('btn-step1-next').addEventListener('click', () => {
        const val = inputRank.value.trim();
        if (!val) {
            showToast("Por favor, introduce un nombre de rango.", 'error');
            inputRank.focus();
            return;
        }
        currentRank = val;
        displayRank.textContent = currentRank;
        renderPermissions();
        showStep('step-2');
    });

    
    inputRank.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') document.getElementById('btn-step1-next').click();
    });

    
    function renderPermissions() {
        permGrid.innerHTML = '';
        selectedPerms.clear(); 

        
        
        if (typeof searchData === 'undefined') {
            permGrid.innerHTML = '<p style="color:red">Error: No se pudieron cargar los datos de permisos.</p>';
            return;
        }

        const perms = searchData.filter(item => item.type === 'perm');

        perms.forEach(perm => {
            const item = document.createElement('div');
            item.className = 'perm-check-item';

            
            const rawTitle = perm.title; 

            item.innerHTML = `
                <div class="custom-checkbox"></div>
                <div class="perm-label-group">
                    <div class="perm-label-desc">${perm.desc}</div>
                    <div class="perm-label-code">${rawTitle}</div>
                </div>
            `;

            item.addEventListener('click', () => {
                
                if (item.classList.contains('selected')) {
                    
                    item.classList.remove('selected');
                    selectedPerms.delete(perm.id);
                } else {
                    
                    let finalPerm = rawTitle;

                    
                    if (rawTitle.includes('<') && rawTitle.includes('>')) {
                        const variableMatch = rawTitle.match(/<([^>]+)>/);
                        if (variableMatch) {
                            const varName = variableMatch[1];
                            const userVal = prompt(`Introduce el valor para <${varName}> en: ${rawTitle}`);

                            if (userVal === null) return; 
                            if (userVal.trim() === '') {
                                showToast("Valor vacío. Permiso no seleccionado.", 'error');
                                return;
                            }
                            
                            finalPerm = rawTitle.replace(`<${varName}>`, userVal.trim());
                        }
                    }

                    item.classList.add('selected');
                    selectedPerms.set(perm.id, finalPerm);
                }
            });

            permGrid.appendChild(item);
        });
    }

    document.getElementById('btn-step2-back').addEventListener('click', () => {
        showStep('step-1');
    });

    document.getElementById('btn-step2-generate').addEventListener('click', () => {
        if (selectedPerms.size === 0) {
            showToast("Selecciona al menos un permiso.", 'error');
            return;
        }
        generateCommand();
        showStep('step-3');
    });

    
    function generateCommand() {
        const permList = Array.from(selectedPerms.values()).join(',');
        const cmd = `/voltycore luckperms add ${currentRank} ${permList}`;

        resultOutput.textContent = cmd;
        copyToClipboard(cmd);
    }

    document.getElementById('btn-step3-reset').addEventListener('click', () => {
        inputRank.value = '';
        currentRank = '';
        selectedPerms.clear();
        showStep('step-1');
    });

    resultOutput.addEventListener('click', () => {
        copyToClipboard(resultOutput.textContent);
    });

    function copyToClipboard(text) {
        if (!navigator.clipboard) {
            
            const textArea = document.createElement("textarea");
            textArea.value = text;
            document.body.appendChild(textArea);
            textArea.focus();
            textArea.select();
            try {
                document.execCommand('copy');
                showToast("Copiado al portapapeles", 'success');
            } catch (err) {
                console.error('Fallback copy failed', err);
                showToast("Error al copiar", 'error');
            }
            document.body.removeChild(textArea);
            return;
        }
        navigator.clipboard.writeText(text).then(() => {
            showToast("Copiado al portapapeles", 'success');
        }).catch(err => {
            console.error(err);
            showToast("Error al copiar", 'error');
        });
    }

    
    
    let localToast = document.querySelector('.toast');
    if (!localToast) {
        localToast = document.createElement('div');
        localToast.className = 'toast';
        document.body.appendChild(localToast);
    }

    let toastTimeout;
    function showToast(message, type = 'success') {
        let iconHtml = '';
        let iconColor = 'var(--accent)'; 

        if (type === 'error') {
            iconColor = '#ef4444'; 
            
            iconHtml = `
            <svg class="toast-icon" style="color: ${iconColor}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>`;
        } else {
            
            iconHtml = `
            <svg class="toast-icon" style="color: ${iconColor}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
            </svg>`;
        }

        localToast.innerHTML = `${iconHtml} <span>${message}</span>`;
        localToast.classList.add('show');

        if (toastTimeout) clearTimeout(toastTimeout);

        toastTimeout = setTimeout(() => {
            localToast.classList.remove('show');
        }, 3000);
    }
});
