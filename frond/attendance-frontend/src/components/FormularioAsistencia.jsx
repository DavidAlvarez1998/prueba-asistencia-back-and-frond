




const FormularioAsistencia = ({ codigo, setCodigo, manejarRegistro, cargando }) => {
  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-slate-400 mb-2 ml-1">
          Código de Empleado
        </label>
        <input 
          type="text" 
          value={codigo}
          onChange={(e) => setCodigo(e.target.value)}
          disabled={cargando}
          placeholder="Ej: 102030"
          className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 text-center text-2xl text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all disabled:opacity-50"
        />
      </div>

      <div className="flex flex-col gap-4">
        <button 
          onClick={() => manejarRegistro('ENTRADA')}
          disabled={cargando}
          className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 rounded-xl transition-all active:scale-95 disabled:bg-slate-600"
        >
          REGISTRAR ENTRADA
        </button>
        <button 
          onClick={() => manejarRegistro('SALIDA')}
          disabled={cargando}
          className="bg-rose-600 hover:bg-rose-500 text-white font-bold py-4 rounded-xl transition-all active:scale-95 disabled:bg-slate-600"
        >
          REGISTRAR SALIDA
        </button>
      </div>
    </div>
  );
};

export default FormularioAsistencia;