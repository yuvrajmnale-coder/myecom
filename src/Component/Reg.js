import { useState } from "react";
import "./Reg.css";

function Reg() {

    const [formdata, setFormdata] = useState({
        username: '',
        email: '',
        password: '',
        age: '',
        city: '',
        address: '',
        subscribe: false,
        phone: ''
    });

    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const passwordRe = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%?&])[A-Za-z\d@$!%?&]{8,}$/;
    const phoneRe = /^\d{10}$/;
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function ckpassword(password) {
        return passwordRe.test(password);
    }

    const validate = (data) => {
        const e = {};

        if (!data.username || data.username.trim().length < 3) {
            e.username = "Username is required (min 3 characters)";
        }

        if (!data.email || !emailRe.test(data.email)) {
            e.email = "Valid email is required";
        }

        if (!data.password || !ckpassword(data.password)) {
            e.password =
                "Password must be at least 8 characters and include uppercase, lowercase, number and special char";
        }

        const ageNum = Number(data.age);
        if (!data.age || Number.isNaN(ageNum) || ageNum < 18 || ageNum > 60) {
            e.age = "Age must be between 18 and 60";
        }

        if (!phoneRe.test(data.phone)) {
            e.phone = "Phone number must be 10 digits";
        }

        if (!data.city) {
            e.city = "Please select a city";
        }

        if (!data.address || data.address.trim().length < 10) {
            e.address = "Address is required (min 10 characters)";
        }

        return e;
    };

    const onSubmitHandler = (event) => {
        event.preventDefault();
        setSuccess("");

        const e = validate(formdata);
        setErrors(e);

        if (Object.keys(e).length === 0) {
            console.log("Submitting:", formdata);
            setSuccess("Registration successful!");

            setFormdata({
                username: "",
                email: "",
                password: "",
                age: "",
                city: "",
                address: "",
                subscribe: false,
                phone: "",
            });
        }
    };

    const onChangeHandler = (event) => {
        const { name, type, value, checked } = event.target;

        setFormdata((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const inputStyle = (field) => ({
        // keep inline style minimal — bootstrap handles visuals
        border: errors[field] ? "1px solid #dc3545" : undefined,
    });

    return (
        <div className="reg-form container">
            <form onSubmit={onSubmitHandler} noValidate className="card p-4">
                <h4 className="mb-3">Register</h4>

                <div className="mb-3">
                    <label className="form-label">Username</label>
                    <input
                        className={`form-control ${errors.username ? 'is-invalid' : ''}`}
                        type="text"
                        name="username"
                        value={formdata.username}
                        onChange={onChangeHandler}
                        placeholder="Enter username"
                        style={inputStyle("username")}
                    />
                    {errors.username && <div className="invalid-feedback">{errors.username}</div>}
                </div>

                <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input
                        className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                        type="email"
                        name="email"
                        value={formdata.email}
                        onChange={onChangeHandler}
                        placeholder="you@example.com"
                        style={inputStyle("email")}
                    />
                    {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                </div>

                <div className="mb-3">
                    <label className="form-label">Password</label>
                    <div className="input-group">
                        <input
                            className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                            type={showPassword ? 'text' : 'password'}
                            name="password"
                            value={formdata.password}
                            onChange={onChangeHandler}
                            placeholder="Enter password"
                            style={inputStyle("password")}
                        />
                        <button
                            type="button"
                            className="btn btn-outline-secondary"
                            onClick={() => setShowPassword((s) => !s)}
                        >
                            {showPassword ? 'Hide' : 'Show'}
                        </button>
                        {errors.password && <div className="invalid-feedback d-block">{errors.password}</div>}
                    </div>
                </div>

                <div className="row">
                    <div className="col-md-6 mb-3">
                        <label className="form-label">Age</label>
                        <input
                            className={`form-control ${errors.age ? 'is-invalid' : ''}`}
                            type="number"
                            name="age"
                            value={formdata.age}
                            onChange={onChangeHandler}
                            min="18"
                            max="60"
                            style={inputStyle("age")}
                        />
                        {errors.age && <div className="invalid-feedback">{errors.age}</div>}
                    </div>

                    <div className="col-md-6 mb-3">
                        <label className="form-label">Phone</label>
                        <input
                            className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                            type="tel"
                            name="phone"
                            value={formdata.phone}
                            onChange={onChangeHandler}
                            placeholder="10 digit phone"
                            style={inputStyle("phone")}
                        />
                        {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
                    </div>
                </div>

                <div className="mb-3">
                    <label className="form-label">City</label>
                    <select
                        className={`form-select ${errors.city ? 'is-invalid' : ''}`}
                        name="city"
                        value={formdata.city}
                        onChange={onChangeHandler}
                        style={inputStyle("city")}
                    >
                        <option value="">Select City</option>
                        <option value="pune">Pune</option>
                        <option value="mumbai">Mumbai</option>
                        <option value="delhi">Delhi</option>
                        <option value="chennai">Chennai</option>
                    </select>
                    {errors.city && <div className="invalid-feedback">{errors.city}</div>}
                </div>

                <div className="mb-3">
                    <label className="form-label">Address</label>
                    <textarea
                        className={`form-control ${errors.address ? 'is-invalid' : ''}`}
                        name="address"
                        value={formdata.address}
                        onChange={onChangeHandler}
                        placeholder="Street, number, area"
                        rows={3}
                        style={inputStyle("address")}
                    />
                    {errors.address && <div className="invalid-feedback">{errors.address}</div>}
                </div>

                <div className="form-check mb-3">
                    <input
                        className="form-check-input"
                        type="checkbox"
                        name="subscribe"
                        checked={formdata.subscribe}
                        onChange={onChangeHandler}
                        id="subscribeCheck"
                    />
                    <label className="form-check-label" htmlFor="subscribeCheck">Subscribe to newsletter</label>
                </div>

                <div className="d-grid">
                    <button type="submit" className="btn btn-primary">Submit</button>
                </div>

                {success && <div className="alert alert-success mt-3">{success}</div>}

                <div className="mt-3">
                    <strong>Preview:</strong>
                    <pre className="small bg-light p-2 rounded">{JSON.stringify(formdata, null, 2)}</pre>
                </div>
            </form>
        </div>
    );
}

export default Reg;
