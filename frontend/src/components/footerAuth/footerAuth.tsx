import "./footerAuth.module.css";
import { FcGoogle } from "react-icons/fc";
import { NavLink } from "react-router";
import { FaGithub } from "react-icons/fa";
import { useForm } from "react-hook-form";

export default function footerAuth() {
  const { register } = useForm();

  return (
    <>
      <div className="containerContainerRemember">
        <div className="containerRemember">
          <input
            type="checkbox"
            placeholder="teste"
            {...register("rememberMe")}
          />
          <p className="font">Lembrar de mim</p>
        </div>
        <button className="buttonEnter font">Entrar</button>
      </div>

      <p className="continueWith font">ou continue com</p>

      <div className="containerMethods">
        <button type="button" className="butao">
          <NavLink to="" className="alinhar" style={{ textDecoration: "none" }}>
            <FcGoogle className="icons" />
            <p>Google</p>
          </NavLink>
        </button>
        <button type="button" className="butao">
          <NavLink to="" className="alinhar" style={{ textDecoration: "none" }}>
            <FaGithub className="icons" />
            <p>Github</p>
          </NavLink>
        </button>
      </div>
    </>
  );
}
