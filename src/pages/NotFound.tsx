import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function NotFound() {
  const { user } = useAuth()

  return (
    <main className="relative h-[100svh] overflow-hidden bg-[#eef3ff]">
      <section className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[linear-gradient(140deg,#f8fbff_0%,#edf4ff_42%,#e8f7f4_100%)] px-6 py-10 text-center sm:px-10 lg:px-16">
        <div className="pointer-events-none absolute inset-0 [background:radial-gradient(circle_at_15%_20%,rgba(31,111,255,0.18),transparent_32%),radial-gradient(circle_at_82%_76%,rgba(0,182,162,0.16),transparent_28%)]" />
        <div className="pointer-events-none absolute -left-16 top-16 h-52 w-52 rounded-full bg-[#1f6fff]/12 blur-3xl" />
        <div className="pointer-events-none absolute -right-12 bottom-12 h-44 w-44 rounded-full bg-[#00b6a2]/12 blur-3xl" />

        <div className="relative mx-auto w-full max-w-4xl animate-[fadeUp_600ms_ease-out]">
          <p className="mx-auto inline-flex rounded-full border border-[#1f6fff]/25 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#1f6fff] backdrop-blur">
            Error 404
          </p>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Esta pagina no aparece, pero tus envios si pueden despegar hoy.
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Automatiza mensajes por WhatsApp, SMS y correo desde una sola plataforma. Personaliza cada
            envio, gestiona destinatarios y programa horarios para comunicarte en el momento correcto,
            sin trabajo manual repetitivo.
          </p>

          <div className="mx-auto mt-9 grid max-w-3xl gap-4 text-left sm:grid-cols-3">
            <div className="rounded-2xl border border-white/70 bg-white/75 p-5 backdrop-blur">
              <p className="text-sm font-semibold text-slate-900">Ahorra tiempo operativo</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Deja de enviar uno por uno y automatiza campañas completas.
              </p>
            </div>
            <div className="rounded-2xl border border-white/70 bg-white/75 p-5 backdrop-blur">
              <p className="text-sm font-semibold text-slate-900">Mensajes personalizados</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Ajusta contenido y variables para hablarle mejor a cada cliente.
              </p>
            </div>
            <div className="rounded-2xl border border-white/70 bg-white/75 p-5 backdrop-blur">
              <p className="text-sm font-semibold text-slate-900">Envios en el momento ideal</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Programa fecha y hora para mejorar apertura y respuesta.
              </p>
            </div>
          </div>

          {user ? (
            <div className="mx-auto mt-8 max-w-lg rounded-2xl border border-emerald-100 bg-emerald-50 px-5 py-4 text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
                Sesion detectada
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-900">
                {user.displayName ?? 'Cuenta de Google conectada'}
              </p>
              <p className="mt-1 text-xs text-slate-500">{user.email}</p>
            </div>
          ) : null}

          <div className="mx-auto mt-9 flex max-w-xl flex-col gap-3 sm:flex-row">
            <Link
              to="/Iniciar-sesion"
              className="inline-flex flex-1 items-center justify-center rounded-2xl bg-[#1f6fff] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0f4ad8]"
            >
              Ir a iniciar sesion
            </Link>
            <Link
              to="/Iniciar-sesion"
              className="inline-flex flex-1 items-center justify-center rounded-2xl border border-[#1f6fff]/20 bg-white px-6 py-3 text-sm font-semibold text-[#1f6fff] transition hover:bg-[#f2f7ff]"
            >
              Registrarme gratis por 7 dias
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}

export default NotFound
