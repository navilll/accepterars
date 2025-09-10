import React, { useEffect, useRef, useState } from 'react';
import { Link, useForm } from '@inertiajs/react'
import Pagination from '@/Components/Pagination';
import { router, usePage } from '@inertiajs/react';
import { ToastContainer, toast } from 'react-toastify';
import _, { set } from "lodash";

const Index = (props) => {
    const { searchTerm, jobPosts,appUrl } = props;
    const [query, setQuery] = useState(searchTerm || "");
    const { flash } = usePage().props;
    const modalRef = useRef(null);
    const modalInstance = useRef(null);
    const [jobIdDelete, setjobIdDelete] = useState(null);
    const [jobData, setJobData] = useState([]);

    const { get, processing } = useForm();
    
    useEffect(() => {
        if (flash.success) {
            toast.success(flash.success);
        }
    }, [flash.success]);

    useEffect(() => {
        const delaySearch = _.debounce(() => {
            router.get("jobs", { search: query }, { preserveState: true, replace: true });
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
        setjobIdDelete(id);
        modalInstance.current.show();
    };

    const handleConfirmDelete = () => {
        get(route('jobs.destroy', jobIdDelete), {
            onSuccess: () => {
                modalInstance.current.hide();
                setjobIdDelete(null);
            }
        });
    };

    const showJobDataModal = (job) => {
        const modalJobDataElement = document.getElementById('jobDataModal');
        const modalJobDataInstance = new bootstrap.Modal(modalJobDataElement);
        modalJobDataInstance.show();
        setJobData(job);
    }

    return (
        <>
            <h1 className="text-muted">Jobs List</h1>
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
                                    placeholder="Search By Title Or Budget..."
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    aria-label="Search..."
                                    aria-describedby="basic-addon-search31" 
                                />
                            </div>
                        </div>
                        <div className="col-md-6 col-3">
                        <Link
                            href={route('jobs.create')}
                            className="btn btn-primary float-end"
                            aria-label="Click me"
                        >
                            <i className='bx bx-plus'></i>
                            <span className='d-none d-sm-inline-block'>Add Jobs</span>
                        </Link>
                        </div>
                    </div>
                </div>
                <div className="table-responsive text-nowrap">
                    <table className="table table-hover">
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Category</th>
                                <th>Budget</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody className="table-border-bottom-0">
                            {jobPosts.data.map((job) => (
                                <tr key={job.id}>
                                    <td>
                                        <i className="bx bx-briefcase bx-sm me-3"></i>
                                        {job.title}
                                    </td>
                                    <td>
                                        <i className="bx bx-category bx-sm me-3"></i>
                                        {job.category}
                                    </td>
                                    <td>
                                        <span className="fw-bold">$</span>{job.budget}
                                    </td>
                                    <td>
                                    <td>
                                        {job.status == 'open'
                                            ? <span className="badge bg-label-success">Open</span>
                                            : <span className="badge bg-label-danger">Closed</span>    
                                        }
                                    </td>
                                    </td>
                                    <td>
                                        <div className="dropdown">
                                            <button onClick={() => showJobDataModal(job)} type="button" title="View Details" className="btn btn-outline-secondary p-1 m-1 dropdown-toggle hide-arrow">
                                                <i className="bx bx-show"></i>
                                            </button>
                                            <button aria-label='Click me' type="button" className="btn btn-outline-secondary p-1 m-1 dropdown-toggle hide-arrow" data-bs-toggle="dropdown">
                                                <i className="bx bx-dots-vertical-rounded"></i>
                                            </button>
                                            <div className="dropdown-menu">
                                                <Link aria-label="dropdown action option" className="dropdown-item" href={route("jobs.edit",job.id)}
                                                ><i className="bx bx-edit-alt me-1"></i> Edit</Link>
                                                <a onClick={() => showDeleteModal(job.id)} aria-label="dropdown action option" className="dropdown-item" href="#"
                                                ><i className="bx bx-trash me-1"></i> Delete</a>
                                                <Link aria-label="dropdown action option" className="dropdown-item" href={route("apply-job.index",job.id)}
                                                ><i className="bx bx-right-arrow"></i> View Applies</Link>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            {/* <!-- Job Data--> */}
            <div className="modal fade" id="jobDataModal" aria-labelledby="attachmentsLabel" tabIndex="-1" aria-hidden="true">
                <div className="modal-dialog modal-dialog-centered modal-lg">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h3 className="modal-title" id="attachmentsLabel">Job Description</h3>
                            <button
                                type="button"
                                className="btn-close"
                                data-bs-dismiss="modal"
                                aria-label="Close"
                            ></button>
                        </div>
                        <div className="modal-body">
                            <div className="mb-3 justify-content-center d-flex border border-secondary">
                                { jobData.attachments && jobData.attachments.length > 0 ? (
                                    jobData.attachments.map((url, index) => (
                                        url.file_name.includes('.pdf') || url.file_name.includes('.doc') || url.file_name.includes('.docx') ? (
                                            <Link
                                                key={index}
                                                href={`${appUrl}/assets/img/jobs-attachments/${url.file_name}`}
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
                                                src={`${appUrl}/assets/img/jobs-attachments/${url.file_name}`}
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
                                                        <h6 className="mb-0">Title</h6>
                                                        <small className="text-muted">{jobData.title}</small>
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
                                                        <small className="text-muted">{jobData.category}</small>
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
                                                        <h6 className="mb-0">Other Category</h6>
                                                        <small className="text-muted">{jobData.other_category}</small>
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
                                                        <small className="text-muted">{jobData.user}</small>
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
                                                        <h6 className="mb-0">Location</h6>
                                                        <small className="text-muted">{jobData.location}</small>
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
                                                        <small className="text-muted">{jobData.budget}</small>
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
                                                        <small className="text-muted">{jobData.deadline}</small>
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
                                                        <h6 className="mb-0">Description</h6>
                                                        <small className="text-muted">{jobData.description}</small>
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
                                                        <h6 className="mb-0">Status</h6>
                                                        <small className="text-muted">{jobData.status == "open" ? "Open" : "Closed"}</small>
                                                    </div>
                                                    <div className="col-4 col-sm-5 text-end">
                                                        <button aria-label='Click me'
                                                            type="button"
                                                            disabled={true}
                                                            className={`btn btn-icon ${jobData.status == "open" ? "btn-success" : "btn-danger"}`}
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
                            Are you sure you want to delete this Job?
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

            {jobPosts.links.length > 3 ? (
                <div className="row m-2">
                    <div className="col-md-4">
                        <p className="text-dark mb-0 mt-2">
                            Showing {jobPosts.from ?? 0}{" "}
                            to {jobPosts.to ?? 0} of{" "}
                            {jobPosts.total} entries
                        </p>
                    </div>
                    <div className="col-md-8">
                        <div className="float-end">
                            <Pagination
                                links={jobPosts.links}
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