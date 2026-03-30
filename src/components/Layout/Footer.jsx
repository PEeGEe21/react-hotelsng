const Footer = () => {
  return (
    <footer>
      <div className="max-w-285 mx-auto px-3.75">
        <div className="footer-container">
          <div className="w-25">
            <p className="headers">Company</p>
            <p>
              <a href="">Visa</a>
            </p>
            <p>
              <a href="">Blog</a>
            </p>
            <p>
              <a href="">About Us</a>
            </p>
            <p>
              <a href="">Press Page</a>
            </p>
            <p>
              <a href="">Job Openings</a>
            </p>
            <p>
              <a href="">Privacy Policy</a>
            </p>
            <p>
              <a href="">Terms of Service</a>
            </p>
            <p>
              <a href="">How It Works</a>
            </p>
          </div>

          <div className="w-25">
            <p className="headers">Community</p>
            <p>
              <a target="_blank" href="">
                Twitter
              </a>
            </p>
            <p>
              <a target="_blank" href="">
                Facebook
              </a>
            </p>
            <p>
              <a target="_blank" href="">
                Instagram
              </a>
            </p>
            <p>
              <a target="_blank" href="">
                Travel Blog
              </a>
            </p>
            <p>
              <a target="_blank" href="">
                Tourist Attractions
              </a>
            </p>
            <p>
              <a target="_blank" href="">
                Travel guide
              </a>
            </p>
            <p>
              <a target="_blank" href="">
                Top Hotels in Nigeria
              </a>
            </p>
            <p>
              <a target="_blank" href="">
                Top Places in Nigeria
              </a>
            </p>
            <p>
              <a href="" target="_blank">
                Cars in Nigeria
              </a>
            </p>
          </div>

          <div className="w-25">
            <p className="headers">Top Cities</p>
            <p>
              <a href="">Hotels in Lagos</a>
            </p>
            <p>
              <a href="">Hotels in Calabar</a>
            </p>
            <p>
              <a href="">Hotels in Abuja</a>
            </p>
            <p>
              <a href="">Hotels in Ikoyi</a>
            </p>
            <p>
              <a href="">Hotels in Port Harcourt</a>
            </p>
            <p>
              <a href="">Hotels in Owerri</a>
            </p>
            <p>
              <a href="">Hotels in Maryland</a>
            </p>
            <p>
              <a href="">Hotels in Abia</a>
            </p>
            <p>
              <a href="">Hotels in Jos</a>
            </p>
          </div>

          <div className="w-25">
            <p className="headers">Top Destinations</p>
            <p>
              <a href=""> Abuja</a>
            </p>
            <p>
              <a href=""> Calabar</a>
            </p>
            <p>
              <a href=""> Lagos</a>
            </p>
            <p>
              <a href=""> Enugu</a>
            </p>
            <p>
              <a href=""> Port Harcourt</a>
            </p>
            <p>
              <a href=""> Benin city</a>
            </p>
            <p>
              <a href=""> Ibadan</a>
            </p>
            <p>
              <a href=""> Abeokuta</a>
            </p>
          </div>

          <div className="w-25">
            <p className="headers">Top Hotels</p>
            <p>
              <a href="">Protea Hotel</a>
            </p>
            <p>
              <a href="">Sheraton Hotel Lagos</a>
            </p>
            <p>
              <a href="">Intercontinental Lagos</a>
            </p>
            <p>
              <a href="">Hotel Ibis Lagos Ikeja</a>
            </p>
          </div>
        </div>

        <div className="sub-footer">
          <div className="d-flex gap-3 align-items-center">
            <p className="mr-4">
              Copyright © 2024 Hotel Booking Limited All Rights Reserved
            </p>
            <div className="d-flex align-items-center gap-2">
              <a href="https://www.twitter.com/hotelsng">
                <i
                  className="fa fa-twitter text-lg text-[#657279]"
                  aria-hidden="true"
                ></i>
              </a>
              <a href="https://www.facebook.com/hotelsng">
                <i
                  className="fa fa-facebook text-lg text-[#657279]"
                  aria-hidden="true"
                ></i>
              </a>
              <a href="https://instagram.com/hotelsng">
                <i
                  className="fa fa-instagram text-lg text-[#657279]"
                  aria-hidden="true"
                ></i>
              </a>
              <a href="https://www.google.com/+hotelsng">
                <i
                  className="fa fa-google text-lg text-[#657279]"
                  aria-hidden="true"
                ></i>
              </a>
              <a href="https://pinterest.com/hotelsng">
                <i
                  className="fa fa-pinterest text-lg text-[#657279]"
                  aria-hidden="true"
                ></i>
              </a>
              <a href="https://www.youtube.com/user/hotelsng">
                <i
                  className="fa fa-youtube text-lg text-[#657279]"
                  aria-hidden="true"
                ></i>
              </a>
              <a href="https://hotels.ng/travel">
                <i
                  className="fa fa-travelmag text-lg text-[#657279]"
                  aria-hidden="true"
                ></i>
              </a>
              <a href="https://hotels.ng/places">
                <i
                  className="fa fa-poi text-lg text-[#657279]"
                  aria-hidden="true"
                ></i>
              </a>
              <a href="https://hotels.ng/top-hotels">
                <i
                  className="fa fa-hotelslist text-lg text-[#657279]"
                  aria-hidden="true"
                ></i>
              </a>
              <a href="https://hotels.ng/places/top_places">
                <i
                  className="fa fa-placeslist text-lg text-[#657279]"
                  aria-hidden="true"
                ></i>
              </a>
            </div>
          </div>

          <div className="d-flex align-items-center gap-3">
            <div>
              <span>Certified by:</span>
            </div>
            <img
              src="https://static.hotels.ng/v7/img/footer/nanta.svg"
              alt="nanta icon"
              title="National Association of Nigeria Travel Agencies (NANTA)"
              width="48"
            />
            <img
              src="https://static.hotels.ng/v7/img/footer/ntdc.svg"
              alt="ntdc icon"
              title="Nigerian Tourism Development Corporation (NTDC)"
              width="48"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
