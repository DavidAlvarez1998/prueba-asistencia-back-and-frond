

import React, { useState, useEffect } from 'react';
import { registrarAsistencia } from './services/asistenciaService';

function App() {
  const [hora, setHora] = useState(new Date().toLocaleTimeString());
  const [codigo, setCodigo] = useState('');
  const [mensaje, setMensaje] = useState({ texto: '', esError: false });
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setHora(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(timer);
  }, []);

  const manejarRegistro = async (tipo) => {
    if (!codigo) {
      setMensaje({ texto: "Digita tu código de empleado", esError: true });
      return;
    }

    try {
      setCargando(true);
      setMensaje({ texto: "Procesando...", esError: false });

      const respuesta = await registrarAsistencia(codigo, tipo);
      
      setMensaje({ texto: `✅ ${respuesta}`, esError: false });
      setCodigo(''); 
    } catch (error) {
      setMensaje({ texto: ` ${error}`, esError: true });
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-950 text-white">
      <div className="bg-slate-800 p-8 rounded-2xl shadow-2xl w-full max-w-md border border-slate-700">
        <h1 className="text-3xl font-bold text-center mb-2 text-blue-400">Asistencia</h1>
        <p className="text-center text-slate-400 mb-8">{new Date().toLocaleDateString()}</p>
        
        <div className="text-5xl font-mono text-center mb-8 bg-slate-900 py-6 rounded-lg border border-slate-700">
          {hora}
        </div>

        <div className="space-y-6">
          <input 
            type="text" 
            value={codigo}
            onChange={(e) => setCodigo(e.target.value)}
            placeholder="Código Único"
            disabled={cargando}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 text-center text-2xl outline-none focus:ring-2 focus:ring-blue-500 transition-all disabled:opacity-50"
          />

          <div className="flex flex-col gap-4">
            <button 
              onClick={() => manejarRegistro('ENTRADA')}
              disabled={cargando}
              className="bg-emerald-600 hover:bg-emerald-500 py-4 rounded-xl font-bold transition-all active:scale-95 disabled:bg-slate-700"
            >
              REGISTRAR ENTRADA
            </button>
            <button 
              onClick={() => manejarRegistro('SALIDA')}
              disabled={cargando}
              className="bg-rose-600 hover:bg-rose-500 py-4 rounded-xl font-bold transition-all active:scale-95 disabled:bg-slate-700"
            >
              REGISTRAR SALIDA
            </button>
          </div>

          {mensaje.texto && (
            <div className={`text-center p-3 rounded-lg animate-fade-in ${mensaje.esError ? 'bg-red-900/30 text-red-400' : 'bg-emerald-900/30 text-emerald-400'}`}>
              {mensaje.texto}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;