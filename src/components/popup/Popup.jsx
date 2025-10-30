// import React, { useState } from "react";
// import ServiceForm from "./service_form/ServiceForm";
// import Modal from "react-modal";
// import "./popup.css";
// import IncomeTax from "./incomeTax/IncomeTax";
// import ChooseYourService from "./chooseYourService/ChooseYourService";
// import Registration from "./registration/Registration";

// const customStyles = {
//   content: {
//     top: "50%",
//     left: "50%",
//     right: "auto",
//     bottom: "auto",
//     marginRight: "-50%",
//     transform: "translate(-50%, -50%)",
//     maxWidth: "90%",
//     borderRadius: "20px",
//     maxHeight: "90vh",
//     overflow: "auto",
//   },
// };

// function Popup() {
//   const [modalIsOpen, setIsOpen] = useState(true);
//   const [chooseService, setChooseService] = useState(false);
//   const [registration, setRegistration] = useState(true);
//   const [serviceFrom, SetServiceForm] = useState(false);
//   const [IncomeTaxForm, setIncomeTacForm] = useState(false);

//   function openModal() {
//     setIsOpen(true);
//   }

//   function afterOpenModal() {}

//   function closeModal() {
//     setIsOpen(false);
//   }
//   return (
//     <div className="popups">
//       <Modal
//         isOpen={modalIsOpen}
//         onAfterOpen={afterOpenModal}
//         onRequestClose={closeModal}
//         openModal={openModal}
//         style={customStyles}
//         contentLabel="Example Modal"
//       >
//         {serviceFrom && (
//           <div className="ms-lg-4">
//             <div className="d-flex justify-content-between my-lg-3">
//               <p className="model_p w-50  mb-3 mt-lg-3 ms-md-3">
//                 Private Limited Company Registration
//               </p>
//               <button
//                 onClick={closeModal}
//                 className="border-0 bg-white text-rigth "
//               >
//                 <p
//                   className="display-6 fw-2 mt-0"
//                   style={{
//                     fontWeight: "500",
//                     color: "#3C3C3C",
//                     fontSize: "30px",
//                     opacity: "0.8",
//                   }}
//                 >
//                   X
//                 </p>
//               </button>
//             </div>
//             <div>
//               <div className="container">
//                 <div className="row">
//                   <div className="col-12 col-lg-4 col-md-6 mb-4">
//                     <div className="">
//                       <h3 className="popup-title p-2 my-4">
//                         Business Registration
//                       </h3>
//                       <div className="popup-uls ps-3">
//                         <a className="text-decoration-none text-dark" href="">
//                           Private Limited Company Registration
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           Limited Liability Partnership (LLP)
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           One Person Company Registration
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           Partnership Firm Registration
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           Sole Proprietorship Registration
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           Startup Business Registration
//                         </a>
//                       </div>
//                     </div>
//                   </div>
//                   <div className="col-12 col-lg-4 col-md-6 mb-4">
//                     <div className="">
//                       <h3 className="popup-title p-2 my-4">NGO</h3>
//                       <div className="popup-uls ps-3">
//                         <a className="text-decoration-none text-dark" href="">
//                           Private Limited Company Registration
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           Limited Liability Partnership (LLP)
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           One Person Company Registration
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           Partnership Firm Registration
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           Sole Proprietorship Registration
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           Startup Business Registration
//                         </a>
//                       </div>
//                     </div>
//                   </div>
//                   <div className="col-12 col-lg-4 col-md-6 mb-4">
//                     <div className="">
//                       <h3 className="popup-title p-2 my-4">Licenses</h3>
//                       <div className="popup-uls ps-3">
//                         <a className="text-decoration-none text-dark" href="">
//                           Private Limited Company Registration
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           Limited Liability Partnership (LLP)
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           One Person Company Registration
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           Partnership Firm Registration
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           Sole Proprietorship Registration
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           Startup Business Registration
//                         </a>
//                       </div>
//                     </div>
//                   </div>
//                   <div className="col-12 col-lg-4 col-md-6 mb-4">
//                     <h3 className="popup-title p-2 my-4">
//                       Download your Quotation
//                     </h3>

//                     <div className="pe-lg-5  ">
//                       <form onSubmit={handleSubmit}>
//                         <div>
//                           <label className="d-block text-start c1_c1_label mb-2 ">
//                             Full Name<span className="text-danger ">*</span>
//                           </label>
//                           <input
//                             className="w-100 py-2 c1_c1_input"
//                             type="text"
//                             name="name"
//                             onChange={handleChange}
//                             placeholder="     Enter Full Name"
//                           />
//                           {nameErr && (
//                             <p className="text-danger  text-start errMsg mt-2">
//                               Enter Valid Name
//                             </p>
//                           )}
//                         </div>
//                         <div>
//                           <label className="d-block text-start c1_c1_label mb-2 mt-4">
//                             Mobile Number<span className="text-danger ">*</span>
//                           </label>
//                           <input
//                             className="w-100 py-2 c1_c1_input"
//                             type="text"
//                             maxlength="10"
//                             onChange={handleChange}
//                             name="mobileNumber"
//                             placeholder="     Enter Your Mobile Number"
//                           />
//                           {mobErr && (
//                             <p className="text-danger text-start errMsg mt-2">
//                               Enter Valid Mobile Number
//                             </p>
//                           )}
//                         </div>
//                         <div>
//                           <label className="d-block text-start c1_c1_label mb-2 mt-4">
//                             Email<span className="text-danger ">*</span>
//                           </label>
//                           <input
//                             className="w-100 py-2 c1_c1_input"
//                             type="email"
//                             onChange={handleChange}
//                             name="email"
//                             placeholder="     Enter Your Email ID"
//                           />
//                           {emailErr && (
//                             <p className="text-danger text-start mb-0 errMsg mt-2">
//                               Enter Valid Email
//                             </p>
//                           )}
//                         </div>
//                         <div className="d-flex  justify-content-lg-end justify-content-center ">
//                           <button
//                             className="my-4  w-75 mb-lg-3 mt-4 c1_c1_btn"
//                             type="submit"
//                           >
//                             Download Quote{" "}
//                           </button>
//                         </div>
//                       </form>
//                     </div>
//                   </div>
//                   <div className="col-12 col-lg-4 col-md-6 mb-4">
//                     <div className="">
//                       <h3 className="popup-title p-2 my-4">
//                         Quotation Preview{" "}
//                       </h3>
//                       <div className="popup-uls ps-3">
//                         <img
//                           src={sample_pdf}
//                           alt="sample_pdf"
//                           className="border border-dark img-fluid w-75"
//                         />
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}
//         {IncomeTaxForm && (
//           <div className="ms-lg-4">
//             <div className="d-flex justify-content-between my-lg-3">
//               <p className="model_p w-50  mb-3 mt-lg-3 ms-md-3">
//                 Income Tax Filing
//               </p>
//               <button
//                 onClick={closeModal}
//                 className="border-0 bg-white text-rigth "
//               >
//                 <p
//                   className="display-6 fw-2 mt-0"
//                   style={{
//                     fontWeight: "500",
//                     color: "#3C3C3C",
//                     fontSize: "30px",
//                     opacity: "0.8",
//                   }}
//                 >
//                   X
//                 </p>
//               </button>
//             </div>
//             <div>
//               {" "}
//               <div className="container">
//                 <div className="row">
//                   <div className="col-12 col-lg-3 col-md-6 mb-4">
//                     <div className="">
//                       <h3 className="popup-title p-2 my-4">NGO</h3>
//                       <div className="popup-uls ps-3">
//                         <a className="text-decoration-none text-dark" href="">
//                           Private Limited Company Registration
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           Limited Liability Partnership (LLP)
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           One Person Company Registration
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           Partnership Firm Registration
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           Sole Proprietorship Registration
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           Startup Business Registration
//                         </a>
//                       </div>
//                     </div>
//                   </div>
//                   <div className="col-12 col-lg-3 col-md-6 mb-4">
//                     <div className="">
//                       <h3 className="popup-title p-2 my-4">Licenses</h3>
//                       <div className="popup-uls ps-3">
//                         <a className="text-decoration-none text-dark" href="">
//                           Private Limited Company Registration
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           Limited Liability Partnership (LLP)
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           One Person Company Registration
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           Partnership Firm Registration
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           Sole Proprietorship Registration
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           Startup Business Registration
//                         </a>
//                       </div>
//                     </div>
//                   </div>
//                   <div className="col-12 col-lg-5 col-md-6 mb-4 ">
//                     <div className="form_container w-100 d-none d-lg-block  ms-5">
//                       <form
//                         className="d-flex justify-content-center"
//                         onSubmit={handleSubmit}
//                       >
//                         {/* file uploader */}

//                         <div className="pe-5 mt-3">
//                           <FileUploader
//                             multiple={true}
//                             handleChange={handleChanges}
//                             name="file"
//                             types={fileTypes}
//                           >
//                             {file ? (
//                               <div className="text-center">
//                                 <img src={uploaded_icon} alt="icon" />

//                                 <p className="form-file">
//                                   File name: {file[0].name}
//                                 </p>
//                               </div>
//                             ) : (
//                               <div className="text-center">
//                                 <img src={upload_icon} alt="icon" />
//                                 <p className="form-file">
//                                   Upload your form 16 document here
//                                 </p>
//                               </div>
//                             )}
//                             <br />
//                             <p>Your information is safe with us Learn more</p>
//                           </FileUploader>
//                         </div>
//                         <div className="sp_form">
//                           <div>
//                             <label className="d-block text-start c1_c1_label mb-2 ">
//                               Full Name<span className="text-danger ">*</span>
//                             </label>
//                             <input
//                               className="w-100 py-2 c1_c1_input"
//                               type="text"
//                               name="name"
//                               onChange={handleChange}
//                               placeholder="     Enter Full Name"
//                             />
//                             {nameErr && (
//                               <p className="text-danger text-start errMsg mt-2">
//                                 Enter Valid Name
//                               </p>
//                             )}
//                           </div>
//                           <div>
//                             <label className="d-block text-start c1_c1_label mb-2 mt-4">
//                               Mobile Number
//                               <span className="text-danger ">*</span>
//                             </label>
//                             <input
//                               className="w-100 py-2 c1_c1_input"
//                               type="text"
//                               maxlength="10"
//                               onChange={handleChange}
//                               name="mobileNumber"
//                               placeholder="     Enter Your Mobile Number"
//                             />
//                             {mobErr && (
//                               <p className="text-danger text-start errMsg mt-2">
//                                 Enter Valid Mobile Number
//                               </p>
//                             )}
//                           </div>
//                           <div>
//                             <label className="d-block text-start c1_c1_label mb-2 mt-4">
//                               Email<span className="text-danger ">*</span>
//                             </label>
//                             <input
//                               className="w-100 py-2 c1_c1_input"
//                               type="email"
//                               onChange={handleChange}
//                               name="email"
//                               placeholder="     Enter Your Email ID"
//                             />
//                             {emailErr && (
//                               <p className="text-danger text-start mb-0 errMsg mt-2">
//                                 Enter Valid Email
//                               </p>
//                             )}
//                           </div>
//                           <div className="d-flex  justify-content-center">
//                             <button
//                               className="my-4  w-100 mb-lg-3 mt-4 c1_c1_btn"
//                               type="submit"
//                             >
//                               Login
//                             </button>
//                           </div>
//                         </div>
//                       </form>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}

//         {registration && (
//           <div className="ms-lg-4 ">
//             <div className="d-flex justify-content-between my-lg-3">
//               <p className="model_p w-50  mb-3 mt-lg-3 ms-md-3">
//                 Register New Business{" "}
//               </p>
//               <button
//                 onClick={closeModal}
//                 className="border-0 bg-white text-rigth "
//               >
//                 <p
//                   className="display-6 fw-2 mt-0"
//                   style={{
//                     fontWeight: "500",
//                     color: "#3C3C3C",
//                     fontSize: "30px",
//                     opacity: "0.8",
//                   }}
//                 >
//                   X
//                 </p>
//               </button>
//             </div>
//             <div className="">
//               <div className="my-3 mb-lg-4 ps-lg-3 popup-search">
//                 <input
//                   className="px-5 py-2"
//                   placeholder=" &#128269;   Search for Services"
//                 />
//               </div>
//               <div className="container">
//                 <div className="row">
//                   <div className="col-12 col-lg-4 col-md-6 mb-4">
//                     <div className="">
//                       <h3 className="popup-title p-2 mb-4">
//                         Business Registration
//                       </h3>
//                       <div className="popup-uls ps-3">
//                         <a className="text-decoration-none text-dark" href="">
//                           Private Limited Company Registration
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           Limited Liability Partnership (LLP)
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           One Person Company Registration
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           Partnership Firm Registration
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           Sole Proprietorship Registration
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           Startup Business Registration
//                         </a>
//                       </div>
//                     </div>
//                   </div>
//                   <div className="col-12 col-lg-4 col-md-6 mb-4">
//                     <div className="">
//                       <h3 className="popup-title p-2 mb-4">NGO</h3>
//                       <div className="popup-uls ps-3">
//                         <a className="text-decoration-none text-dark" href="">
//                           Private Limited Company Registration
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           Limited Liability Partnership (LLP)
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           One Person Company Registration
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           Partnership Firm Registration
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           Sole Proprietorship Registration
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           Startup Business Registration
//                         </a>
//                       </div>
//                     </div>
//                   </div>
//                   <div className="col-12 col-lg-4 col-md-6 mb-4">
//                     <div className="">
//                       <h3 className="popup-title p-2 mb-4">Licenses</h3>
//                       <div className="popup-uls ps-3">
//                         <a className="text-decoration-none text-dark" href="">
//                           Private Limited Company Registration
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           Limited Liability Partnership (LLP)
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           One Person Company Registration
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           Partnership Firm Registration
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           Sole Proprietorship Registration
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           Startup Business Registration
//                         </a>
//                       </div>
//                     </div>
//                   </div>
//                   <div className="col-12 col-lg-4 col-md-6 mb-4">
//                     <div className="">
//                       <h3 className="popup-title p-2 mb-4">Special Entities</h3>
//                       <div className="popup-uls ps-3">
//                         <a className="text-decoration-none text-dark" href="">
//                           Private Limited Company Registration
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           Limited Liability Partnership (LLP)
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           One Person Company Registration
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           Partnership Firm Registration
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           Sole Proprietorship Registration
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           Startup Business Registration
//                         </a>
//                       </div>
//                     </div>
//                   </div>
//                   <div className="col-12 col-lg-4 col-md-6 mb-4">
//                     <div className="">
//                       <h3 className="popup-title p-2 mb-4">
//                         Government Registration
//                       </h3>
//                       <div className="popup-uls ps-3">
//                         <a className="text-decoration-none text-dark" href="">
//                           Private Limited Company Registration
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           Limited Liability Partnership (LLP)
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           One Person Company Registration
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           Partnership Firm Registration
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           Sole Proprietorship Registration
//                         </a>
//                         <a className="text-decoration-none text-dark" href="">
//                           Startup Business Registration
//                         </a>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}
//       </Modal>
//     </div>
//   );
// }

// export default Popup;
