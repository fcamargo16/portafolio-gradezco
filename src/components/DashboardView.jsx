import React, { useState } from 'react';
import { BookOpen, User, Award, TrendingUp, CheckCircle, Clock, Heart } from 'lucide-react';
import { cursos, cursosCronograma2027, TOTAL_EMPLEADOS } from '../data/data';

const datosMes = {
  marzo: {
    cumplimiento: {
      general: 67,
      meta: 80,
      detalle: [
        { nombre: 'Alimentos',        porcentaje: '93%' },
        { nombre: 'Aceites',          porcentaje: '61%' },
        { nombre: 'Nutrición Animal', porcentaje: '28%' },
        { nombre: 'Aseo',             porcentaje: '89%' },
      ],
    },
    eficacia: {
      general: 96,
      meta: 75,
      evaluacionesRealizadas: 26,
      aprobadas: 24,
      promedio: '96%',
    },
    satisfaccion: {
      puntaje: 4.6,
      meta: 4.0,
      encuestas: 68,
      muySatisfechos: '51',
      satisfechos: '17',
    },
    induccion: {
      general: 100,
      meta: 70,
      empleados: '31',
      totalEmpleados: '31',
      promedio: '93%',
      tiempo: '1 hora',
    },
  },
  abril: {
    cumplimiento: {
      general: 72,
      meta: 80,
      detalle: [
        { nombre: 'Alimentos',        porcentaje: '98%' },
        { nombre: 'Aceites',          porcentaje: '66%' },
        { nombre: 'Nutrición Animal', porcentaje: '33%' },
        { nombre: 'Aseo',             porcentaje: '94%' },
      ],
    },
    eficacia: {
      general: 98,
      meta: 75,
      evaluacionesRealizadas: 32,
      aprobadas: 24,
      promedio: '98%',
    },
    satisfaccion: {
      puntaje: 4.8,
      meta: 4.0,
      encuestas: 56,
      muySatisfechos: '49',
      satisfechos: '7',
    },
    induccion: {
      general: 99,
      meta: 70,
      empleados: '26',
      totalEmpleados: '26',
      promedio: '98%',
      tiempo: '1 hora',
    },
  },
  mayo: {
    cumplimiento: {
      general: 86,
      meta: 80,
      detalle: [
        { nombre: 'Alimentos',        porcentaje: '97%'  },
        { nombre: 'Aceites',          porcentaje: '87%'  },
        { nombre: 'Nutrición Animal', porcentaje: '100%' },
        { nombre: 'Aseo',             porcentaje: '66%'  },
      ],
    },
    eficacia: {
      general: 0,
      meta: 75,
      evaluacionesRealizadas: 0,
      aprobadas: 0,
      promedio: '0%',
    },
    satisfaccion: {
      puntaje: 4.7,
      meta: 4.0,
      encuestas: 26,
      muySatisfechos: '18',
      satisfechos: '6',
    },
    induccion: {
      general: 98,
      meta: 70,
      empleados: '53',
      totalEmpleados: '53',
      promedio: '99%',
      tiempo: '2 horas',
    },
  },
  junio: {
    cumplimiento: {
      general: 79,
      meta: 80,
      detalle: [
        { nombre: 'Alimentos',        porcentaje: '84%' },
        { nombre: 'Aceites',          porcentaje: '71%' },
        { nombre: 'Nutrición Animal', porcentaje: '76%' },
        { nombre: 'Aseo',             porcentaje: '84%' },
      ],
    },
    eficacia: {
      general: 98,
      meta: 75,
      evaluacionesRealizadas: 6,
      aprobadas: 6,
      promedio: '98%',
    },
    satisfaccion: {
      puntaje: 4.9,
      meta: 4.0,
      encuestas: 64,
      muySatisfechos: '52',
      satisfechos: '10',
    },
    induccion: {
      general: 98,
      meta: 70,
      empleados: '88',
      totalEmpleados: '88',
      promedio: '99%',
      tiempo: '2 horas',
    },
  },
  julio: {
    cumplimiento: {
      general: 86,
      meta: 80,
      detalle: [
        { nombre: 'Alimentos',        porcentaje: '92%' },
        { nombre: 'Aceites',          porcentaje: '93%' },
        { nombre: 'Nutrición Animal', porcentaje: '66%' },
        { nombre: 'Aseo',             porcentaje: '91%' },
      ],
    },
    eficacia: {
      general: 94,
      meta: 75,
      evaluacionesRealizadas: 928,
      aprobadas: 912,
      promedio: '92%',
    },
    satisfaccion: {
      puntaje: 4.8,
      meta: 4.0,
      encuestas: 428,
      muySatisfechos: '408',
      satisfechos: '16',
    },
    induccion: {
      general: 100,
      meta: 70,
      empleados: '61',
      totalEmpleados: '61',
      promedio: '98%',
      tiempo: '2 horas',
    },
  },
  agosto: {
    cumplimiento: {
      general: 81,
      meta: 80,
      detalle: [
        { nombre: 'Alimentos',        porcentaje: '92%' },
        { nombre: 'Aceites',          porcentaje: '44%' },
        { nombre: 'Nutrición Animal', porcentaje: '99%' },
        { nombre: 'Aseo',             porcentaje: '88%' },
      ],
    },
    eficacia: {
      general: 95,
      meta: 75,
      evaluacionesRealizadas: 1890,
      aprobadas: 1754,
      promedio: '96%',
    },
    satisfaccion: {
      puntaje: 4.7,
      meta: 4.0,
      encuestas: 198,
      muySatisfechos: '181',
      satisfechos: '14',
    },
    induccion: {
      general: 100,
      meta: 70,
      empleados: '54',
      totalEmpleados: '54',
      promedio: '96%',
      tiempo: '2 horas',
    },
  },
  septiembre: {
    cumplimiento: {
      general: 95,
      meta: 80,
      detalle: [
        { nombre: 'Alimentos',        porcentaje: '97%' },
        { nombre: 'Aceites',          porcentaje: '95%' },
        { nombre: 'Nutrición Animal', porcentaje: '89%' },
        { nombre: 'Aseo',             porcentaje: '99%' },
      ],
    },
    eficacia: {
      general: 92,
      meta: 90,
      evaluacionesRealizadas: 456,
      aprobadas: 421,
      promedio: '92%',
    },
    satisfaccion: {
      puntaje: 4.4,
      meta: 4.0,
      encuestas: 134,
      muySatisfechos: '112',
      satisfechos: '8',
    },
    induccion: {
      general: 100,
      meta: 70,
      empleados: '42',
      totalEmpleados: '42',
      promedio: '93%',
      tiempo: '2 horas',
    },
  },
  octubre: {
    cumplimiento: {
      general: 91,
      meta: 80,
      detalle: [
        { nombre: 'Alimentos',        porcentaje: '93%' },
        { nombre: 'Aceites',          porcentaje: '93%' },
        { nombre: 'Nutrición Animal', porcentaje: '91%' },
        { nombre: 'Aseo',             porcentaje: '84%' },
      ],
    },
    eficacia: {
      general: 96,
      meta: 90,
      evaluacionesRealizadas: 438,
      aprobadas: 421,
      promedio: '96%',
    },
    satisfaccion: {
      puntaje: 4.8,
      meta: 4.0,
      encuestas: 98,
      muySatisfechos: '92',
      satisfechos: '4',
    },
    induccion: {
      general: 100,
      meta: 70,
      empleados: '32',
      totalEmpleados: '32',
      promedio: '96%',
      tiempo: '2 horas',
    },
  },
  noviembre: {
    cumplimiento: {
      general: 90,
      meta: 80,
      detalle: [
        { nombre: 'Alimentos',        porcentaje: '92%' },
        { nombre: 'Aceites',          porcentaje: '89%' },
        { nombre: 'Nutrición Animal', porcentaje: '90%' },
        { nombre: 'Aseo',             porcentaje: '88%' },
      ],
    },
    eficacia: {
      general: 97,
      meta: 90,
      evaluacionesRealizadas: 68,
      aprobadas: 66,
      promedio: '97%',
    },
    satisfaccion: {
      puntaje: 4.9,
      meta: 4.0,
      encuestas: 72,
      muySatisfechos: '68',
      satisfechos: '3',
    },
    induccion: {
      general: 100,
      meta: 70,
      empleados: '28',
      totalEmpleados: '28',
      promedio: '97%',
      tiempo: '2 horas',
    },
  },
};

const datosMes2027 = {
  enero:      { cumplimiento: { general: 0, meta: 80, detalle: [{ nombre: 'Alimentos', porcentaje: '0%' }, { nombre: 'Aceites', porcentaje: '0%' }, { nombre: 'Nutrición Animal', porcentaje: '0%' }, { nombre: 'Aseo', porcentaje: '0%' }] }, eficacia: { general: 0, meta: 90, evaluacionesRealizadas: 0, aprobadas: 0, promedio: '0%' }, satisfaccion: { puntaje: 0, meta: 4.0, encuestas: 0, muySatisfechos: '0', satisfechos: '0' }, induccion: { general: 0, meta: 70, empleados: '0', totalEmpleados: '0', promedio: '0%', tiempo: '0 horas' } },
  febrero:    { cumplimiento: { general: 0, meta: 80, detalle: [{ nombre: 'Alimentos', porcentaje: '0%' }, { nombre: 'Aceites', porcentaje: '0%' }, { nombre: 'Nutrición Animal', porcentaje: '0%' }, { nombre: 'Aseo', porcentaje: '0%' }] }, eficacia: { general: 0, meta: 90, evaluacionesRealizadas: 0, aprobadas: 0, promedio: '0%' }, satisfaccion: { puntaje: 0, meta: 4.0, encuestas: 0, muySatisfechos: '0', satisfechos: '0' }, induccion: { general: 0, meta: 70, empleados: '0', totalEmpleados: '0', promedio: '0%', tiempo: '0 horas' } },
  marzo:      { cumplimiento: { general: 0, meta: 80, detalle: [{ nombre: 'Alimentos', porcentaje: '0%' }, { nombre: 'Aceites', porcentaje: '0%' }, { nombre: 'Nutrición Animal', porcentaje: '0%' }, { nombre: 'Aseo', porcentaje: '0%' }] }, eficacia: { general: 0, meta: 90, evaluacionesRealizadas: 0, aprobadas: 0, promedio: '0%' }, satisfaccion: { puntaje: 0, meta: 4.0, encuestas: 0, muySatisfechos: '0', satisfechos: '0' }, induccion: { general: 0, meta: 70, empleados: '0', totalEmpleados: '0', promedio: '0%', tiempo: '0 horas' } },
  abril:      { cumplimiento: { general: 0, meta: 80, detalle: [{ nombre: 'Alimentos', porcentaje: '0%' }, { nombre: 'Aceites', porcentaje: '0%' }, { nombre: 'Nutrición Animal', porcentaje: '0%' }, { nombre: 'Aseo', porcentaje: '0%' }] }, eficacia: { general: 0, meta: 90, evaluacionesRealizadas: 0, aprobadas: 0, promedio: '0%' }, satisfaccion: { puntaje: 0, meta: 4.0, encuestas: 0, muySatisfechos: '0', satisfechos: '0' }, induccion: { general: 0, meta: 70, empleados: '0', totalEmpleados: '0', promedio: '0%', tiempo: '0 horas' } },
  mayo:       { cumplimiento: { general: 0, meta: 80, detalle: [{ nombre: 'Alimentos', porcentaje: '0%' }, { nombre: 'Aceites', porcentaje: '0%' }, { nombre: 'Nutrición Animal', porcentaje: '0%' }, { nombre: 'Aseo', porcentaje: '0%' }] }, eficacia: { general: 0, meta: 90, evaluacionesRealizadas: 0, aprobadas: 0, promedio: '0%' }, satisfaccion: { puntaje: 0, meta: 4.0, encuestas: 0, muySatisfechos: '0', satisfechos: '0' }, induccion: { general: 0, meta: 70, empleados: '0', totalEmpleados: '0', promedio: '0%', tiempo: '0 horas' } },
  junio:      { cumplimiento: { general: 0, meta: 80, detalle: [{ nombre: 'Alimentos', porcentaje: '0%' }, { nombre: 'Aceites', porcentaje: '0%' }, { nombre: 'Nutrición Animal', porcentaje: '0%' }, { nombre: 'Aseo', porcentaje: '0%' }] }, eficacia: { general: 0, meta: 90, evaluacionesRealizadas: 0, aprobadas: 0, promedio: '0%' }, satisfaccion: { puntaje: 0, meta: 4.0, encuestas: 0, muySatisfechos: '0', satisfechos: '0' }, induccion: { general: 0, meta: 70, empleados: '0', totalEmpleados: '0', promedio: '0%', tiempo: '0 horas' } },
  julio:      { cumplimiento: { general: 0, meta: 80, detalle: [{ nombre: 'Alimentos', porcentaje: '0%' }, { nombre: 'Aceites', porcentaje: '0%' }, { nombre: 'Nutrición Animal', porcentaje: '0%' }, { nombre: 'Aseo', porcentaje: '0%' }] }, eficacia: { general: 0, meta: 90, evaluacionesRealizadas: 0, aprobadas: 0, promedio: '0%' }, satisfaccion: { puntaje: 0, meta: 4.0, encuestas: 0, muySatisfechos: '0', satisfechos: '0' }, induccion: { general: 0, meta: 70, empleados: '0', totalEmpleados: '0', promedio: '0%', tiempo: '0 horas' } },
  agosto:     { cumplimiento: { general: 0, meta: 80, detalle: [{ nombre: 'Alimentos', porcentaje: '0%' }, { nombre: 'Aceites', porcentaje: '0%' }, { nombre: 'Nutrición Animal', porcentaje: '0%' }, { nombre: 'Aseo', porcentaje: '0%' }] }, eficacia: { general: 0, meta: 90, evaluacionesRealizadas: 0, aprobadas: 0, promedio: '0%' }, satisfaccion: { puntaje: 0, meta: 4.0, encuestas: 0, muySatisfechos: '0', satisfechos: '0' }, induccion: { general: 0, meta: 70, empleados: '0', totalEmpleados: '0', promedio: '0%', tiempo: '0 horas' } },
  septiembre: { cumplimiento: { general: 0, meta: 80, detalle: [{ nombre: 'Alimentos', porcentaje: '0%' }, { nombre: 'Aceites', porcentaje: '0%' }, { nombre: 'Nutrición Animal', porcentaje: '0%' }, { nombre: 'Aseo', porcentaje: '0%' }] }, eficacia: { general: 0, meta: 90, evaluacionesRealizadas: 0, aprobadas: 0, promedio: '0%' }, satisfaccion: { puntaje: 0, meta: 4.0, encuestas: 0, muySatisfechos: '0', satisfechos: '0' }, induccion: { general: 0, meta: 70, empleados: '0', totalEmpleados: '0', promedio: '0%', tiempo: '0 horas' } },
  octubre:    { cumplimiento: { general: 0, meta: 80, detalle: [{ nombre: 'Alimentos', porcentaje: '0%' }, { nombre: 'Aceites', porcentaje: '0%' }, { nombre: 'Nutrición Animal', porcentaje: '0%' }, { nombre: 'Aseo', porcentaje: '0%' }] }, eficacia: { general: 0, meta: 90, evaluacionesRealizadas: 0, aprobadas: 0, promedio: '0%' }, satisfaccion: { puntaje: 0, meta: 4.0, encuestas: 0, muySatisfechos: '0', satisfechos: '0' }, induccion: { general: 0, meta: 70, empleados: '0', totalEmpleados: '0', promedio: '0%', tiempo: '0 horas' } },
  noviembre:  { cumplimiento: { general: 0, meta: 80, detalle: [{ nombre: 'Alimentos', porcentaje: '0%' }, { nombre: 'Aceites', porcentaje: '0%' }, { nombre: 'Nutrición Animal', porcentaje: '0%' }, { nombre: 'Aseo', porcentaje: '0%' }] }, eficacia: { general: 0, meta: 90, evaluacionesRealizadas: 0, aprobadas: 0, promedio: '0%' }, satisfaccion: { puntaje: 0, meta: 4.0, encuestas: 0, muySatisfechos: '0', satisfechos: '0' }, induccion: { general: 0, meta: 70, empleados: '0', totalEmpleados: '0', promedio: '0%', tiempo: '0 horas' } },
  diciembre:  { cumplimiento: { general: 0, meta: 80, detalle: [{ nombre: 'Alimentos', porcentaje: '0%' }, { nombre: 'Aceites', porcentaje: '0%' }, { nombre: 'Nutrición Animal', porcentaje: '0%' }, { nombre: 'Aseo', porcentaje: '0%' }] }, eficacia: { general: 0, meta: 90, evaluacionesRealizadas: 0, aprobadas: 0, promedio: '0%' }, satisfaccion: { puntaje: 0, meta: 4.0, encuestas: 0, muySatisfechos: '0', satisfechos: '0' }, induccion: { general: 0, meta: 70, empleados: '0', totalEmpleados: '0', promedio: '0%', tiempo: '0 horas' } },
};

const mesesDisponibles2026 = ['marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre'];
const mesesDisponibles2027 = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

const DashboardView = () => {
  const [añoActivo, setAñoActivo]   = useState('2026');
  const [mesActivo, setMesActivo]   = useState('noviembre');

  const mesesDisponibles = añoActivo === '2026' ? mesesDisponibles2026 : mesesDisponibles2027;
  const datos = añoActivo === '2026' ? datosMes[mesActivo] : datosMes2027[mesActivo];

  const tasaCompletacion = datos?.cumplimiento?.general ?? 0;

  return (
    <div className="dashboard-container">
      {/* Métricas generales */}
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-header">
            <BookOpen size={32} color="#121e4b" />
            <span className="metric-value">{cursos.length}</span>
          </div>
          <p className="metric-label">Cursos Totales</p>
        </div>
        <div className="metric-card">
          <div className="metric-header">
            <User size={32} color="#121e4b" />
            <span className="metric-value">{TOTAL_EMPLEADOS}</span>
          </div>
          <p className="metric-label">Empleados</p>
        </div>
        <div className="metric-card">
          <div className="metric-header">
            <Award size={32} color="#121e4b" />
            <span className="metric-value">{tasaCompletacion}%</span>
          </div>
          <p className="metric-label">Tasa Cumplimiento</p>
        </div>
        <div className="metric-card">
          <div className="metric-header">
            <TrendingUp size={32} color="#121e4b" />
            <span className="metric-value">8.2</span>
          </div>
          <p className="metric-label">Cursos por Empleado</p>
        </div>
      </div>

      <div className="divider-heart">
        <div className="divider-line"></div>
        <Heart size={24} color="#ff0000" fill="#ff0000" />
        <div className="divider-line"></div>
      </div>

      {/* Indicadores con selector de año y mes */}
      <div className="indicadores-section">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
          <h3 className="section-title" style={{ marginBottom: 0 }}>Indicadores de Capacitación</h3>
          {/* Selector de año */}
          <div style={{ display: 'flex', gap: '8px' }}>
            {['2026', '2027'].map((año) => (
              <button
                key={año}
                onClick={() => {
                  setAñoActivo(año);
                  setMesActivo(año === '2026' ? 'noviembre' : 'enero');
                }}
                style={{
                  padding: '8px 24px',
                  borderRadius: '8px',
                  border: '2px solid',
                  borderColor: añoActivo === año ? '#121e4b' : '#d0d3d8',
                  cursor: 'pointer',
                  fontWeight: '700',
                  fontSize: '15px',
                  backgroundColor: añoActivo === año ? '#121e4b' : 'white',
                  color: añoActivo === año ? 'white' : '#121e4b',
                  transition: 'all 0.2s',
                }}
              >
                {año}
              </button>
            ))}
          </div>
        </div>
        {/* Selector de mes */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '24px' }}>
          {mesesDisponibles.map((mes) => (
            <button
              key={mes}
              onClick={() => setMesActivo(mes)}
              style={{
                padding: '8px 20px',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '14px',
                backgroundColor: mesActivo === mes ? '#ff0000' : '#f1f3f5',
                color: mesActivo === mes ? 'white' : '#121e4b',
                transition: 'all 0.2s',
                textTransform: 'capitalize',
              }}
            >
              {mes.charAt(0).toUpperCase() + mes.slice(1)}
            </button>
          ))}
        </div>
        <div className="indicadores-grid">

          {/* Cumplimiento */}
          <div className="indicador-card">
            <div className="indicador-header">
              <div className="indicador-icon-wrapper" style={{ backgroundColor: 'rgba(255, 0, 0, 0.1)' }}>
                <CheckCircle size={28} color="#ff0000" />
              </div>
              <div className="indicador-info">
                <h4 className="indicador-titulo">Cumplimiento</h4>
                <p className="indicador-descripcion">Cobertura de cursos por UN</p>
              </div>
            </div>
            <div className="indicador-valor-principal">
              <span className="indicador-numero">{datos.cumplimiento.general}%</span>
              <span className="indicador-meta">Meta: {datos.cumplimiento.meta}%</span>
            </div>
            <div className="indicador-progress">
              <div className="progress-bar-container">
                <div className="progress-bar-indicador" style={{ width: `${datos.cumplimiento.general}%`, backgroundColor: '#ff0000' }}></div>
              </div>
              <div className="indicador-detalle-un">
                {datos.cumplimiento.detalle.map((item) => (
                  <div key={item.nombre} className="un-item">
                    <span className="un-nombre">{item.nombre}</span>
                    <span className="un-porcentaje">{item.porcentaje}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className={`indicador-status ${datos.cumplimiento.general >= datos.cumplimiento.meta ? 'indicador-status-cumple' : 'indicador-status-pendiente'}`}>
              {datos.cumplimiento.general >= datos.cumplimiento.meta
                ? <><CheckCircle size={16} /><span>Meta cumplida</span></>
                : <><Clock size={16} /><span>En progreso (falta {datos.cumplimiento.meta - datos.cumplimiento.general}%)</span></>
              }
            </div>
          </div>

          {/* Eficacia */}
          <div className="indicador-card">
            <div className="indicador-header">
              <div className="indicador-icon-wrapper" style={{ backgroundColor: 'rgba(255, 0, 0, 0.1)' }}>
                <Award size={28} color="#ff0000" />
              </div>
              <div className="indicador-info">
                <h4 className="indicador-titulo">Eficacia</h4>
                <p className="indicador-descripcion">Resultado de evaluaciones</p>
              </div>
            </div>
            <div className="indicador-valor-principal">
              <span className="indicador-numero">{datos.eficacia.general}%</span>
              <span className="indicador-meta">Meta: {datos.eficacia.meta}%</span>
            </div>
            <div className="indicador-progress">
              <div className="progress-bar-container">
                <div className="progress-bar-indicador" style={{ width: `${datos.eficacia.general}%`, backgroundColor: '#ff0000' }}></div>
              </div>
              <div className="indicador-stats">
                {[
                  { label: 'Evaluaciones realizadas:', value: datos.eficacia.evaluacionesRealizadas },
                  { label: 'Aprobadas (≥70%):', value: datos.eficacia.aprobadas },
                  { label: 'Promedio general:', value: datos.eficacia.promedio },
                ].map((row) => (
                  <div key={row.label} className="stats-row">
                    <span className="stats-label">{row.label}</span>
                    <span className="stats-value">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className={`indicador-status ${datos.eficacia.general >= datos.eficacia.meta ? 'indicador-status-cumple' : 'indicador-status-pendiente'}`}>
              {datos.eficacia.general >= datos.eficacia.meta
                ? <><CheckCircle size={16} /><span>Meta cumplida</span></>
                : <><Clock size={16} /><span>En progreso</span></>
              }
            </div>
          </div>

          {/* Satisfacción */}
          <div className="indicador-card">
            <div className="indicador-header">
              <div className="indicador-icon-wrapper" style={{ backgroundColor: 'rgba(255, 0, 0, 0.1)' }}>
                <Heart size={28} color="#ff0000" fill="#ff0000" />
              </div>
              <div className="indicador-info">
                <h4 className="indicador-titulo">Satisfacción</h4>
                <p className="indicador-descripcion">Resultados de encuestas</p>
              </div>
            </div>
            <div className="indicador-valor-principal">
              <span className="indicador-numero">{datos.satisfaccion.puntaje}/5.0</span>
              <span className="indicador-meta">Meta: {datos.satisfaccion.meta}/5.0</span>
            </div>
            <div className="indicador-progress">
              <div className="progress-bar-container">
                <div className="progress-bar-indicador" style={{ width: `${(datos.satisfaccion.puntaje / 5) * 100}%`, backgroundColor: '#ff0000' }}></div>
              </div>
              <div className="indicador-stats">
                {[
                  { label: 'Encuestas respondidas:', value: datos.satisfaccion.encuestas },
                  { label: 'Muy satisfechos (5★):', value: datos.satisfaccion.muySatisfechos },
                  { label: 'Satisfechos (4★):', value: datos.satisfaccion.satisfechos },
                ].map((row) => (
                  <div key={row.label} className="stats-row">
                    <span className="stats-label">{row.label}</span>
                    <span className="stats-value">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className={`indicador-status ${datos.satisfaccion.puntaje >= datos.satisfaccion.meta ? 'indicador-status-cumple' : 'indicador-status-pendiente'}`}>
              {datos.satisfaccion.puntaje >= datos.satisfaccion.meta
                ? <><CheckCircle size={16} /><span>Meta cumplida</span></>
                : <><Clock size={16} /><span>En progreso</span></>
              }
            </div>
          </div>

          {/* Inducción Corporativa */}
          <div className="indicador-card">
            <div className="indicador-header">
              <div className="indicador-icon-wrapper" style={{ backgroundColor: 'rgba(255, 0, 0, 0.1)' }}>
                <User size={28} color="#ff0000" />
              </div>
              <div className="indicador-info">
                <h4 className="indicador-titulo">Inducción Corporativa</h4>
                <p className="indicador-descripcion">Resultados de reinducción</p>
              </div>
            </div>
            <div className="indicador-valor-principal">
              <span className="indicador-numero">{datos.induccion.general}%</span>
              <span className="indicador-meta">Meta: {datos.induccion.meta}%</span>
            </div>
            <div className="indicador-progress">
              <div className="progress-bar-container">
                <div className="progress-bar-indicador" style={{ width: `${datos.induccion.general}%`, backgroundColor: datos.induccion.general >= datos.induccion.meta ? '#ff0000' : '#babcbe' }}></div>
              </div>
              <div className="indicador-stats">
                {[
                  { label: 'Empleados completados:', value: `${datos.induccion.empleados} / ${datos.induccion.totalEmpleados}` },
                  { label: 'Promedio de calificación:', value: datos.induccion.promedio },
                  { label: 'Tiempo promedio:', value: datos.induccion.tiempo },
                ].map((row) => (
                  <div key={row.label} className="stats-row">
                    <span className="stats-label">{row.label}</span>
                    <span className="stats-value">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className={`indicador-status ${datos.induccion.general >= datos.induccion.meta ? 'indicador-status-cumple' : 'indicador-status-pendiente'}`}>
              {datos.induccion.general >= datos.induccion.meta
                ? <><CheckCircle size={16} /><span>Meta cumplida</span></>
                : <><Clock size={16} /><span>Cerca de la meta (falta {datos.induccion.meta - datos.induccion.general}%)</span></>
              }
            </div>
          </div>

        </div>
      </div>

      <div className="divider-heart">
        <div className="divider-line"></div>
        <Heart size={24} color="#ff0000" fill="#ff0000" />
        <div className="divider-line"></div>
      </div>

      {/* Progreso por Unidad de Negocio (sin Transversal) */}
      <div className="progress-card">
        <h3 className="section-title">Progreso por Unidad de Negocio</h3>
        <div className="progress-list">
          {[
            { un: 'Alimentos',        porcentaje: 97 },
            { un: 'Aceites',          porcentaje: 88 },
            { un: 'Nutrición animal', porcentaje: 86 },
            { un: 'Aseo',             porcentaje: 96 },
          ].map(({ un, porcentaje }) => (
            <div key={un} className="progress-item">
              <div className="progress-header">
                <span className="progress-name">{un}</span>
                <span className="progress-percentage">{porcentaje}%</span>
              </div>
              <div className="progress-bar-container">
                <div className="progress-bar" style={{ width: `${porcentaje}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardView;