import "./forget.css";
import { useForm } from "react-hook-form";
import { gsap } from "gsap";
import { NavLink } from "react-router";
import { useRef, useEffect } from "react";
import { forgetSchema } from "../../schemas/auth.schema";
import { zodResolver } from "@hookform/resolvers/zod";

import FooterAuth from "../../components/footerAuth/footerAuth";

export default function Forget() {
  const ref = useRef(null);

  useEffect(() => {
    gsap.from(ref.current, {
      filter: "blur(20px)",
      opacity: 0,
      scale: 0.9,
      duration: 0.75,
      ease: "power2.out",
    });
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(forgetSchema),
  });

  return (
    <div ref={ref}>
      <form onSubmit={handleSubmit((d) => d)}>
        <h1 className="titulo font">Alterar senha</h1>
        <p className="subTitulo font">Entre com email para alterar senha.</p>
        <ul className="containerInputs">
          <h5 className="inputTitulo font">E-mail</h5>
          <input
            type="email"
            placeholder="seu@email.com"
            className="inputText"
            {...register("email")}
          />
          {errors.email?.message && <p>{errors.email.message}</p>}
        </ul>
        <FooterAuth />
        <p className="font noConta">
          Já tenho uma conta,
          <NavLink to="/login" className="font f2">
            entrar na conta
          </NavLink>
        </p>
      </form>
    </div>
  );
}
