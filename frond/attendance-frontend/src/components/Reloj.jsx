




import React, { useState, useEffect } from 'react';

const Reloj = () => {
  const [hora, setHora] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => setHora(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="text-5xl font-mono text-center mb-8 bg-slate-900 py-6 rounded-lg border border-slate-700 text-white shadow-inner">
      {hora}
    </div>
  );
};

export default Reloj;