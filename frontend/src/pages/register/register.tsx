import "./register.css";
import { NavLink } from "react-router";
import { FaEyeSlash } from "react-icons/fa6";
import { FaEye } from "react-icons/fa";
import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "../../schemas/auth.schema";
import FooterAuth from "../../components/footerAuth/footerAuth";

export default function Register() {
  const ref = useRef(null);
  useEffect(() => {
    gsap.from(ref.current, {
      scale: 0,
      opacity: 0,
      duration: 1.5,
      ease: "elastic.out(1, 0.3)",
    });
  }, []);

  const {
    register,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const [show, setShow] = useState(true);

  // Logica Show password
  if (show === true) {
    // logica senha ShowUp
  } else {
    // logica senha noShowUp
  }

  return (
    <div ref={ref}>
      <form>
        <h1 className="titulo font">Registrar sua conta</h1>
        <p className="subTitulo font">
          Entre com seu e-mail e senha para continuar.
        </p>
        <ul className="containerInputs" style={{ margin: 0 }}>
          <h5 className="inputTitulo font">E-mail</h5>
          <input
            {...register("email")}
            type="email"
            placeholder="seu@email.com"
            className="inputText"
            required
          />
          {errors.email?.message && <p>{errors.email?.message}</p>}
          <h5 className="inputTitulo font">Senha</h5>
          <input
            {...register("password")}
            type="password"
            placeholder="xxxxxxxxx"
            className="inputText"
            required
          />
          {errors.password?.message && <p>{errors.password?.message}</p>}
          <div style={{ display: "flex" }} onClick={() => setShow(!show)}>
            {show ? <FaEyeSlash className="eye" /> : <FaEye className="eye" />}
          </div>

          <h5 className="inputTitulo font">Confirmar senha</h5>
          <input
            {...register("confirmPassword")}
            type="password"
            placeholder="xxxxxxxxx"
            className="inputText"
          />
          {errors.confirmPassword?.message && (
            <p>{errors.confirmPassword?.message}</p>
          )}
          <div style={{ display: "flex" }} onClick={() => setShow(!show)}>
            {show ? <FaEyeSlash className="eye" /> : <FaEye className="eye" />}
          </div>
        </ul>
        <FooterAuth />
        <p className="font noConta">
          Já tenho uma conta,
          <NavLink to="/login" className="font font2">
            entrar na conta
          </NavLink>
        </p>
      </form>
    </div>
  );
}
