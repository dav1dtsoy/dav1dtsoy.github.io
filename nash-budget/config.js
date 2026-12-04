// Облачная синхронизация: Firebase Realtime Database (проект nash-budget-c3785).
// Если заменить на null, приложение будет хранить данные только на устройстве.
//
// Вход по почте и паролю включается, когда заполнен apiKey.
// Где взять: консоль Firebase → ⚙ Настройки проекта → Общие → «Ваши приложения» → веб-приложение → apiKey.
// Это публичный ключ (он и так виден в браузере), секретом он не является.
// Пока apiKey пустой, приложение работает по-старому, без входа.
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyDgjHGMyL7H2ExOLgQkZg44j_TUh2GwyD8",
  authDomain: "nash-budget-c3785.firebaseapp.com",
  projectId: "nash-budget-c3785",
  databaseURL: "https://nash-budget-c3785-default-rtdb.asia-southeast1.firebasedatabase.app"
};
