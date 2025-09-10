import Pagination from '@/Components/Pagination';
import { router, useForm, usePage } from '@inertiajs/react';
import React, { useEffect, useRef, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import _ from "lodash";

const Index = (props) => {
    const { subscriptions, searchTerm } = props;
    const [query, setQuery] = useState(searchTerm || "");
    const modalRef = useRef(null);
    const modalInstance = useRef(null);
    const [subscriptionIdToDelete, setSubscriptionIdToDelete] = useState(null);
    const { flash } = usePage().props;
    
    const { data, setData, post, reset, errors, processing, get, put} = useForm({
        name: "",
        price: "",
        duration: "",
        numberOfJobApplications: "",
        description: "",
        editid: "",
        editname: "",
        editprice: "",
        editNumberOfJobApplications: "",
        editduration: "",
        editdescription: "",
    });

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
            router.get("subscription-management", { search: query }, { preserveState: true, replace: true });
        }, 300);

        delaySearch();
        return () => delaySearch.cancel();
    }, [query]);

    const createSubscription = (e) => {
        e.preventDefault();

        post(route('subscription-management.store'), {
            onSuccess: () => {
                const modalElement = document.getElementById('createSubscriptionModal');
                const modalInstance = bootstrap.Modal.getInstance(modalElement);
                modalInstance.hide();
                reset();
            },
            onFinish: () => reset(),
        });
    };

    const editSubscription = (e, id) => {
        e.preventDefault();

        put(route('subscription-management.update',id), {
            onSuccess: () => {
                const modalElement = document.getElementById('editSubscriptionModal');
                const modalInstance = bootstrap.Modal.getInstance(modalElement);
                modalInstance.hide();
                reset();
            },
        });
    };

    const showEditModal = (data) => {
        const modalEditElement = document.getElementById('editSubscriptionModal');
        const modalEditInstance = new bootstrap.Modal(modalEditElement);
        modalEditInstance.show();
        setData({
            editid: data.id,
            editname: data.name,
            editprice: data.price,
            editduration: data.duration,
            editNumberOfJobApplications: data.number_of_job_applications,
            editdescription: data.description,
        });
    };

    const showDeleteModal = (id) => {
        setSubscriptionIdToDelete(id);
        modalInstance.current.show();
    };

    const handleConfirmDelete = () => {
        get(route('subscription-management.destroy', subscriptionIdToDelete), {
            onSuccess: () => {
                modalInstance.current.hide();
                setSubscriptionIdToDelete(null);
            }
        });
    };

    const changeStatus = (id) => {
        put(route('subscription-management.change-status', id));
    }

    return (
        <>
            <h1 className="text-muted">Subscription Management</h1>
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
                        <div className="col-md-6 col-3">
                            <button
                                aria-label="Click me"
                                type="button"
                                className="btn btn-primary float-end"
                                data-bs-toggle="modal"
                                data-bs-target="#createSubscriptionModal"
                            >
                                <i className='bx bx-plus'></i>
                                <span className='d-none d-sm-inline-block'>Add Subcription</span> 
                            </button>
                        </div>
                    </div>
                    <div className="modal fade" id="createSubscriptionModal" tabIndex="-1" aria-hidden="true">
                        <div className="modal-dialog modal-dialog-centered" role="document">
                            <div className="modal-content">
                                <form onSubmit={createSubscription}>
                                    <div className="modal-header">
                                        <h5 className="modal-title" id="modalCenterTitle">Add Subcription</h5>
                                        <button aria-label='Click me'
                                            type="button"
                                            className="btn-close"
                                            data-bs-dismiss="modal"
                                        ></button>
                                    </div>
                                    <div className="modal-body">
                                        <div className="row">
                                            <div className="col mb-3">
                                                <label className="form-label" htmlFor="name">Plan Name</label>
                                                <input 
                                                    type="text" 
                                                    className="form-control" 
                                                    id="name" 
                                                    placeholder="Silver" 
                                                    value={data.name}
                                                    onChange={(e) => setData("name", e.target.value)}
                                                />
                                                <div className="form-text text-danger">{errors.name}</div>
                                            </div>
                                        </div>
                                        <div className="row">
                                            <div className="col mb-3">
                                                <label className="form-label" htmlFor="duration">Duration</label>
                                                <div className="input-group input-group-merge">
                                                    <input 
                                                        type="number" 
                                                        className="form-control" 
                                                        id="duration" 
                                                        placeholder="30" 
                                                        value={data.duration}
                                                        onChange={(e) => setData("duration", e.target.value)}
                                                    />
                                                    <span className="input-group-text">days</span>
                                                </div>
                                                <div className="form-text text-danger">{errors.duration}</div>
                                            </div>
                                            <div className="col mb-3">
                                                <label className="form-label" htmlFor="price">Price</label>
                                                <div className="input-group input-group-merge">
                                                    <span className="input-group-text">Kr </span>
                                                    <input 
                                                        type="number" 
                                                        className="form-control" 
                                                        id="price" 
                                                        placeholder="100" 
                                                        value={data.price}
                                                        onChange={(e) => setData("price", e.target.value)}
                                                    />
                                                    <span className="input-group-text">.00</span>
                                                </div>
                                                <div className="form-text text-danger">{errors.price}</div>
                                            </div>
                                        </div>
                                        <div className="row">
                                            <div className="col mb-6">
                                                <label className="form-label" htmlFor="numberOfJobApplications">Number Of Job Applications</label>
                                                <div className="input-group input-group-merge">
                                                    <input 
                                                        type="number" 
                                                        className="form-control" 
                                                        id="numberOfJobApplications" 
                                                        placeholder="40" 
                                                        value={data.numberOfJobApplications}
                                                        onChange={(e) => setData("numberOfJobApplications", e.target.value)}
                                                    />
                                                </div>
                                                <div className="form-text text-danger">{errors.numberOfJobApplications}</div>
                                            </div>
                                        </div>
                                        <div className="row g-2">
                                            <div className="col mb-0">
                                                <label className="form-label" htmlFor="description">Description</label>
                                                <textarea 
                                                    className="form-control" 
                                                    id="description" 
                                                    placeholder="You Get 10% off on your first purchase"
                                                    value={data.description}
                                                    onChange={(e) => setData("description", e.target.value)}
                                                />
                                                <div className="form-text text-danger">{errors.description}</div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="modal-footer">
                                        <button aria-label='Click me' type="button" className="btn btn-outline-secondary" data-bs-dismiss="modal">
                                            Close
                                        </button>
                                        <button aria-label='Click me' type="submit" className="btn btn-primary" disabled={processing}>Submit</button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
                {/* <!-- Index--> */}
                <div className="table-responsive text-nowrap">
                    <table className="table table-hover">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Price</th>
                                <th>Job Applications</th>
                                <th>Duration</th>
                                <th>Description</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody className="table-border-bottom-0">
                            {subscriptions.data.map((subscription) => (
                                <tr key={subscription.id}>
                                    <td>
                                        <i className="bx bx-credit-card bx-sm me-3"></i>
                                        {subscription.name}
                                    </td>
                                    <td><span className="fw-bold">Kr </span>{subscription.price}</td>
                                    <td>{subscription.number_of_job_applications}</td>
                                    <td>{subscription.duration}<span className="fw-bold">-Days</span></td>
                                    <td className='description-cell'><i className="bx bx-note bx-sm"></i>{subscription.description}</td>
                                    <td>
                                        {subscription.status == 'Active'
                                            ? <span className="badge bg-label-success">Active</span>
                                            : <span className="badge bg-label-danger">Inactive</span>    
                                        }
                                    </td>
                                    <td>
                                        <div className="dropdown">
                                            <button aria-label='Click me' type="button" className="btn p-0 dropdown-toggle hide-arrow" data-bs-toggle="dropdown">
                                                <i className="bx bx-dots-vertical-rounded"></i>
                                            </button>
                                            <div className="dropdown-menu">
                                                <a onClick={() => showEditModal(subscription)} aria-label="dropdown action option" className="dropdown-item" href="#"
                                                ><i className="bx bx-edit-alt me-1"></i> Edit</a>
                                                {/* <a onClick={() => showDeleteModal(subscription.id)} aria-label="dropdown action option" className="dropdown-item" href="#"
                                                ><i className="bx bx-trash me-1"></i> Delete</a> */}
                                                <a onClick={() => changeStatus(subscription.id)} aria-label="dropdown action option" className="dropdown-item" href="#"
                                                ><i className={`bx ${subscription.status == 'Active' ? ( 'bx-x-circle') : ('bx-check-circle') }  me-1`}></i> {subscription.status == 'Active' ? ( 'Inactive') : ('Active') } </a>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {/* <!-- Edit--> */}
                <div className="modal fade" id="editSubscriptionModal" tabIndex="-1" aria-hidden="true">
                    <div className="modal-dialog modal-dialog-centered" role="document">
                        <div className="modal-content">
                            <form onSubmit={(e) => editSubscription(e, data.editid)}>
                                <div className="modal-header">
                                    <h5 className="modal-title" id="modalCenterTitle">Edit Subcription</h5>
                                    <button aria-label='Click me'
                                        type="button"
                                        className="btn-close"
                                        data-bs-dismiss="modal"
                                    ></button>
                                </div>
                                <div className="modal-body">
                                    <div className="row">
                                        <div className="col mb-3">
                                            <label className="form-label" htmlFor="name">Plan Name</label>
                                            <input 
                                                type="text" 
                                                className="form-control" 
                                                id="name" 
                                                placeholder="Silver" 
                                                value={data.editname}
                                                onChange={(e) => setData("editname", e.target.value)}
                                            />
                                            <div className="form-text text-danger">{errors.editname}</div>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col mb-3">
                                            <label className="form-label" htmlFor="duration">Duration</label>
                                            <div className="input-group input-group-merge">
                                                <input 
                                                    type="number" 
                                                    className="form-control" 
                                                    id="duration" 
                                                    placeholder="30" 
                                                    value={data.editduration}
                                                    onChange={(e) => setData("editduration", e.target.value)}
                                                />
                                                <span className="input-group-text">days</span>
                                            </div>
                                            <div className="form-text text-danger">{errors.editduration}</div>
                                        </div>
                                        <div className="col mb-3">
                                            <label className="form-label" htmlFor="price">Price</label>
                                            <div className="input-group input-group-merge">
                                                <span className="input-group-text">Kr</span>
                                                <input 
                                                    type="number" 
                                                    className="form-control" 
                                                    id="price" 
                                                    placeholder="100" 
                                                    value={data.editprice}
                                                    onChange={(e) => setData("editprice", e.target.value)}
                                                />
                                                <span className="input-group-text">.00</span>
                                            </div>
                                            <div className="form-text text-danger">{errors.editprice}</div>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col mb-3">
                                            <label className="form-label" htmlFor="numberOfJobApplications">Number Of Job Applications</label>
                                            <div className="input-group input-group-merge">
                                                <input 
                                                    type="number" 
                                                    className="form-control" 
                                                    id="numberOfJobApplications" 
                                                    placeholder="100" 
                                                    value={data.editNumberOfJobApplications}
                                                    onChange={(e) => setData("editNumberOfJobApplications", e.target.value)}
                                                />
                                            </div>
                                            <div className="form-text text-danger">{errors.editNumberOfJobApplications}</div>
                                        </div>
                                    </div>
                                    <div className="row g-2">
                                        <div className="col mb-0">
                                            <label className="form-label" htmlFor="description">Description</label>
                                            <textarea 
                                                className="form-control" 
                                                id="description" 
                                                placeholder="You Get 10% off on your first purchase"
                                                value={data.editdescription}
                                                onChange={(e) => setData("editdescription", e.target.value)}
                                            />
                                            <div className="form-text text-danger">{errors.editdescription}</div>
                                        </div>
                                    </div>
                                </div>
                                <div className="modal-footer">
                                    <button aria-label='Click me' type="button" className="btn btn-outline-secondary" data-bs-dismiss="modal">
                                        Close
                                    </button>
                                    <button aria-label='Click me' type="submit" className="btn btn-primary" disabled={processing}>Submit</button>
                                </div>
                            </form>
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
                                Are you sure you want to delete this subscription?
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
            {subscriptions.links.length > 3 ? (
                <div className="row m-2">
                    <div className="col-md-4">
                        <p className="text-dark mb-0 mt-2">
                            Showing {subscriptions.from ?? 0}{" "}
                            to {subscriptions.to ?? 0} of{" "}
                            {subscriptions.total} entries
                        </p>
                    </div>
                    <div className="col-md-8">
                        <div className="float-end">
                            <Pagination
                                links={subscriptions.links}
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