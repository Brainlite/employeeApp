import { useFormik } from 'formik';
import type { Employee } from '../types/Employee';
import './EmployeeForm.css';

interface EmployeeFormProps {
  employee?: Employee;
  onSubmit: (values: Omit<Employee, 'id'>) => void;
  onCancel: () => void;
  isSubmitting?: boolean;
}

const EmployeeForm = ({ employee, onSubmit, onCancel, isSubmitting = false }: EmployeeFormProps) => {
  const formik = useFormik({
    initialValues: {
      firstName: employee?.firstName || '',
      lastName: employee?.lastName || '',
      email: employee?.email || '',
      position: employee?.position || '',
    },
    validate: (values) => {
      const errors: Partial<Record<keyof typeof values, string>> = {};

      if (!values.firstName) {
        errors.firstName = 'First name is required';
      } else if (values.firstName.length > 50) {
        errors.firstName = 'First name must not exceed 50 characters';
      }

      if (!values.lastName) {
        errors.lastName = 'Last name is required';
      } else if (values.lastName.length > 50) {
        errors.lastName = 'Last name must not exceed 50 characters';
      }

      if (!values.email) {
        errors.email = 'Email is required';
      } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)) {
        errors.email = 'Invalid email address';
      } else if (values.email.length > 255) {
        errors.email = 'Email must not exceed 255 characters';
      }

      if (!values.position) {
        errors.position = 'Position is required';
      } else if (values.position.length > 100) {
        errors.position = 'Position must not exceed 100 characters';
      }

      return errors;
    },
    onSubmit: (values) => {
      onSubmit(values);
    },
  });

  return (
    <div className="employee-form-overlay">
      <div className="employee-form-container">
        <h2>{employee ? 'Edit Employee' : 'Add New Employee'}</h2>

        <form onSubmit={formik.handleSubmit}>
          <div className="form-group">
            <label htmlFor="firstName">First Name *</label>
            <input
              id="firstName"
              name="firstName"
              type="text"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.firstName}
              className={formik.touched.firstName && formik.errors.firstName ? 'error' : ''}
            />
            {formik.touched.firstName && formik.errors.firstName && (
              <div className="error-message">{formik.errors.firstName}</div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="lastName">Last Name *</label>
            <input
              id="lastName"
              name="lastName"
              type="text"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.lastName}
              className={formik.touched.lastName && formik.errors.lastName ? 'error' : ''}
            />
            {formik.touched.lastName && formik.errors.lastName && (
              <div className="error-message">{formik.errors.lastName}</div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              id="email"
              name="email"
              type="email"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.email}
              className={formik.touched.email && formik.errors.email ? 'error' : ''}
            />
            {formik.touched.email && formik.errors.email && (
              <div className="error-message">{formik.errors.email}</div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="position">Position *</label>
            <input
              id="position"
              name="position"
              type="text"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.position}
              className={formik.touched.position && formik.errors.position ? 'error' : ''}
            />
            {formik.touched.position && formik.errors.position && (
              <div className="error-message">{formik.errors.position}</div>
            )}
          </div>

          <div className="form-actions">
            <button type="button" onClick={onCancel} className="cancel-btn" disabled={isSubmitting}>
              Cancel
            </button>
            <button type="submit" className="submit-btn" disabled={isSubmitting || !formik.isValid}>
              {isSubmitting ? 'Saving...' : (employee ? 'Update' : 'Create')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EmployeeForm;
