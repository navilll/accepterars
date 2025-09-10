import Pagination from '@/Components/Pagination';

const Index = (props) => {
    const { subscriptions } = props;

    return (
        <>
            <h1 className="text-muted">Payment History</h1>
            <div className="card">
                {/* <!-- Index--> */}
                <div className="table-responsive text-nowrap">
                    <table className="table table-hover">
                        <thead>
                            <tr>
                                <th>Id</th>
                                <th>Plan Name</th>
                                <th>Amount</th>
                                <th>Currency</th>
                                <th>Transaction Id</th>
                                <th>Status</th>
                                <th>Payment Date</th>
                            </tr>
                        </thead>
                        <tbody className="table-border-bottom-0">
                            {subscriptions.data.map((subscription) => (
                                <tr key={subscription.id}>
                                    <td>{subscription.id}</td>
                                    <td>{subscription.subscription_name}</td>
                                    <td>{subscription.amount}</td>
                                    <td>{subscription.currency}</td>
                                    <td>{subscription.transaction_id}</td>
                                    <td>{subscription.status}</td>
                                    <td>{subscription.payment_date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            {/* <!-- Pagination--> */}
            {/* {subscriptions.links.length > 3 ? (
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
            )} */}
        </>
    )
}

export default Index;