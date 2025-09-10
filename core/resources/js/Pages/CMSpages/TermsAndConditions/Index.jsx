import { Link, usePage } from '@inertiajs/react';
import React, { useEffect } from 'react'
import { ToastContainer, toast } from 'react-toastify';


export default function Index(props){
    const { termsAndConditions } = props;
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
                    <Link aria-label="card link" href={route('terms-and-conditions.create')} className="btn btn-primary float-end">Edit T&C</Link>
                    <h1 className="text-muted">Terms and Conditions</h1>
                </div>
                <div className="col-md-12 col-lg-12 mb-3">
                    <div className="card text-center">
                        <div className="card-body">
                            <h3 className="py-3 mb-4">{termsAndConditions.title ? termsAndConditions.title : null }</h3>
                            <div className="card-text" dangerouslySetInnerHTML={{ __html: termsAndConditions.content ? termsAndConditions.content : null }}>
                            </div>
                        </div>
                    </div>
                </div>  
            </div>
        </>
    )
}