




import axios from 'axios';

const API_URL = 'http://localhost:8080/api/asistencia/registrar';

export const registrarAsistencia = async (codigo, tipoAccion) => {
  try {
    const respuesta = await axios.post(API_URL, {
      uniqueCode: codigo, 
      tipo: tipoAccion  
    });
    return respuesta.data;
  } catch (error) {
    throw error.response ? error.response.data : "Error de conexión";
  }
};