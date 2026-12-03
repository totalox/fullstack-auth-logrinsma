import s from "./App.module.css";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { NavLink } from "react-router";

export default function App() {
  const Ref = useRef(null);

  useEffect(() => {
    gsap.from(Ref.current, {
      scale: 0,
      opacity: 0,
      duration: 0.67,
      ease: "power4.out",
    });
  }, []);

  return (
    <div className={s.containerApp} ref={Ref}>
      <h1 className={s.logrisnma}>Logrinsma</h1>
      <p
        className={s.paragraph}
        style={{ padding: "20px 0px", fontSize: "20px" }}
      >
        The project fullstack built-in with React, Express, Better-Auth and
        others
      </p>
      <NavLink to={"/login"} className={s.botton}>
        Access
      </NavLink>
    </div>
  );
}
