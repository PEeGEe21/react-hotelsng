import React from "react";

const GetApp = () => {
  return (
    <section className="get-app">
      <div className="get-app-container">
        <div className="app-div">
          <img src="assets/app-image.png" alt="" />
        </div>
        <div className="get-app-details">
          <h2 className="">
            Get the <br />
            Hotels.ng app
          </h2>
          <h3 className="">
            Download the hotels.ng app and book a hotel instantly
          </h3>
          <p className="text-base mb-12">
            Book your hotel instantly with our Android App.
          </p>
          <div className="mt-12">
            <img src="assets/google-play-min.png" alt="" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default GetApp;
