package david.back.prueba.controller;

import david.back.prueba.model.WorkShift;
import david.back.prueba.service.AttendanceService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import david.back.prueba.DTO.AsistenciaRequest;

@RestController
@RequestMapping("/api/asistencia")
@CrossOrigin(origins = "*")
public class AsistenciaController {

    @Autowired
    private AttendanceService attendanceService; // Usamos el servicio profesional que creaste

    @PostMapping("/registrar")
    public ResponseEntity<?> registrar(@RequestBody AsistenciaRequest request) {
        try {
            if ("ENTRADA".equals(request.getTipo())) {
                WorkShift shift = attendanceService.iniciarJornada(request.getUniqueCode());
                return ResponseEntity.ok("Entrada registrada para: " + shift.getEmployee().getFullName());
            } else if ("SALIDA".equals(request.getTipo())) {
                WorkShift shift = attendanceService.terminarJornada(request.getUniqueCode());
                return ResponseEntity.ok("Salida registrada para: " + shift.getEmployee().getFullName());
            }
            return ResponseEntity.badRequest().body("Acción no válida");
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}