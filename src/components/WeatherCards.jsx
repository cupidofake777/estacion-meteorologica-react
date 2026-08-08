import React from 'react';

const WeatherCards = ({ data }) => {
    if (!data) return <p style={{textAlign: 'center', color: '#666'}}>Cargando métricas...</p>;

    // Estilos reutilizables para mantener el código limpio
    const cardStyle = {
        backgroundColor: '#ffffff',
        padding: '24px',
        borderRadius: '16px',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        flex: '1',
        minWidth: '220px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        borderTop: '4px solid #0ea5e9' // Detalle de color en el borde superior
    };

    const titleStyle = { margin: 0, fontSize: '1.1rem', color: '#64748b', fontWeight: '500' };
    const valueStyle = { margin: '16px 0 0', fontSize: '2.8rem', fontWeight: '700', color: '#0f172a' };
    const unitStyle = { fontSize: '1.2rem', color: '#94a3b8', fontWeight: 'normal' };

    return (
        <div style={{ display: 'flex', gap: '24px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '40px' }}>
            <div style={cardStyle}>
                <h3 style={titleStyle}>🌡️ Temperatura</h3>
                <p style={valueStyle}>{data.temp} <span style={unitStyle}>°C</span></p>
            </div>
            <div style={cardStyle}>
                <h3 style={titleStyle}>⏲️ Presión</h3>
                <p style={valueStyle}>{data.presion} <span style={unitStyle}>hPa</span></p>
            </div>
            <div style={cardStyle}>
                <h3 style={titleStyle}>💧 Humedad</h3>
                <p style={valueStyle}>{data.humedad} <span style={unitStyle}>%</span></p>
            </div>
        </div>
    );
};

export default WeatherCards;