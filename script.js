function calcular() {
    const tickets = parseFloat(document.getElementById('tickets').value);
    const costeHora = parseFloat(document.getElementById('costeHora').value);
    const tActual = parseFloat(document.getElementById('tiempoActual').value);
    const tIA = parseFloat(document.getElementById('tiempoIA').value);

    const ahorroMinutos = (tActual - tIA) * tickets;
    const ahorroHoras = ahorroMinutos / 60;
    const ahorroEuros = ahorroHoras * costeHora;

    document.getElementById('resultado-texto').innerHTML = `
        <p>Ahorro de tiempo mensual: <strong>${ahorroHoras.toFixed(0)} horas</strong></p>
        <p>Ahorro económico bruto: <strong>${ahorroEuros.toLocaleString()} €/mes</strong></p>
    `;

    const resumen = `RESUMEN DE ANÁLISIS\n` +
        `- Tickets procesados: ${tickets}\n` +
        `- Ahorro de tiempo: ${ahorroHoras.toFixed(0)} horas/mes\n` +
        `- Ahorro económico bruto: ${ahorroEuros.toFixed(2)} €/mes\n` +
        `- Decisión sugerida: Opción B (Cloud Gestionado)\n` +
        `- Métrica de éxito: Reducción del Tiempo Medio de Respuesta en un 33%.`;
    
    document.getElementById('output-resumen').value = resumen;
}