import React, { useState, useEffect } from 'react';
import { getSensorData } from '../api/supabase';
import WeatherCards from '../components/WeatherCards';

const Dashboard = () => {
    const [historico, setHistorico] = useState([]);
    const [actual, setActual] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            const datos = await getSensorData();
            if (datos.length > 0) {
                setHistorico(datos);
                setActual(datos[0]);
            }
        };

        fetchData();
    }, []);

    return (
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 20px' }}>
            {/* Cabecera del Dashboard */}
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                <h1 style={{ color: '#0f172a', fontSize: '2.5rem', margin: '0 0 10px 0' }}>Estación Meteorológica</h1>
                <p style={{ color: '#64748b', fontSize: '1.1rem', margin: 0 }}>Monitoreo ambiental en tiempo real</p>
            </div>

            {/* Tarjetas de métricas */}
            <WeatherCards data={actual} />

            {/* Contenedor de la Tabla */}
            <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', padding: '24px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
                <h3 style={{ marginTop: 0, color: '#0f172a', fontSize: '1.3rem', marginBottom: '20px' }}>
                    📊 Historial de Lecturas
                </h3>
                
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ backgroundColor: '#f8fafc', borderBottom: '2px solid #e2e8f0' }}>
                                <th style={{ padding: '16px', color: '#475569', fontWeight: '600' }}>Fecha y Hora</th>
                                <th style={{ padding: '16px', color: '#475569', fontWeight: '600' }}>Temperatura (°C)</th>
                                <th style={{ padding: '16px', color: '#475569', fontWeight: '600' }}>Presión (hPa)</th>
                                <th style={{ padding: '16px', color: '#475569', fontWeight: '600' }}>Humedad (%)</th>
                            </tr>
                        </thead>
                        <tbody>
                            {historico.map((registro, index) => (
                                <tr 
                                    key={registro.id} 
                                    style={{ 
                                        borderBottom: '1px solid #f1f5f9', 
                                        backgroundColor: index % 2 === 0 ? '#ffffff' : '#fafafa' // Efecto cebra
                                    }}
                                >
                                    <td style={{ padding: '16px', color: '#334155' }}>
                                        {new Date(registro.created_at).toLocaleString()}
                                    </td>
                                    <td style={{ padding: '16px', color: '#0f172a', fontWeight: '500' }}>{registro.temp}</td>
                                    <td style={{ padding: '16px', color: '#0f172a', fontWeight: '500' }}>{registro.presion}</td>
                                    <td style={{ padding: '16px', color: '#0f172a', fontWeight: '500' }}>{registro.humedad}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;