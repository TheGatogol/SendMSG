import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import getFirebaseAuthErrorMessage from '../lib/auth-errors'

function ForgotPassword() {
  const navigate = useNavigate()
  const { loading, signInWithGoogle, signOutUser, user } = useAuth()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const handleGoogleAccess = async () => {
    setErrorMessage(null)
    setIsSubmitting(true)

    try {
      await signInWithGoogle()
      navigate('/Registro')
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
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(31,111,255,0.25),transparent_32%),radial-gradient(circle_at_88%_80%,rgba(0,182,162,0.2),transparent_28%)]" />

      <section className="relative flex h-full w-full items-stretch overflow-hidden">
        <section className="relative hidden h-full w-[54%] overflow-hidden bg-gradient-to-br from-[#0f4ad8] via-[#1960e8] to-[#00b6a2] text-white lg:flex lg:flex-col">
          <div className="absolute inset-0 opacity-35 [background:radial-gradient(circle_at_20%_12%,rgba(255,255,255,0.34),transparent_38%),radial-gradient(circle_at_80%_82%,rgba(255,255,255,0.22),transparent_42%)]" />
          <div className="absolute -left-20 top-14 h-64 w-64 rounded-full bg-white/15 blur-3xl" />
          <div className="absolute -right-12 bottom-14 h-52 w-52 rounded-full bg-cyan-200/20 blur-3xl" />
          <div className="absolute right-10 top-10 h-28 w-28 rounded-full border border-white/20 bg-white/10 backdrop-blur-xl" />

          <div className="relative flex flex-1 flex-col px-12 pb-10 pt-12 xl:px-16 xl:pb-12 xl:pt-14">
            <div className="max-w-xl">
              <p className="inline-flex rounded-full border border-white/18 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white/90 backdrop-blur">
                Acceso con Google
              </p>
              <h1 className="mt-8 max-w-lg text-4xl font-extrabold leading-[1.05] xl:text-6xl">
                Recupera tu acceso y vuelve a enviar sin perder tiempo.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/90 xl:text-lg">
                En SendMSG no manejas contrasena local. Si no puedes entrar, inicia de nuevo con Google
                o recupera tu cuenta directamente desde Google para continuar con tus envios.
              </p>
            </div>

            <div className="mt-auto grid max-w-2xl grid-cols-2 gap-4 pt-8">
              <div className="rounded-3xl border border-white/16 bg-white/10 p-5 backdrop-blur-md">
                <p className="text-sm font-semibold text-white">Sin contrasenas locales</p>
                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  Tu acceso siempre se gestiona con tu cuenta de Google.
                </p>
              </div>
              <div className="rounded-3xl border border-white/16 bg-white/10 p-5 backdrop-blur-md">
                <p className="text-sm font-semibold text-white">Retoma en segundos</p>
                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  Vuelve a tus mensajes programados y contactos sin friccion.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="relative flex h-full w-full items-center justify-center bg-[linear-gradient(180deg,#ffffff_0%,#f7faff_100%)] px-6 py-6 sm:px-10 lg:w-[46%] xl:px-16">
          <div className="absolute inset-x-0 top-0 h-40 bg-[radial-gradient(circle_at_top,rgba(31,111,255,0.10),transparent_68%)]" />
          <div className="relative w-full max-w-xl animate-[fadeUp_600ms_ease-out] rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-[0_30px_80px_-40px_rgba(15,74,216,0.35)] backdrop-blur sm:p-8">
            <div className="mb-8 flex justify-center lg:justify-start">
              <img
                src="/images/logotipo-sendmsg.png"
                alt="Logo de SendMSG"
                className="h-16 w-auto object-contain sm:h-20"
              />
            </div>

            <div className="rounded-[1.75rem] border border-slate-100 bg-[linear-gradient(180deg,#ffffff_0%,#f8fbff_100%)] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] sm:p-7">
              <div className="mb-5">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#1f6fff]">
                  Ayuda de acceso
                </p>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
                  Olvidaste tu contrasena?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-500">
                  Usa Google para volver a entrar. Si olvidaste la clave de Google, recuperala desde
                  su plataforma y luego regresa a SendMSG.
                </p>
              </div>

              <div className="space-y-5">
                {user ? (
                  <>
                    <div className="rounded-2xl border border-emerald-100 bg-emerald-50/90 p-4 text-left">
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
                        Sesion activa
                      </p>
                      <p className="mt-2 text-sm font-semibold text-slate-900">
                        {user.displayName ?? 'Cuenta de Google conectada'}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">{user.email}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => navigate('/Iniciar-sesion')}
                      className="inline-flex w-full items-center justify-center rounded-2xl bg-[#1f6fff] px-5 py-4 text-sm font-semibold text-white transition hover:bg-[#0f4ad8]"
                    >
                      Volver al acceso principal
                    </button>
                    <button
                      type="button"
                      onClick={handleSignOut}
                      disabled={isSubmitting}
                      className="inline-flex w-full items-center justify-center rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
                    >
                      {isSubmitting ? 'Cerrando sesion...' : 'Usar otra cuenta'}
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={handleGoogleAccess}
                      disabled={isSubmitting || loading}
                      className="inline-flex w-full items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm font-semibold text-slate-800 shadow-[0_18px_36px_-24px_rgba(31,111,255,0.55)] transition hover:-translate-y-0.5 hover:bg-slate-50 disabled:transform-none disabled:opacity-60"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
                        <path fill="#EA4335" d="M12 10.2v3.9h5.42c-.24 1.25-.95 2.31-2.01 3.02l3.25 2.52c1.89-1.74 2.98-4.31 2.98-7.38 0-.71-.06-1.4-.18-2.07H12Z" />
                        <path fill="#4285F4" d="M12 22c2.7 0 4.96-.9 6.61-2.43l-3.25-2.52c-.9.6-2.05.96-3.36.96-2.58 0-4.76-1.74-5.54-4.09H3.1v2.58A9.99 9.99 0 0 0 12 22Z" />
                        <path fill="#FBBC05" d="M6.46 13.92A5.98 5.98 0 0 1 6.15 12c0-.67.11-1.32.31-1.92V7.5H3.1A9.99 9.99 0 0 0 2 12c0 1.61.38 3.13 1.1 4.5l3.36-2.58Z" />
                        <path fill="#34A853" d="M12 5.99c1.47 0 2.8.51 3.84 1.5l2.88-2.88C16.95 2.98 14.7 2 12 2A9.99 9.99 0 0 0 3.1 7.5l3.36 2.58c.78-2.35 2.96-4.09 5.54-4.09Z" />
                      </svg>
                      {isSubmitting || loading ? 'Conectando con Google...' : 'Entrar con Google'}
                    </button>

                    <Link
                      to="/Iniciar-sesion"
                      className="inline-flex w-full items-center justify-center rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                    >
                      Volver a iniciar sesion
                    </Link>
                  </>
                )}

                {errorMessage ? (
                  <div className="rounded-2xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                    {errorMessage}
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      </section>
    </main>
  )
}

export default ForgotPassword
