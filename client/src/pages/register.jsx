import "./register.css";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { registerschema } from "../component/RegisterSchema/registerschema";
import { zodResolver } from "@hookform/resolvers/zod";
import API from "../component/api";

function Register() {
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(registerschema),
        mode: "onChange"
    });

    const move = () => {
        navigate("/login");
    };

    const onsubmit = async (data) => {
        console.log(data);
        try {
            const response = await API.post("/api/users/register", data);
            if (response.data.success === true) {
                alert("Register Success");
                navigate("/login");
            }
        } catch (error) {
            console.log(error.response?.data);
        }
    };

    return (
    <div className="register-container">
        <h1>REGISTER</h1>

        <form onSubmit={handleSubmit(onsubmit)}>
            <input type="text" placeholder="Enter ur id" {...register("id")} />
            <p>{errors.id?.message}</p>

            <input type="text" placeholder="Enter ur email.." {...register("email")} />
            <p>{errors.email?.message}</p>

            <input type="password" placeholder="Enter ur password" {...register("password")} />
            <p>{errors.password?.message}</p>

            <center><button type="submit" id="sub">Submit</button></center>

            <center><p>Already Registered try</p></center>
            <button type="button" onClick={move}>LOGIN</button>
        </form>
    </div>
);
}

export default Register;
