import React, { useEffect, useState } from 'react';
import EmployeeTable from './EmployeeTable';
import AddEmployee from './AddEmployee';
import { DeleteEmployeeById, GetAllEmployees } from '../api';
import { ToastContainer } from 'react-toastify';
import { notify } from '../utils';


const EmployeeManagementApp = () => {
    const [showModal, setShowModal] = useState(false);
    const [employeeObj, setEmployeeObj] = useState(null)
    const [selectedDepartment, setSelectedDepartment] = useState('all');
    const [employeesData, setEmployeesData] = useState({
        employees: [],
        pagination: {
            currentPage: 1,
            pageSize: 5,
            totalEmployees: 0,
            totalPages: 0
        }
    });
    
    const departments = ['all', 'HR', 'Engineering', 'Marketing', 'Sales', 'Finance', 'Operations'];

    const fetchEmployees = async (search = '', page = 1, limit = 5, department = selectedDepartment) => {
        console.log('Called fetchEmployees')
        try {
            const data =
                await GetAllEmployees(search, page, limit, department);
            console.log(data);
            setEmployeesData(data);
        } catch (err) {
            alert('Error', err);
        }
    }
    useEffect(() => {
        fetchEmployees();
    }, [])


    const handleSearch = (e) => {
        fetchEmployees(e.target.value, 1, 5, selectedDepartment)
    }

    const handleDepartmentFilter = (e) => {
        const department = e.target.value;
        setSelectedDepartment(department);
        fetchEmployees('', 1, 5, department);
    }

    const handleUpdateEmployee = async (emp) => {
        setEmployeeObj(emp);
        setShowModal(true);
    }
    return (
        <div className='d-flex flex-column justify-content-center align-items-center w-100 p-4' style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
            <div className='text-center mb-4'>
                <h1 className='display-4 fw-bold text-primary mb-2'>Employee Management</h1>
                <p className='lead text-muted'>Manage your team efficiently</p>
            </div>
            <div className='w-100 d-flex justify-content-center'>
                <div className='shadow-lg rounded-3 bg-white p-4' style={{ width: '90%', maxWidth: '1200px' }}>
                    <div className='row g-3 mb-4'>
                        <div className='col-md-3'>
                            <button className='btn btn-primary btn-lg w-100 shadow-sm'
                                onClick={() => setShowModal(true)}>
                                <i className='bi bi-plus-circle me-2'></i>Add Employee
                            </button>
                        </div>
                        <div className='col-md-4'>
                            <div className='input-group'>
                                <span className='input-group-text bg-primary text-white'>
                                    <i className='bi bi-search'></i>
                                </span>
                                <input
                                    onChange={handleSearch}
                                    type="text"
                                    placeholder="Search employees..."
                                    className='form-control form-control-lg'
                                />
                            </div>
                        </div>
                        <div className='col-md-5'>
                            <div className='input-group'>
                                <span className='input-group-text bg-success text-white'>
                                    <i className='bi bi-funnel'></i>
                                </span>
                                <select 
                                    className='form-select form-select-lg'
                                    value={selectedDepartment}
                                    onChange={handleDepartmentFilter}
                                >
                                    {departments.map(dept => (
                                        <option key={dept} value={dept}>
                                            {dept === 'all' ? 'All Departments' : dept}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>
                    <EmployeeTable
                        employees={employeesData.employees}
                        pagination={employeesData.pagination}
                        fetchEmployees={fetchEmployees}
                        handleUpdateEmployee={handleUpdateEmployee}
                    />

                    <AddEmployee
                        fetchEmployees={fetchEmployees}
                        showModal={showModal}
                        setShowModal={setShowModal}
                        employeeObj={employeeObj}
                    />
                </div>
            </div>
            <ToastContainer
                position='top-right'
                autoClose={3000}
                hideProgressBar={false}
            />
        </div>
    );
};

export default EmployeeManagementApp;
