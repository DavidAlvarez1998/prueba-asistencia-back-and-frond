package david.back.prueba.service;

import david.back.prueba.model.Employee;
import david.back.prueba.model.WorkShift;
import david.back.prueba.repository.EmployeeRepository;
import david.back.prueba.repository.WorkShiftRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.LocalDateTime;
import java.util.Optional;

@Service
public class AttendanceService {

    @Autowired
    private EmployeeRepository employeeRepository;

    @Autowired
    private WorkShiftRepository workShiftRepository;

    public WorkShift iniciarJornada(String uniqueCode) {
        Employee employee = employeeRepository.findByUniqueCode(uniqueCode)
                .orElseThrow(() -> new RuntimeException("Error: El código '" + uniqueCode + "' no pertenece a ningún empleado."));

        Optional<WorkShift> shiftActivo = workShiftRepository.findByEmployeeAndEndTimeIsNull(employee);
        if (shiftActivo.isPresent()) {
            throw new RuntimeException("Error: El empleado ya tiene una jornada activa iniciada a las " + shiftActivo.get().getStartTime());
        }
        WorkShift newShift = new WorkShift();
        newShift.setEmployee(employee);
        newShift.setStartTime(LocalDateTime.now());
        return workShiftRepository.save(newShift);
    }

    public WorkShift terminarJornada(String uniqueCode) {
        Employee employee = employeeRepository.findByUniqueCode(uniqueCode)
                .orElseThrow(() -> new RuntimeException("Error: El código '" + uniqueCode + "' no pertenece a ningún empleado."));

        WorkShift shift = workShiftRepository.findByEmployeeAndEndTimeIsNull(employee)
                .orElseThrow(() -> new RuntimeException("Error: No se encontró una jornada activa para cerrar."));

        shift.setEndTime(LocalDateTime.now());
        Duration duration = Duration.between(shift.getStartTime(), shift.getEndTime());
        shift.setTotalDurationSeconds(duration.getSeconds());
        return workShiftRepository.save(shift);
    }
}