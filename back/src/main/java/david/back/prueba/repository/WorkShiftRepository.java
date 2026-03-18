package david.back.prueba.repository;

import david.back.prueba.model.WorkShift;
import david.back.prueba.model.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface WorkShiftRepository extends JpaRepository<WorkShift, Long> {

    Optional<WorkShift> findByEmployeeAndEndTimeIsNull(Employee employee);

}