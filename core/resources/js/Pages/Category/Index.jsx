import Pagination from '@/Components/Pagination';
import { router, useForm, usePage } from '@inertiajs/react';
import React, { useEffect, useRef, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import _ from "lodash";

const Index = (props) => {
    const { categories, searchTerm } = props;
    const [query, setQuery] = useState(searchTerm || "");
    const modalRef = useRef(null);
    const modalInstance = useRef(null);
    const [categoryIdToDelete, setCategoryIdToDelete] = useState(null);
    const { flash } = usePage().props;
    
    const { data, setData, post, reset, errors, processing, get, put} = useForm({
        name: "",
        editid: "",
        editname: "",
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
            router.get("categories", { search: query }, { preserveState: true, replace: true });
        }, 300);

        delaySearch();
        return () => delaySearch.cancel();
    }, [query]);

    const createCategory = (e) => {
        e.preventDefault();

        post(route('categories.store'), {
            onSuccess: () => {
                const modalElement = document.getElementById('createCategoryModal');
                const modalInstance = bootstrap.Modal.getInstance(modalElement);
                modalInstance.hide();
                reset();
            },
            onFinish: () => reset(),
        });
    };

    const editCategory = (e, id) => {
        e.preventDefault();

        put(route('categories.update',id), {
            onSuccess: () => {
                const modalElement = document.getElementById('editCategoryModal');
                const modalInstance = bootstrap.Modal.getInstance(modalElement);
                modalInstance.hide();
                reset();
            },
        });
    };

    const showEditModal = (data) => {
        const modalEditElement = document.getElementById('editCategoryModal');
        const modalEditInstance = new bootstrap.Modal(modalEditElement);
        modalEditInstance.show();
        setData({
            editid: data.id,
            editname: data.name,
        });
    };

    const showDeleteModal = (id) => {
        setCategoryIdToDelete(id);
        modalInstance.current.show();
    };

    const handleConfirmDelete = () => {
        get(route('categories.destroy', categoryIdToDelete), {
            onSuccess: () => {
                modalInstance.current.hide();
                setCategoryIdToDelete(null);
            }
        });
    };

    return (
        <>
            <h1 className="text-muted">Category Lists</h1>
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
                                data-bs-target="#createCategoryModal"
                            >
                                <i className='bx bx-plus'></i>
                                <span className='d-none d-sm-inline-block'>Add Category</span> 
                            </button>
                        </div>
                    </div>
                    <div className="modal fade" id="createCategoryModal" tabIndex="-1" aria-hidden="true">
                        <div className="modal-dialog modal-dialog-centered" role="document">
                            <div className="modal-content">
                                <form onSubmit={createCategory}>
                                    <div className="modal-header">
                                        <h5 className="modal-title" id="modalCenterTitle">Add Category</h5>
                                        <button aria-label='Click me'
                                            type="button"
                                            className="btn-close"
                                            data-bs-dismiss="modal"
                                        ></button>
                                    </div>
                                    <div className="modal-body">
                                        <div className="row">
                                            <div className="col mb-3">
                                                <label className="form-label" htmlFor="name">Category Name</label>
                                                <input 
                                                    type="text" 
                                                    className="form-control" 
                                                    id="name" 
                                                    placeholder="Floor Maintanance" 
                                                    value={data.name}
                                                    onChange={(e) => setData("name", e.target.value)}
                                                />
                                                <div className="form-text text-danger">{errors.name}</div>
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
                                <th>Created Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody className="table-border-bottom-0">
                            {categories.data.map((category) => (
                                <tr key={category .id}>
                                    <td>
                                        <i className="bx bx-grid-alt bx-sm me-3"></i>
                                        {category.name}
                                    </td>
                                    <td>
                                        <i className="bx bx-time bx-sm me-3"></i>
                                        {category.created_date}
                                    </td>
                                    <td>
                                        {category.id === 3 ? (
                                            <span className="badge bg-label-secondary">Default</span>
                                        ) : (
                                            <div className="dropdown">
                                                <button aria-label='Click me' type="button" className="btn p-0 dropdown-toggle hide-arrow" data-bs-toggle="dropdown">
                                                    <i className="bx bx-dots-vertical-rounded"></i>
                                                </button>
                                                <div className="dropdown-menu">
                                                    <a onClick={() => showEditModal(category)} aria-label="dropdown action option" className="dropdown-item" href="#"
                                                    ><i className="bx bx-edit-alt me-1"></i> Edit</a>
                                                    <a onClick={() => showDeleteModal(category.id)} aria-label="dropdown action option" className="dropdown-item" href="#"
                                                    ><i className="bx bx-trash me-1"></i> Delete</a>
                                                </div>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {/* <!-- Edit--> */}
                <div className="modal fade" id="editCategoryModal" tabIndex="-1" aria-hidden="true">
                    <div className="modal-dialog modal-dialog-centered" role="document">
                        <div className="modal-content">
                            <form onSubmit={(e) => editCategory(e, data.editid)}>
                                <div className="modal-header">
                                    <h5 className="modal-title" id="modalCenterTitle">Edit Category</h5>
                                    <button aria-label='Click me'
                                        type="button"
                                        className="btn-close"
                                        data-bs-dismiss="modal"
                                    ></button>
                                </div>
                                <div className="modal-body">
                                    <div className="row">
                                        <div className="col mb-3">
                                            <label className="form-label" htmlFor="name">Name</label>
                                            <input 
                                                type="text" 
                                                className="form-control" 
                                                id="name" 
                                                placeholder="Floor Maintanance" 
                                                value={data.editname}
                                                onChange={(e) => setData("editname", e.target.value)}
                                            />
                                            <div className="form-text text-danger">{errors.editname}</div>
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
                                Are you sure you want to delete this category?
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
            {categories.links.length > 3 ? (
                <div className="row m-2">
                    <div className="col-md-4">
                        <p className="text-dark mb-0 mt-2">
                            Showing {categories.from ?? 0}{" "}
                            to {categories.to ?? 0} of{" "}
                            {categories.total} entries
                        </p>
                    </div>
                    <div className="col-md-8">
                        <div className="float-end">
                            <Pagination
                                links={categories.links}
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