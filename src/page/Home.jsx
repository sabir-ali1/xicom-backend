import React, { useState } from "react";
import axios from "axios";
import { GoUpload } from "react-icons/go";
import { AiOutlinePlus, AiOutlineDelete } from "react-icons/ai";

const Home = () => {

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        dateOfBirth: "",
        residentialStreet1: "",
        residentialStreet2: "",
        permanentStreet1: "",
        permanentStreet2: ""
    });

    const [sameAddress, setSameAddress] = useState(false);


    const [documents, setDocuments] = useState([
        { fileName: "", fileType: "", file: null },
        { fileName: "", fileType: "", file: null }
    ]);

    const handleChange = (e) => {
        let { name, value } = e.target
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleCheckbox = () => {
        setSameAddress(!sameAddress);
        if (!sameAddress) {
            setFormData({
                ...formData,
                permanentStreet1: formData.residentialStreet1,
                permanentStreet2: formData.residentialStreet2

            })
        } else {
            setFormData({
                ...formData,
                permanentStreet1: "",
                permanentStreet2: ""

            })
        }
    };

    const handleDocChange = (index, e) => {
        const newDocs = [...documents];
        newDocs[index][e.target.name] = e.target.value;
        setDocuments(newDocs);
    };

    const handleFileChange = (index, e) => {
        const newDocs = [...documents];
        newDocs[index].file = e.target.files[0];
        setDocuments(newDocs);
    };

    const addDocument = () => {
        setDocuments([...documents,
        { fileName: "", fileType: "", filePath: null }]);
    };

    const removeDocument = (index) => {
        const newDocs = [...documents];
        newDocs.splice(index, 1);
        setDocuments(newDocs);
    };


   const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();

   
    Object.keys(formData).forEach(key => {
        data.append(key, formData[key]);
    });

    
    documents.forEach((doc) => {
        data.append("documents", doc.file); 
        data.append("fileName", doc.fileName);
        data.append("fileType", doc.fileType); 
    });

    try {
        const res = await axios.post("https://xicom-frontend.vercel.app/api/auth/create", data, {
            headers: { "Content-Type": "multipart/form-data" }
        });

        alert(res.data.message);

       
        setFormData({
            firstName: "",
            lastName: "",
            email: "",
            dateOfBirth: "",
            residentialStreet1: "",
            residentialStreet2: "",
            permanentStreet1: "",
            permanentStreet2: ""
        });

        setSameAddress(false);

        setDocuments([
            { fileName: "", fileType: "", file: null },
            { fileName: "", fileType: "", file: null }
        ]);

    } catch (error) {
        if (error.response) {
            alert(error.response.data.message);
        } else {
            console.log("Error submitting form:", error);
        }
    }
};



    return (
        <form onSubmit={handleSubmit}>

            <h2>Candidate Form</h2>

            <div className="form-flex">
                <input name="firstName" value={formData.firstName} placeholder="First Name" onChange={handleChange} required />
                <input name="lastName" value={formData.lastName} placeholder="Last Name" onChange={handleChange} required />
                <input name="email" value={formData.email} placeholder="Email" onChange={handleChange} required />
                <input type="date" value={formData.dateOfBirth} name="dateOfBirth" onChange={handleChange} required />

            </div>

            <h3>Residential Address</h3>

            <div className="form-flex">
                <input name="residentialStreet1" value={formData.residentialStreet1} placeholder="Street 1" onChange={handleChange} required />
                <input name="residentialStreet2" value={formData.residentialStreet2} placeholder="Street 2" onChange={handleChange} required />
            </div>

            <h3>Permanent Address</h3>

            <label>
                <input type="checkbox" checked={sameAddress} onChange={handleCheckbox} />
                Same as Residential
            </label>

            <div className="form-flex">
                <input
                    name="permanentStreet1"
                    placeholder="Street 1"
                    value={formData.permanentStreet1}
                    onChange={handleChange}
                    disabled={sameAddress}
                />

                <input
                    name="permanentStreet2"
                    placeholder="Street 2"
                    value={formData.permanentStreet2}
                    onChange={handleChange}
                    disabled={sameAddress}
                />

            </div>

            <h3>Documents</h3>

            <div>
                {documents.map((doc, index) => (
                    <div className="document" key={index}>
                        <input
                            name="fileName"
                            placeholder="File Name"
                            onChange={(e) => handleDocChange(index, e)}
                            required
                        />

                        <select
                            name="fileType"
                            onChange={(e) => handleDocChange(index, e)}
                            required
                        >
                            <option value="">Select</option>
                            <option value="image">Image</option>
                            <option value="pdf">PDF</option>
                        </select>



                        <div
                            className="file-upload"
                            style={{ display: "flex", alignItems: "center", gap: "8px" }}
                        >
                            <label htmlFor={`label-${index}`} className="upload-label">
                                {documents[index].file ? (
                                    <span className="file-name">
                                        {documents[index].file.name.length > 5
                                            ? documents[index].file.name.slice(0, 5) +
                                            "..." : ""}
                                    </span>
                                ) : (
                                    <GoUpload size={18} />
                                )}
                            </label>

                            <input
                                id={`label-${index}`}
                                style={{ display: "none" }}
                                type="file"
                                onChange={(e) => handleFileChange(index, e)}
                                required
                                accept={
                                    documents[index].fileType === "image"
                                        ? "image/*"
                                        : documents[index].fileType === "pdf"
                                            ? "application/pdf"
                                            : "*"
                                }
                            />
                        </div>

                        {index === 0 ? (
                            <button
                                type="button"
                                onClick={addDocument}
                                className="icon-button"
                            >
                                <AiOutlinePlus size={20} />
                            </button>
                        ) : (
                            <button
                                type="button"
                                onClick={() => removeDocument(index)}
                                className="icon-button delete"
                            >
                                <AiOutlineDelete size={20} />
                            </button>
                        )}
                    </div>
                ))}
            </div>


            <br /><br />
            <button type="submit">
                Submit
            </button>

        </form>
    );
};

export default Home;