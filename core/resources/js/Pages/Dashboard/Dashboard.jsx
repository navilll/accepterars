import { Link } from '@inertiajs/react';
import React, { useEffect } from 'react'
import { Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';
ChartJS.register(ArcElement, Tooltip, Legend);

const Dashboard = (props) => {
    const { usercount, jobpostcount,categorycount,applyjobcount,jobPostCountThisMonth, shortlistedApplications, completedApplications} = props;
    
    const data = {
        labels: ['Total Jobs', 'Total Applicants','Completed Jobs','Shortlisted Applicants'],
        datasets: [
          {
            label: 'Jobs Status',
            data: [jobpostcount, applyjobcount,completedApplications,shortlistedApplications],
            backgroundColor: ['#065389', '#16C0E6','#76D844','#8693A4'],
            hoverBackgroundColor: ['#000', '#000','#000'],
            borderColor: '#fff',
            borderWidth: 3,
          },
        ],
      };
    
      const options = {
        responsive: true,
        cutout: '80%',
        plugins: {
          legend: {
            display: false,
          },
          tooltip: {
            enabled: true,
          },
        },
      };
    
    useEffect(() => {
        dashboardAnalitics();
    }, [])
    return (
        <>
            <div className="row">
                <div className="col-lg-8 mb-4 order-0">
                    <div className="card">
                        <div className="d-flex align-items-end row">
                            <div className="col-sm-7">
                                <div className="card-body">
                                    <h5 className="card-title text-primary">
                                        Hello Admin! 🎉
                                    </h5>
                                    <p className="mb-4">
                                        Total Number Of Job Posted This Month Is <span className="display-6">{jobPostCountThisMonth}</span>
                                    </p>

                                    <Link aria-label="view badges"
                                        href={route('jobs.index')}
                                        className="btn btn-sm btn-outline-primary"
                                    >
                                        View Jobs
                                    </Link>
                                </div>
                            </div>
                            <div className="col-sm-5 text-center text-sm-left">
                                <div className="card-body pb-0 px-0 px-md-4">
                                    <img aria-label='dsahboard icon image'
                                        src="assets/img/illustrations/man-with-laptop-light.png"
                                        height="140"
                                        alt="View Badge User"
                                        data-app-dark-img="illustrations/man-with-laptop-dark.png"
                                        data-app-light-img="illustrations/man-with-laptop-light.png"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-lg-4 col-md-4 order-1">
                    <div className="row">
                        <div className="col-lg-6 col-md-12 col-6 mb-4">
                            <div className="card">
                                <div className="card-body">
                                    <div className="card-title d-flex align-items-start justify-content-between">
                                        <div className="avatar flex-shrink-0">
                                            <span className="avatar-initial rounded bg-label-warning">
                                                <i className="bx bx-user-circle display-6"></i>
                                            </span>
                                        </div>
                                        <div className="dropdown mt-1">
                                            <button aria-label='Click me'
                                                className="btn p-0"
                                                type="button"
                                                id="cardOpt3"
                                                data-bs-toggle="dropdown"
                                                aria-haspopup="true"
                                                aria-expanded="false"
                                            >
                                                <i className="bx bx-dots-vertical-rounded"></i>
                                            </button>
                                            <div
                                                className="dropdown-menu dropdown-menu-end"
                                                aria-labelledby="cardOpt3"
                                            >
                                                <Link aria-label="view more" className="dropdown-item" href={route('user.index')}>
                                                    View More
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    <span className="fw-medium d-block mb-1">Total App Users</span>
                                    <h3 className="card-title mb-2">{usercount}</h3>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-12 col-6 mb-4">
                            <div className="card">
                                <div className="card-body">
                                    <div className="card-title d-flex align-items-start justify-content-between">
                                        <div className="avatar flex-shrink-0">
                                            <span className="avatar-initial rounded bg-label-primary">
                                                <i className="bx bx-category display-6"></i>
                                            </span>
                                        </div>
                                        <div className="dropdown mt-1">
                                            <button aria-label='Click me'
                                                className="btn p-0"
                                                type="button"
                                                id="cardOpt3"
                                                data-bs-toggle="dropdown"
                                                aria-haspopup="true"
                                                aria-expanded="false"
                                            >
                                                <i className="bx bx-dots-vertical-rounded"></i>
                                            </button>
                                            <div
                                                className="dropdown-menu dropdown-menu-end"
                                                aria-labelledby="cardOpt3"
                                            >
                                                <Link aria-label="view more" className="dropdown-item" href={route('categories.index')}>
                                                    View More
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    <span className="fw-medium d-block mb-1">Total Categories</span>
                                    <h3 className="card-title mb-2">{categorycount}</h3>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div className="col-12 col-lg-8 order-2 order-md-3 order-lg-2 mb-4">
                    <div className="row">
                        <div className="col-md-6 col-lg-6 col-xl-6 order-0 mb-4">
                            <div className="card h-100">
                                <div className="card-header d-flex align-items-center justify-content-between pb-0">
                                    <div className="card-title mb-0">
                                        <h5 className="m-0 me-2">Jobs Statistics</h5>
                                    </div>
                                </div>
                                <div className="card-body">
                                    <div className="d-flex justify-content-between align-items-center mb-3">
                                        <div className="d-flex flex-column align-items-center gap-1">
                                            <h2 className="mb-2">{jobpostcount}</h2>
                                            <span>Total Jobs</span>
                                        </div>
                                        <div style={{ width: '150px', height: '150px' }}>
                                            <Doughnut data={data} options={options} />
                                        </div>
                                    </div>
                                    <ul className="p-0 m-0">
                                        <li className="d-flex mb-4 pb-1">
                                            <div className="avatar flex-shrink-0 me-3">
                                                <span className="avatar-initial rounded bg-label-primary">
                                                    <i className="bx bx-briefcase"></i>
                                                </span>
                                            </div>
                                            <div className="d-flex w-100 flex-wrap align-items-center justify-content-between gap-2">
                                                <div className="me-2">
                                                    <h6 className="mb-0">Jobs</h6>
                                                </div>
                                                <div className="user-progress">
                                                    <small className="fw-medium">{jobpostcount}</small>
                                                </div>
                                            </div>
                                        </li>
                                        <li className="d-flex mb-4 pb-1">
                                            <div className="avatar flex-shrink-0 me-3">
                                                <span className="avatar-initial rounded bg-label-success">
                                                    <i className="bx bx-notepad"></i>
                                                </span>
                                            </div>
                                            <div className="d-flex w-100 flex-wrap align-items-center justify-content-between gap-2">
                                                <div className="me-2">
                                                    <h6 className="mb-0">Applications</h6>
                                                </div>
                                                <div className="user-progress">
                                                    <small className="fw-medium">{applyjobcount}</small>
                                                </div>
                                            </div>
                                        </li>
                                        <li className="d-flex mb-4 pb-1">
                                            <div className="avatar flex-shrink-0 me-3">
                                                <span className="avatar-initial rounded bg-label-info">
                                                    <i className="bx bx-check-square"></i>
                                                </span>
                                            </div>
                                            <div className="d-flex w-100 flex-wrap align-items-center justify-content-between gap-2">
                                                <div className="me-2">
                                                    <h6 className="mb-0">Completed Jobs</h6>
                                                </div>
                                                <div className="user-progress">
                                                    <small className="fw-medium">{completedApplications}</small>
                                                </div>
                                            </div>
                                        </li>
                                        <li className="d-flex">
                                            <div className="avatar flex-shrink-0 me-3">
                                                <span className="avatar-initial rounded bg-label-secondary">
                                                    <i className="bx bx-flag"></i>
                                                </span>
                                            </div>
                                            <div className="d-flex w-100 flex-wrap align-items-center justify-content-between gap-2">
                                                <div className="me-2">
                                                    <h6 className="mb-0">Shortlisted Jobs</h6>
                                                </div>
                                                <div className="user-progress">
                                                    <small className="fw-medium">{shortlistedApplications}</small>
                                                </div>
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="col-md-6 col-lg-6 order-2 mb-4">
                            <div className="card">
                                <div className="card-body">
                                    <div className="d-flex justify-content-between flex-sm-row flex-column gap-3">
                                        <div className="d-flex flex-sm-column flex-row align-items-start justify-content-between">
                                            <div className="card-title">
                                                <h5 className="text-nowrap mb-2">Support</h5>
                                                <span className="badge bg-label-primary rounded-pill">
                                                    accepteras@gmail.com
                                                </span>
                                            </div>
                                            <div className="mt-sm-auto">
                                                <small className="text-primary text-nowrap fw-medium">
                                                    Name
                                                </small>
                                                <h5 className="mb-0">Accepterars</h5>
                                            </div>
                                            <div className="mt-sm-auto mt-2">
                                                <small className="text-primary text-nowrap fw-medium">
                                                    Phone
                                                </small>
                                                <h5 className="mb-0">9876543211</h5>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-12 col-md-8 col-lg-4 order-3 order-md-2">
                    <div className="row">
                        <div className="col-6 mb-4">
                            <div className="card">
                                <div className="card-body">
                                    <div className="card-title d-flex align-items-start justify-content-between">
                                        <div className="avatar flex-shrink-0">
                                            <span className="avatar-initial rounded bg-label-secondary">
                                                <i className="bx bx-briefcase display-6"></i>
                                            </span>
                                        </div>
                                        <div className="dropdown mt-1">
                                            <button aria-label='Click me'
                                                className="btn p-0"
                                                type="button"
                                                id="cardOpt3"
                                                data-bs-toggle="dropdown"
                                                aria-haspopup="true"
                                                aria-expanded="false"
                                            >
                                                <i className="bx bx-dots-vertical-rounded"></i>
                                            </button>
                                            <div
                                                className="dropdown-menu dropdown-menu-end"
                                                aria-labelledby="cardOpt3"
                                            >
                                                <Link aria-label="view more" className="dropdown-item" href={route('user.index')}>
                                                    View More
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    <span className="fw-medium d-block mb-1">Total Job Posted</span>
                                    <h3 className="card-title mb-2">{jobpostcount}</h3>
                                </div>
                            </div>
                        </div>
                        <div className="col-6 mb-4">
                            <div className="card">
                                <div className="card-body">
                                    <div className="card-title d-flex align-items-start justify-content-between">
                                        <div className="avatar flex-shrink-0">
                                            <span className="avatar-initial rounded bg-label-success">
                                                <i className="bx bx-select-multiple display-6"></i>
                                            </span>
                                        </div>
                                        <div className="dropdown mt-1">
                                            <button aria-label='Click me'
                                                className="btn p-0"
                                                type="button"
                                                id="cardOpt3"
                                                data-bs-toggle="dropdown"
                                                aria-haspopup="true"
                                                aria-expanded="false"
                                            >
                                                <i className="bx bx-dots-vertical-rounded"></i>
                                            </button>
                                            <div
                                                className="dropdown-menu dropdown-menu-end"
                                                aria-labelledby="cardOpt3"
                                            >
                                                <Link aria-label="view more" className="dropdown-item" href={route('user.index')}>
                                                    View More
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    <span className="fw-medium d-block mb-1">Total Applicants</span>
                                    <h3 className="card-title mb-2">{applyjobcount}</h3>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Dashboard
