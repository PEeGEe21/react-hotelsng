import React from "react";

const UnlockDeals = () => {
  return (
    <section className="unlock-deals">
      <div className="unlock-deals-container">
        <div className="flex justify-end align-center gap-4">
          <div className="lock-icon">
            <img src="assets/lock.png" alt="" />
          </div>
          <div className="unlock-deals-text">
            <h2 className="text-lg">
              Enter your email address to unlock hotel deals
            </h2>
            <p className="text-base">
              Sign up to start receiving exclusive offers
            </p>
          </div>
        </div>
        <div className="unlock-deals-form">
          <form action="">
            <input
              type="email"
              placeholder="Enter your email address"
              className="form-control"
            />
            <button className="form-control">Unlock</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default UnlockDeals;
