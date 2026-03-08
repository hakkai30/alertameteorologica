async function llistarAlertes() {
    const resposta = await fetch('/api/alertes');
    const alertes = await resposta.json();
    const contenidor = document.getElementById('llista-alertes');
    contenidor.innerHTML = '';

    alertes.forEach(alerta => {
        const div = document.createElement('div');
        div.className = `alerta-card ${alerta.nivell.toLowerCase()}`;
        div.innerHTML = `
            <h3>${alerta.tipus} - ${alerta.area}</h3>
            <p><strong>Nivell:</strong> ${alerta.nivell}</p>
            <p>${alerta.descripcio || ''}</p>
            <div class="accions">
                <button class="btn-edit" onclick="prepararEdicio('${alerta._id}', '${alerta.tipus}', '${alerta.area}', '${alerta.nivell}', '${alerta.descripcio.replace(/'/g, "\\'")}')">Editar</button>
                <button class="btn-delete" onclick="eliminarAlerta('${alerta._id}')">Eliminar</button>
            </div>
        `;
        contenidor.appendChild(div);
    });
}

// Omple el formulari amb les dades de l'alerta a editar
function prepararEdicio(id, tipus, area, nivell, descripcio) {
    document.getElementById('edit-id').value = id;
    document.getElementById('tipus').value = tipus;
    document.getElementById('area').value = area;
    document.getElementById('nivell').value = nivell;
    document.getElementById('descripcio').value = descripcio;

    document.getElementById('form-title').innerText = "Editant Alerta";
    document.getElementById('btn-submit').innerText = "Actualitzar Alerta";
    document.getElementById('btn-cancel').style.display = "inline-block";
    window.scrollTo(0, 0);
}

function cancelarEdicio() {
    document.getElementById('formulari-alerta').reset();
    document.getElementById('edit-id').value = '';
    document.getElementById('form-title').innerText = "Nova Alerta";
    document.getElementById('btn-submit').innerText = "Afegir Alerta";
    document.getElementById('btn-cancel').style.display = "none";
}

document.getElementById('formulari-alerta').onsubmit = async (e) => {
    e.preventDefault();
    const id = document.getElementById('edit-id').value;
    const dades = {
        tipus: document.getElementById('tipus').value,
        area: document.getElementById('area').value,
        nivell: document.getElementById('nivell').value,
        descripcio: document.getElementById('descripcio').value
    };

    if (id) {
        // Mode EDICIÓ
        await fetch(`/api/alertes/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dades)
        });
    } else {
        // Mode CREACIÓ
        await fetch('/api/alertes', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dades)
        });
    }

    cancelarEdicio();
    llistarAlertes();
};

async function eliminarAlerta(id) {
    if (confirm('Segur que vols eliminar-la?')) {
        await fetch(`/api/alertes/${id}`, { method: 'DELETE' });
        llistarAlertes();
    }
}

llistarAlertes();