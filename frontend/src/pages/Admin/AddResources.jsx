import { useEffect, useState } from "react";
import axios from "axios";
import "../pagesCss/AddResource.css";

function AddResource() {
    const [subjects, setSubjects] = useState([]);

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        type: "",
        subject: "",
        file: null
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    useEffect(() => {
        let cancelled = false;

        axios
            .get("http://localhost:3000/api/subjects")
            .then((response) => {
                if (!cancelled) {
                    setSubjects(response.data.subjects);
                }
            })
            .catch((error) => {
                console.log("Error fetching subjects:", error);
                if (!cancelled) {
                    setMessage("Unable to load subjects");
                }
            });

        return () => {
            cancelled = true;
        };
    }, []);

    // Handle input
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    // Handle file
    const handleFileChange = (e) => {
        setFormData({
            ...formData,
            file: e.target.files[0]
        });
    };

    // Submit form
    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");

        if (!formData.title ||
            !formData.type ||
            !formData.subject ||
            !formData.file) {

            setMessage("Please fill all required fields");
            return;
        }

        try {
            setLoading(true);

            // --------------------------------
            // STEP 1: Upload file to Cloudinary
            // --------------------------------

            const cloudinaryData = new FormData();

            cloudinaryData.append("file", formData.file);

            // IMPORTANT:
            // Replace these with your Cloudinary values
            cloudinaryData.append(
                "upload_preset",
                "YOUR_UPLOAD_PRESET"
            );

            const cloudinaryResponse = await axios.post(
                "https://api.cloudinary.com/v1_1/YOUR_CLOUD_NAME/auto/upload",
                cloudinaryData
            );

            const fileUrl = cloudinaryResponse.data.secure_url;

            console.log("Cloudinary URL:", fileUrl);

            // --------------------------------
            // STEP 2: Save resource in backend
            // --------------------------------

            const resourceData = {
                title: formData.title,
                description: formData.description,
                type: formData.type,
                subject: formData.subject,
                fileUrl: fileUrl
            };

            const response = await axios.post(
                "http://localhost:3000/api/resources",
                resourceData
            );

            console.log(response.data);

            setMessage("Resource added successfully!");

            // Clear form
            setFormData({
                title: "",
                description: "",
                type: "",
                subject: "",
                file: null
            });

            document.getElementById("resourceFile").value = "";

        } catch (error) {

            console.log("Error adding resource:", error);

            setMessage(
                error.response?.data?.message ||
                "Failed to add resource"
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="add-resource-page">

            <div className="add-resource-card">

                <h2>Add Resource</h2>

                <p className="form-subtitle">
                    Upload notes, PYQs, syllabus and other MCA resources.
                </p>

                {message && (
                    <div className="resource-message">
                        {message}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    {/* Title */}
                    <div className="form-group">

                        <label>
                            Resource Title
                        </label>

                        <input
                            type="text"
                            name="title"
                            placeholder="Enter resource title"
                            value={formData.title}
                            onChange={handleChange}
                        />

                    </div>

                    {/* Description */}
                    <div className="form-group">

                        <label>
                            Description
                        </label>

                        <textarea
                            name="description"
                            placeholder="Enter resource description"
                            value={formData.description}
                            onChange={handleChange}
                            rows="4"
                        />

                    </div>

                    {/* Type */}
                    <div className="form-group">

                        <label>
                            Resource Type
                        </label>

                        <select
                            name="type"
                            value={formData.type}
                            onChange={handleChange}
                        >

                            <option value="">
                                Select Resource Type
                            </option>

                            <option value="Notes">
                                Notes
                            </option>

                            <option value="PYQ">
                                Previous Year Question
                            </option>

                            <option value="Syllabus">
                                Syllabus
                            </option>

                            <option value="Book">
                                Book
                            </option>

                            <option value="Other">
                                Other
                            </option>

                        </select>

                    </div>

                    {/* Subject */}
                    <div className="form-group">

                        <label>
                            Subject
                        </label>

                        <select
                            name="subject"
                            value={formData.subject}
                            onChange={handleChange}
                        >

                            <option value="">
                                Select Subject
                            </option>

                            {subjects.map((subject) => (

                                <option
                                    key={subject._id}
                                    value={subject._id}
                                >
                                    {subject.name} ({subject.code})
                                </option>

                            ))}

                        </select>

                    </div>

                    {/* File */}
                    <div className="form-group">

                        <label>
                            Upload File
                        </label>

                        <input
                            id="resourceFile"
                            type="file"
                            accept=".pdf,.doc,.docx"
                            onChange={handleFileChange}
                        />

                        <small>
                            Supported files: PDF, DOC, DOCX
                        </small>

                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        className="add-resource-btn"
                        disabled={loading}
                    >

                        {loading
                            ? "Uploading..."
                            : "Add Resource"
                        }

                    </button>

                </form>

            </div>

        </div>
    );
}

export default AddResource;