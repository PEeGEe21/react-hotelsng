import Logo from "../../assets/logo.png";
import WhatsappLogo from "../../assets/whatsapp-icon.png";
import NigeriaFlag from "../../assets/nigeria-flag.svg";
import ContactPin from "../../assets/navbar-contact-min.jpg";
import ProfileCircleIcon from "../../assets/profile-circle-icon.png";
import "../../styles/navbar.css";

const Navbar = () => {
  return (
    <header className="header bg-[#00aeff] text-white px-12.5 relative">
      <nav className="flex justify-between items-center min-h-15 flex-wrap">
        <div className="logo">
          <img src={Logo} alt="HNG Logo" className="h-7.5" />
        </div>
        <ul className="nav-items flex items-center justify-between h-full flex-wrap">
          <li className="nav-item border-r border-white flex items-center h-full px-5 relative nav-contact1 group">
            <a href="#" className="text-white">
              <img
                src={WhatsappLogo}
                className="whatsapp-icon h-[35px]"
                alt="WhatsApp"
              />
            </a>
          </li>
          <li className="nav-item border-r border-white flex items-center h-full px-5 relative nav-contact1 group">
            <div className="nav-contact flex items-center bg-[#084482] rounded-2xl h-9.5">
              <img
                src={ContactPin}
                className="phone-icon h-9.5 rounded-full mr-2.5"
              />
              <div className="flex flex-col pr-5 text-white text-sm">
                <span className="nav-contact-info-text-sm text-[10px] text-[#00aeff]">
                  You can call us to book your hotel
                </span>
                <div className="flex">
                  <span className="mr-4">+234 700 880 8800</span>
                  <span className="dropdown-toggle"></span>
                </div>
              </div>

              <ul className="group-hover:block hidden absolute bg-white rounded-md min-w-50 text-[#464646] top-11 -right-3.5 py-3.75 w-55 leading-4.25 z-20">
                <li className="flex w-full items-center justify-start px-3.75 py-2.5 hover:bg-[#4646461a]">
                  <img
                    src={WhatsappLogo}
                    className="flag-icon h-7 mr-2.5"
                    alt="WhatsApp"
                  />
                  <span>+234 812 817 9592</span>
                </li>
                <li className="flex w-full items-center justify-start px-3.75 py-2.5 hover:bg-[#4646461a]">
                  <img
                    src={WhatsappLogo}
                    className="flag-icon h-7 mr-2.5"
                    alt="WhatsApp"
                  />
                  <span>+234 812 817 9592</span>
                </li>
                <li className="flex w-full items-center justify-start px-3.75 py-2.5 hover:bg-[#4646461a]">
                  <img
                    src={WhatsappLogo}
                    className="flag-icon h-7 mr-2.5"
                    alt="WhatsApp"
                  />
                  <span>+234 812 817 9592</span>
                </li>
                <li className="flex w-full items-center justify-start px-3.75 py-2.5 hover:bg-[#4646461a]">
                  <img
                    src={WhatsappLogo}
                    className="flag-icon h-7 mr-2.5"
                    alt="WhatsApp"
                  />
                  <span>+234 812 817 9592</span>
                </li>
              </ul>
            </div>
          </li>
          <li className="nav-item border-r border-white flex items-center h-full px-5 relative nav-currency1 group">
            <div className="flex align-center nav-currency">
              <img
                src={NigeriaFlag}
                className="flag-icon  h-7 mr-2.5"
                alt="WhatsApp"
              />

              <span className="v8-naira-sign pl-0">₦</span>
              <span className="dropdown-toggle"></span>
              <ul className="group-hover:block hidden absolute bg-white rounded-md min-w-50 text-[#464646] top-11 -right-3.5 py-3.75 w-55 leading-4.25 z-20">
                <li className="flex w-full items-center justify-start px-3.75 py-2.5 hover:bg-[#4646461a]">
                  Choose your preferred currency for the hotel rates:
                </li>
                <li className="flex w-full items-center justify-start px-3.75 py-2.5 hover:bg-[#4646461a]">
                  <a href="#">
                    ₦<span className="mr-2.5"></span>
                    Nigerian Naira
                  </a>
                </li>
                <li className="flex w-full items-center justify-start px-3.75 py-2.5 hover:bg-[#4646461a]">
                  <a href="#">
                    €<span className="mr-2.5"></span>
                    European Euro
                  </a>
                </li>
                <li className="flex w-full items-center justify-start px-3.75 py-2.5 hover:bg-[#4646461a]">
                  <a
                    href="#"
                    data-currency-shortname="USD"
                    data-selected=""
                    className="currency__option dropdown__link"
                  >
                    $<span className="mr-2.5"></span>
                    U.S. dollar
                  </a>
                </li>
                <li className="flex w-full items-center justify-start px-3.75 py-2.5 hover:bg-[#4646461a]">
                  <a
                    href="#"
                    data-currency-shortname="GBP"
                    data-selected=""
                    className="currency__option dropdown__link"
                  >
                    £<span className="mr-2.5"></span>
                    British Pound Sterling
                  </a>
                </li>
              </ul>
            </div>
          </li>
          {/* <li className="nav-item nav-profile1">
            <div className="flex align-center nav-profile">
              <img
                src={ProfileCircleIcon}
                className="flag-icon mr-4"
                alt="WhatsApp"
              />

              <span className="v8-naira-sign pl-0">Account</span>
              <span className="dropdown-toggle"></span>
              <ul className="dropdown-menu">
                <li className="dropdown-menu-item">
                  Sign in to access exclusive member deals
                </li>
                <li className="sign-in-btn-margin">
                  <a href="#" className="sign-in-btn">
                    {" "}
                    Sign in{" "}
                  </a>
                </li>
                <li className="dropdown-menu-item">
                  New here? &nbsp;
                  <a href="#" className="text-[#1e90ff]">
                    {" "}
                    Sign up{" "}
                  </a>
                </li>
              </ul>
            </div>
          </li> */}
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
