import AccordionContainer from '@/Components/accordion/AccordionContainer';
import { useForm, usePage } from '@inertiajs/react';
import React, { useEffect, useRef } from 'react'
import { ToastContainer, toast } from 'react-toastify';

const Index = (props) => {
    const { appSetting, appSettingLogo,faqs } = props;
    const { data, setData, post,reset, errors, processing } = useForm({
        logo: null,
        company_details: appSetting.company_details ? appSetting.company_details : "",
        address: appSetting.address ? appSetting.address : "",
        email: appSetting.email ? appSetting.email : "",
        phone: appSetting.phone ? appSetting.phone : "",
        question: "",
        answer: "",
    });
    
    const logo = useRef(null);
    
    const updateLogo = (e) => {
        e.preventDefault(); 
        post(route("app-setting.app-logo-update"));
    }

    const updateAppData = (e) => {
        e.preventDefault(); 
        post(route("app-setting.app-management-update"));
    }

    const createFaqs = (e) => {
        e.preventDefault();

        post(route('app-setting.faqs-create'), {
            onSuccess: () => {
                const modalElement = document.getElementById('faqsModal');
                const modalInstance = bootstrap.Modal.getInstance(modalElement);
                modalInstance.hide();
                
                reset();
            },
            onFinish: () => reset(),
        });
    }; 
    
    
    const { flash } = usePage().props;
    useEffect(() => {
        if (flash.success) {
            toast.success(flash.success);
        }
    }, [flash.success]);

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
        <div className="row">
            <ToastContainer />
            <div className="col-xl-12">
                <h1 className="text-muted mb-4">Application Settings</h1>
                <div className="nav-align-top mb-4">
                    <ul className="nav nav-pills mb-3 nav-fill" role="tablist">
                        <li className="nav-item">
                            <button aria-label='Click me'
                                type="button"
                                className="nav-link active"
                                role="tab"
                                data-bs-toggle="tab"
                                data-bs-target="#applogo"
                                aria-controls="applogo"
                                aria-selected="true">
                                <i className="tf-icons bx bx-image-add me-1"></i><span className="d-none d-sm-block"> App Logo
                                </span>
                            </button>
                        </li>
                        <li className="nav-item">
                            <button aria-label='Click me'
                                type="button"
                                className="nav-link"
                                role="tab"
                                data-bs-toggle="tab"
                                data-bs-target="#support"
                                aria-controls="support"
                                aria-selected="false">
                                <i className="tf-icons bx bx-support me-1"></i><span className="d-none d-sm-block"> Support</span>
                            </button>
                        </li>
                        <li className="nav-item">
                            <button aria-label='Click me'
                                type="button"
                                className="nav-link"
                                role="tab"
                                data-bs-toggle="tab"
                                data-bs-target="#faqs"
                                aria-controls="faqs"
                                aria-selected="false">
                                <i className="tf-icons bx bx-message-square-error me-1"></i
                                ><span className="d-none d-sm-block">Faq's</span>
                            </button>
                        </li>
                    </ul>
                    <div className="tab-content">
                        <div className="tab-pane fade show active" id="applogo" role="tabpanel">
                            <div className="card-body">
                                <form onSubmit={updateLogo}>
                                    <div className="card-body">
                                        <div className="d-flex align-items-start align-items-sm-center gap-4">
                                            <img
                                                src={appSettingLogo}
                                                alt="user-avatar"
                                                className="d-block rounded"
                                                height="100"
                                                width="100"
                                                aria-label="Account image"
                                                id="uploadedAvatar"
                                            />
                                            <div className="button-wrapper">
                                                <label htmlFor="upload" className="btn btn-primary me-2 mb-4" tabIndex="0">
                                                    <span className="d-none d-sm-block">Upload Logo</span>
                                                    <i className="bx bx-upload d-block d-sm-none"></i>
                                                    <input
                                                        type="file"
                                                        id="upload"
                                                        className="account-file-input"
                                                        onChange={(e) =>
                                                            setData(
                                                                "logo",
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
                                                <div className="form-text text-danger">{errors.logo}</div>                                            
                                            </div>
                                        </div>
                                    </div>
                                    <button aria-label='Click me' type="submit" className="btn btn-primary mt-2 float-end" disabled={processing}>Save</button>
                                </form>
                            </div>
                        </div>
                        <div className="tab-pane fade" id="support" role="tabpanel">
                            <div className="row">
                                <div className="col-xl">
                                    <div className="card mb-4">
                                        <div className="card-header d-flex justify-content-between align-items-center">
                                            <h5 className="mb-0">Support</h5>
                                            <small className="text-muted float-end">Edit Application Data</small>
                                        </div>
                                        <div className="card-body">
                                            <form onSubmit={updateAppData}>
                                                <div className="mb-3">
                                                    <label className="form-label" htmlFor="company-details">Company Details</label>
                                                    <input 
                                                        type="text" 
                                                        className="form-control" 
                                                        id="company-details" 
                                                        placeholder="ACME Inc." 
                                                        value={data.company_details}
                                                        onChange={(e) =>
                                                            setData(
                                                                "company_details",
                                                                e.target
                                                                    .value
                                                            )
                                                        }
                                                    />
                                                    <div className="form-text text-danger">{errors.company_details}</div>
                                                </div>
                                                <div className="mb-3">
                                                    <label className="form-label" htmlFor="address">Address</label>
                                                    <input 
                                                        type="text" 
                                                        className="form-control" 
                                                        id="address" 
                                                        placeholder="311 D-street-1 New York"
                                                        value={data.address}
                                                        onChange={(e) =>
                                                            setData(
                                                                "address",
                                                                e.target
                                                                    .value
                                                            )
                                                        }
                                                    />
                                                    <div className="form-text text-danger">{errors.address}</div>
                                                </div>
                                                <div className="mb-3">
                                                    <label className="form-label" htmlFor="email">Email</label>
                                                    <div className="input-group input-group-merge">
                                                        <input
                                                            type="text"
                                                            id="email"
                                                            className="form-control"
                                                            placeholder="john.doe"
                                                            aria-label="john.doe"
                                                            aria-describedby="email"
                                                            value={data.email}
                                                            onChange={(e) =>
                                                                setData(
                                                                    "email",
                                                                    e.target
                                                                        .value
                                                                )
                                                            } 
                                                        />
                                                        <div className="form-text text-danger">{errors.email}</div>
                                                        <span className="input-group-text" id="email">@example.com</span>
                                                    </div>
                                                    <div className="form-text">You can use letters, numbers & periods</div>
                                                </div>
                                                <div className="mb-3">
                                                    <label className="form-label" htmlFor="phone">Phone No</label>
                                                    <input
                                                        type="text"
                                                        id="phone"
                                                        className="form-control phone-mask"
                                                        placeholder="658 799 8941" 
                                                        value={data.phone}
                                                        onChange={(e) =>
                                                            setData(
                                                                "phone",
                                                                e.target
                                                                    .value
                                                            )
                                                        }
                                                    />
                                                    <div className="form-text text-danger">{errors.phone}</div>
                                                </div>
                                                <button aria-label='Click me' type="submit" className="btn btn-primary" disabled={processing}>Save</button>
                                            </form>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="tab-pane fade" id="faqs" role="tabpanel">
                            <div className="col-lg-12 col-md-12">
                                <div className="mt-3">
                                    <button aria-label='Click me'
                                        type="button"
                                        className="btn btn-primary float-end"  
                                        data-bs-toggle="modal"
                                        data-bs-target="#faqsModal">
                                        Add Faq's
                                    </button>
                                    <div className="modal fade" id="faqsModal" tabIndex="-1" aria-hidden="true">
                                        <div className="modal-dialog modal-dialog-centered" role="document">
                                            <div className="modal-content">
                                                <form onSubmit={createFaqs}>
                                                    <div className="modal-header">
                                                        <h5 className="modal-title" id="modalCenterTitle">Add Faq's</h5>
                                                        <button aria-label='Click me'
                                                            type="button"
                                                            className="btn-close"
                                                            data-bs-dismiss="modal"
                                                        >
                                                        </button>
                                                    </div>
                                                    <div className="modal-body">
                                                        <div className="row">
                                                            <div className="col mb-3">
                                                                <label className="form-label" htmlFor="question">Question</label>
                                                                <input 
                                                                    type="text" 
                                                                    className="form-control" 
                                                                    id="question" 
                                                                    placeholder="How can I contact support?" 
                                                                    value={data.question}
                                                                    onChange={(e) =>
                                                                        setData(
                                                                            "question",
                                                                            e.target
                                                                                .value
                                                                        )
                                                                    }
                                                                />
                                                                <div className="form-text text-danger">{errors.question}</div>
                                                            </div>
                                                        </div>
                                                        <div className="row g-2">
                                                            <div className="col mb-0">
                                                                <label className="form-label" htmlFor="answer">Answer</label>
                                                                <textarea 
                                                                    type="text" 
                                                                    className="form-control" 
                                                                    id="answer" 
                                                                    placeholder="You can contact support via email or phone."
                                                                    value={data.answer}
                                                                    onChange={(e) =>
                                                                        setData(
                                                                            "answer",
                                                                            e.target
                                                                                .value
                                                                        )
                                                                    }
                                                                />
                                                                <div className="form-text text-danger">{errors.answer}</div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="modal-footer">
                                                        <button aria-label='Click me' type="button" className="btn btn-outline-secondary" data-bs-dismiss="modal">
                                                            Close
                                                        </button>
                                                        <button aria-label='Click me' type="submit" className="btn btn-primary" disabled={processing}>Add</button>
                                                    </div>
                                                </form>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <AccordionContainer
                                title="Faq's"
                                items={faqs.map((faq) => ({
                                    id: faq.id,
                                    title: faq.question,
                                    content: faq.answer,
                                    active: false,      
                                }))}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </>
  )
}

export default Index