export default function register({ unitTests }) {
  unitTests('debugger', 'debugger', {
    // It also needs a built native app, so it is never run here.
    'native picker consumes the complete gesture and releases input on cancel/disconnect': 'needs a running macOS app'
  })
}
