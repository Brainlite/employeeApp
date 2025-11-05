import type { Employee } from '../types/Employee';
import './EmployeeCard.css';

interface EmployeeCardProps {
  employee: Employee;
  onEdit: (employee: Employee) => void;
  onDelete: (id: number) => void;
}

const EmployeeCard = ({ employee, onEdit, onDelete }: EmployeeCardProps) => {
  const handleDelete = () => {
    //TODO: change to a pretty modal
    if (window.confirm(`Are you sure you want to delete ${employee.firstName} ${employee.lastName}?`)) {
      onDelete(employee.id);
    }
  };

  const handleEdit = () => onEdit(employee);

  return (
    <div className="employee-card">
      <div className="employee-info">
        <h3 className="employee-name">
          {employee.firstName} {employee.lastName}
        </h3>
        <p className="employee-position">{employee.position}</p>
        <p className="employee-email">{employee.email}</p>
      </div>
      <div className="employee-actions">
        <button onClick={handleEdit} className="edit-btn">
          Edit
        </button>
        <button onClick={handleDelete} className="delete-btn">
          Delete
        </button>
      </div>
    </div>
  );
};

export default EmployeeCard;
