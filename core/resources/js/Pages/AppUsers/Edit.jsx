import { useForm } from '@inertiajs/react';
import React, { useEffect, useState } from 'react'

const Edit = (props) => {

    const { user, categories, appUrl } = props;

    const { data, setData, post, errors, processing, progress } = useForm({
        profile_image: "",
        name: user.name || "",
        email:  user.email || "",
        password: "",
        category: user.category_id ||"",
        phone_number: user.phone || "",
        serving_since: user.serving_since || "",
        address: user.address || "",
        documents: [],
        company_name: user.company_name || "",
        working_as: user.working_as || "",
        other_category: user.other_category || "",
        service_offered: user.service_offered || "",
        education: user.education || "",
        portfolio_link: user.portfolio_link || "",
    }); 

    const [ showCompanyName, setShowCompanyName ] = useState(data.working_as === "company" ? true : false);
    const [ showOtherCategory, setShowOtherCategory ] = useState(false);

    const submit = (e) => {
        e.preventDefault();
        post(route("user.update", user.id));
    };

    const handleChange = (e) => {
        setData('documents', e.target.files);
    };

    const handleWorkingAsChange = (e) => {
        if (e.target.value === "company") {	
            setShowCompanyName(true);
        } else {
            setShowCompanyName(false);
        }
        setData('working_as',e.target.value);
    }

    const handleCategoryChange = (e) => {
        if (e.target.value === "other") {	
            setShowOtherCategory(true);
        } else {
            setShowOtherCategory(false);
        }
        setData('category',e.target.value);
    }
    

    useEffect(() => {
        const deactivateAcc = document.querySelector('#formAccountDeactivation');

        // Update/reset user image of account page
        let accountUserImage = document.getElementById('uploadedAvatar');
        const fileInput = document.querySelector('.account-file-input');
        const resetFileInput = document.querySelector('.account-image-reset');

        if (accountUserImage) {
            const resetImage = accountUserImage.src;

            fileInput.onchange = () => {
                if (fileInput.files[0]) {
                    accountUserImage.src = window.URL.createObjectURL(fileInput.files[0]);
                }
            };

            resetFileInput.onclick = () => {
                fileInput.value = '';
                accountUserImage.src = resetImage;
            };
        }
    }, []);
return (
    <>
        <h1 className="text-muted">Edit App User</h1>
        <div className="card mb-4">
            <form onSubmit={submit} encType='multipart/form-data'>
                <div className="card-body">
                    <div className="d-flex align-items-start align-items-sm-center gap-4">
                        <img
                            src={`${appUrl}/assets/img/profile/${user.profile || "1.png"}`}
                            alt="user-avatar"
                            className="d-block rounded"
                            height="100"
                            width="100"
                            aria-label="Account image"
                            id="uploadedAvatar"
                        />
                        <div className="button-wrapper mt-3">
                            <label htmlFor="upload" className="btn btn-primary me-2 mb-4" tabIndex="0">
                                <span className="d-none d-sm-block">Upload Profile Image</span>
                                <i className="bx bx-upload d-block d-sm-none"></i>
                                <input
                                    type="file"
                                    id="upload"
                                    className="account-file-input"
                                    onChange={(e) =>
                                        setData(
                                            "profile_image",
                                            e.target
                                                .files[0]
                                        )
                                    }
                                    hidden
                                    accept="image/png, image/jpeg"
                                />
                            </label>
                            <button aria-label='Click me' type="button" className="btn btn-outline-secondary account-image-reset mb-4">
                                <i className="bx bx-reset d-block d-sm-none"></i>
                                <span className="d-none d-sm-block">Reset</span>
                            </button>
                            <p className="text-secondary mb-0">Allowed JPG, GIF or PNG. Max size of 2048kb.</p>
                            <p className="text-secondary mb-0">Upload a photo an click on upload.</p>
                            <div className="form-text text-danger">{errors.profile_image}</div>                                    
                        </div>
                    </div>
                </div>
                <hr className="my-0" />
                <div className="card-body">
                    <div className="row">
                        <div className="mb-3 col-md-6">
                            <label htmlFor="name" className="form-label">Full Name</label>
                            <input
                                className="form-control"
                                type="text"
                                id="name"
                                name="name"
                                placeholder='John Doe'
                                value={data.name} 
                                onChange={(e) => setData("name",e.target.value)}
                            />
                            <div className="form-text text-danger">{errors.name}</div> 
                        </div>
                        <div className="mb-3 col-md-6">
                            <label htmlFor="email" className="form-label">E-mail</label>
                            <input
                                className="form-control"
                                type="text"
                                id="email"
                                name="email"
                                placeholder="john.doe@example.com" 
                                value={data.email} 
                                onChange={(e) => setData("email",e.target.value)}
                            />
                            <div className="form-text text-danger">{errors.email}</div> 
                        </div>
                        <div className="mb-3 col-md-6">
                            <label className="form-label" htmlFor="password">Password</label>
                            <div className="input-group input-group-merge">
                                <input
                                    type="password"
                                    id="password"
                                    name="password"
                                    className="form-control"
                                    placeholder="**********"
                                    value={data.password} 
                                    onChange={(e) => setData("password",e.target.value)} 
                                />
                            </div>
                            <div className="form-text text-danger">{errors.password}</div> 
                        </div>
                        <div className="mb-3 col-md-6">
                            <label className="form-label" htmlFor="phoneNumber">Phone Number</label>
                            <div className="input-group input-group-merge">
                                <input
                                    type="text"
                                    id="phoneNumber"
                                    name="phone_number"
                                    className="form-control"
                                    placeholder="202 555 0111"
                                    value={data.phone_number} 
                                    onChange={(e) => setData("phone_number",e.target.value)} 
                                />
                            </div>
                            <div className="form-text text-danger">{errors.phone_number}</div> 
                        </div>
                        <div className="mb-3 col-md-6">
                            <label htmlFor="address" className="form-label">Address</label>
                            <input
                                type="text" 
                                className="form-control" 
                                id="address" 
                                name="address" 
                                placeholder="Address" 
                                value={data.address} 
                                onChange={(e) => setData("address",e.target.value)}
                            />
                            <div className="form-text text-danger">{errors.address}</div> 
                        </div>
                        <div className="mb-3 col-md-6">
                            <label htmlFor="category" className="form-label">Category</label>
                            <select id="category" name='category' onChange={handleCategoryChange}  className="select2 form-select" >
                                <option selected={true} value="" disabled>Select Language</option>
                                {categories.map((category) => (
                                    <option key={category.id} selected={category.id == data.category ? true : false } value={category.id}>{category.name}</option>
                                ))}
                                <option value='other'>Other</option>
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
                            <label htmlFor="html5-date-input" className="form-label">Serving Since</label>
                            <input 
                                className="form-control" 
                                type="date" 
                                id="html5-date-input" 
                                name='serving_since'
                                value={data.serving_since} 
                                onChange={(e) => setData("serving_since",e.target.value)}
                            />
                            <div className="form-text text-danger">{errors.serving_since}</div> 
                        </div>
                        <div className="mb-3 col-md-6">
							<label htmlFor="service_offered" className="form-label">Service Offered</label>
							<input
								type="text" 
								className="form-control" 
								id="service_offered" 
								name="service_offered" 
								placeholder="Service Offered" 
								value={data.service_offered} 
								onChange={(e) => setData("service_offered",e.target.value)}
							/>
							<div className="form-text text-danger">{errors.service_offered}</div> 
						</div>
						<div className="mb-3 col-md-6">
							<label htmlFor="education" className="form-label">Education</label>
							<input
								type="text" 
								className="form-control" 
								id="education" 
								name="education" 
								placeholder="B.tech" 
								value={data.education} 
								onChange={(e) => setData("education",e.target.value)}
							/>
							<div className="form-text text-danger">{errors.education}</div> 
						</div>
						<div className="mb-3 col-md-6">
							<label htmlFor="portfolio_link" className="form-label">Portfolio Link</label>
							<input
								type="text" 
								className="form-control" 
								id="portfolio_link" 
								name="portfolio_link" 
								placeholder="Portfolio Link" 
								value={data.portfolio_link} 
								onChange={(e) => setData("portfolio_link",e.target.value)}
							/>
							<div className="form-text text-danger">{errors.portfolio_link}</div> 
						</div>
                        <div className="mb-3 col-md-6">
                            <label htmlFor="documents" className="form-label">Documents</label>
                            <input
                                type="file"
                                className="form-control"
                                id="documents"
                                name="documents[]"
                                multiple 
                                onChange={handleChange}
                            />
                            {Object.keys(errors)
                                .filter((key) => key.startsWith('documents.'))
                                .map((key, idx) => (
                                <div key={idx} className="form-text text-danger">{errors[key]}</div>
                                ))}

                            {/* Generic error */}
                            {errors.documents && (
                                <div className="form-text text-danger">{errors.documents}</div>
                            )}
                            {progress && <progress value={progress.percentage} max="100">{progress.percentage}%</progress>}
                        </div>
                        <div className={`mb-3 ${showOtherCategory ? 'col-md-3' : 'col-md-6'}`} style={{ marginTop: '8px' }}>
                            <label htmlFor="documents" className="form-label d-block">Working as</label>
                            <div className="form-check form-check-inline mt-1">
                                <input
                                    name="working_as"
                                    className="form-check-input"
                                    type="radio"
                                    value="individual"
                                    id="individual"
                                    checked={data.working_as === "individual"}
                                    onChange={handleWorkingAsChange}
                                />
                                <label className="form-check-label" htmlFor="individual"> Individual </label>
                            </div>
                            <div className="form-check form-check-inline">
                                <input
                                    name="working_as"
                                    className="form-check-input"
                                    type="radio"
                                    value="company" 
                                    checked={data.working_as === "company"}
                                    onChange={handleWorkingAsChange}
                                    id="company"
                                />
                                <label className="form-check-label" htmlFor="company"> Company </label>
                            </div>
                            <div className="form-text text-danger">{errors.working_as}</div> 
                        </div>
                        {showCompanyName && (
                            <>
                                <div className={`mb-3 ${showOtherCategory ? 'col-md-3' : 'col-md-6'}`}>
                                    <label className="form-label" htmlFor="companyName">Company Name</label>
                                    <input
                                        type="text"
                                        id="companyName"
                                        name="company_name"
                                        className="form-control"
                                        placeholder="Mediatrenz"
                                        value={data.company_name} 
                                        onChange={(e) => setData("company_name",e.target.value)} 
                                    />
                                    <div className="form-text text-danger">{errors.company_name}</div> 
                                </div>
                            </>
                        )}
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