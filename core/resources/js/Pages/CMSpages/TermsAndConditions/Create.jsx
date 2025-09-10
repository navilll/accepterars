import { useForm } from '@inertiajs/react';
import React from 'react'
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

const Create = (props) => {

    const { termsAndConditions } = props;
    const { data, setData, post, errors, processing } = useForm({
        title: termsAndConditions.title ? termsAndConditions.title : "",
        content: termsAndConditions.content ? termsAndConditions.content : "",
    });
    
    const modules = {
        toolbar: [
        [{ header: [1, 2, 3, false] }], // Header sizes
        ["bold", "italic", "underline"], // Formatting options
        [{ align: [] }], // Alignment options including center
        [{ list: "ordered" }, { list: "bullet" }], // Lists
        ["link", "image"], // Links and images
        ["clean"], // Remove formatting
        ],
    };

    const submit = (e) => {
        e.preventDefault();
        post(route("terms-and-conditions.store"));
    };

  return (
    <>
        <h4 className="py-3 mb-4"><span className="text-muted fw-light">CMS Pages/</span> Terms And Conditions</h4>

        {/* <!-- Basic Layout & Basic with Icons --> */}
        <div className="row">
            {/* <!-- Basic Layout --> */}
            <div className="col-xxl">
                <div className="card mb-4">
                    <div className="card-header d-flex align-items-center justify-content-between">
                        <h5 className="mb-0">Terms And Conditions</h5>
                        <small className="text-muted float-end">Edit Terms And Conditions</small>
                    </div>
                    <div className="card-body">
                        <form onSubmit={submit}>
                            <div className="row mb-3">
                                <label className="col-sm-2 col-form-label" htmlFor="title">Title</label>
                                <div className="col-sm-10">
                                    <input type="text" className="form-control" id="name" placeholder="John Doe" value={data.title} onChange={(e) => setData("title",e.target.value)}/>
                                </div>
                            </div>
                            <div className="row mb-3">
                                <label className="col-sm-2 col-form-label" htmlFor="content">Content</label>
                                <div className="col-sm-10">
                                    <ReactQuill id='content' modules={modules} theme="snow" value={data.content} onChange={(value) => setData("content", value)} />
                                </div>
                            </div>
                            <div className="row justify-content-end">
                                <div className="col-sm-10">
                                    <button aria-label='Click me' type="submit" className="btn btn-primary" disabled={processing}>Save</button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>  
    </>
  )
}

export default Create