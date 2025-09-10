import { useForm } from '@inertiajs/react';
import React, { useState } from 'react'

const Edit = (props) => {

    const { categories, jobPost } = props;
    
    const { data, setData, post, progress, errors, processing } = useForm({
        title: jobPost.title || "",
        budget: jobPost.budget || "",
        location: jobPost.location || "",
        description: jobPost.description || "",
        deadline: jobPost.deadline || "",
        category_id: jobPost.category_id || "",
        other_category: jobPost.other_category || "",
        attachments: [],
    }); 
    
    const [ showOtherCategory, setShowOtherCategory ] = useState(data.category_id == 3 ? true : false);

    const handleChange = (e) => {
        setData('attachments', e.target.files);
    };

    const submit = (e) => {
        e.preventDefault(); 
        const formData = new FormData();
        for (let i = 0; i < data.attachments.length; i++) {
            formData.append('attachments[]', data.attachments[i]);
        }
        post(route("jobs.update", jobPost.id));
    };

    const handleCategoryChange = (e) => {
        if (e.target.value == 3) {	
            setShowOtherCategory(true);
        } else {
            setShowOtherCategory(false);
        }
        setData('category',e.target.value);
    };
return (
    <>
        <h1 className="text-muted">Edit Jobs</h1>
        <div className="card mb-4">
            <form onSubmit={submit} encType='multipart/form-data'>
                <div className="card-body">
                    <div className="row">
                        <div className="mb-3 col-md-6">
                            <label htmlFor="title" className="form-label">Title</label>
                            <input
                                className="form-control"
                                type="text"
                                id="title"
                                name="title"
                                placeholder='John Doe'
                                value={data.title} 
                                onChange={(e) => setData("title",e.target.value)}
                            />
                            <div className="form-text text-danger">{errors.title}</div> 
                        </div>
                        <div className="mb-3 col-md-6">
                            <label htmlFor="budget" className="form-label">Budget</label>
                            <input
                                className="form-control"
                                type="number"
                                id="budget"
                                name="budget"
                                placeholder='100'
                                value={data.budget} 
                                onChange={(e) => setData("budget",e.target.value)}
                            />
                            <div className="form-text text-danger">{errors.budget}</div> 
                        </div>
                        <div className="mb-3 col-md-6">
                            <label htmlFor="location" className="form-label">Job Location</label>
                            <input
                                type="text" 
                                className="form-control" 
                                id="location" 
                                name="location" 
                                placeholder="location" 
                                value={data.location} 
                                onChange={(e) => setData("location",e.target.value)}
                            />
                            <div className="form-text text-danger">{errors.location}</div> 
                        </div>
                        <div className="mb-3 col-md-6">
                            <label htmlFor="category" className="form-label">Category</label>
                            <select id="category" name='category' onChange={handleCategoryChange}  className="select2 form-select" >
                                <option selected={true} value="" disabled>Select Category</option>
                                {categories.map((category) => (
                                    <option key={category.id} selected={category.id == data.category_id ? true : false} value={category.id}>{category.name}</option>
                                ))}
                            </select>
                            <div className="form-text text-danger">{errors.category}</div>
                        </div>
                        {showOtherCategory && (
                            <>
                                <div className="mb-3 col-md-6">
                                    <label className="form-label" htmlFor="otherCategory">Your Job Category</label>
                                    <input
                                        type="text"
                                        id="otherCategory"
                                        name="other_category"
                                        className="form-control"
                                        placeholder="Floor Mopping"
                                        value={data.other_category} 
                                        onChange={(e) => setData("other_category",e.target.value)} 
                                    />
                                    <div className="form-text text-danger">{errors.other_category}</div> 
                                </div>
                            </>
                        )}
                        <div className="mb-3 col-md-6">
                            <label htmlFor="html5-date-input" className="form-label">Estimated Deadline</label>
                            <input 
                                className="form-control" 
                                type="date" 
                                id="html5-date-input" 
                                name='deadline'
                                value={data.deadline} 
                                onChange={(e) => setData("deadline",e.target.value)}
                            />
                            <div className="form-text text-danger">{errors.deadline}</div> 
                        </div>
                        <div className="mb-3 col-md-6">
                            <label htmlFor="attachments" className="form-label">Attachments</label>
                            <input
                                type="file"
                                className="form-control"
                                id="attachments"
                                name="attachments[]"
                                multiple 
                                onChange={handleChange}
                            />
                            {/* File-specific error messages */}
                            {Object.keys(errors)
                                .filter((key) => key.startsWith('attachments.'))
                                .map((key, idx) => (
                                <div key={idx} className="form-text text-danger">{errors[key]}</div>
                                ))}

                            {/* Generic error */}
                            {errors.attachments && (
                                <div className="form-text text-danger">{errors.attachments}</div>
                            )}
                            {progress && <progress value={progress.percentage} max="100">{progress.percentage}%</progress>}
                        </div>
                        <div className="mb-3 col-md-12">
                            <label htmlFor="description" className="form-label">Description</label>
                            <textarea
                                className="form-control"
                                id="description"
                                name="description"
                                value={data.description}
                                onChange={(e) => setData("description",e.target.value)}
                            >
                            </textarea>
                            <div className="form-text text-danger">{errors.description}</div> 
                        </div>
                    </div>
                    <div className="mt-2">
                        <button aria-label='Click me' type="submit" className="btn btn-primary me-2" disabled={processing}>Submit</button>
                    </div>
                </div>
            </form>
        </div>
    </>
  )
}

export default Edit