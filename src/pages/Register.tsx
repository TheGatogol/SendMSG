import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import getFirebaseAuthErrorMessage from '../lib/auth-errors'

function Register() {
  const navigate = useNavigate()
  const { loading, signInWithGoogle, signOutUser, user } = useAuth()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const handleGoogleRegister = async () => {
    setErrorMessage(null)
    setIsSubmitting(true)

    try {
      await signInWithGoogle()
    } catch (error) {
      setErrorMessage(getFirebaseAuthErrorMessage(error))
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleSignOut = async () => {
    setErrorMessage(null)
    setIsSubmitting(true)

    try {
      await signOutUser()
      navigate('/Iniciar-sesion')
    } catch (error) {
      setErrorMessage(getFirebaseAuthErrorMessage(error))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="relative h-[100svh] overflow-hidden bg-[#eef3ff]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(31,111,255,0.18),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(0,182,162,0.15),transparent_28%)]" />

      <section className="relative grid h-full w-full lg:grid-cols-[54%_46%]">
        <div className="relative hidden overflow-hidden bg-gradient-to-br from-[#0f4ad8] via-[#1960e8] to-[#00b6a2] text-white lg:flex lg:flex-col">
          <div className="absolute inset-0 opacity-30 [background:radial-gradient(circle_at_20%_15%,rgba(255,255,255,0.34),transparent_38%),radial-gradient(circle_at_84%_80%,rgba(255,255,255,0.22),transparent_42%)]" />
          <div className="absolute -left-16 top-12 h-60 w-60 rounded-full bg-white/15 blur-3xl" />
          <div className="absolute -right-10 bottom-16 h-52 w-52 rounded-full bg-cyan-200/20 blur-3xl" />

          <div className="relative flex h-full flex-col px-12 pb-10 pt-14 xl:px-16 xl:pt-16">
            <p className="inline-flex w-fit rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white/90">
              Alta de cuenta
            </p>
            <h1 className="mt-8 max-w-xl text-5xl font-extrabold leading-[1.05]">
              Crea tu acceso y empieza a enviar mensajes hoy.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/90">
              En SendMSG te registras con Google en segundos. Despues podras personalizar mensajes,
              cargar o editar contactos y programar envios por WhatsApp, SMS y correo electronico.
            </p>

            <div className="mt-auto grid max-w-2xl grid-cols-2 gap-4 pt-8">
              <div className="rounded-3xl border border-white/18 bg-white/10 p-5 backdrop-blur-md">
                <p className="text-sm font-semibold text-white">Listas organizadas</p>
                <p className="mt-2 text-sm text-white/80">
                  Edita los datos de tus destinatarios y gestiona campañas con claridad.
                </p>
              </div>
              <div className="rounded-3xl border border-white/18 bg-white/10 p-5 backdrop-blur-md">
                <p className="text-sm font-semibold text-white">Envio programado</p>
                <p className="mt-2 text-sm text-white/80">
                  Decide dia y hora exacta para que cada mensaje salga en el momento ideal.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative flex h-full items-center justify-center bg-[linear-gradient(180deg,#ffffff_0%,#f7faff_100%)] px-6 py-6 sm:px-10 xl:px-16">
          <div className="absolute inset-x-0 top-0 h-40 bg-[radial-gradient(circle_at_top,rgba(31,111,255,0.10),transparent_68%)]" />

          <div className="relative w-full max-w-xl rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-[0_30px_80px_-40px_rgba(15,74,216,0.35)] backdrop-blur sm:p-8">
            <img
              src="/images/logotipo-sendmsg.png"
              alt="Logo de SendMSG"
              className="h-16 w-auto object-contain sm:h-20"
            />

            <div className="mt-7 space-y-5 rounded-[1.75rem] border border-slate-100 bg-[linear-gradient(180deg,#ffffff_0%,#f8fbff_100%)] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] sm:p-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#1f6fff]">
                  {user ? 'Cuenta conectada' : 'Registro seguro'}
                </p>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
                  {user ? 'Tu cuenta esta lista' : 'Crear cuenta'}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-500">
                  {user
                    ? 'Tu cuenta de Google ya esta validada. Puedes continuar o cambiar de cuenta.'
                    : 'Con Google, tu acceso se crea automaticamente al primer ingreso.'}
                </p>
              </div>

              {user ? (
                <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                  <div className="flex items-center gap-3">
                    {user.photoURL ? (
                      <img
                        src={user.photoURL}
                        alt={user.displayName ?? 'Usuario autenticado'}
                        className="h-14 w-14 rounded-full object-cover"
                      />
                    ) : (
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#dbe8ff] text-lg font-bold text-[#1f6fff]">
                        {user.displayName?.charAt(0) ?? user.email?.charAt(0) ?? 'S'}
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {user.displayName ?? 'Cuenta de Google conectada'}
                      </p>
                      <p className="text-xs text-slate-500">{user.email}</p>
                    </div>
                  </div>
                </div>
              ) : null}

              {errorMessage ? (
                <div className="rounded-2xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                  {errorMessage}
                </div>
              ) : null}

              {user ? (
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => navigate('/Iniciar-sesion')}
                    className="inline-flex w-full items-center justify-center rounded-2xl bg-[#1f6fff] px-5 py-4 text-sm font-semibold text-white transition hover:bg-[#0f4ad8]"
                  >
                    Ir al acceso principal
                  </button>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    disabled={isSubmitting}
                    className="inline-flex w-full items-center justify-center rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
                  >
                    {isSubmitting ? 'Cerrando sesion...' : 'Usar otra cuenta'}
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleGoogleRegister}
                  disabled={isSubmitting || loading}
                  className="inline-flex w-full items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm font-semibold text-slate-800 shadow-[0_18px_36px_-24px_rgba(31,111,255,0.55)] transition hover:-translate-y-0.5 hover:bg-slate-50 disabled:transform-none disabled:opacity-60"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
                    <path fill="#EA4335" d="M12 10.2v3.9h5.42c-.24 1.25-.95 2.31-2.01 3.02l3.25 2.52c1.89-1.74 2.98-4.31 2.98-7.38 0-.71-.06-1.4-.18-2.07H12Z" />
                    <path fill="#4285F4" d="M12 22c2.7 0 4.96-.9 6.61-2.43l-3.25-2.52c-.9.6-2.05.96-3.36.96-2.58 0-4.76-1.74-5.54-4.09H3.1v2.58A9.99 9.99 0 0 0 12 22Z" />
                    <path fill="#FBBC05" d="M6.46 13.92A5.98 5.98 0 0 1 6.15 12c0-.67.11-1.32.31-1.92V7.5H3.1A9.99 9.99 0 0 0 2 12c0 1.61.38 3.13 1.1 4.5l3.36-2.58Z" />
                    <path fill="#34A853" d="M12 5.99c1.47 0 2.8.51 3.84 1.5l2.88-2.88C16.95 2.98 14.7 2 12 2A9.99 9.99 0 0 0 3.1 7.5l3.36 2.58c.78-2.35 2.96-4.09 5.54-4.09Z" />
                  </svg>
                  {isSubmitting || loading ? 'Creando acceso...' : 'Registrarme con Google'}
                </button>
              )}

              <div className="border-t border-slate-100 pt-5 text-sm text-slate-500">
                Ya tienes acceso?{' '}
                <Link to="/Iniciar-sesion" className="font-semibold text-[#1f6fff] hover:text-[#0f4ad8]">
                  Volver a iniciar sesion
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Register
