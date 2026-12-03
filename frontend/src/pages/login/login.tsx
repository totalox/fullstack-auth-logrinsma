import "./login.css";
import { gsap } from "gsap";
import { NavLink } from "react-router";
import { useForm } from "react-hook-form";
import { useEffect, useRef } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "../../schemas/auth.schema";
import FooterAuth from "../../components/footerAuth/footerAuth";

export default function Login() {
  const {
    formState: { errors },
    register,
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const ref = useRef(null);

  useEffect(() => {
    gsap.from(ref.current, {
      clipPath: "inset(0 100% 0 0)",
      duration: 0.6,
      ease: "power3.inOut",
    });
  }, []);
  return (
    <>
      <div ref={ref}>
        <form>
          <h1 className="titulo font">Acesse sua conta</h1>
          <p className="subTitulo font">
            Entre com seu e-mail e senha para continuar.
          </p>
          <ul className="containerInputs">
            <h5 className="inputTitulo font">E-mail</h5>
            <input
              type="email"
              placeholder="seu@email.com"
              className="inputText"
              {...register("email")}
            />
            {errors.email?.message && <p>{errors.email?.message}</p>}
            <h5 className="inputTitulo font">Senha</h5>
            <input
              type="password"
              placeholder="xxxxxxxxx"
              className="inputText"
              {...register("password")}
            />
            {errors.password?.message && <p>{errors.email?.message}</p>}
            <NavLink to="/forget" className="font font2">
              Esqueceu sua senha?
            </NavLink>
          </ul>
          <FooterAuth />
          <p className="font noConta">
            Não tem uma conta?
            <NavLink to="/register" className="font font2">
              Cadastrar
            </NavLink>
          </p>
        </form>
      </div>
    </>
  );
}
