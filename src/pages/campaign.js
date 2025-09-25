// src/pages/Campaign.js
import { useState } from "react";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";

// Usa tu logo existente
import fsLogo from "@/assets/img/navbar/frequent-logo.svg";

export default function Campaign() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    ig: "",
    fsConsent: false,
    rutinaConsent: false,
  });
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };

  const onBlur = (e) => setTouched((t) => ({ ...t, [e.target.name]: true }));

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Required";
    if (!form.email.trim()) errs.email = "Required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Invalid e-mail";
    if (!form.ig.trim()) errs.ig = "Required";
    if (!form.fsConsent) errs.fsConsent = "Required";
    if (!form.rutinaConsent) errs.rutinaConsent = "Required";
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    const errs = validate();
    if (Object.keys(errs).length) {
      setTouched({
        name: true,
        email: true,
        ig: true,
        fsConsent: true,
        rutinaConsent: true,
      });
      setErrorMsg("Please complete the required fields.");
      return;
    }

    // Construir FormData para Web3Forms
    const fd = new FormData();
    // Access key pública de Web3Forms
    fd.append("access_key", "1b334261-cd10-4e37-b63c-7cc7cee5e328");

    // Campos del usuario
    fd.append("name", form.name);
    fd.append("email", form.email);
    fd.append("ig", form.ig);

    // Campos adicionales útiles para tu inbox
    fd.append("subject", "Frequent Seat × Rutina — New signup");
    fd.append("from_name", "Campaign Page");
    // Consentimientos como texto claro
    fd.append("FrequentSeatConsent", form.fsConsent ? "yes" : "no");
    fd.append("RutinaConsent", form.rutinaConsent ? "yes" : "no");

    // Anti-spam opcional (honeypot). Si quieres, deja este input en el DOM y lo anexas:
    // fd.append("botcheck", "");

    try {
      setLoading(true);
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: fd, // NO pongas Content-Type manualmente con FormData
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok && data?.success) {
        // limpiar UI
        (e.currentTarget)?.reset();
        setForm({
          name: "",
          email: "",
          ig: "",
          fsConsent: false,
          rutinaConsent: false,
        });
        setSubmitted(true);
      } else {
        setErrorMsg(
          data?.message ||
            "We couldn't submit your form at the moment. Please try again."
        );
      }
    } catch (err) {
      setErrorMsg("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const errs = validate();

  return (
    <>
      <Head>
        <title>Campaign – Frequent Seat × Rutina</title>
        <meta name="robots" content="noindex,nofollow" />
      </Head>

      {/* NAVBAR ESPECÍFICO */}
      <header className="campaign-nav">
        <div className="nav-inner">
          <Link href="/" aria-label="Ir a inicio">
            <Image src={fsLogo} alt="Frequent Seat" className="nav-logo" />
          </Link>
          <Link href="/" className="home-btn" aria-label="Ir a la página principal">
            Ir a la página principal
          </Link>
        </div>
      </header>

      {/* CONTENIDO */}
      <div className="page">
        {/* IZQUIERDA: texto centrado */}
        <section className="left">
          <div className="left-inner">
            <div className="brand">
              <div className="logos">
                <div className="logo">
                  <Image src={fsLogo} alt="Frequent Seat" />
                </div>
                <span className="x">×</span>
                <div className="logo">
                  {/* Reemplaza por el logo real si lo tienes */}
                  <span className="rutina-text">Rutina Coffee</span>
                </div>
              </div>
            </div>

            <h1 className="title">Be part of the story.</h1>

            <p className="lede">
              Frequent Seat and Rutina Coffee bring people together through music, coffee,
              and culture. Sign up to stay close to the moments, the flavors, and the rhythms
              that keep our community alive.
            </p>

            <ul className="bullets">
              <li>Conversation panels & live sessions</li>
              <li>Pop-ups and exclusive tastings</li>
              <li>Member-only drops & invites</li>
            </ul>
          </div>
        </section>

        {/* DERECHA: formulario */}
        <section className="right">
          <div className="card">
            {!submitted ? (
              <>
                <h2 className="formTitle">Get closer — Join the list</h2>
                <p className="req">Required Information</p>

                <form onSubmit={handleSubmit} noValidate>
                  {/* ---- Access key como campo oculto en el DOM (opcional, ya lo añadimos en FormData arriba) ---- */}
                  <input
                    type="hidden"
                    name="access_key"
                    value="1b334261-cd10-4e37-b63c-7cc7cee5e328"
                    readOnly
                  />

                  {/* Name */}
                  <label className="label" htmlFor="name">Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={onChange}
                    onBlur={onBlur}
                    aria-invalid={touched.name && !!errs.name}
                  />
                  {touched.name && errs.name && <p className="err">{errs.name}</p>}

                  {/* Email */}
                  <label className="label" htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={onChange}
                    onBlur={onBlur}
                    aria-invalid={touched.email && !!errs.email}
                  />
                  {touched.email && errs.email && <p className="err">{errs.email}</p>}

                  {/* IG handle */}
                  <label className="label" htmlFor="ig">IG handle</label>
                  <input
                    id="ig"
                    name="ig"
                    type="text"
                    placeholder="@yourhandle"
                    value={form.ig}
                    onChange={onChange}
                    onBlur={onBlur}
                    aria-invalid={touched.ig && !!errs.ig}
                  />
                  {touched.ig && errs.ig && <p className="err">{errs.ig}</p>}

                  {/* Consentimientos */}
                  <div className="consentWrap">
                    <p className="req m0">Consent (required)</p>

                    <label className="check">
                      <input
                        type="checkbox"
                        name="fsConsent"
                        checked={form.fsConsent}
                        onChange={onChange}
                        onBlur={onBlur}
                      />
                      <span>
                        I agree to receive updates, invitations, and marketing communications from <b>Frequent Seat</b>.
                      </span>
                    </label>
                    {touched.fsConsent && errs.fsConsent && <p className="err">{errs.fsConsent}</p>}

                    <label className="check">
                      <input
                        type="checkbox"
                        name="rutinaConsent"
                        checked={form.rutinaConsent}
                        onChange={onChange}
                        onBlur={onBlur}
                      />
                      <span>
                        I agree to receive updates, invitations, and marketing communications from <b>Rutina Coffee</b>.
                      </span>
                    </label>
                    {touched.rutinaConsent && errs.rutinaConsent && <p className="err">{errs.rutinaConsent}</p>}
                  </div>

                  {errorMsg && <p className="err overall">{errorMsg}</p>}

                  <button className="submit" type="submit" disabled={loading}>
                    {loading ? "Sending..." : "Request a Callback"}
                  </button>

                  <div className="legal">
                    <p>
                      By submitting this form, you consent to the collection and use of your information by
                      Frequent Seat and Rutina Coffee for the purposes described above. You may unsubscribe at any time
                      from either brand’s communications. Your data will not be sold.
                      Complimentary items are provided free of charge and without obligation.
                    </p>
                    <p className="policies">
                      See our{" "}
                      <a href="https://frequentseat.miami/" target="_blank" rel="noreferrer">
                        Frequent Seat Privacy Policy
                      </a>{" "}
                      and{" "}
                      <a href="https://www.rutinacafe.com/" target="_blank" rel="noreferrer">
                        Rutina Coffee Privacy Policy
                      </a>{" "}
                      for full details.
                    </p>
                  </div>
                </form>
              </>
            ) : (
              <div className="thankyou">
                <h2>You're in. 🎶</h2>
                <p>Thanks for joining the list. We’ll be in touch soon with invites and updates.</p>
              </div>
            )}
          </div>
        </section>
      </div>

      <style jsx>{`
        :global(body) { background: #f5efe6; }

        /* NAVBAR */
        .campaign-nav {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 1000;
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(0,0,0,0.05);
        }
        .nav-inner {
          display: flex; align-items: center; justify-content: space-between;
          gap: 16px; padding: 10px 24px; max-width: 1200px; margin: 0 auto;
        }
        .nav-logo { height: 28px; width: auto; }
        .home-btn {
          padding: 8px 12px; border-radius: 10px; border: 1px solid #e8e8e8;
          background: #fff; font-weight: 700; text-decoration: none; color: #111;
          box-shadow: 0 4px 14px rgba(0,0,0,0.06);
          transition: transform .05s, box-shadow .2s, background .2s;
          white-space: nowrap;
        }
        .home-btn:hover { background: #f9f9f9; box-shadow: 0 6px 18px rgba(0,0,0,0.08); }
        .home-btn:active { transform: translateY(1px); }

        /* LAYOUT */
        .page {
          min-height: 100vh;
          display: grid;
          grid-template-columns: 1.3fr 1fr;
          gap: 24px;
          padding: 110px 24px 24px; /* top padding por navbar fijo */
          max-width: 1200px;
          margin: 0 auto;
        }

        /* IZQUIERDA */
        .left {
          position: relative;
          border-radius: 28px;
          padding: 40px 40px 60px;
          color: #1b1b1b;
          background: radial-gradient(1000px 600px at 20% 20%, #ffd08a 0%, #ffb26b 40%, #f28a4c 70%, #ec6c37 100%);
          overflow: hidden;

          /* Centrado vertical del bloque interno */
          display: flex;
          align-items: center;
          min-height: 70vh;
        }
        /* Bloque interno centrado y con ancho controlado */
        .left-inner {
          width: 100%;
          max-width: 720px; /* ajusta 640–800px según prefieras */
          margin: 0 auto;  /* centra horizontalmente dentro del gradiente */
        }

        .brand { display: flex; align-items: center; margin-bottom: 24px; }
        .logos {
          display: inline-flex; align-items: center; gap: 12px;
          background: rgba(255,255,255,0.6);
          padding: 8px 12px; border-radius: 999px;
          backdrop-filter: blur(6px);
        }
        .x { font-weight: 700; opacity: 0.7; }
        .rutina-text { font-weight: 700; letter-spacing: .2px; }

        .title {
          font-size: clamp(36px, 6vw, 64px);
          line-height: 1.05;
          margin: 24px 0 12px;
          max-width: 14ch;
          color: #000;
        }
        .lede { max-width: 52ch; font-size: 18px; opacity: 0.9; }
        .bullets { margin-top: 20px; padding-left: 18px; color: #242424; opacity: 0.9; }

        /* DERECHA */
        .right { display: flex; align-items: stretch; }
        .card {
          background: #fff; border-radius: 20px; padding: 28px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.08);
          width: 100%; display: flex; flex-direction: column; justify-content: center;
        }
        .formTitle { margin: 0 0 4px; }
        .req { margin: 0 0 16px; font-size: 14px; color: #666; }
        .m0 { margin: 0; }

        .label { margin-top: 12px; display: block; font-weight: 600; }
        input[type="text"], input[type="email"] {
          margin-top: 6px; width: 100%; height: 44px;
          border: 1px solid #e5e5e5; border-radius: 10px; padding: 0 12px;
          font-size: 16px; outline: none; transition: box-shadow .2s, border-color .2s;
        }
        input:focus { border-color: #ffa24f; box-shadow: 0 0 0 3px rgba(255,162,79,0.2); }

        .consentWrap {
          margin-top: 16px; background: #fafafa; border: 1px solid #eee;
          border-radius: 12px; padding: 12px 12px 6px;
        }
        .check { display: flex; align-items: flex-start; gap: 10px; margin: 10px 0; font-size: 14px; line-height: 1.4; }
        .check input { margin-top: 3px; }

        .submit {
          margin-top: 16px; width: 100%; height: 48px; border-radius: 12px; border: none;
          font-weight: 700; cursor: pointer; background: #ff8a3d; color: #111;
          transition: transform .05s ease, filter .2s ease;
        }
        .submit:hover { filter: brightness(0.98); }
        .submit:active { transform: translateY(1px); }

        .err { color: #cc2e2e; font-size: 13px; margin: 6px 0 0; }
        .overall { margin-top: 10px; }

        .legal { margin-top: 14px; font-size: 12px; color: #666; }
        .policies a { color: #0a66c2; text-decoration: underline; }

        .thankyou { text-align: center; padding: 24px 8px; }

        @media (max-width: 1024px) {
          .page { grid-template-columns: 1fr; }
          .right { order: -1; } /* formulario primero en móvil */
          .left { min-height: 50vh; }
          .left-inner { max-width: 92%; }
        }
      `}</style>
    </>
  );
}
