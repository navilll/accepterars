import Pagination from '@/Components/Pagination';
import { router, useForm, usePage } from '@inertiajs/react';
import React, { useEffect, useRef, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import _ from "lodash";

const Index = (props) => {
    const { ratingAndReview, searchTerm } = props;
    const [query, setQuery] = useState(searchTerm || "");
    const modalRef = useRef(null);
    const modalInstance = useRef(null);
    const [ratingIdToDelete, setRatingIdToDelete] = useState(null);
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
            router.get("rating", { search: query }, { preserveState: true, replace: true });
        }, 300);

        delaySearch();
        return () => delaySearch.cancel();
    }, [query]);




    const showDeleteModal = (id) => {
        setRatingIdToDelete(id);
        modalInstance.current.show();
    };

    const handleConfirmDelete = () => {
        get(route('rating.destroy', ratingIdToDelete), {
            onSuccess: () => {
                modalInstance.current.hide();
                setRatingIdToDelete(null);
            }
        });
    };

    return (
        <>
            <h1 className="text-muted">Rating And Review Management</h1>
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
                    <table className="table table-hover">
                        <thead>
                            <tr>
                                <th>UserName</th>
                                <th>Rating</th>
                                <th>Review</th>
                                <th>Created Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody className="table-border-bottom-0">
                            {ratingAndReview.data.map((rating) => (
                                <tr key={rating .id}>
                                    <td>
                                        <i className="bx bx-user bx-sm me-3"></i>
                                        {rating.user}
                                    </td>
                                    <td>
                                        <i className="bx bx-star bx-sm me-3"></i>
                                        {rating.rating}
                                    </td>
                                    <td className='description-cell'>
                                        <i className="bx bx-notepad bx-sm me-3"></i>
                                        {rating.review}
                                    </td>
                                    <td>
                                        <i className="bx bx-time bx-sm me-3"></i>
                                        {rating.created_date}
                                    </td>
                                    <td>
                                        <div className="dropdown">
                                            <button aria-label='Click me' type="button" className="btn p-0 dropdown-toggle hide-arrow" data-bs-toggle="dropdown">
                                                <i className="bx bx-dots-vertical-rounded"></i>
                                            </button>
                                            <div className="dropdown-menu">
                                                <a onClick={() => showDeleteModal(rating.id)} aria-label="dropdown action option" className="dropdown-item" href="#"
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
                                Are you sure you want to delete this rating and reviews?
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
            {ratingAndReview.links.length > 3 ? (
                <div className="row m-2">
                    <div className="col-md-4">
                        <p className="text-dark mb-0 mt-2">
                            Showing {ratingAndReview.from ?? 0}{" "}
                            to {ratingAndReview.to ?? 0} of{" "}
                            {ratingAndReview.total} entries
                        </p>
                    </div>
                    <div className="col-md-8">
                        <div className="float-end">
                            <Pagination
                                links={ratingAndReview.links}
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