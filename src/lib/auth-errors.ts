import { FirebaseError } from 'firebase/app'

function getFirebaseAuthErrorMessage(error: unknown) {
  if (!(error instanceof FirebaseError)) {
    return 'No fue posible completar el acceso en este momento. Intenta nuevamente.'
  }

  switch (error.code) {
    case 'auth/popup-closed-by-user':
      return 'Cerraste la ventana de Google antes de terminar el acceso.'
    case 'auth/popup-blocked':
      return 'Tu navegador bloqueo la ventana emergente de Google. Habilitala e intenta otra vez.'
    case 'auth/cancelled-popup-request':
      return 'Ya hay un intento de acceso abierto. Espera un momento e intenta nuevamente.'
    case 'auth/network-request-failed':
      return 'No hubo conexion con Firebase. Verifica tu internet e intenta otra vez.'
    case 'auth/unauthorized-domain':
      return 'Este dominio no esta autorizado en Firebase Authentication.'
    default:
      return 'No fue posible autenticar la cuenta de Google. Revisa la configuracion de Firebase.'
  }
}

export default getFirebaseAuthErrorMessage