import { Link, usePage } from '@inertiajs/react';
import React, { useEffect } from 'react'
import { ToastContainer, toast } from 'react-toastify';


export default function Index(props){
    const { aboutUs } = props;
    const { flash } = usePage().props;

    useEffect(() => {
        if (flash.success) {
            toast.success(flash.success);
        }
    }, [flash.success]);
    return (
        <>
            <ToastContainer />
            <div className="row mb-5">
                <div className="col-md-12 col-lg-12 mb-3">
                    <Link aria-label="card link" href={route('about-us.create')} className="btn btn-primary float-end">Edit About Us</Link>
                    <h1 className="text-muted">About Us</h1>
                </div>
                <div className="col-md-12 col-lg-12 mb-3">
                    <div className="card text-center">
                        <div className="card-body">
                            <h3 className="py-3 mb-4">{aboutUs.title ? aboutUs.title : null }</h3>
                            <div className="card-text" dangerouslySetInnerHTML={{ __html: aboutUs.content ? aboutUs.content : null }}>
                            </div>
                        </div>
                    </div>
                </div>  
            </div>
        </>
    )
}