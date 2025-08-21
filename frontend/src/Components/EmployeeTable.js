import React from 'react'
import { Link } from 'react-router-dom'
import { DeleteEmployeeById } from '../api';
import { notify } from '../utils';


function EmployeeTable({
    employees, pagination,
    fetchEmployees, handleUpdateEmployee }) {
    const headers = ['Photo', 'Name', 'Email', 'Phone', 'Department', 'Actions'];
    const { currentPage = 1, totalPages = 1 } = pagination || {};

    const handleNextPage = () => {
        if (currentPage < totalPages) {
            handlePagination(currentPage + 1);
        }
    };

    const handlePreviousPage = () => {
        if (currentPage > 1) {
            handlePagination(currentPage - 1);
        }
    };
    const handlePagination = (currentPage) => {
        fetchEmployees('', currentPage, 5)
    }

    const handleDeleteEmployee = async (id) => {
        try {
            const { success, message } = await DeleteEmployeeById(id);
            if (success) {
                notify(message, 'success')
            } else {
                notify(message, 'error')
            }
            fetchEmployees();
        } catch (err) {
            console.error(err);
            notify('Failed to delete Employee', 'error')
        }
    }


    const TableRow = ({ employee }) => {
        return <tr className='align-middle'>
            <td style={{ width: '60px' }}>
                {employee.profileImage ? (
                    <img
                        src={employee.profileImage}
                        alt={employee.name}
                        className='rounded-circle shadow-sm'
                        style={{ width: '48px', height: '48px', objectFit: 'cover' }}
                    />
                ) : (
                    <div className='bg-gradient bg-secondary rounded-circle d-flex align-items-center justify-content-center text-white fw-bold' 
                         style={{ width: '48px', height: '48px' }}>
                        {employee.name?.charAt(0)?.toUpperCase()}
                    </div>
                )}
            </td>
            <td>
                <Link to={`/employee/${employee._id}`} className="text-decoration-none fw-semibold text-primary">
                    {employee.name}
                </Link>
            </td>
            <td className='text-muted'>{employee.email}</td>
            <td className='text-muted'>{employee.phone}</td>
            <td>
                <span className='badge bg-info text-dark'>{employee.department}</span>
            </td>
            <td>
                <div className='btn-group' role='group'>
                    <button
                        className='btn btn-outline-warning btn-sm'
                        data-bs-toggle="tooltip"
                        data-bs-placement="top"
                        title="Edit Employee"
                        onClick={() => handleUpdateEmployee(employee)}
                    >
                        <i className='bi bi-pencil-fill'></i>
                    </button>
                    <button
                        className='btn btn-outline-danger btn-sm'
                        data-bs-toggle="tooltip"
                        data-bs-placement="top"
                        title="Delete Employee"
                        onClick={() => handleDeleteEmployee(employee._id)}
                    >
                        <i className='bi bi-trash-fill'></i>
                    </button>
                </div>
            </td>
        </tr>
    }
    const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1);

    return (
        <>
            <div className='table-responsive'>
                <table className='table table-hover table-striped shadow-sm'>
                    <thead className='table-dark'>
                        <tr>
                            {
                                headers.map((header, i) => (
                                    <th key={i} className='fw-bold'>{header}</th>
                                ))
                            }
                        </tr>
                    </thead>
                    <tbody>
                        {
                            !employees || employees.length === 0 ? 
                                <tr><td colSpan={headers.length} className='text-center py-4'>
                                    <div className='text-muted'>
                                        <i className='bi bi-inbox fs-1 d-block mb-2'></i>
                                        <h5>No employees found</h5>
                                        <p>Try adjusting your search or filter criteria</p>
                                    </div>
                                </td></tr>
                                : employees.map((emp) => (
                                    <TableRow employee={emp} key={emp._id} />
                                ))
                        }
                    </tbody>
                </table>
            </div>

            <div className="d-flex justify-content-between align-items-center my-4 p-3 bg-light rounded">
                <div className="d-flex align-items-center">
                    <span className="badge bg-primary fs-6 me-3">Page {currentPage} of {totalPages}</span>
                    <small className="text-muted">Showing {employees?.length || 0} employees</small>
                </div>
                <div className="d-flex align-items-center">
                    <button
                        className="btn btn-outline-primary me-2 shadow-sm"
                        onClick={handlePreviousPage}
                        disabled={currentPage === 1}
                    >
                        <i className="bi bi-chevron-left me-1"></i>Previous
                    </button>
                    <div className="btn-group me-2" role="group">
                        {pageNumbers.slice(0, 5).map(page => (
                            <button
                                key={page}
                                className={`btn ${currentPage === page ? 'btn-primary' : 'btn-outline-primary'} shadow-sm`}
                                onClick={() => handlePagination(page)}
                            >
                                {page}
                            </button>
                        ))}
                    </div>
                    <button
                        className="btn btn-outline-primary shadow-sm"
                        onClick={handleNextPage}
                        disabled={currentPage === totalPages}
                    >
                        Next<i className="bi bi-chevron-right ms-1"></i>
                    </button>
                </div>
            </div>

        </>
    )
}

export default EmployeeTable