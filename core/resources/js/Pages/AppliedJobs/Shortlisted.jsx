import Pagination from '@/Components/Pagination';
import { Link, router, useForm, usePage } from '@inertiajs/react';
import React, { useEffect, useRef, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import _ from "lodash";

const Shortlisted = (props) => {
    const { appliedJobs, searchTerm,appUrl } = props;
    const [query, setQuery] = useState(searchTerm || "");
    const { flash } = usePage().props;
    const { get, processing } = useForm();
    const modalRef = useRef(null);
    const modalInstance = useRef(null);
    const [appliedJobIdDelete, setAppliedJobIdDelete] = useState(null);
    const [appliedjobData, setAppliedJobData] = useState([]);
    
    
    useEffect(() => {
        if (flash.success) {
            toast.success(flash.success);
        }
    }, [flash.success]);

    useEffect(() => {
        const delaySearch = _.debounce(() => {
            router.get(
                route("apply-job.shortlisted-jobs", { search: query }),
                {},
                { preserveState: true, replace: true }
            );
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
        setAppliedJobIdDelete(id);
        modalInstance.current.show();
    };
    

    const handleConfirmDelete = () => {
        get(route('apply-job.destroy', appliedJobIdDelete), {
            onSuccess: () => {
                modalInstance.current.hide();
                setAppliedJobIdDelete(null);
            }
        });
    };

    const showAppliedJobDataModal = (appliedJob) => {
        const modalAppliedJobDataElement = document.getElementById('appliedjobDataModal');
        const modalAppliedJobDataInstance = new bootstrap.Modal(modalAppliedJobDataElement);
        modalAppliedJobDataInstance.show();
        setAppliedJobData(appliedJob);
    }

    return (
        <>
            <h1 className="text-muted">Shortlisted Jobs</h1>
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
                                    placeholder="Search by Bidding Price..."
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    aria-label="Search..."
                                    aria-describedby="basic-addon-search31" 
                                />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="table-responsive text-nowrap">
                    <table className="table table-hover">
                        <thead>
                            <tr>
                                <th>Job Title</th>
                                <th>Category</th>
                                <th>Bidding Price</th>
                                <th>Application Status</th>
                                <th>Shortlist Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody className="table-border-bottom-0">
                            {appliedJobs.data.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="text-center">
                                        No applied jobs found.
                                    </td>
                                </tr>
                            ) : (
                                appliedJobs.data.map((applies) => (
                                    <tr key={applies.id}>
                                        <td>
                                            <i className="bx bx-briefcase bx-sm me-3"></i>
                                            {applies.job_title}
                                        </td>
                                        <td>
                                            <i className="bx bx-grid-alt bx-sm me-3"></i>
                                            {applies.category}
                                        </td>
                                        <td>
                                            <i className="bx bx-money bx-sm me-3"></i>
                                            <span className="fw-bold">$</span>{applies.budget}
                                        </td>
                                        <td>
                                            {applies.status === 'open' ? (
                                                <span className="badge bg-label-success">Open</span>
                                            ) : (
                                                <span className="badge bg-label-danger">Closed</span>
                                            )}
                                        </td>
                                        <td>
                                            {applies.shortlisted == 1  ? (
                                                <span className="badge bg-label-success">Shortlisted</span>
                                            ) : (
                                                <span className="badge bg-label-danger">Processing</span>
                                            )}
                                        </td>
                                        <td>
                                            <div className="dropdown">
                                                <button onClick={() => showAppliedJobDataModal(applies)} type="button" title="View Details" className="btn btn-outline-secondary p-1 m-1 dropdown-toggle hide-arrow">
                                                    <i className="bx bx-show"></i>
                                                </button>
                                                <button aria-label='Click me' type="button" className="btn btn-outline-secondary p-1 m-1 dropdown-toggle hide-arrow" data-bs-toggle="dropdown">
                                                    <i className="bx bx-dots-vertical-rounded"></i>
                                                </button>
                                                <div className="dropdown-menu">
                                                    <a aria-label="dropdown action option" className="dropdown-item" href={route("apply-job.shortlist",applies.id)}
                                                    ><i className="bx bx-check me-1"></i>{applies.shortlisted == 0  ? 'Shortlist' : 'Reject' }</a>
                                                    <a onClick={() => showDeleteModal(applies.id)} aria-label="dropdown action option" className="dropdown-item" href="#"
                                                    ><i className="bx bx-trash me-1"></i> Delete</a>
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}     
                        </tbody>
                    </table>
                </div>
            </div>

            {/* <!-- Job Data--> */}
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
                            <div className="mb-3 justify-content-center d-flex border border-secondary">
                                { appliedjobData.attachments && appliedjobData.attachments.length > 0 ? (
                                    appliedjobData.attachments.map((url, index) => (
                                        url.file_name.includes('.pdf') || url.file_name.includes('.doc') || url.file_name.includes('.docx') ? (
                                            <Link
                                                key={index}
                                                href={`${appUrl}/assets/img/apply-jobs-attachments/${url.file_name}`}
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
                                                src={`${appUrl}/assets/img/apply-jobs-attachments/${url.file_name}`}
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
                                                        <h6 className="mb-0">Bidding Price</h6>
                                                        <small className="text-muted">{appliedjobData.budget}</small>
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
                                                        <h6 className="mb-0">Application Description</h6>
                                                        <small className="text-muted">{appliedjobData.description}</small>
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
                                                        <h6 className="mb-0">Job Title</h6>
                                                        <small className="text-muted">{appliedjobData.job_title}</small>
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
                                                        <h6 className="mb-0">Category</h6>
                                                        <small className="text-muted">{appliedjobData.category}</small>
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
                                                        <h6 className="mb-0">User Name</h6>
                                                        <small className="text-muted">{appliedjobData.user_name}</small>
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
                                                        <h6 className="mb-0">Job Location</h6>
                                                        <small className="text-muted">{appliedjobData.job_location}</small>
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
                                                        <h6 className="mb-0">Budget</h6>
                                                        <small className="text-muted">{appliedjobData.job_deadline}</small>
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
                                                        <h6 className="mb-0">Deadline</h6>
                                                        <small className="text-muted">{appliedjobData.job_deadline}</small>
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
                                                        <h6 className="mb-0">Application Status</h6>
                                                        <small className="text-muted">{appliedjobData.status == "open" ? "Open" : "Closed"}</small>
                                                    </div>
                                                    <div className="col-4 col-sm-5 text-end">
                                                        <button aria-label='Click me'
                                                            type="button"
                                                            disabled={true}
                                                            className={`btn btn-icon ${appliedjobData.status == "open" ? "btn-success" : "btn-danger"}`}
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
                            Are you sure you want to delete this Application?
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

            {/* <!-- Pagination--> */}
            {appliedJobs.links.length > 3 ? (
                <div className="row m-2">
                    <div className="col-md-4">
                        <p className="text-dark mb-0 mt-2">
                            Showing {appliedJobs.from ?? 0}{" "}
                            to {appliedJobs.to ?? 0} of{" "}
                            {appliedJobs.total} entries
                        </p>
                    </div>
                    <div className="col-md-8">
                        <div className="float-end">
                            <Pagination
                                links={appliedJobs.links}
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

export default Shortlisted;