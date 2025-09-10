import Pagination from '@/Components/Pagination';
import { useForm, usePage } from '@inertiajs/react';
import React, { useEffect, useRef, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';

const Index = (props) => {
    const { banners } = props;
    const modalRef = useRef(null);
    const modalInstance = useRef(null);
    const fileInputRef = useRef(null); // ✅ File input ref
    const [bannerIdToDelete, setBannerIdToDelete] = useState(null);
    const { flash } = usePage().props;
    
    const { data, setData, post, reset, errors, processing, get } = useForm({
        title: "",
        banner_image: "",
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

    const clearForm = () => {
        reset();
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    const createBanner = (e) => {
        e.preventDefault();

        post(route('banner.store'), {
            onSuccess: () => {
                const modalElement = document.getElementById('createBannerModal');
                const modalInstance = bootstrap.Modal.getInstance(modalElement);
                modalInstance.hide();
                clearForm();
            },
            onFinish: () => clearForm(),
        });
    };

    const showDeleteModal = (id) => {
        setBannerIdToDelete(id);
        modalInstance.current.show();
    };

    const handleConfirmDelete = () => {
        get(route('banner.destroy', bannerIdToDelete), {
            onSuccess: () => {
                modalInstance.current.hide();
                setBannerIdToDelete(null);
            }
        });
    };

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text).then(() => {
            toast.success("Copied to clipboard!");
        }).catch(() => {
            toast.error("Failed to copy!");
        });
    };

    return (
        <>
            <h1 className="text-muted">Banner Lists</h1>
            <ToastContainer />
            <div className="card">
                {/* <!-- Create--> */}
                <div className="card-header">
                    <div className="row">
                        <div className="col-md-12 col-3">
                            <button
                                aria-label="Click me"
                                type="button"
                                className="btn btn-primary float-end"
                                data-bs-toggle="modal"
                                data-bs-target="#createBannerModal"
                            >
                                <i className='bx bx-plus'></i>
                                <span className='d-none d-sm-inline-block'>Add Banner</span> 
                            </button>
                        </div>
                    </div>
                    <div className="modal fade" id="createBannerModal" tabIndex="-1" aria-hidden="true"
                        onHidden={() => clearForm()} // ✅ clear form when modal closes
                    >
                        <div className="modal-dialog modal-dialog-centered" role="document">
                            <div className="modal-content">
                                <form onSubmit={createBanner}>
                                    <div className="modal-header">
                                        <h5 className="modal-title" id="modalCenterTitle">Add Banner</h5>
                                        <button aria-label='Click me'
                                            type="button"
                                            className="btn-close"
                                            data-bs-dismiss="modal"
                                            onClick={clearForm} // ✅ reset when clicking close
                                        ></button>
                                    </div>
                                    <div className="modal-body">
                                        <div className="row">
                                            <div className="col-md-12 mb-3">
                                                <label className="form-label" htmlFor="title">Title</label>
                                                <input 
                                                    type="text" 
                                                    className="form-control" 
                                                    id="title" 
                                                    placeholder="Banner Title" 
                                                    value={data.title}
                                                    onChange={(e) => setData("title", e.target.value)}
                                                />
                                                <div className="form-text text-danger">{errors.title}</div>
                                            </div>
                                            <div className="col-md-12 mb-3">
                                                <label className="form-label" htmlFor="banner_image">Banner Image</label>
                                                <input
                                                    type="file"
                                                    id="banner_image"
                                                    className="form-control"
                                                    ref={fileInputRef} // ✅ bind ref
                                                    onChange={(e) =>
                                                        setData("banner_image", e.target.files[0])
                                                    }
                                                    accept="image/png, image/jpeg"
                                                />
                                                <div className="form-text text-danger">{errors.banner_image}</div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="modal-footer">
                                        <button aria-label='Click me' type="button" className="btn btn-outline-secondary" data-bs-dismiss="modal" onClick={clearForm}>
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
                                <th>Image</th>
                                <th>Title</th>
                                <th>Image Name</th>
                                <th>Created Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody className="table-border-bottom-0">
                            {banners.data.map((banner) => (
                                <tr key={banner.id}>
                                    <td>
                                        <i className="bx bx-image bx-sm me-3"></i>
                                        <a href={banner.image_path} target="_blank" rel="noopener noreferrer">
                                            <img
                                                src={banner.image_path}
                                                alt={banner.title}
                                                style={{ width: "80px", height: "auto", objectFit: "cover" }}
                                            />
                                        </a>
                                    </td>
                                    <td>
                                        <i className="bx bx-grid-alt bx-sm me-3"></i>
                                        {banner.title}
                                    </td>
                                    <td>
                                        <i className="bx bx-link bx-sm me-3"></i>
                                        {banner.image}
                                        <button
                                            type="button"
                                            className="btn btn-sm"
                                            onClick={() => copyToClipboard(banner.image_path)}
                                        >
                                            <i className="bx bx-copy bx-sm me-3"></i>
                                        </button>									
                                    </td>
                                    <td>
                                        <i className="bx bx-time bx-sm me-3"></i>
                                        {banner.created_at}
                                    </td>
                                    <td>
                                        <div className="dropdown">
                                            <button aria-label='Click me' type="button" className="btn p-0 dropdown-toggle hide-arrow" data-bs-toggle="dropdown">
                                                <i className="bx bx-dots-vertical-rounded"></i>
                                            </button>
                                            <div className="dropdown-menu">
                                                <a onClick={() => showDeleteModal(banner.id)} aria-label="dropdown action option" className="dropdown-item" href="#"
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
                                Are you sure you want to delete this banner?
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
            {banners.links.length > 3 ? (
                <div className="row m-2">
                    <div className="col-md-4">
                        <p className="text-dark mb-0 mt-2">
                            Showing {banners.from ?? 0}{" "}
                            to {banners.to ?? 0} of{" "}
                            {banners.total} entries
                        </p>
                    </div>
                    <div className="col-md-8">
                        <div className="float-end">
                            <Pagination
                                links={banners.links}
                                query={query}
                            />
                        </div>
                    </div>
                </div>
            ) : null}
        </>
    )
}

export default Index;
