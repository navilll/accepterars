import React, { useEffect, useRef, useState } from 'react';
import { Link, useForm } from '@inertiajs/react'
import Pagination from '@/Components/Pagination';
import { router, usePage } from '@inertiajs/react';
import { ToastContainer, toast } from 'react-toastify';
import _ from "lodash";

const Index = (props) => {
    const { searchTerm, categories, appUsers,appUrl } = props;
    const [query, setQuery] = useState(searchTerm || "");
    const { flash } = usePage().props;
    const modalRef = useRef(null);
    const modalInstance = useRef(null);
    const {processing, get} = useForm();
    const [userIdDelete, setUserIdDelete] = useState(null);
    const [userJobData, setUserJobData] = useState([]);
    
    
    useEffect(() => {
        if (flash.success) {
            toast.success(flash.success);
        }
    }, [flash.success]);

    useEffect(() => {
        const delaySearch = _.debounce(() => {
            router.get("user", { search: query }, { preserveState: true, replace: true });
        }, 300);

        delaySearch();
        return () => delaySearch.cancel();
    }, [query]);

    useEffect(() => {
        if (modalRef.current) {
            modalInstance.current = new bootstrap.Modal(modalRef.current);
        }
    }, []);

    const showDeleteModal = (id) => {
        setUserIdDelete(id);
        modalInstance.current.show();
    };

    const handleConfirmDelete = () => {
        get(route('user.destroy', userIdDelete), {
            onSuccess: () => {
                modalInstance.current.hide();
                setUserIdDelete(null);
            }
        });
    };

    const showUserDataModal = (userData) => {
        const modalAppliedJobDataElement = document.getElementById('appliedjobDataModal');
        const modalAppliedJobDataInstance = new bootstrap.Modal(modalAppliedJobDataElement);
        modalAppliedJobDataInstance.show();
        setUserJobData(userData);
    }

    return (
        <>
            <h1 className="text-muted">App Users List</h1>
            <ToastContainer />
            <div className="card">
                <div className="card-header">
                    <div className="row">
                        <div className="col-md-6 col-8">
                            <div className="input-group input-group-merge">
                                <span className="input-group-text" id="basic-addon-search31"><i className="bx bx-search"></i></span>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Search By Name or Email..."
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    aria-label="Search..."
                                    aria-describedby="basic-addon-search31" 
                                />
                            </div>
                        </div>
                        <div className="col-md-6 col-3">
                        <Link
                            href={route('user.create')}
                            className="btn btn-primary float-end"
                            aria-label="Click me"
                        >
                            <i className='bx bx-plus'></i>
                            <span className='d-none d-sm-inline-block'>Add Users</span>
                        </Link>
                        </div>
                    </div>
                </div>
                <div className="table-responsive text-nowrap">
                    <table className="table table-hover">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>User Rating</th>
                                <th>Subscription</th>
                                <th>Created Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody className="table-border-bottom-0">
                        {appUsers.data.map((user) => (
                            <tr key={user.id}>
                                <td>
                                    <i className="bx bx-user bx-sm me-3"></i>
                                    {user.name}
                                </td>
                                <td>
                                    <i className="bx bx-envelope bx-sm me-3"></i>
                                    {user.email}
                                </td>                              
                                <td>
                                    <i className="bx bx-star bx-sm me-3"></i>
                                    {user.total_rating}
                                </td>
                                <td>
                                    <span className="badge bg-label-warning">{user.subscription_plan}</span>
                                </td>
                                <td>
                                    <i className="bx bx-calendar bx-sm me-3"></i>
                                    {user.created_at}
                                </td>
                                <td>
                                    <div className="dropdown">
                                        <button onClick={() => showUserDataModal(user)} type="button" title="View Details" className="btn btn-outline-secondary p-1 m-1 dropdown-toggle hide-arrow">
                                            <i className="bx bx-show"></i>
                                        </button>
                                        <button aria-label='Click me' type="button" className="btn btn-outline-secondary p-1 m-1 dropdown-toggle hide-arrow" data-bs-toggle="dropdown">
                                            <i className="bx bx-dots-vertical-rounded"></i>
                                        </button>
                                        <div className="dropdown-menu">
                                            <Link aria-label="dropdown action option" className="dropdown-item" href={route("user.edit",user.id)}
                                            ><i className="bx bx-edit-alt me-1"></i> Edit</Link>
                                            <Link aria-label="dropdown action option" className="dropdown-item" href={route("payment.list",user.id)}
                                            ><i className="bx bx-money me-1"></i>Payment History</Link>
                                            <a onClick={() => showDeleteModal(user.id)} aria-label="dropdown action option" className="dropdown-item" href="#"
                                            ><i className="bx bx-trash me-1"></i> Delete</a>
                                        </div>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* <!-- User Data--> */}
            <div className="modal fade" id="appliedjobDataModal" aria-labelledby="attachmentsLabel" tabIndex="-1" aria-hidden="true">
                <div className="modal-dialog modal-dialog-centered modal-lg">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h3 className="modal-title" id="attachmentsLabel">Application Description</h3>
                            <button
                                type="button"
                                className="btn-close"
                                data-bs-dismiss="modal"
                                aria-label="Close"
                            ></button>
                        </div>
                        <div className="modal-body">
                            <div className="mb-3">
                                <img
                                    className='user-image'
                                    src={userJobData.profile_image ? userJobData.profile_image : `${appUrl}/assets/img/profile/1.png`}
                                    style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '6px' }}
                                />
                            </div>
                            <div className="mb-3 justify-content-center d-flex border border-secondary">
                                { userJobData.documents && userJobData.documents.length > 0 ? (
                                    userJobData.documents.map((url, index) => (
                                        url.file_name.includes('.pdf') || url.file_name.includes('.doc') || url.file_name.includes('.docx') ? (
                                            <Link
                                                key={index}
                                                href={`${appUrl}/assets/img/documents/${url.file_name}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="btn btn-outline-primary"
                                            >
                                                <i className="bx bx-file"></i> {url.file_name}
                                            </Link>
                                        ) : (
                                            <img
                                                className='attachments'
                                                key={index}
                                                src={`${appUrl}/assets/img/documents/${url.file_name}`}
                                                alt={`Attachment ${index + 1}`}
                                                style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '6px' }}
                                            />
                                        )  
                                    ))
                                ) : (
                                    <p className="text-muted">No attachments available.</p>
                                )}
                            </div>  
                            <div className="row">
                                <div className="col-md-12 col-12">
                                    <div className="card border border-secondary">
                                        <h5 className="card-header">Details</h5>
                                        <div className="card-body" >
                                            <div className="d-flex mb-3">
                                                <div className="flex-grow-1 row">
                                                    <div className="col-8 col-sm-7 mb-sm-0 mb-2">
                                                        <h6 className="mb-0">Username</h6>
                                                        <small className="text-muted">{userJobData.name}</small>
                                                    </div>
                                                    <div className="col-4 col-sm-5 text-end">
                                                        <button aria-label='Click me'
                                                            type="button"
                                                            disabled={true}
                                                            className="btn btn-icon btn-secondary"
                                                        >
                                                            <i className="bx bx-grid-alt"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="d-flex mb-3">
                                                <div className="flex-grow-1 row">
                                                    <div className="col-8 col-sm-7 mb-sm-0 mb-2">
                                                        <h6 className="mb-0">Emial</h6>
                                                        <small className="text-muted">{userJobData.email}</small>
                                                    </div>
                                                    <div className="col-4 col-sm-5 text-end">
                                                        <button aria-label='Click me'
                                                            type="button"
                                                            disabled={true}
                                                            className="btn btn-icon btn-secondary"
                                                        >
                                                            <i className="bx bx-grid-alt"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="d-flex mb-3">
                                                <div className="flex-grow-1 row">
                                                    <div className="col-8 col-sm-7 mb-sm-0 mb-2">
                                                        <h6 className="mb-0">Phone Number</h6>
                                                        <small className="text-muted">{userJobData.phone ? userJobData.phone : 'NULL'}</small>
                                                    </div>
                                                    <div className="col-4 col-sm-5 text-end">
                                                        <button aria-label='Click me'
                                                            type="button"
                                                            disabled={true}
                                                            className="btn btn-icon btn-secondary"
                                                        >
                                                            <i className="bx bx-grid-alt"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="d-flex mb-3">
                                                <div className="flex-grow-1 row">
                                                    <div className="col-8 col-sm-7 mb-sm-0 mb-2">
                                                        <h6 className="mb-0">Address</h6>
                                                        <small className="text-muted">{userJobData.address ? userJobData.address : 'NULL'}</small>
                                                    </div>
                                                    <div className="col-4 col-sm-5 text-end">
                                                        <button aria-label='Click me'
                                                            type="button"
                                                            disabled={true}
                                                            className="btn btn-icon btn-secondary"
                                                        >
                                                            <i className="bx bx-grid-alt"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="d-flex mb-3">
                                                <div className="flex-grow-1 row">
                                                    <div className="col-8 col-sm-7 mb-sm-0 mb-2">
                                                        <h6 className="mb-0">Serving Since</h6>
                                                        <small className="text-muted">{userJobData.serving_since ? userJobData.serving_since : 'NULL'}</small>
                                                    </div>
                                                    <div className="col-4 col-sm-5 text-end">
                                                        <button aria-label='Click me'
                                                            type="button"
                                                            disabled={true}
                                                            className="btn btn-icon btn-secondary"
                                                        >
                                                            <i className="bx bx-grid-alt"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="d-flex mb-3">
                                                <div className="flex-grow-1 row">
                                                    <div className="col-8 col-sm-7 mb-sm-0 mb-2">
                                                        <h6 className="mb-0">Working As</h6>
                                                        <small className="text-muted">{userJobData.working_as ? userJobData.working_as : 'NULL'}</small>
                                                    </div>
                                                    <div className="col-4 col-sm-5 text-end">
                                                        <button aria-label='Click me'
                                                            type="button"
                                                            disabled={true}
                                                            className="btn btn-icon btn-secondary"
                                                        >
                                                            <i className="bx bx-grid-alt"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="d-flex mb-3">
                                                <div className="flex-grow-1 row">
                                                    <div className="col-8 col-sm-7 mb-sm-0 mb-2">
                                                        <h6 className="mb-0">Company Name</h6>
                                                        <small className="text-muted">{userJobData.company_name ? userJobData.company_name : 'NULL'}</small>
                                                    </div>
                                                    <div className="col-4 col-sm-5 text-end">
                                                        <button aria-label='Click me'
                                                            type="button"
                                                            disabled={true}
                                                            className="btn btn-icon btn-secondary"
                                                        >
                                                            <i className="bx bx-grid-alt"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="d-flex mb-3">
                                                <div className="flex-grow-1 row">
                                                    <div className="col-8 col-sm-7 mb-sm-0 mb-2">
                                                        <h6 className="mb-0">Service Offered</h6>
                                                        <small className="text-muted">{userJobData.service_offered ? userJobData.service_offered : 'NULL'}</small>
                                                    </div>
                                                    <div className="col-4 col-sm-5 text-end">
                                                        <button aria-label='Click me'
                                                            type="button"
                                                            disabled={true}
                                                            className="btn btn-icon btn-secondary"
                                                        >
                                                            <i className="bx bx-grid-alt"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="d-flex mb-3">
                                                <div className="flex-grow-1 row">
                                                    <div className="col-8 col-sm-7 mb-sm-0 mb-2">
                                                        <h6 className="mb-0">Education</h6>
                                                        <small className="text-muted">{userJobData.education ? userJobData.education : 'NULL'}</small>
                                                    </div>
                                                    <div className="col-4 col-sm-5 text-end">
                                                        <button aria-label='Click me'
                                                            type="button"
                                                            disabled={true}
                                                            className="btn btn-icon btn-secondary"
                                                        >
                                                            <i className="bx bx-grid-alt"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="d-flex mb-3">
                                                <div className="flex-grow-1 row">
                                                    <div className="col-8 col-sm-7 mb-sm-0 mb-2">
                                                        <h6 className="mb-0">Portfolio Link</h6>
                                                        <small className="text-muted">{userJobData.portfolio_link ? userJobData.portfolio_link : 'NULL'}</small>
                                                    </div>
                                                    <div className="col-4 col-sm-5 text-end">
                                                        <button aria-label='Click me'
                                                            type="button"
                                                            disabled={true}
                                                            className="btn btn-icon btn-secondary"
                                                        >
                                                            <i className="bx bx-grid-alt"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="d-flex mb-3">
                                                <div className="flex-grow-1 row">
                                                    <div className="col-8 col-sm-7 mb-sm-0 mb-2">
                                                        <h6 className="mb-0">Created Date</h6>
                                                        <small className="text-muted">{userJobData.created_at ? userJobData.created_at : 'NULL'}</small>
                                                    </div>
                                                    <div className="col-4 col-sm-5 text-end">
                                                        <button aria-label='Click me'
                                                            type="button"
                                                            disabled={true}
                                                            className="btn btn-icon btn-secondary"
                                                        >
                                                            <i className="bx bx-grid-alt"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <button
                                type="button"
                                className="btn btn-secondary"
                                data-bs-dismiss="modal"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* <!-- Delete--> */}            
            <div className="modal fade" id="deleteConfirmModal" aria-labelledby="deleteConfirmLabel" tabIndex="-1" aria-hidden="true" ref={modalRef}>
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title" id="deleteConfirmLabel">Confirm Deletion</h5>
                            <button
                                type="button"
                                className="btn-close"
                                data-bs-dismiss="modal"
                                aria-label="Close"
                            ></button>
                        </div>
                        <div className="modal-body">
                            Are you sure you want to delete this user?
                        </div>
                        <div className="modal-footer">
                            <button
                                type="button"
                                className="btn btn-secondary"
                                data-bs-dismiss="modal"
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                className="btn btn-danger"
                                onClick={handleConfirmDelete}
                                disabled={processing}
                            >
                                {processing ? 'Deleting...' : 'Yes, Delete'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            {appUsers.links.length > 3 ? (
                <div className="row m-2">
                    <div className="col-md-4">
                        <p className="text-dark mb-0 mt-2">
                            Showing {appUsers.from ?? 0}{" "}
                            to {appUsers.to ?? 0} of{" "}
                            {appUsers.total} entries
                        </p>
                    </div>
                    <div className="col-md-8">
                        <div className="float-end">
                            <Pagination
                                links={appUsers.links}
                                query={query}
                            />
                        </div>
                    </div>
                </div>
            ) : (
                <></>
            )}
        </>
  )
}

export default Index