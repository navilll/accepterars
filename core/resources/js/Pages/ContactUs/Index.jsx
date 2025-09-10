import Pagination from '@/Components/Pagination';
import { router, useForm, usePage } from '@inertiajs/react';
import React, { useEffect, useRef, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import _ from "lodash";

const Index = (props) => {
    const { contactUs, searchTerm } = props;
    const [query, setQuery] = useState(searchTerm || "");
    const modalRef = useRef(null);
    const modalInstance = useRef(null);
    const [contactUsIdToDelete, setcontactUsIdToDelete] = useState(null);
    const { flash } = usePage().props;
    
    const { processing, get} = useForm();

    useEffect(() => {
        if (flash.success) {
            toast.success(flash.success);
        }
    }, [flash.success]);

    useEffect(() => {
        if (modalRef.current) {
            modalInstance.current = new bootstrap.Modal(modalRef.current);
        }
    }, []);

    useEffect(() => {
        const delaySearch = _.debounce(() => {
            router.get("support", { search: query }, { preserveState: true, replace: true });
        }, 300);

        delaySearch();
        return () => delaySearch.cancel();
    }, [query]);




    const showDeleteModal = (id) => {
        setcontactUsIdToDelete(id);
        modalInstance.current.show();
    };

    const handleConfirmDelete = () => {
        get(route('support.destroy', contactUsIdToDelete), {
            onSuccess: () => {
                modalInstance.current.hide();
                setcontactUsIdToDelete(null);
            }
        });
    };

    return (
        <>
            <h1 className="text-muted">Enquiries Lists</h1>
            <ToastContainer />
            <div className="card">
                {/* <!-- Create--> */}
                <div className="card-header">
                    <div className="row">
                        <div className="col-md-6 col-8">
                            <div className="input-group input-group-merge">
                                <span className="input-group-text" id="basic-addon-search31"><i className="bx bx-search"></i></span>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Search By Name..."
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    aria-label="Search..."
                                    aria-describedby="basic-addon-search31" 
                                />
                            </div>
                        </div>
                    </div>
                </div>
                {/* <!-- Index--> */}
                <div className="table-responsive text-nowrap">
                    <table className="table table-hover" style={{ width: '1300px' }}>
                        <thead>
                            <tr>
                                <th>Username</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Message</th>
                                <th>Created Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody className="table-border-bottom-0">
                            {contactUs.data.map((contact) => (
                                <tr key={contact .id}>
                                    <td>
                                        <i className="bx bx-user bx-sm me-3"></i>
                                        {contact.username}
                                    </td>
                                    <td>
                                        <i className="bx bx-user-circle bx-sm me-3"></i>
                                        {contact.name}
                                    </td>
                                    <td>
                                        <i className="bx bx-envelope bx-sm me-3"></i>
                                        {contact.email}
                                    </td>
                                    <td className='description-cell'>
                                        <i className="bx bx-message bx-sm me-3"></i>
                                        {contact.message}
                                    </td>
                                    <td>
                                        <i className="bx bx-time bx-sm me-3"></i>
                                        {contact.created_date}
                                    </td>
                                    <td>
                                        <div className="dropdown">
                                            <button aria-label='Click me' type="button" className="btn p-0 dropdown-toggle hide-arrow" data-bs-toggle="dropdown">
                                                <i className="bx bx-dots-vertical-rounded"></i>
                                            </button>
                                            <div className="dropdown-menu">
                                                <a onClick={() => showDeleteModal(contact.id)} aria-label="dropdown action option" className="dropdown-item" href="#"
                                                ><i className="bx bx-trash me-1"></i> Delete</a>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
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
                                Are you sure you want to delete this enquiry?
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
            </div>
            {/* <!-- Pagination--> */}
            {contactUs.links.length > 3 ? (
                <div className="row m-2">
                    <div className="col-md-4">
                        <p className="text-dark mb-0 mt-2">
                            Showing {contactUs.from ?? 0}{" "}
                            to {contactUs.to ?? 0} of{" "}
                            {contactUs.total} entries
                        </p>
                    </div>
                    <div className="col-md-8">
                        <div className="float-end">
                            <Pagination
                                links={contactUs.links}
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

export default Index;