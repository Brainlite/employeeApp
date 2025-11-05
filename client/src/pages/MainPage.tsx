import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useEmployees, useDeleteEmployee, useCreateEmployee, useUpdateEmployee } from '../hooks/useEmployees';
import EmployeeCard from '../components/EmployeeCard';
import EmployeeForm from '../components/EmployeeForm';
import type { Employee } from '../types/Employee';
import './MainPage.css';

const MainPage = () => {
  const { logout, username } = useAuth();
  const { data: employees, isLoading, isError, error } = useEmployees();
  const deleteEmployee = useDeleteEmployee();
  const createEmployee = useCreateEmployee();
  const updateEmployee = useUpdateEmployee();
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | undefined>(undefined);

  const handleDelete = (id: number) => {
    deleteEmployee.mutate(id, {
      onSuccess: () => {
        console.log('Employee deleted successfully');
      },
      onError: (error) => {
        console.error('Failed to delete employee:', error);
        //TODO: change to a toast
        alert('Failed to delete employee. Please try again.');
      },
    });
  };

  const handleEdit = (employee: Employee) => {
    setEditingEmployee(employee);
    setIsFormOpen(true);
  };

  const handleAddNew = () => {
    setEditingEmployee(undefined);
    setIsFormOpen(true);
  };

  const handleFormSubmit = (values: Omit<Employee, 'id'>) => {
    if (editingEmployee) {
      updateEmployee.mutate(
        { id: editingEmployee.id, employee: { ...values, id: editingEmployee.id } },
        {
          onSuccess: () => {
            setIsFormOpen(false);
            setEditingEmployee(undefined);
          },
          onError: (error) => {
            console.error('Failed to update employee:', error);
            //TODO: change to a toast, maybe global error management
            alert('Failed to update employee. Please try again.');
          },
        }
      );
    } else {
      createEmployee.mutate(values, {
        onSuccess: () => {
          setIsFormOpen(false);
        },
        onError: (error) => {
          console.error('Failed to create employee:', error);
          //TODO: change to a toast, maybe global error management
          alert('Failed to create employee. Please try again.');
        },
      });
    }
  };

  const handleFormCancel = () => {
    setIsFormOpen(false);
    setEditingEmployee(undefined);
  };

  return (
    <div className="main-container">
      <header className="main-header">
        <h1>Employee Management</h1>
        <div className="header-right">
          <span className="username">{username}</span>
          <button onClick={logout} className="logout-btn">
            Logout
          </button>
        </div>
      </header>
      
      <div className="content">
        <div className="content-header">
          <h2>Employees</h2>
          <button onClick={handleAddNew} className="add-btn">
            + Add Employee
          </button>
        </div>
        
        <div className="employees-list">
          {isLoading && <p>Loading employees...</p>}
          
          {isError && (
            <p className="error-message">
              Error loading employees: {error instanceof Error ? error.message : 'Unknown error'}
            </p>
          )}
          
          {employees && employees.length > 0 && (
            <div className="employee-grid">
              {employees.map((employee) => (
                <EmployeeCard
                  key={employee.id}
                  employee={employee}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
          
          {employees && employees.length === 0 && (
            <p>No employees found.</p>
          )}
        </div>
      </div>

      {isFormOpen && (
        <EmployeeForm
          employee={editingEmployee}
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
          isSubmitting={createEmployee.isPending || updateEmployee.isPending}
        />
      )}
    </div>
  );
};

export default MainPage;
