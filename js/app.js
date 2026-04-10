const formatMoney = (monto) => new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' }).format(monto);

const mesesEspanol = { "enero": "01", "febrero": "02", "marzo": "03", "abril": "04", "mayo": "05", "junio": "06", "julio": "07", "agosto": "08", "septiembre": "09", "setiembre": "09", "octubre": "10", "noviembre": "11", "diciembre": "12" };

const tablaCostosART = {
    "07/2021": 50.0, "08/2021": 55.20, "09/2021": 55.20, "10/2021": 62.50, "11/2021": 62.50,
    "12/2021": 62.50, "01/2022": 115.0, "02/2022": 115.0, "03/2022": 115.0, "04/2022": 135.50,
    "05/2022": 135.50, "06/2022": 148.20, "07/2022": 155.0, "08/2022": 165.0, "09/2022": 178.0,
    "10/2022": 185.0, "11/2022": 195.0, "12/2022": 210.0, "01/2023": 225.0, "02/2023": 240.0,
    "03/2023": 255.0, "04/2023": 275.0, "05/2023": 298.0, "06/2023": 325.0, "07/2023": 345.0,
    "08/2023": 375.0, "09/2023": 405.0, "10/2023": 425.0, "11/2023": 465.0, "12/2023": 515.0,
    "01/2024": 545.0, "02/2024": 585.0, "03/2024": 635.0, "04/2024": 745.0, "05/2024": 845.0,
    "06/2024": 975.0, "07/2024": 1045.0, "08/2024": 1105.0, "09/2024": 1175.0, "10/2024": 1215.0,
    "11/2024": 1265.0, "12/2024": 1345.0, "01/2025": 1385.0, "02/2025": 1415.0, "03/2025": 1455.0,
    "04/2025": 1545.0, "05/2025": 1605.0, "06/2025": 1655.0, "07/2025": 1685.0, "08/2025": 1735.0,
    "09/2025": 1785.0, "10/2025": 1810.0, "11/2025": 1835.0, "12/2025": 1885.0, "01/2026": 1910.0,
    "02/2026": 1945.0
};

const tablaRipte = {
    "07/2021": 10089.96, "08/2021": 10326.11, "09/2021": 10762.48, "10/2021": 11148.95,
    "11/2021": 11497.72, "12/2021": 11726.30, "01/2022": 12271.35, "02/2022": 12849.20,
    "03/2022": 13855.82, "04/2022": 14677.19, "05/2022": 15270.36, "06/2022": 16149.76,
    "07/2022": 17009.60, "08/2022": 17786.79, "09/2022": 18908.07, "10/2022": 19938.61,
    "11/2022": 21055.73, "12/2022": 22194.74, "01/2023": 23041.17, "02/2023": 24980.16,
    "03/2023": 27419.00, "04/2023": 30116.61, "05/2023": 31984.22, "06/2023": 34583.73,
    "07/2023": 37148.07, "08/2023": 39326.69, "09/2023": 43045.75, "10/2023": 48087.89,
    "11/2023": 51102.40, "12/2023": 55356.61, "01/2024": 63468.76, "02/2024": 70754.17,
    "03/2024": 80678.57, "04/2024": 93671.26, "05/2024": 100527.29, "06/2024": 106664.97,
    "07/2024": 113694.76, "08/2024": 118007.30, "09/2024": 122891.98, "10/2024": 131045.09,
    "11/2024": 134754.34, "12/2024": 137497.90, "01/2025": 141124.78, "02/2025": 149777.43,
    "03/2025": 155852.91, "04/2025": 160321.72, "05/2025": 163299.84, "06/2025": 167811.87,
    "07/2025": 172674.89, "08/2025": 174917.11, "09/2025": 177378.55, "10/2025": 182089.61,
    "11/2025": 184238.99, "12/2025": 186718.83, "01/2026": 188181.62
};
const ripteActual = tablaRipte["01/2026"];

let loteSiniestros = [];
let agenteGlobal = "S/D";
let legajoGlobal = "S/D";

async function cargarXMLs(event) {
    const files = Array.from(event.target.files);
    if (files.length === 0) return;

    const contenedor = document.getElementById('contenedor-periodos');
    contenedor.innerHTML = '';

    let periodosExtraidos = [];

    for (let i = 0; i < files.length; i++) {
        const text = await files[i].text();
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(text, "text/xml");

        if (i === 0) {
            const nodoLegajo = xmlDoc.getElementsByTagName('nro_legaj')[0];
            const nodoAgente = xmlDoc.getElementsByTagName('agente')[0];
            if (nodoLegajo) legajoGlobal = nodoLegajo.textContent;
            if (nodoAgente) agenteGlobal = nodoAgente.textContent;
        }

        let periodoStr = "";
        let sortKey = 0;
        const nodoLiq = xmlDoc.getElementsByTagName('liquidacion')[0];
        if (nodoLiq) {
            const match = nodoLiq.textContent.match(/mes de (.*?) de (\d{4})/i);
            if (match) {
                const mesNombre = match[1].toLowerCase();
                const mesNum = mesesEspanol[mesNombre] || "00";
                periodoStr = `${mesNum}/${match[2]}`;
                sortKey = parseInt(`${match[2]}${mesNum}`);
            }
        }

        let haberes = 0;
        const nodoTotales = xmlDoc.getElementsByTagName('totales_legajo')[0];
        if (nodoTotales) {
            const nodoHaberes = nodoTotales.getElementsByTagName('rem_conap')[0];
            if (nodoHaberes) {
                haberes = parseFloat(nodoHaberes.textContent.replace(/\./g, '').replace(',', '.'));
            }
        }

        periodosExtraidos.push({ periodoStr, sortKey, haberes });
    }

    periodosExtraidos.sort((a, b) => a.sortKey - b.sortKey);

    if (periodosExtraidos.length > 0) {
        document.getElementById('mesBase').value = periodosExtraidos[0].periodoStr;
    }

    periodosExtraidos.forEach(p => {
        agregarFilaPeriodo(p.periodoStr, p.haberes);
    });
}

function agregarFilaPeriodo(periodo = "", haberes = "") {
    const container = document.getElementById('contenedor-periodos');
    const div = document.createElement('div');

    div.className = 'form-row periodo-box';
    div.innerHTML = `
        <span class="remove-period" onclick="this.parentElement.remove()" title="Eliminar este periodo">X</span>
        <div class="form-group">
            <label>Período</label>
            <input type="text" readonly class="input-periodo input-readonly" value="${periodo}">
        </div>
        <div class="form-group">
            <label>Días ILT</label>
            <input type="number" class="input-dias" placeholder="Cargar manual">
        </div>
        <div class="form-group">
            <label>Remuneración abonada ($)</label>
            <input type="number" step="0.01" value="${haberes}" readonly class="input-remun input-readonly">
        </div>
    `;
    container.appendChild(div);
}

function procesarSiniestro() {
    const siniestro = document.getElementById('nroSiniestro').value.trim();
    const liquidadoART = parseFloat(document.getElementById('liquidadoArt').value);
    const mesBase = document.getElementById('mesBase').value.trim();

    if (!siniestro || isNaN(liquidadoART) || !mesBase) {
        alert("Faltan datos generales del siniestro o subir los XML correspondientes."); return;
    }

    // Validar formato de siniestro (ej: 1-123456)
    const regexSiniestro = /^\d+-\d+$/;
    if (!regexSiniestro.test(siniestro)) {
        alert("El N° de Siniestro debe tener el formato de números separados por un guión (Ej: 1-123456).");
        return;
    }

    // Si no hay RIPTE, advierti pero NO corta la ejecución
    let tieneRipte = true;
    if (!tablaRipte[mesBase]) {
        alert("Advertencia: El RIPTE para el mes base " + mesBase + " no está cargado. Se calcularán los totales del siniestro sin el ajuste por RIPTE.");
        tieneRipte = false;
    }

    const cajasPeriodos = document.querySelectorAll('.periodo-box');
    if (cajasPeriodos.length === 0) {
        alert("Debe haber al menos un período extraído de los XML."); return;
    }

    let periodosObj = [];
    let totalCorrecto = 0;
    let errorDias = false;

    cajasPeriodos.forEach(caja => {
        const mes = caja.querySelector('.input-periodo').value;
        const inputDias = caja.querySelector('.input-dias').value;

        if (inputDias === "") {
            errorDias = true;
        }

        const dias = parseInt(inputDias) || 0;
        const remun = parseFloat(caja.querySelector('.input-remun').value) || 0;

        const valorDiario = (remun / 30) * (13 / 12);
        const iltPeriodo = valorDiario * dias;
        const cuotaArtMes = tablaCostosART[mes] || 0;

        const contribProporcional = (iltPeriodo * 0.245) + cuotaArtMes;

        totalCorrecto += (iltPeriodo + contribProporcional);

        periodosObj.push({
            mes, dias, remun, valorDiario, iltPeriodo, contrib: contribProporcional
        });
    });

    if (errorDias) {
        alert("Por favor, completá la cantidad de Días ILT para todos los períodos."); return;
    }

    const difSinRipte = totalCorrecto - liquidadoART;
    const factorRipte = ripteActual / tablaRipte[mesBase];
    const totalAjRipte = totalCorrecto * factorRipte;
    const difConRipte = totalAjRipte - liquidadoART;
    const difSinRipte = totalCorrecto - liquidadoART;

    // Calcula variables RIPTE solo si existe el dato
    let factorRipte = 0, totalAjRipte = 0, difConRipte = 0;
    if (tieneRipte) {
        factorRipte = ripteActual / tablaRipte[mesBase];
        totalAjRipte = totalCorrecto * factorRipte;
        difConRipte = totalAjRipte - liquidadoART;
    }

    const nuevoRegistro = {
        siniestro, legajo: legajoGlobal, nombre: agenteGlobal,
        liquidadoART, totalCorrecto, difSinRipte,
        factorRipte: tieneRipte ? factorRipte.toFixed(4) : "S/D",
        totalAjRipte: tieneRipte ? totalAjRipte : null,
        difConRipte: tieneRipte ? difConRipte : null,
        tieneRipte,
        periodos: periodosObj
    };

    loteSiniestros.push(nuevoRegistro);
    actualizarTablaResumen();

    document.getElementById('nroSiniestro').value = '';
    document.getElementById('liquidadoArt').value = '';
    document.getElementById('mesBase').value = '';
    document.getElementById('xmlFile').value = '';
    document.getElementById('contenedor-periodos').innerHTML = '';
    agenteGlobal = "S/D"; legajoGlobal = "S/D";
}

function actualizarTablaResumen() {
    const tbody = document.getElementById('bodyTablaResumen');
    tbody.innerHTML = '';
    loteSiniestros.forEach((s, idx) => {
        const isFirst = idx === 0;
        const isLast = idx === loteSiniestros.length - 1;

        tbody.innerHTML += `
            <tr>
                <td class="text-center">${s.siniestro}</td>
                <td class="text-left">${s.nombre}</td>
                <td>${formatMoney(s.totalCorrecto)}</td>
                <td>${formatMoney(s.liquidadoART)}</td>
                <td class="${s.tieneRipte ? '' : 'rojo'}">
                    ${s.tieneRipte ? formatMoney(s.difConRipte) : 'S/D'}
                </td>
                <td class="text-center" style="white-space: nowrap;">
                    <button class="btn-move" onclick="moverSiniestro(${idx}, -1)" ${isFirst ? 'disabled' : ''} title="Subir">▲</button>
                    <button class="btn-move" onclick="moverSiniestro(${idx}, 1)" ${isLast ? 'disabled' : ''} title="Bajar">▼</button>
                    <button class="btn-danger" onclick="borrarSiniestro(${idx})">Eliminar</button>
                </td>
            </tr>
        `;
    });
}

function borrarSiniestro(idx) {
    loteSiniestros.splice(idx, 1);
    actualizarTablaResumen();
}

function moverSiniestro(idx, direccion) {
    const nuevoIdx = idx + direccion;

    // Verificam que no se salga de los límites del array por seguridad
    if (nuevoIdx < 0 || nuevoIdx >= loteSiniestros.length) return;

    // Intercambiamos los elementos en el array
    const temp = loteSiniestros[idx];
    loteSiniestros[idx] = loteSiniestros[nuevoIdx];
    loteSiniestros[nuevoIdx] = temp;

    // Refresca la tabla visual para que coincida con el nuevo orden del array
    actualizarTablaResumen();
}

function getColorClass(monto) {
    return monto < 0 ? 'rojo' : 'verde';
}

function prepararImpresion() {
    if (loteSiniestros.length === 0) {
        alert("No hay siniestros cargados para imprimir.");
        return;
    }

    const expte = document.getElementById('inputExpte').value.trim();
    const lote = document.getElementById('inputLote').value.trim();

    if (!expte || !lote) {
        alert("Por favor, ingresá el N° de Expediente General y la Fecha del Lote Depositado antes de generar el informe.");
        return;
    }

    // 1. Validar formato Expediente (números/año, ej: 0001/2026)
    const regexExpte = /^\d+\/\d{4}$/;
    if (!regexExpte.test(expte)) {
        alert("El N° de Expediente debe tener el formato xxxx/xxxx (Ej: 0001/2026).");
        return;
    }

    // 2. Validar formato Fecha (DD/MM/AAAA)
    const regexFecha = /^(\d{2})\/(\d{2})\/(\d{4})$/;
    const matchFecha = lote.match(regexFecha);

    if (!matchFecha) {
        alert("La Fecha del Lote debe tener el formato DD/MM/AAAA (Ej: 02/03/2026).");
        return;
    }

    // 3. Extraer día, mes y año para validar rango y existencia de la fecha
    const dia = parseInt(matchFecha[1], 10);
    const mes = parseInt(matchFecha[2], 10) - 1;
    const anio = parseInt(matchFecha[3], 10);
    const fechaIngresada = new Date(anio, mes, dia);

    // Validar que sea un día real en el calendario
    if (fechaIngresada.getFullYear() !== anio || fechaIngresada.getMonth() !== mes || fechaIngresada.getDate() !== dia) {
        alert("La fecha ingresada no existe en el calendario.");
        return;
    }

    // 4. Validar Límites (Desde 01/01/1990 hasta Hoy)
    const fechaMinima = new Date(1990, 0, 1);
    const fechaActual = new Date();
    fechaActual.setHours(23, 59, 59, 999);

    if (fechaIngresada < fechaMinima || fechaIngresada > fechaActual) {
        alert("La fecha debe ser posterior a Enero de 1990 y no puede ser una fecha en el futuro.");
        return;
    }

    document.getElementById('outExpte').textContent = expte;
    document.getElementById('notaExpte').textContent = expte;
    document.getElementById('outLote').textContent = lote;
    document.getElementById('notaLote').textContent = lote;
    
    // Obtener la fecha actual para el reporte
    const hoy = new Date();
    const diaHoy = String(hoy.getDate()).padStart(2, '0');
    const mesHoy = String(hoy.getMonth() + 1).padStart(2, '0');
    const anioHoy = hoy.getFullYear();
    const horaHoy = String(hoy.getHours()).padStart(2, '0');
    const minHoy = String(hoy.getMinutes()).padStart(2, '0');
    
    const elementoFecha = document.getElementById('notaFecha');
    if(elementoFecha) {
        elementoFecha.textContent = `${diaHoy}/${mesHoy}/${anioHoy} ${horaHoy}:${minHoy}`;
    }

    const tablaFinal = document.getElementById('tablaFinal');

    // Limpiar tbodys viejos
    const tbodiesExistentes = tablaFinal.querySelectorAll('tbody');
    tbodiesExistentes.forEach(tb => tb.remove());

    let sumTotalCorrecto = 0, sumLiqArt = 0, sumDifSinRipte = 0, sumTotalAjRipte = 0, sumDifConRipte = 0;
    let algunRipteFaltante = false;

    loteSiniestros.forEach(s => {
        // Genera un tbody por agente para evitar cortes en Chrome
        const tbody = document.createElement('tbody');
        const rowSpan = s.periodos.length;

        s.periodos.forEach((p, idx) => {
            let tr = document.createElement('tr');

            if (idx === 0) {
                tr.innerHTML += `<td rowspan="${rowSpan}" class="text-center">${s.siniestro}</td>`;
                tr.innerHTML += `<td rowspan="${rowSpan}" class="text-center">${s.legajo}</td>`;
                tr.innerHTML += `<td rowspan="${rowSpan}" class="text-left" style="width: 120px;">${s.nombre}</td>`;
            }

            tr.innerHTML += `
                <td class="text-center">${p.mes}</td>
                <td class="text-center">${p.dias}</td>
                <td>${formatMoney(p.remun)}</td>
                <td>${formatMoney(p.valorDiario)}</td>
                <td>${formatMoney(p.iltPeriodo)}</td>
                <td>${formatMoney(p.contrib)}</td>
            `;

            if (idx === 0) {
                tr.innerHTML += `<td rowspan="${rowSpan}">${formatMoney(s.totalCorrecto)}</td>`;
                tr.innerHTML += `<td rowspan="${rowSpan}">${formatMoney(s.liquidadoART)}</td>`;
                tr.innerHTML += `<td rowspan="${rowSpan}" class="${getColorClass(s.difSinRipte)}">${formatMoney(s.difSinRipte)}</td>`;
                tr.innerHTML += `<td rowspan="${rowSpan}" class="text-center">${s.factorRipte}</td>`;
                tr.innerHTML += `<td rowspan="${rowSpan}">${s.tieneRipte ? formatMoney(s.totalAjRipte) : 'S/D'}</td>`;
                tr.innerHTML += `<td rowspan="${rowSpan}" class="${s.tieneRipte ? getColorClass(s.difConRipte) : 'rojo'}">${s.tieneRipte ? formatMoney(s.difConRipte) : 'S/D'}</td>`;
            }
            tbody.appendChild(tr);
        });

        tablaFinal.appendChild(tbody);

        sumTotalCorrecto += s.totalCorrecto;
        sumLiqArt += s.liquidadoART;
        sumDifSinRipte += s.difSinRipte;

        // Sumam solo si hay RIPTE válido
        if (s.tieneRipte) {
            sumTotalAjRipte += s.totalAjRipte;
            sumDifConRipte += s.difConRipte;
        } else {
            algunRipteFaltante = true;
        }
    });

    // Si faltan RIPTEs, le agregam un asterisco a los totales parciales calculados
    const totalAjString = algunRipteFaltante ? formatMoney(sumTotalAjRipte) + '*' : formatMoney(sumTotalAjRipte);
    const totalDifString = algunRipteFaltante ? formatMoney(sumDifConRipte) + '*' : formatMoney(sumDifConRipte);

    const tbodyTotales = document.createElement('tbody');
    tbodyTotales.innerHTML = `
        <tr class="fila-totales">
            <td colspan="9" class="text-left">TOTAL LOTE (${loteSiniestros.length} siniestros)</td>
            <td>${formatMoney(sumTotalCorrecto)}</td>
            <td>${formatMoney(sumLiqArt)}</td>
            <td class="${getColorClass(sumDifSinRipte)}">${formatMoney(sumDifSinRipte)}</td>
            <td></td>
            <td>${totalAjString}</td>
            <td class="${getColorClass(sumDifConRipte)}">${totalDifString}</td>
        </tr>
    `;
    tablaFinal.appendChild(tbodyTotales);

    window.print();
}
