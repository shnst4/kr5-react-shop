export function validateOrder(form) {
  const errors = {}
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  const phoneDigits = form.phone.replace(/\D/g, '')

  if (form.name.trim().length < 2) errors.name = 'Введите имя не короче двух символов.'
  if (!emailPattern.test(form.email.trim())) errors.email = 'Введите корректный email.'
  if (phoneDigits.length < 10 || phoneDigits.length > 15) errors.phone = 'Телефон должен содержать от 10 до 15 цифр.'
  if (!form.topic) errors.topic = 'Выберите напиток или тему заявки.'
  if (form.comment.trim().length < 5) errors.comment = 'Напишите комментарий не короче пяти символов.'
  if (!form.consent) errors.consent = 'Для отправки заявки необходимо согласие.'

  return errors
}
