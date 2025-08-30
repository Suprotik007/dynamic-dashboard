"use client"
import React, { useState } from "react";

const Sidebar = () => {
  const [giftOpen, setGiftOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);

  return (
    <div >
      <div className="flex  flex-col h-full p-3 w-30 md:w-64  dark:bg-gray-100 dark:text-gray-800   ">
        <div className="space-y-5 ">
         

          <div className="flex-1">
            <ul className="pt-2 pb-4 space-y-2 text-sm">
              {/* Overview */}
              <li className="bg-orange-300 rounded-md">
                <a href="#" className="flex items-center p-2 space-x-3">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5 fill-orange-700 dark:text-gray-600"
                    viewBox="0 0 24 24"
                  >
                    <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8v-10h-8v10zm0-18v6h8V3h-8z" />
                  </svg>
                  <span>Overview</span>
                </a>
              </li>

              {/* Received Orders */}
              <li>
                <a
                  href="#"
                  className="flex items-center p-2 space-x-3 rounded-md"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5 fill-current dark:text-gray-600"
                    viewBox="0 0 24 24"
                  >
                    <path d="M21 8V7l-3 2-2-1-2 1-2-1-2 1-2-1-2 1-3-2v1l9 6 9-6zM3 18v-6l9 6 9-6v6H3z" />
                  </svg>
                  <span>Received Orders</span>
                </a>
              </li>

              {/* Forwarding Requests */}
              <li>
                <a
                  href="#"
                  className="flex items-center p-2 space-x-3 rounded-md"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5 fill-current dark:text-gray-600"
                    viewBox="0 0 24 24"
                  >
                    <path d="M4 4v6h2V6h12v12H6v-4H4v6h16V4z" />
                  </svg>
                  <span>Forwarding Requests</span>
                </a>
              </li>

              {/* Gift Items */}
              <li className="bg-gray-200 rounded-md">
                <div className="flex items-center justify-between p-2 cursor-pointer" onClick={() => setGiftOpen(!giftOpen)}>
                  <div className="flex items-center space-x-3 font-semibold">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-5 h-5 fill-current dark:text-gray-600"
                      viewBox="0 0 24 24"
                    >
                      <path d="M20 12v8c0 1.1-.9 2-2 2h-5v-10h7zm-9 10H6c-1.1 0-2-.9-2-2v-8h7v10zM20 10h-7V4h5c1.1 0 2 .9 2 2v4zm-9 0H4V6c0-1.1.9-2 2-2h5v6z" />
                    </svg>
                    <span>Gift Items</span>
                  </div>
                  <svg
                    className={`w-4 h-4 transition-transform ${
                      giftOpen ? "rotate-90" : ""
                    }`}
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
                {giftOpen && (
                  <ul className="ml-6 space-y-1 mt-1">
                    <li>
                      <a href="#" className="flex items-center p-2 space-x-3 rounded-md">
                        <span>+ Add New Gift</span>
                      </a>
                    </li>
                    <li>
                      <a href="#" className="flex items-center p-2 space-x-3 rounded-md">
                        <span>➤ Gift Orders</span>
                      </a>
                    </li>
                  </ul>
                )}
              </li>

              {/* Purchase & Forward */}
              <li>
                <a
                  href="#"
                  className="flex items-center p-2 space-x-3 rounded-md"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5 fill-current dark:text-gray-600"
                    viewBox="0 0 24 24"
                  >
                    <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zm10-2H7l-1.1-2h12.45l-1.35 2zM6 2l1.1 2h11.45l1.35-2H6z" />
                  </svg>
                  <span>Purchase & Forward</span>
                </a>
              </li>

              {/* We Buy It For You */}
              <li>
                <a
                  href="#"
                  className="flex items-center p-2 space-x-3 rounded-md"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5 fill-current dark:text-gray-600"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2l4 4h-3v7h-2V6H8l4-4zM4 20h16v2H4z" />
                  </svg>
                  <span>We Buy It For You</span>
                </a>
              </li>

              {/* Walk in Handover */}
              <li>
                <a
                  href="#"
                  className="flex items-center p-2 space-x-3 rounded-md"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5 fill-current dark:text-gray-600"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 14h-2v-2h2v2zm0-4h-2V6h2v6z" />
                  </svg>
                  <span>Walk-in Handover</span>
                </a>
              </li>

              {/* Customers */}
              <li>
                <a
                  href="#"
                  className="flex items-center p-2 space-x-3 rounded-md"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5 fill-current dark:text-gray-600"
                    viewBox="0 0 24 24"
                  >
                    <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5C15 14.17 10.33 13 8 13zm8 0c-.29 0-.62.02-.97.05C16.83 13.79 19 14.92 19 16.5V19h3v-2.5c0-2.33-4.67-3.5-7-3.5z" />
                  </svg>
                  <span>Customers</span>
                </a>
              </li>

              {/* Admin Setup */}
              <li className="bg-gray-200 rounded-md">
                <div className="flex items-center justify-between p-2 cursor-pointer" onClick={() => setAdminOpen(!adminOpen)}>
                  <div className="flex items-center space-x-3 font-semibold">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-5 h-5 fill-current dark:text-gray-600"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 4a8 8 0 00-8 8 8 8 0 0016 0 8 8 0 00-8-8zm1 11h-2v-2h2v2zm0-4h-2V7h2v4z" />
                    </svg>
                    <span>Admin Setup</span>
                  </div>
                  <svg
                    className={`w-4 h-4 transition-transform ${
                      adminOpen ? "rotate-90" : ""
                    }`}
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
                {adminOpen && (
                  <ul className="ml-6 space-y-1 mt-1">
                    <li>
                      <a href="#" className="flex items-center p-2 space-x-3 rounded-md">
                        <span>+ Add New Category</span>
                      </a>
                    </li>
                  </ul>
                )}
              </li>

              {/* Settings */}
              <li>
                <a
                  href="#"
                  className="flex items-center p-2 space-x-3 rounded-md"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5 fill-current dark:text-gray-600"
                    viewBox="0 0 24 24"
                  >
                    <path d="M19.14 12.936a7.95 7.95 0 000-1.872l2.036-1.58a.5.5 0 00.12-.64l-1.928-3.338a.5.5 0 00-.607-.22l-2.397.96a7.963 7.963 0 00-1.62-.936l-.36-2.54A.5.5 0 0014.9 2h-3.8a.5.5 0 00-.496.42l-.36 2.54c-.59.24-1.14.55-1.62.936l-2.397-.96a.5.5 0 00-.607.22L3.692 8.845a.5.5 0 00.12.64l2.036 1.58a7.95 7.95 0 000 1.872l-2.036 1.58a.5.5 0 00-.12.64l1.928 3.338a.5.5 0 00.607.22l2.397-.96c.48.386 1.03.696 1.62.936l.36 2.54a.5.5 0 00.496.42h3.8a.5.5 0 00.496-.42l.36-2.54c.59-.24 1.14-.55 1.62-.936l2.397.96a.5.5 0 00.607-.22l1.928-3.338a.5.5 0 00-.12-.64l-2.036-1.58zM12 15.5A3.5 3.5 0 1112 8.5a3.5 3.5 0 010 7z" />
                  </svg>
                  <span>Settings</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
